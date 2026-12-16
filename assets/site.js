(function () {
  var config = window.EASY_PEACE || {};
  document.querySelectorAll("[data-store]").forEach(function (link) {
    if (/^https:\/\/apps\.apple\.com\//.test(config.appStoreURL || "")) { link.href = config.appStoreURL; link.hidden = false; }
  });
})();
