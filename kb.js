/* Russian keyboard on the screen: opens when the search box is pressed; the keyboard button next to it opens / closes it (web version only) */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var inp = document.getElementById('sIn'), nav = document.getElementById('tabs'), kb = document.createElement('div'), st = document.createElement('style'), rep = 0;
    st.textContent = '#ruKb{display:none;flex:none;background:var(--card2);border-top:1px solid var(--line);padding:6px 4px;touch-action:none;-webkit-user-select:none;user-select:none}' +
      '#ruKb.on{display:block}#ruKb .r{display:flex;gap:4px;max-width:760px;margin:0 auto 5px}#ruKb .r:last-child{margin-bottom:0}' +
      '#ruKb button{flex:1 1 0;min-width:0;height:44px;border-radius:8px;background:var(--card);color:var(--text);border:1px solid var(--line);font:20px var(--sans);display:flex;align-items:center;justify-content:center}' +
      '#ruKb button:active{background:var(--accent);color:#1a1408}#ruKb .w{flex-grow:1.7}#ruKb .sp{flex-grow:5}#ruKb .go{background:var(--accent);color:#1a1408}' +
      '#ruKb svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}' +
      '#kbBtn{display:flex;align-items:center;justify-content:center}#kbBtn.on{background:var(--accent);color:#1a1408}#kbBtn svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      '@media (max-width:480px){#ruKb .r{gap:3px}#ruKb button{font-size:18px;border-radius:6px}}@media (max-height:560px){#ruKb button{height:32px}}';
    document.head.appendChild(st);
    var b = function (k, cls, label, ico) { return '<button type="button" tabindex="-1" data-k="' + k + '" class="' + cls + '" aria-label="' + label + '">' + (ico ? '<svg viewBox="0 0 24 24"><path d="' + ico + '"/></svg>' : k === ' ' ? '' : k) + '</button>'; };
    var row = function (s) { return s.split('').map(function (c) { return b(c, '', c); }).join(''); };
    kb.id = 'ruKb';
    kb.innerHTML = '<div class="r">' + row('1234567890:') + '</div><div class="r">' + row('йцукенгшщзхъ') + '</div><div class="r">' + row('фывапролджэ') + '</div>' +
      '<div class="r">' + row('ёячсмитьбю') + b('del', 'w', 'Стереть', 'M21 5H9l-6 7 6 7h12zM12 9l6 6M18 9l-6 6') + '</div>' +
      '<div class="r">' + b(' ', 'sp', 'Пробел') + b('go', 'w go', 'Найти', 'M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0M16.5 16.5L21 21') + '</div>';
    nav.parentNode.insertBefore(kb, nav);
    var btn = document.createElement('button');
    btn.id = 'kbBtn'; btn.type = 'button'; btn.setAttribute('aria-label', 'Клавиатура');
    btn.innerHTML = '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 16h8"/></svg>';
    inp.parentNode.appendChild(btn);
    function open(on) { kb.classList.toggle('on', on); btn.classList.toggle('on', on); btn.setAttribute('aria-expanded', on); }
    open(false);
    inp.setAttribute('inputmode', 'none');   // phones: only this keyboard, not two on top of each other

    function put(t) {
      var a = inp.selectionStart, z = inp.selectionEnd;
      if (t === 'del') { if (a === z) { if (!a) return; a--; } t = ''; }
      inp.setRangeText(t, a, z, 'end'); inp.scrollLeft = inp.scrollWidth;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    }
    function stop() { clearTimeout(rep); clearInterval(rep); rep = 0; }
    inp.addEventListener('click', function () { open(true); });
    inp.addEventListener('blur', function () { stop(); open(false); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Escape') inp.blur(); });
    btn.addEventListener('mousedown', function (e) { e.preventDefault(); });
    btn.addEventListener('click', function () { var on = !kb.classList.contains('on'); if (on) inp.focus(); open(on); });
    kb.addEventListener('mousedown', function (e) { e.preventDefault(); });   // the search box keeps the cursor
    kb.addEventListener('pointerdown', function (e) {
      e.preventDefault(); stop();
      var x = e.target.closest('button'), k = x && x.dataset.k; if (!k || e.button) return;
      if (k === 'go') return;
      put(k);
      if (k === 'del') rep = setTimeout(function () { rep = setInterval(put, 70, 'del'); }, 400);   // hold = keeps erasing
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { kb.addEventListener(n, stop); });
    kb.addEventListener('click', function (e) {   // closes the keyboard, so only after the finger is up
      var x = e.target.closest('button'), k = x && x.dataset.k;
      if (k === 'go') inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    });
  });
})();
