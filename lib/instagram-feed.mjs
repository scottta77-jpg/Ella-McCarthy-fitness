import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "..", "public");
const FALLBACK_JSON_PATH = path.join(PUBLIC_DIR, "data", "instagram-feed.json");

const IG_USERNAME = "ellouisept";
const IG_REELS_URL = `https://www.instagram.com/${IG_USERNAME}/reels/`;
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

const BROWSER_NAV_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  Accept:
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
  "Accept-Language": "en-GB,en-US;q=0.9,en;q=0.8",
  "Sec-Ch-Ua": '"Chromium";v="124", "Google Chrome";v="124", "Not-A.Brand";v="99"',
  "Sec-Ch-Ua-Mobile": "?0",
  "Sec-Ch-Ua-Platform": '"macOS"',
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Site": "none",
  "Sec-Fetch-User": "?1",
  "Upgrade-Insecure-Requests": "1",
};

let memoryCache = {
  expiresAt: 0,
  payload: null,
};

function readFallbackFeed() {
  try {
    const raw = fs.readFileSync(FALLBACK_JSON_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return {
      username: IG_USERNAME,
      profileUrl: IG_REELS_URL,
      updatedAt: new Date().toISOString(),
      source: "empty-fallback",
      items: [],
    };
  }
}

function decodeHtmlEntities(str = "") {
  return str
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

export function isAllowedInstagramCdnUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== "https:") return false;
    const h = u.hostname.toLowerCase();
    return (
      h.endsWith(".cdninstagram.com") ||
      h === "cdninstagram.com" ||
      h.endsWith(".fbcdn.net") ||
      h === "fbcdn.net"
    );
  } catch {
    return false;
  }
}

export function toMediaProxyUrl(rawUrl) {
  if (!rawUrl || !isAllowedInstagramCdnUrl(rawUrl)) return null;
  const encoded = Buffer.from(rawUrl, "utf-8").toString("base64url");
  return `/api/instagram-media?u=${encoded}`;
}

export function fromMediaProxyParam(param) {
  try {
    if (!param) return null;
    const decoded = Buffer.from(param, "base64url").toString("utf-8");
    return isAllowedInstagramCdnUrl(decoded) ? decoded : null;
  } catch {
    return null;
  }
}

function findReelEdges(obj) {
  if (!obj || typeof obj !== "object") return null;
  if (Array.isArray(obj)) {
    for (const item of obj) {
      const found = findReelEdges(item);
      if (found) return found;
    }
    return null;
  }
  if (
    Array.isArray(obj.edges) &&
    obj.edges.length > 0 &&
    obj.edges[0] &&
    typeof obj.edges[0] === "object" &&
    obj.edges[0].node &&
    typeof obj.edges[0].node.code === "string"
  ) {
    return obj.edges;
  }
  for (const val of Object.values(obj)) {
    const found = findReelEdges(val);
    if (found) return found;
  }
  return null;
}

