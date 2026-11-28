// Fixed, keyless public APIs that Shield may call (PLAN step 4): DNS-over-HTTPS from Google and
// Cloudflare, the HSTS preload list, and Mozilla's Observatory. These are not the audited site,
// so they do not need safeFetch, but rooms may not call any other host: the ESLint rule for
// src/lib/rooms forbids global fetch, and this allow-list is the only way out. Best effort with
// short timeouts; a failure is "untested", never a run failure.

const PUBLIC_API_HOSTS = new Set(["dns.google", "cloudflare-dns.com", "hstspreload.org", "observatory-api.mdn.mozilla.net"]);

export type PublicJson = { ok: true; status: number; data: unknown } | { ok: false; detail: string };

export async function fetchPublicJson(
  url: string,
  opts: { method?: "GET" | "POST"; signal?: AbortSignal; timeoutMs?: number } = {},
): Promise<PublicJson> {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return { ok: false, detail: "invalid URL" };
  }
  if (u.protocol !== "https:" || !PUBLIC_API_HOSTS.has(u.hostname)) return { ok: false, detail: "host not on the public API allow-list" };
  const signals = [AbortSignal.timeout(opts.timeoutMs ?? 6_000), ...(opts.signal ? [opts.signal] : [])];
  try {
    const res = await fetch(u, {
      method: opts.method ?? "GET",
      headers: { accept: "application/dns-json, application/json" },
      signal: AbortSignal.any(signals),
    });
    const data: unknown = await res.json().catch(() => null);
    return { ok: true, status: res.status, data };
  } catch {
    return { ok: false, detail: "the service did not answer in time" };
  }
}
