(function () {
  "use strict";
  if (!("IntersectionObserver" in window) || !("MutationObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var SELECTOR = [
    ".scenario-card",
    ".detail-panel",
    ".choice-card",
    ".library-card",
    ".asset-card",
    ".tool-card",
    ".flow-node",
    ".detail-figure",
    ".scenario-group",
    ".accelerator-card"
  ].join(",");

  document.documentElement.classList.add("motion-ready");

  var observer = new IntersectionObserver(function (entries) {
    var batch = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.style.setProperty("--ee-delay", Math.min(batch * 70, 420) + "ms");
      el.classList.add("ee-in");
      batch += 1;
      observer.unobserve(el);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

  function watch(root) {
    var nodes = (root.matches && root.matches(SELECTOR)) ? [root] : [];
    if (root.querySelectorAll) nodes = nodes.concat(Array.prototype.slice.call(root.querySelectorAll(SELECTOR)));
    nodes.forEach(function (el) {
      if (el.dataset.eeSeen || el.hidden) return;
      el.dataset.eeSeen = "1";
      el.classList.add("ee-reveal");
      observer.observe(el);
    });
  }

  document.addEventListener("animationend", function (e) {
    var el = e.target;
    if (el.classList && el.classList.contains("ee-in")) {
      el.classList.remove("ee-reveal", "ee-in");
      el.style.removeProperty("--ee-delay");
    }
  });

  function start() {
    watch(document.body);
    new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) watch(n); });
        if (m.type === "attributes" && m.target.nodeType === 1 && !m.target.hidden) watch(m.target);
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    // safety net: anything still hidden after 2.5 s is shown
    setTimeout(function () {
      document.querySelectorAll(".ee-reveal:not(.ee-in)").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add("ee-in");
      });
    }, 2500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
