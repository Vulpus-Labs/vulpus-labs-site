// Download sources. Which site sent the visitor, as a host name, goes on the
// download links as ?from=<host> so the download log can count it (see
// downloads.md in the codepoetics-host notes). Nothing is stored: to survive
// browsing within the site, the value also goes on the page's links to other
// pages here, and the address bar is put back without it so a copied link
// doesn't carry it on.
//
// The source is the landing page's ?from= (also usable by hand, as in
// https://vulpuslabs.com/products/curvaceous/?from=kvr), or else the host of
// an outside referrer.
(function () {
  var SELF = /(^|\.)vulpuslabs\.com$/;
  var DOWNLOADS = "downloads.vulpuslabs.com";

  function clean(s) {
    s = String(s || "").toLowerCase().replace(/^www\./, "");
    return /^[a-z0-9.-]{1,64}$/.test(s) ? s : "";
  }

  var params = new URLSearchParams(location.search);
  var from = clean(params.get("from"));
  if (!from && document.referrer) {
    try {
      var host = new URL(document.referrer).hostname;
      if (!SELF.test(host)) from = clean(host);
    } catch (e) {}
  }

  if (params.has("from")) {
    params.delete("from");
    var q = params.toString();
    history.replaceState(history.state, "", location.pathname + (q ? "?" + q : "") + location.hash);
  }
  if (!from) return;

  function tag() {
    var links = document.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var a = links[i], u;
      try { u = new URL(a.href); } catch (e) { continue; }
      if (u.hostname !== DOWNLOADS) {
        if (u.origin !== location.origin) continue;
        // A link within this page would reload it with the query added.
        if (u.pathname === location.pathname && u.search === "" && u.hash) continue;
      }
      u.searchParams.set("from", from);
      a.href = u.href;
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tag);
  else tag();
})();

// The nav's Plug-Ins panel closes on Escape, a click elsewhere, or when
// keyboard focus leaves it.
(function () {
  function init() {
    var nav = document.querySelector(".nav-plugins");
    if (!nav) return;
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) nav.open = false;
    });
    nav.addEventListener("focusout", function (e) {
      if (e.relatedTarget && !nav.contains(e.relatedTarget)) nav.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !nav.open) return;
      nav.open = false;
      nav.querySelector("summary").focus();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
