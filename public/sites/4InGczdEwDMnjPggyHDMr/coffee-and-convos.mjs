import{t as e}from"./rolldown-runtime.Dh6celcD.mjs?v=37";import{A as useRef,F as useEffect,L as useState,T as useInsertionEffect,_ as forwardRef,b as useId,c as jsx,l as jsxs,o as initReact}from"./react.C9ZRtJmI.mjs?v=37";import{S as motion,r as LayoutGroup,t as initMotion}from"./motion.UxWvJ-W8.mjs?v=37";import{Dt as withCSS,N as cx,Y as initFramer,_t as isSSR,ht as useVariantState,k as addFonts,pt as useComponentViewport,u as VariantContext}from"./framer.PYZR2Ile.mjs?v=37";

const ARROW_PATH = "M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z";
const PAGE_TITLE = "Coffee & Convos | EM Fitness Coach";
const PAGE_DESC = "Discover Coffee & Convos, a community coffee morning started by Ella McCarthy of The Peach Hut for women to connect beyond the gym.";
const CONTACT_DESKTOP_URL = "https://www.instagram.com/ellouisept/";
const CONTACT_MOBILE_URL = "https://ig.me/m/ellouisept";
const RECAP_URL = "https://www.instagram.com/ellouisept/reel/DgFwFrxOqXg/";

function getEnquiryUrl() {
  if (typeof window !== "undefined") {
    if (window.matchMedia && (window.matchMedia("(max-width: 809.98px)").matches || window.matchMedia("(pointer: coarse) and (hover: none)").matches)) return CONTACT_MOBILE_URL;
    if (
      typeof navigator !== "undefined" &&
      ((navigator.userAgentData && navigator.userAgentData.mobile) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ||
        /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || ""))
    ) {
      return CONTACT_MOBILE_URL;
    }
  }
  return CONTACT_DESKTOP_URL;
}

