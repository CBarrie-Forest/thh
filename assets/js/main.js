/* Taiao Huru Huri – tiny site script (no dependencies except PhotoSwipe on gallery pages) */
(function () {
  document.documentElement.classList.add('js');

  // Mobile navigation toggle
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { btn.click(); btn.focus(); }
    });
  }

  // PhotoSwipe lightbox: any container with class "pswp-gallery" containing <a href="big.jpg"><img></a>
  // Image dimensions are read from the loaded thumbnail, so you never have to type width/height.
  if (window.PhotoSwipeLightbox && window.PhotoSwipe) {
    document.querySelectorAll('.pswp-gallery').forEach(function (g) {
      var lb = new window.PhotoSwipeLightbox({
        gallery: g,
        children: 'a',
        pswpModule: window.PhotoSwipe,
        bgOpacity: 0.92
      });
      lb.addFilter('itemData', function (data) {
        var img = data.element && data.element.querySelector('img');
        if (img && img.naturalWidth) { data.width = img.naturalWidth; data.height = img.naturalHeight; }
        if (!data.width || !data.height) { data.width = 1200; data.height = 800; }
        return data;
      });
      lb.init();
    });
  }
})();
