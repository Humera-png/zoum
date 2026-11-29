// Conversion events for Google Analytics, sent through Google Tag Manager
// (GTM-WG57JGF4). Each call pushes { event, ...params } to the dataLayer; a
// GA4 Event tag in GTM forwards it to Analytics. Never pass names, emails or
// phone numbers here: Google's terms forbid personal data in Analytics.

type Params = Record<string, string | number | boolean | object | undefined>;

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  // Clear ecommerce from the previous event so GA4 doesn't reuse old items.
  if ("ecommerce" in params) w.dataLayer.push({ ecommerce: null });
  w.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

// Counts clicks on any WhatsApp, phone or email link anywhere on the site,
// so new buttons are tracked without extra code.
export function installContactClickTracking() {
  if (typeof document === "undefined") return () => {};
  const onClick = (e: MouseEvent) => {
    const target = e.target as Element | null;
    const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!link) return;
    const href = link.getAttribute("href") ?? "";
    const where = link.getAttribute("aria-label") || link.textContent?.trim().slice(0, 60) || "";
    if (/wa\.me|whatsapp\.com/i.test(href)) {
      track("whatsapp_click", { link_text: where });
    } else if (href.startsWith("tel:")) {
      track("phone_click", { link_text: where });
    } else if (href.startsWith("mailto:")) {
      track("email_click", { link_text: where });
    }
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
