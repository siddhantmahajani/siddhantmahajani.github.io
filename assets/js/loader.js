;(function () {
  var overlay = document.getElementById('overlay');
  var progEl  = document.getElementById('ds-progress');
  if (!overlay) return;

  var BAR_W = 240;
  function setProgress(p) {
    if (progEl) progEl.style.width = (Math.min(p, 1) * BAR_W) + 'px';
  }

  function dismiss() {
    setProgress(1);
    setTimeout(function () {
      overlay.classList.add('loader-exit');
      setTimeout(function () { document.documentElement.classList.add('page-ready'); }, 100);
      setTimeout(function () { overlay.style.display = 'none'; }, 600);
    }, 100);
  }

  var imgs = Array.from(document.images).filter(function (img) { return !img.complete; });

  if (!imgs.length) {
    setTimeout(dismiss, 200);
    return;
  }

  var total = imgs.length, loaded = 0;
  imgs.forEach(function (img) {
    function onLoad() {
      loaded++;
      setProgress(loaded / total);
      if (loaded >= total) setTimeout(dismiss, 100);
    }
    img.addEventListener('load', onLoad);
    img.addEventListener('error', onLoad);
  });
})();
