import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import instagramHandler from "../api/instagram.mjs";
import instagramMediaHandler from "../api/instagram-media.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "..", "public");
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || undefined;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".framercms": "application/octet-stream",
};

const IMMUTABLE_PREFIXES = [
  "/images/",
  "/assets/",
  "/fonts/",
  "/third-party-assets/",
  "/sites/",
];

function isFile(filePath) {
  try {
    return fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}

function serveFile(req, res, filePath, statusCode = 200, urlPath = "/") {
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  const headers = {
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
  };

  if (process.env.NODE_ENV === "production" && IMMUTABLE_PREFIXES.some((p) => urlPath.startsWith(p))) {
    headers["Cache-Control"] = "public, max-age=31536000, immutable";
    headers["Access-Control-Allow-Origin"] = "*";
  } else {
    headers["Cache-Control"] = "no-cache, must-revalidate";
    headers["Access-Control-Allow-Origin"] = "*";
  }

  const range = req.headers.range;
  if (range && statusCode === 200) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (match) {
      const start = match[1] === "" ? 0 : parseInt(match[1], 10);
      const end = match[2] === "" ? stat.size - 1 : Math.min(parseInt(match[2], 10), stat.size - 1);
      if (start <= end && start < stat.size) {
        headers["Content-Range"] = `bytes ${start}-${end}/${stat.size}`;
        headers["Content-Length"] = String(end - start + 1);
        res.writeHead(206, headers);
        if (req.method === "HEAD") {
          res.end();
          return;
        }
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
      }
      res.writeHead(416, { "Content-Range": `bytes */${stat.size}` });
      res.end();
      return;
    }
  }

  headers["Content-Length"] = String(stat.size);
  res.writeHead(statusCode, headers);
  if (req.method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  let pathname = decodeURIComponent(parsedUrl.pathname);

  // Live Instagram feed & media proxy endpoints
  if (pathname === "/api/instagram") {
    instagramHandler(req, res);
    return;
  }
  if (pathname === "/api/instagram-media") {
    instagramMediaHandler(req, res);
    return;
  }

  // Form submission API endpoint
  if (pathname.startsWith("/api/forms/")) {
    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Framer-Site-Id, Framer-POW, Framer-Form-Fields",
      });
      res.end();
      return;
    }
    if (req.method === "POST") {
      req.resume();
      req.on("end", () => {
        res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
        });
        res.end(JSON.stringify({ ok: true }));
      });
      return;
    }
  }

  // Enforce trailingSlash: false (matching Framer and Vercel cleanUrls)
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const clean = pathname.replace(/\/+$/, "") + parsedUrl.search;
    res.writeHead(308, { Location: clean });
    res.end();
    return;
  }

  // Prevent path traversal
  const safeRel = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, "");
  const exactPath = path.join(PUBLIC_DIR, safeRel);

  if (pathname === "/") {
    const indexFile = path.join(PUBLIC_DIR, "index.html");
    if (isFile(indexFile)) {
      serveFile(req, res, indexFile, 200, pathname);
      return;
    }
  }

  // Direct static file match
  if (isFile(exactPath)) {
    const status = pathname === "/404.html" ? 404 : 200;
    serveFile(req, res, exactPath, status, pathname);
    return;
  }

  // Clean URL match (e.g. /blog -> public/blog.html, /blog/crush-your-core -> public/blog/crush-your-core.html)
  const htmlCandidate = exactPath + ".html";
  if (isFile(htmlCandidate)) {
    const status = pathname === "/404" ? 404 : 200;
    serveFile(req, res, htmlCandidate, status, pathname);
    return;
  }

  // Fallback to 404.html
  const notFoundFile = path.join(PUBLIC_DIR, "404.html");
  if (isFile(notFoundFile)) {
    serveFile(req, res, notFoundFile, 404, pathname);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not Found");
});

let currentPort = PORT;
const explicitPort = Boolean(process.env.PORT);

server.on("listening", () => {
  const addr = server.address();
  const actualPort = typeof addr === "object" && addr ? addr.port : currentPort;
  console.log(`FitFlow server running at http://localhost:${actualPort}`);
});

function startListening(port) {
  if (HOST) {
    server.listen(port, HOST);
  } else {
    server.listen(port);
  }
}

server.on("error", (err) => {
  if (err.code === "EADDRINUSE" && !explicitPort && currentPort < PORT + 20) {
    currentPort += 1;
    startListening(currentPort);
    return;
  }
  throw err;
});

startListening(currentPort);

