/* Computer keys, made by build_web.py from pc-bible/server.py - change them there */
(function(){
  var st=document.createElement('style');st.textContent='*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}';document.head.appendChild(st);
  window.addEventListener('pagehide',function(){try{window.unslide&&unslide();window.flushSave&&window.flushSave()}catch(e){}});
  var dir=0,held='',last=0;   // W / S = move up / down smoothly while held; no key changes chapters (Ben 12-30: not A / D, not left / right)
  var SLOW=15,rest=0;   // reading window open = really slow, so Ben can read while holding the key (px a second at letter size 20)
  function roll(n){
    if(!dir){rest=0;return}
    var w=document.getElementById('focus').classList.contains('on'),t=Math.min(50,n-last);last=n;
    rest+=dir*t*(w?SLOW*(S.fs||20)/20/1000:.9);
    var go=w?Math.trunc(rest):rest;   // whole dots only, tiny steps would get lost
    if(go){if(!w||!slide(go))document.getElementById('main').scrollBy(0,go);rest-=go}
    requestAnimationFrame(roll)}
  // page can't go lower: the reading window itself moves down (winSlide in index.html); mouse wheel / touchpad too
  function slide(n){return winSlide(n)}
  // the mouse arrow disappears while reading (wheel, keys, auto-scroll) and comes back when the mouse is really moved
  var cs=document.createElement('style');cs.textContent='html.nocur,html.nocur *{cursor:none!important}';document.head.appendChild(cs);
  var mx=-1,my=-1,mt=0;
  function noCur(){document.documentElement.classList.add('nocur')}
  function realMove(e){if(e.type==='mousemove'&&Math.abs(e.screenX-mx)+Math.abs(e.screenY-my)<3)return;mx=e.screenX;my=e.screenY;mt=Date.now();document.documentElement.classList.remove('nocur')}
  window.addEventListener('mousemove',realMove,true);window.addEventListener('mousedown',realMove,true);
  window.addEventListener('wheel',function(e){if(!e.ctrlKey&&document.getElementById('vRead').classList.contains('on'))noCur()},{passive:true,capture:true});
  document.addEventListener('scroll',function(){try{if(asOn&&Date.now()-mt>1500)noCur()}catch(e){}},true);
  window.addEventListener('wheel',function(e){if(e.ctrlKey||!window.winSlide||!e.target.closest||e.target.closest('#welcome,#sheet'))return;if(winSlide(e.deltaY*(e.deltaMode===1?33:1)))e.preventDefault()},{passive:false});
  function go(d,k){noCur();var on=dir;dir=d;held=k;if(!on){last=performance.now()-16;requestAnimationFrame(roll)}}
  window.addEventListener('keyup',function(e){if(e.code===held)dir=0});
  window.addEventListener('blur',function(){dir=0});
  window.addEventListener('keydown',function(e){
    if(document.getElementById('welcome')||e.ctrlKey||e.altKey||e.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
    var m=document.getElementById('main'),p=m.clientHeight*.88,d={PageDown:p,PageUp:-p}[e.key],k={ArrowUp:'KeyW',ArrowDown:'KeyS'}[e.code]||e.code;   // up / down = the same as W / S; left / right do nothing on purpose (Ben 12-27: too easy to misclick)
    if(k==='KeyW'||k==='KeyS'){e.preventDefault();go(k==='KeyS'?1:-1,e.code);return}   // e.code = works with the Russian keyboard too
    if(e.code==='Space'){   // space bar = play / pause
      var f=document.getElementById('asFab'),on=document.getElementById('asBar').classList.contains('on');
      if(on||f.offsetWidth){e.preventDefault();if(document.activeElement)document.activeElement.blur();if(!e.repeat)(on?document.getElementById('asStop'):f).click()}
      return}
    if(e.key==='Enter'&&document.getElementById('focus').classList.contains('on')){   // Enter = close the reading window
      e.preventDefault();if(document.activeElement)document.activeElement.blur();document.getElementById('focusClose').click();return}
    if(e.key==='Escape'){window.handleBack&&window.handleBack();return}
    if(d){e.preventDefault();noCur();m.scrollBy(0,d)}
  });
})();
