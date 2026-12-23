(() => {
  "use strict";
  const id = document.currentScript.dataset.measurementId;
  if (!/^G-[A-Z0-9]+$/.test(id)) return;
  const key = "site-analytics-consent-v1";
  const banner = document.getElementById("analytics-consent");
  let active = false;
  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const store = value => { choice = value; try { localStorage.setItem(key, value); } catch (_) {} };
  const cleanUrl = value => { try { const u = new URL(value); return u.origin + u.pathname; } catch (_) { return ""; } };
  function start() {
    if (active || location.pathname.startsWith("/admin/")) return;
    active = true;
    window["ga-disable-" + id] = false;
    window.dataLayer = window.dataLayer || [];
    const gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag = gtag;
    gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("consent", "update", { analytics_storage: "granted" });
    gtag("js", new Date());
    gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false, page_location: cleanUrl(location.href), page_referrer: cleanUrl(document.referrer), cookie_expires: 15552000 });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  function decline() {
    store("denied");
    window["ga-disable-" + id] = true;
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (name === "_ga" || name.startsWith("_ga_")) {
        document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax";
        document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + location.hostname + "; Secure; SameSite=Lax";
      }
    }
    banner.hidden = true;
    if (active) location.reload();
  }
  document.getElementById("analytics-accept").addEventListener("click", () => { store("granted"); banner.hidden = true; start(); });
  document.getElementById("analytics-decline").addEventListener("click", decline);
  document.getElementById("analytics-settings")?.addEventListener("click", () => { banner.hidden = false; document.getElementById("analytics-decline").focus(); });
  if (choice === "granted") start();
  else if (choice !== "denied" && !location.pathname.startsWith("/admin/")) banner.hidden = false;
})();
