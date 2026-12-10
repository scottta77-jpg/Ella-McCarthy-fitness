import { F as useEffect, L as useState } from "./react.C9ZRtJmI.mjs?v=38";

export const DESKTOP_ENQUIRY_URL = "https://www.instagram.com/ellouisept/";
export const MOBILE_ENQUIRY_URL = "https://ig.me/m/ellouisept";

const MOBILE_QUERIES = ["(max-width: 809.98px)", "(pointer: coarse) and (hover: none)"];

// Used only by enquiry controls; social profile and Reel links keep their URLs.
export function getEnquiryUrl() {
  if (typeof window === "undefined") return DESKTOP_ENQUIRY_URL;
  if (MOBILE_QUERIES.some((query) => window.matchMedia?.(query).matches)) {
    return MOBILE_ENQUIRY_URL;
  }
  if (typeof navigator !== "undefined" && (
    navigator.userAgentData?.mobile ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ||
    /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || "")
  )) return MOBILE_ENQUIRY_URL;
  return DESKTOP_ENQUIRY_URL;
}

export function useEnquiryUrl() {
  const [url, setUrl] = useState(getEnquiryUrl);
  useEffect(() => {
    const update = () => setUrl(getEnquiryUrl());
    const queries = MOBILE_QUERIES.map((query) => window.matchMedia?.(query));
    update();
    queries.forEach((query) => query?.addEventListener?.("change", update));
    return () => queries.forEach((query) => query?.removeEventListener?.("change", update));
  }, []);
  return url;
}
