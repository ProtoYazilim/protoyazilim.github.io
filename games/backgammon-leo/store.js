// Shows each platform's store link once config.js has its URL; until then the
// matching [data-store-soon] element stays visible.
(function () {
  var config = window.INVITE_CONFIG || {};
  var urls = { ios: config.iosStoreUrl, android: config.androidStoreUrl };
  Object.keys(urls).forEach(function (platform) {
    var url = urls[platform];
    document
      .querySelectorAll('[data-store="' + platform + '"]')
      .forEach(function (link) {
        if (url) link.href = url;
        link.hidden = !url;
      });
    document
      .querySelectorAll('[data-store-soon="' + platform + '"]')
      .forEach(function (el) {
        el.hidden = !!url;
      });
  });
})();
