/* Web version (church page): works without internet, keeps the screen on during auto-scroll. Nothing is sent anywhere:
   reading + highlights stay in this browser only (localStorage), no link to Ben's server or GitHub. */
(function () {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.getElementById('asBar'), lock = null, on = false;
    function set() {
      var now = bar.classList.contains('on'); if (now === on) return; on = now;
      try {
        if (on) navigator.wakeLock.request('screen').then(function (w) { if (on) lock = w; else w.release(); }, function () {});
        else if (lock) { lock.release(); lock = null; }
      } catch (e) {}
    }
    new MutationObserver(set).observe(bar, { attributes: true, attributeFilter: ['class'] });
  });
})();