function useEnquiryUrl() {
  const [url, setUrl] = useState(getEnquiryUrl);
  useEffect(() => {
    const update = () => setUrl(getEnquiryUrl());
    update();
    const mq = window.matchMedia ? window.matchMedia("(max-width: 809.98px)") : null;
    if (mq && mq.addEventListener) {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
  }, []);
  return url;
}

function CoralButton({ label, href }) {
  const isDm = typeof href === "string" && href.includes("ig.me/");
  return jsxs("a", {
    href,
    target: isDm ? void 0 : "_blank",
    rel: isDm ? void 0 : "noopener noreferrer",
    className: "em-coral-btn",
    children: [
      jsx("span", { className: "em-coral-btn-label", children: label }),
      jsx("span", {
        className: "em-coral-btn-slot",
        "aria-hidden": "true",
        children: jsxs("span", {
          className: "em-coral-btn-circle",
          children: [
            jsx("svg", {
              viewBox: "0 0 256 256",
              className: "em-coral-btn-arrow em-coral-btn-arrow--primary",
              children: jsx("path", { d: ARROW_PATH }),
            }),
            jsx("svg", {
              viewBox: "0 0 256 256",
              className: "em-coral-btn-arrow em-coral-btn-arrow--secondary",
              children: jsx("path", { d: ARROW_PATH }),
            }),
          ],
        }),
      }),
    ],
  });
}

function SecondaryButton({ label, href }) {
  return jsxs("a", {
    href,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "em-cc-secondary-btn",
    children: [
      jsx("span", { className: "em-cc-secondary-label", children: label }),
      jsx("span", {
        className: "em-coral-btn-slot",
        "aria-hidden": "true",
        children: jsxs("span", {
          className: "em-cc-secondary-circle",
          children: [
            jsx("svg", {
              viewBox: "0 0 256 256",
              className: "em-coral-btn-arrow em-cc-arrow--primary",
              children: jsx("path", { d: ARROW_PATH }),
            }),
            jsx("svg", {
              viewBox: "0 0 256 256",
              className: "em-coral-btn-arrow em-cc-arrow--secondary",
              children: jsx("path", { d: ARROW_PATH }),
            }),
          ],
        }),
      }),
    ],
  });
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

const BREAKPOINTS = {
  HrS0CydRT: "(min-width: 810px) and (max-width: 1199px)",
  hXZJfsjud: "(min-width: 1200px)",
  rzm1jp6U7: "(max-width: 809px)",
};

const VARIANT_CLASSES = {
  HrS0CydRT: "framer-v-cc-tablet",
  hXZJfsjud: "framer-v-cc-desktop",
  rzm1jp6U7: "framer-v-cc-mobile",
};

const CC_STYLES = [
  `.framer-CCPage.framer-cc-root { align-content: center; align-items: center; background-color: #ffffff; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 4; }`,
  `.framer-CCPage .em-cc-main { width: 100%; max-width: 1600px; margin: 0 auto; padding: 148px 56px 140px 56px; box-sizing: border-box; display: flex; flex-direction: column; gap: 120px; position: relative; z-index: 1; }`,
  `.framer-CCPage .em-cc-bottom-shadow { background: radial-gradient(50% 200% at 50% 178.6%, rgba(193, 200, 217, 0.5) 0%, rgba(193, 200, 217, 0) 100%); bottom: 0px; flex: none; height: 280px; left: 0px; overflow: hidden; pointer-events: none; position: absolute; right: 0px; z-index: 0; }`,
  /* Hero */
  `.framer-CCPage .em-cc-hero { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); align-items: center; gap: 64px; width: 100%; }`,
  `.framer-CCPage .em-cc-hero-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; max-width: 600px; }`,
  `.framer-CCPage .em-cc-eyebrow { margin: 0; font-family: "Manrope", "Manrope Placeholder", sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; line-height: 1.4; text-transform: uppercase; color: rgb(166, 173, 191); }`,
  `.framer-CCPage .em-cc-h1 { margin: 0; font-family: "Manrope", "Manrope Placeholder", sans-serif; font-size: clamp(46px, 5.2vw, 76px); font-weight: 800; letter-spacing: -0.04em; line-height: 1.02; color: rgb(17, 17, 17); }`,
  `.framer-CCPage .em-cc-accent { color: rgb(255, 109, 153); }`,
  `.framer-CCPage .em-cc-lead { margin: 0; font-family: "Manrope", "Manrope Placeholder", sans-serif; font-size: 18px; font-weight: 500; line-height: 1.65; letter-spacing: 0.01em; color: rgb(102, 102, 102); max-width: 540px; }`,
  `.framer-CCPage .em-cc-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; padding-top: 8px; }`,
  /* Secondary button with matching dual-arrow hover animation */
  `.framer-CCPage .em-cc-secondary-btn { position: relative; display: inline-flex; flex-direction: row; flex-wrap: nowrap; align-items: center; justify-content: center; gap: 28px; height: 64px; padding: 0 14px 0 26px; border-radius: 999px; background-color: #f4f6fa; border: 1.5px solid rgba(166, 173, 191, 0.28); color: rgb(17, 17, 17); text-decoration: none; cursor: pointer; overflow: hidden; box-sizing: border-box; transition: background-color 0.4s cubic-bezier(0.34, 1.35, 0.64, 1), border-color 0.4s ease, box-shadow 0.4s ease; -webkit-user-select: none; user-select: none; }`,
  `.framer-CCPage .em-cc-secondary-btn:hover { background-color: #ffffff; border-color: rgba(255, 109, 153, 0.45); box-shadow: 0 14px 32px rgba(255, 109, 153, 0.14); }`,
  `.framer-CCPage .em-cc-secondary-label { font-family: "Manrope", "Manrope Placeholder", sans-serif; font-size: 16px; font-weight: 700; letter-spacing: 0.02em; line-height: 170%; color: rgb(17, 17, 17); white-space: pre; }`,
  `.framer-CCPage .em-cc-secondary-circle { position: absolute; left: 50%; top: 50%; width: 36px; height: 36px; transform: translate(-50%, -50%); border-radius: 999px; background-color: rgb(255, 109, 153); overflow: hidden; transition: width 0.45s cubic-bezier(0.34, 1.45, 0.64, 1), height 0.45s cubic-bezier(0.34, 1.45, 0.64, 1), background-color 0.45s ease; }`,
  `.framer-CCPage .em-cc-secondary-btn:hover .em-cc-secondary-circle { width: 44px; height: 44px; background-color: rgb(17, 17, 17); }`,
  `.framer-CCPage .em-cc-arrow--primary { left: 50%; top: 50%; fill: #ffffff; }`,
  `.framer-CCPage .em-cc-arrow--secondary { left: -33.3333%; top: 133.3333%; fill: #ffffff; }`,
  `.framer-CCPage .em-cc-secondary-btn:hover .em-cc-arrow--primary { left: 127.2727%; top: -27.2727%; }`,
  `.framer-CCPage .em-cc-secondary-btn:hover .em-cc-arrow--secondary { left: 50%; top: 50%; }`,
  /* Hero visual */
  `.framer-CCPage .em-cc-hero-media { position: relative; width: 100%; max-width: 560px; justify-self: end; border-radius: 32px; overflow: hidden; aspect-ratio: 4 / 5; background: #f4f6fa; box-shadow: 0 24px 60px rgba(17, 24, 39, 0.1); }`,
  `.framer-CCPage .em-cc-hero-img { width: 100%; height: 100%; object-fit: cover; object-position: center 25%; display: block; }`,
  /* Section 2: Why Ella Started It */
  `.framer-CCPage .em-cc-story { max-width: 860px; margin: 0 auto; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 24px; padding: 16px 0; }`,
  `.framer-CCPage .em-cc-h2 { margin: 0; font-family: "Manrope", "Manrope Placeholder", sans-serif; font-size: clamp(32px, 3.6vw, 52px); font-weight: 800; letter-spacing: -0.035em; line-height: 1.08; color: rgb(17, 17, 17); }`,
  `.framer-CCPage .em-cc-body { margin: 0; font-family: "Manrope", "Manrope Placeholder", sans-serif; font-size: 16.5px; font-weight: 500; line-height: 1.72; letter-spacing: 0.01em; color: rgb(102, 102, 102); }`,
  /* Section 3: What We Talk About */
  `.framer-CCPage .em-cc-topics-section { background: #f4f6fa; border-radius: 32px; padding: 72px 56px; display: flex; flex-direction: column; gap: 48px; box-sizing: border-box; width: 100%; }`,
  `.framer-CCPage .em-cc-topics-header { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; }`,
  `.framer-CCPage .em-cc-topics-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px; width: 100%; }`,
  `.framer-CCPage .em-cc-topic-card { background: #ffffff; border-radius: 24px; padding: 36px 32px; border: 1px solid rgba(166, 173, 191, 0.18); box-shadow: 0 12px 32px rgba(17, 24, 39, 0.04); display: flex; flex-direction: column; align-items: flex-start; gap: 16px; transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease; }`,
  `.framer-CCPage .em-cc-topic-card:hover { transform: translateY(-4px); box-shadow: 0 20px 44px rgba(17, 24, 39, 0.08); }`,
  `.framer-CCPage .em-cc-topic-num { display: inline-flex; align-items: center; justify-content: center; height: 32px; padding: 0 12px; border-radius: 999px; background: rgba(255, 109, 153, 0.12); color: rgb(255, 109, 153); font-family: "Manrope", "Manrope Placeholder", sans-serif; font-size: 12px; font-weight: 800; letter-spacing: 0.06em; }`,
  `.framer-CCPage .em-cc-h3 { margin: 0; font-family: "Manrope", "Manrope Placeholder", sans-serif; font-size: 24px; font-weight: 800; letter-spacing: -0.025em; line-height: 1.2; color: rgb(17, 17, 17); }`,
  /* Section 4: The First Coffee Morning */
  `.framer-CCPage .em-cc-recap-section { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); align-items: center; gap: 64px; width: 100%; }`,
  `.framer-CCPage .em-cc-recap-media { position: relative; width: 100%; max-width: 480px; justify-self: center; border-radius: 28px; overflow: hidden; aspect-ratio: 4 / 5; background: #e8ecf4; box-shadow: 0 22px 54px rgba(17, 24, 39, 0.1); cursor: pointer; }`,
  `.framer-CCPage .em-cc-recap-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }`,
  `.framer-CCPage .em-cc-recap-media:hover .em-cc-recap-img { transform: scale(1.035); }`,
  `.framer-CCPage .em-cc-recap-play { position: absolute; left: 50%; top: 50%; width: 68px; height: 68px; transform: translate(-50%, -50%); border-radius: 999px; background: #ffffff; box-shadow: 0 12px 30px rgba(17, 17, 17, 0.24); display: flex; align-items: center; justify-content: center; transition: transform 0.3s cubic-bezier(0.34, 1.45, 0.64, 1), box-shadow 0.3s ease; pointer-events: none; }`,
  `.framer-CCPage .em-cc-recap-media:hover .em-cc-recap-play { transform: translate(-50%, -50%) scale(1.16); box-shadow: 0 16px 36px rgba(255, 109, 153, 0.34); }`,
  `.framer-CCPage .em-cc-recap-video { width: 100%; height: 100%; object-fit: cover; display: block; background: #000000; }`,
  `.framer-CCPage .em-cc-recap-close { position: absolute; top: 14px; right: 14px; z-index: 4; width: 32px; height: 32px; border-radius: 999px; border: none; background: rgba(17, 17, 17, 0.68); color: #ffffff; font-size: 13px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }`,
  `.framer-CCPage .em-cc-recap-copy { display: flex; flex-direction: column; align-items: flex-start; gap: 22px; max-width: 580px; }`,
  /* Section 5: Fancy the Next Coffee Morning? */
  `.framer-CCPage .em-cc-cta-banner { width: 100%; border-radius: 32px; padding: 76px 48px; box-sizing: border-box; background: radial-gradient(80% 120% at 50% 0%, #fff0f5 0%, #f4f6fa 100%); border: 1px solid rgba(255, 109, 153, 0.16); text-align: center; display: flex; flex-direction: column; align-items: center; gap: 22px; }`,
  `.framer-CCPage .em-cc-cta-body { max-width: 520px; }`,
  /* Tablet */
  `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-CCPage .em-cc-main { padding: 132px 32px 110px 32px; gap: 96px; } .framer-CCPage .em-cc-hero { gap: 40px; } .framer-CCPage .em-cc-topics-section { padding: 56px 32px; border-radius: 24px; } .framer-CCPage .em-cc-topics-grid { gap: 20px; } .framer-CCPage .em-cc-topic-card { padding: 28px 24px; } .framer-CCPage .em-cc-recap-section { gap: 40px; } .framer-CCPage .em-cc-cta-banner { border-radius: 24px; padding: 60px 32px; } }`,
  /* Mobile */
  `@media (max-width: 809.98px) { .framer-CCPage .em-cc-main { padding: 116px 16px 88px 16px; gap: 72px; } .framer-CCPage .em-cc-hero { grid-template-columns: minmax(0, 1fr); gap: 36px; } .framer-CCPage .em-cc-hero-media { justify-self: center; max-width: 100%; border-radius: 22px; } .framer-CCPage .em-cc-actions { width: 100%; } .framer-CCPage .em-cc-actions .em-coral-btn, .framer-CCPage .em-cc-actions .em-cc-secondary-btn { width: 100%; justify-content: space-between; } .framer-CCPage .em-cc-story { text-align: left; align-items: flex-start; } .framer-CCPage .em-cc-topics-section { padding: 40px 20px; border-radius: 20px; gap: 32px; } .framer-CCPage .em-cc-topics-header { text-align: left; align-items: flex-start; } .framer-CCPage .em-cc-topics-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; } .framer-CCPage .em-cc-topic-card { padding: 26px 22px; border-radius: 18px; } .framer-CCPage .em-cc-recap-section { grid-template-columns: minmax(0, 1fr); gap: 32px; } .framer-CCPage .em-cc-recap-media { order: 2; border-radius: 22px; } .framer-CCPage .em-cc-recap-copy { order: 1; } .framer-CCPage .em-cc-cta-banner { border-radius: 20px; padding: 44px 22px; } }`,
];

var PageComponent, FramerMetadata;
e((() => {
  initReact();
  initFramer();
  initMotion();

  const InlineHeadStyle = ({ value }) =>
    isSSR() ? null : jsx("style", { dangerouslySetInnerHTML: { __html: value }, "data-framer-html-style": "" });

  const BaseComponent = forwardRef(function CoffeeAndConvosPage(props, ref) {
    const fallbackRef = useRef(null);
    const rootRef = ref ?? fallbackRef;
    const layoutGroupId = useId();
    const [playingRecap, setPlayingRecap] = useState(false);
    const contactUrl = useEnquiryUrl();

    useInsertionEffect(() => {
      document.title = PAGE_TITLE;
      let descEl = document.querySelector('meta[name="description"]');
      if (descEl) {
        descEl.setAttribute("content", PAGE_DESC);
      } else {
        descEl = document.createElement("meta");
        descEl.setAttribute("name", "description");
        descEl.setAttribute("content", PAGE_DESC);
        document.head.appendChild(descEl);
      }
    }, []);

    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

    const { style, className, layoutId, variant, ...rest } = props;
    const [activeVariant] = useVariantState(variant, BREAKPOINTS, false);
    useComponentViewport({});

    return jsx(VariantContext.Provider, {
      value: { primaryVariantId: "hXZJfsjud", variantClassNames: VARIANT_CLASSES },
      children: jsxs(LayoutGroup, {
        id: layoutId ?? layoutGroupId,
        children: [
          jsx(InlineHeadStyle, { value: "html body { background: rgb(255, 255, 255); }" }),
          jsxs(motion.div, {
            ...rest,
            className: cx("framer-CCPage", "framer-cc-root", VARIANT_CLASSES[activeVariant], className),
            ref: rootRef,
            style: { ...style },
            children: [
              jsx("section", { className: "em-cc-bottom-shadow", "aria-hidden": "true" }),
              jsxs("div", {
                className: "em-cc-main",
                children: [
                  /* Section 1: Editorial Hero */
                  jsxs(motion.section, {
                    ...fadeUp,
                    className: "em-cc-hero",
                    children: [
                      jsxs("div", {
                        className: "em-cc-hero-copy",
                        children: [
                          jsx("p", { className: "em-cc-eyebrow", children: "THE PEACH HUT COMMUNITY" }),
                          jsxs("h1", {
                            className: "em-cc-h1",
                            children: ["Coffee & ", jsx("span", { className: "em-cc-accent", children: "Convos" })],
                          }),
                          jsx("p", {
                            className: "em-cc-lead",
                            children:
                              "Join Ella for a coffee morning where women can talk openly, get to know each other and build friendships beyond the gym.",
                          }),
                          jsxs("div", {
                            className: "em-cc-actions",
                            children: [
                              jsx(CoralButton, { label: "Get in Touch", href: contactUrl }),
                              jsx(SecondaryButton, { label: "Watch the Recap", href: RECAP_URL }),
                            ],
                          }),
                        ],
                      }),
                      jsx("div", {
                        className: "em-cc-hero-media",
                        children: jsx("img", {
                          src: "/images/coffee-convos-hero.jpg",
                          srcSet:
                            "/images/s512/coffee-convos-hero.jpg 410w, /images/s1024/coffee-convos-hero.jpg 819w, /images/coffee-convos-hero.jpg 1200w",
                          sizes: "(max-width: 809px) 92vw, (max-width: 1199px) 44vw, 540px",
                          alt: "Ella McCarthy, founder of The Peach Hut and host of Coffee & Convos",
                          className: "em-cc-hero-img",
                        }),
                      }),
                    ],
                  }),

                  /* Section 2: Why Ella Started It */
                  jsxs(motion.section, {
                    ...fadeUp,
                    className: "em-cc-story",
                    children: [
                      jsxs("h2", {
                        className: "em-cc-h2",
                        children: ["How ", jsx("span", { className: "em-cc-accent", children: "It Started" })],
                      }),
                      jsx("p", {
                        className: "em-cc-body",
                        children:
                          "Ella coaches women at The Peach Hut, her private training studio in Romford. She’d wanted for a long time to create a space where women could get to know each other outside their training sessions. Coffee & Convos was her way of getting everyone together and giving those conversations time to happen.",
                      }),
                    ],
                  }),

                  /* Section 3: What We Talk About */
                  jsxs(motion.section, {
                    ...fadeUp,
                    className: "em-cc-topics-section",
                    children: [
                      jsx("div", {
                        className: "em-cc-topics-header",
                        children: jsxs("h2", {
                          className: "em-cc-h2",
                          children: ["Topics of ", jsx("span", { className: "em-cc-accent", children: "Discussion" })],
                        }),
                      }),
                      jsxs("div", {
                        className: "em-cc-topics-grid",
                        children: [
                          jsxs("div", {
                            className: "em-cc-topic-card",
                            children: [
                              jsx("span", { className: "em-cc-topic-num", children: "01" }),
                              jsx("h3", { className: "em-cc-h3", children: "Life Lately" }),
                              jsx("p", {
                                className: "em-cc-body",
                                children:
                                  "A chance to talk about what’s going on in your life and hear how other women are finding theirs.",
                              }),
                            ],
                          }),
                          jsxs("div", {
                            className: "em-cc-topic-card",
                            children: [
                              jsx("span", { className: "em-cc-topic-num", children: "02" }),
                              jsx("h3", { className: "em-cc-h3", children: "The Hard Stuff" }),
                              jsx("p", {
                                className: "em-cc-body",
                                children:
                                  "Space to share what you’ve been finding difficult, listen to other women and support each other.",
                              }),
                            ],
                          }),
                          jsxs("div", {
                            className: "em-cc-topic-card",
                            children: [
                              jsx("span", { className: "em-cc-topic-num", children: "03" }),
                              jsx("h3", { className: "em-cc-h3", children: "The Small Wins" }),
                              jsx("p", {
                                className: "em-cc-body",
                                children:
                                  "Time to reflect on what’s changed, from keeping a promise to yourself to doing something you’ve been putting off.",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),

                  /* Section 4: The First Coffee Morning */
                  jsxs(motion.section, {
                    ...fadeUp,
                    className: "em-cc-recap-section",
                    children: [
                      playingRecap
                        ? jsxs("div", {
                            className: "em-cc-recap-media",
                            children: [
                              jsx("video", {
                                src: "/assets/socials/DgFwFrxOqXg.mp4",
                                poster: "/images/coffee-convos-recap.jpg",
                                autoPlay: true,
                                controls: true,
                                playsInline: true,
                                className: "em-cc-recap-video",
                              }),
                              jsx("button", {
                                type: "button",
                                className: "em-cc-recap-close",
                                onClick: () => setPlayingRecap(false),
                                "aria-label": "Close recap video",
                                children: "✕",
                              }),
                            ],
                          })
                        : jsxs("div", {
                            className: "em-cc-recap-media",
                            role: "button",
                            tabIndex: 0,
                            "aria-label": "Play the first Coffee & Convos recap video",
                            onClick: () => setPlayingRecap(true),
                            onKeyDown: (ev) => {
                              if (ev.key === "Enter" || ev.key === " ") {
                                ev.preventDefault();
                                setPlayingRecap(true);
                              }
                            },
                            children: [
                              jsx("img", {
                                src: "/images/coffee-convos-recap.jpg",
                                srcSet:
                                  "/images/s512/coffee-convos-recap.jpg 410w, /images/s1024/coffee-convos-recap.jpg 819w, /images/coffee-convos-recap.jpg 1080w",
                                sizes: "(max-width: 809px) 92vw, (max-width: 1199px) 42vw, 480px",
                                alt: "Coffee & Convos tabletop banner and reflection worksheets at the first coffee morning",
                                loading: "lazy",
                                className: "em-cc-recap-img",
                              }),
                              jsx("div", {
                                className: "em-cc-recap-play",
                                "aria-hidden": "true",
                                children: jsx("svg", {
                                  width: 24,
                                  height: 24,
                                  viewBox: "0 0 24 24",
                                  fill: "rgb(255, 109, 153)",
                                  style: { marginLeft: "2px" },
                                  children: jsx("path", { d: "M8 5.5v13l11-6.5-11-6.5z" }),
                                }),
                              }),
                            ],
                          }),
                      jsxs("div", {
                        className: "em-cc-recap-copy",
                        children: [
                          jsxs("h2", {
                            className: "em-cc-h2",
                            children: [
                              "The First ",
                              jsx("span", { className: "em-cc-accent", children: "Coffee Morning" }),
                            ],
                          }),
                          jsx("p", {
                            className: "em-cc-body",
                            children:
                              "The first Coffee & Convos brought women from The Peach Hut community together over coffee. The group shared experiences, supported one another and made new connections, with some already making plans to meet up again.",
                          }),
                          jsx("p", {
                            className: "em-cc-body",
                            children:
                              "At future coffee mornings, expect a friendly welcome, relaxed conversation and plenty of time to get to know other women outside the gym.",
                          }),
                          jsx("div", {
                            style: { paddingTop: "6px" },
                            children: jsx(SecondaryButton, { label: "Watch the Recap", href: RECAP_URL }),
                          }),
                        ],
                      }),
                    ],
                  }),

                  /* Section 5: Fancy the Next Coffee Morning? */
                  jsxs(motion.section, {
                    ...fadeUp,
                    className: "em-cc-cta-banner",
                    children: [
                      jsxs("h2", {
                        className: "em-cc-h2",
                        children: [
                          "Fancy the Next ",
                          jsx("span", { className: "em-cc-accent", children: "Coffee Morning?" }),
                        ],
                      }),
                      jsx("p", {
                        className: "em-cc-body em-cc-cta-body",
                        children:
                          "Get in touch with Ella to ask about the next Coffee & Convos and how to come along.",
                      }),
                      jsx("div", {
                        style: { paddingTop: "6px" },
                        children: jsx(CoralButton, { label: "Get in Touch", href: contactUrl }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  });

  PageComponent = withCSS(BaseComponent, CC_STYLES, "framer-CCPage");
  PageComponent.displayName = "CoffeeAndConvos";
  PageComponent.defaultProps = { height: 2600, width: 1200 };
  addFonts(PageComponent, [{ explicitInter: true, fonts: [] }], { supportsExplicitInterCodegen: true });

  FramerMetadata = {
    exports: {
      default: {
        type: "reactComponent",
        name: "FramerCoffeeConvos",
        slots: [],
        annotations: {
          framerContractVersion: "1",
          framerComponentViewportWidth: "true",
          framerAcceptsLayoutTemplate: "true",
        },
      },
      __FramerMetadata__: { type: "variable" },
    },
  };
}))();

export { FramerMetadata as __FramerMetadata__, PageComponent as default };

