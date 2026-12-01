import { safeFetch } from "./net.js";
import { assertPublicUrl } from "./safety.js";

/*
 * Can a site be shown inside Dixon Watch (in an iframe)? A browser refusing to frame a page
 * just shows a blank box and doesn't tell the page why, so the site's own rules are read here:
 * X-Frame-Options and the frame-ancestors part of Content-Security-Policy. The answer is cached
 * per site for an hour.
 */
const CACHE_MS = 60 * 60 * 1000;
const cache = new Map();

export async function checkFrame(rawUrl, viewerOrigin) {
  const url = (await assertPublicUrl(rawUrl)).href;
  const key = `${url} ${viewerOrigin}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.result;

  let result;
  try {
    const res = await safeFetch(url, { headers: { Accept: "text/html" }, timeoutMs: 8_000 });
    res.body?.cancel().catch(() => {});
    const reason = refusal(res.headers, viewerOrigin);
    result = { embeddable: res.ok && !reason, reason: res.ok ? reason : `the site answered ${res.status}` };
  } catch {
    result = { embeddable: false, reason: "the site couldn't be reached" };
  }
  if (cache.size > 500) cache.clear();
  cache.set(key, { at: Date.now(), result });
  return result;
}

/** Why the site refuses to be framed by viewerOrigin, or null when it allows it. */
function refusal(headers, viewerOrigin) {
  const csp = headers.get("content-security-policy") || "";
  const ancestors = csp
    .split(";")
    .map((d) => d.trim().split(/\s+/))
    .find(([name]) => name?.toLowerCase() === "frame-ancestors");
  // frame-ancestors wins over X-Frame-Options when both are set.
  if (ancestors) {
    const allowed = ancestors.slice(1).map((s) => s.replace(/^'|'$/g, "").toLowerCase());
    if (allowed.includes("*") || allowed.some((a) => matchesOrigin(a, viewerOrigin))) return null;
    return "it only allows being shown on its own pages";
  }
  const xfo = (headers.get("x-frame-options") || "").toLowerCase();
  if (/deny|sameorigin|allow-from/.test(xfo)) return "it doesn't allow being shown inside other sites";
  return null;
}

// A frame-ancestors source like "https://example.com", "https://*.example.com" or "example.com".
function matchesOrigin(source, origin) {
  if (!origin || ["none", "self"].includes(source)) return false;
  let host;
  try {
    host = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  const pattern = source.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  if (pattern.startsWith("*.")) return host.endsWith(pattern.slice(1));
  return host === pattern;
}