async function fetchReelDetails(shortcode) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(`https://www.instagram.com/reel/${shortcode}/`, {
      headers: BROWSER_NAV_HEADERS,
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const html = await res.text();
    let videoUrl = null;
    const vidMatch = /"url":"(https:\\\/\\\/[^"]+\.mp4[^"]*)"/.exec(html);
    if (vidMatch) {
      videoUrl = JSON.parse(`"${vidMatch[1]}"`);
    }
    let caption = "";
    const capMatch = /"caption":\{"text":"((?:\\.|[^"\\])*)"/.exec(html);
    if (capMatch) {
      caption = JSON.parse(`"${capMatch[1]}"`);
    }
    let dateLabel = "";
    const dateMatch = /on ([A-Z][a-z]+ \d{1,2}, \d{4})/.exec(html);
    if (dateMatch) {
      dateLabel = dateMatch[1];
    }
    return { videoUrl, caption, dateLabel };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchLiveReelsFeed(fallbackFeed) {
  const fallbackMap = new Map(
    (fallbackFeed?.items || []).map((item) => [item.shortcode, item])
  );

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);
  let html;
  try {
    const res = await fetch(IG_REELS_URL, {
      headers: BROWSER_NAV_HEADERS,
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`Instagram Reels HTTP ${res.status}`);
    html = await res.text();
  } finally {
    clearTimeout(timer);
  }

  const scriptRegex = /<script[^>]*type="application\/json"[^>]*>([\s\S]*?)<\/script>/g;
  let edges = null;
  let match;
  while ((match = scriptRegex.exec(html)) !== null) {
    const body = match[1];
    if (!body.includes("XIGPolaris") || !body.includes("clips")) continue;
    try {
      const parsed = JSON.parse(body);
      const candidate = findReelEdges(parsed);
      if (candidate && candidate.length > 0) {
        edges = candidate;
        break;
      }
    } catch {
      // Ignore unrelated script blocks
    }
  }

  if (!edges || edges.length === 0) {
    throw new Error("No reel edges in Instagram /reels/ response");
  }

  const reelNodes = edges
    .map((e) => e?.node)
    .filter(
      (n) =>
        n &&
        typeof n.code === "string" &&
        (n.product_type === "clips" ||
          n.media_type === 2 ||
          n.__typename === "XIGPolarisVideoMedia" ||
          !n.product_type)
    );

  // Sort chronologically newest-first using monotonic Instagram Snowflake pk (skips older pinned reels)
  reelNodes.sort((a, b) => {
    const pa = BigInt(a.pk || "0");
    const pb = BigInt(b.pk || "0");
    return pb > pa ? 1 : pb < pa ? -1 : 0;
  });

  const latestThree = reelNodes.slice(0, 3);
  const items = await Promise.all(
    latestThree.map(async (n) => {
      const sc = n.code;
      const cached = fallbackMap.get(sc);
      const localImgRel = `/images/socials/${sc}.jpg`;
      const hasLocalImg = fs.existsSync(path.join(PUBLIC_DIR, "images", "socials", `${sc}.jpg`));
      const localVidRel = `/assets/socials/${sc}.mp4`;
      const hasLocalVid = fs.existsSync(path.join(PUBLIC_DIR, "assets", "socials", `${sc}.mp4`));

      const thumbnailUrl = hasLocalImg
        ? localImgRel
        : cached?.thumbnailUrl || toMediaProxyUrl(n.display_uri);
      const thumbnailSrcSet = hasLocalImg ? cached?.thumbnailSrcSet || "" : "";
      let videoUrl = hasLocalVid ? localVidRel : cached?.videoUrl || null;
      let caption = n.caption?.text || cached?.caption || "";
      let dateLabel = cached?.dateLabel || "";

      if (!videoUrl || !caption) {
        const details = await fetchReelDetails(sc);
        if (!videoUrl && details?.videoUrl) {
          videoUrl = toMediaProxyUrl(details.videoUrl);
        }
        if (!caption && details?.caption) {
          caption = details.caption;
        }
        if (!dateLabel && details?.dateLabel) {
          dateLabel = details.dateLabel;
        }
      }

      return {
        id: String(n.pk || cached?.id || sc),
        shortcode: sc,
        mediaType: "REEL",
        isVideo: true,
        hasPlayableVideo: Boolean(videoUrl),
        videoUrl,
        thumbnailUrl,
        thumbnailSrcSet,
        width: cached?.width || 1080,
        height: cached?.height || 1920,
        permalink: `https://www.instagram.com/${IG_USERNAME}/reel/${sc}/`,
        caption: decodeHtmlEntities(caption).trim(),
        dateLabel,
      };
    })
  );

  const validItems = items.filter((i) => Boolean(i.thumbnailUrl));
  if (validItems.length === 0) {
    throw new Error("No valid reels parsed from live Instagram feed");
  }

  return {
    username: IG_USERNAME,
    profileUrl: IG_REELS_URL,
    updatedAt: new Date().toISOString(),
    source: "instagram-reels-live",
    items: validItems,
  };
}

export async function getInstagramFeedPayload() {
  const now = Date.now();
  if (memoryCache.payload && now < memoryCache.expiresAt) {
    return memoryCache.payload;
  }

  const fallback = readFallbackFeed();
  try {
    const live = await fetchLiveReelsFeed(fallback);
    memoryCache = {
      expiresAt: now + CACHE_TTL_MS,
      payload: live,
    };
    return live;
  } catch {
    memoryCache = {
      expiresAt: now + 5 * 60 * 1000,
      payload: fallback,
    };
    return fallback;
  }
}
