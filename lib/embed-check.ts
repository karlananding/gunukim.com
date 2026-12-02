import "server-only";

/**
 * Server-side check of whether a URL allows being framed by gunukim.com.
 * Cross-origin iframes can't be inspected from the browser (a blocked frame
 * still fires `load`), so we read X-Frame-Options / CSP frame-ancestors here.
 * Revalidated daily; on network failure we optimistically allow embedding and
 * let the client-side timeout fall back to the UI preview.
 */
export async function isEmbeddable(url: string): Promise<boolean> {
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(5_000),
    });
    const xfo = res.headers.get("x-frame-options")?.toLowerCase() ?? "";
    if (xfo.includes("deny") || xfo.includes("sameorigin")) return false;

    const csp = res.headers.get("content-security-policy")?.toLowerCase() ?? "";
    const fa = csp.split(";").map((d) => d.trim()).find((d) => d.startsWith("frame-ancestors"));
    if (fa) {
      const sources = fa.split(/\s+/).slice(1);
      const allowed = sources.some(
        (s) => s === "*" || s.includes("gunukim.com") || s === "https:",
      );
      if (!allowed) return false;
    }
    return true;
  } catch {
    return true;
  }
}
