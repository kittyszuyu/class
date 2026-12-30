/* 版面跟著螢幕大小自動縮放：寬螢幕整頁等比例縮放塞滿畫面；窄螢幕（手機、平板直放）改成上下排列可捲動 */
(function(){
  var me = document.currentScript;
  var BASE = 1600;                                   // 設計寬度
  var MIN = +(me && me.dataset.min) || 1001;         // 比這個窄就不縮放，改用一般排列
  var w = document.querySelector('.wrap'); if(!w) return;
  var css = document.createElement('style');
  css.textContent =
    '.wrap{container-type:inline-size}' +
    'html.fit,html.fit body{overflow:hidden;height:100%}' +
    'html.fit .wrap{position:absolute;top:0;left:0;margin:0;max-width:none;transform-origin:0 0}';
  document.head.appendChild(css);
  var busy = false;
  function apply(){
    if(busy) return; busy = true;
    var vw = window.innerWidth, vh = window.innerHeight, root = document.documentElement;
    if(vw < MIN || vh < 420){
      root.classList.remove('fit');
      w.style.width = w.style.minHeight = w.style.transform = w.style.left = w.style.top = '';
      busy = false; return;
    }
    root.classList.add('fit');
    var s = vw / BASE;
    w.style.width = BASE + 'px';
    w.style.minHeight = (vh / s) + 'px';
    var h = w.offsetHeight;                          // 內容實際高度（未縮放）
    if(h * s > vh + 1){ s = vh / h; w.style.minHeight = h + 'px'; }
    w.style.transform = 'scale(' + s + ')';
    w.style.left = Math.max(0, (vw - BASE * s) / 2) + 'px';
    busy = false;
  }
  var t = 0;
  function later(){ cancelAnimationFrame(t); t = requestAnimationFrame(apply); }
  window.addEventListener('resize', later);
  if(window.ResizeObserver){
    var last = '';
    new ResizeObserver(function(){
      var k = w.scrollHeight + 'x' + window.innerWidth + 'x' + window.innerHeight;
      if(k !== last){ last = k; later(); }
    }).observe(w);
  }
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  apply();
})();
