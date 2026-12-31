/* Hispanic Society of Kamloops, GA4 key event tracking (G-EWE1KREBM2). */
(function () {
  if (typeof window.gtag !== "function") return;
  function send(name, params) {
    try { window.gtag("event", name, Object.assign({ page_path: location.pathname, transport_type: "beacon" }, params)); } catch (e) {}
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var url = a.href || href;
    var low = url.toLowerCase();
    if (a.closest(".sticky-cta")) { send("sticky_donate_click", { link_url: url }); return; }
    if (a.closest(".lang-toggle")) {
      var to = a.getAttribute("lang") || (/\/es\//.test(a.pathname + "/") ? "es" : "en");
      send("language_switch", { language: to, link_url: url });
      return;
    }
    if (low.indexOf("mailto:") === 0) { send("contact_email_click", { link_url: url.split("?")[0] }); return; }
    if (low.indexOf("zeffy.com") !== -1) {
      var text = (a.textContent || "").toLowerCase();
      var cat = /donation-form|donate/.test(low) ? "donate"
        : /sponsor/.test(low) ? "sponsor"
        : /shop|tienda/.test(low + " " + text) ? "shop"
        : "event_tickets";
      send("zeffy_click", { zeffy_category: cat, link_url: url });
      return;
    }
    if (/facebook\.com/.test(low)) { send("social_click", { platform: "facebook", link_url: url }); return; }
    if (/instagram\.com/.test(low)) { send("social_click", { platform: "instagram", link_url: url }); return; }
    if (low.indexOf("calendar.google.com") !== -1) { send("calendar_add", { link_url: url }); return; }
    var path = low.split("#")[0].split("?")[0];
    if (/\.pdf$/.test(path)) { send("pdf_download", { file_name: path.split("/").pop(), link_url: url }); return; }
  }, { passive: true });
  document.addEventListener("submit", function (ev) {
    var f = ev.target;
    if (!f || f.tagName !== "FORM" || ev.defaultPrevented) return;
    var kind = f.getAttribute("data-form-kind") || f.getAttribute("name") || f.id || "form";
    send("form_submit", { form_id: f.id || kind, form_name: kind });
  });
})();
