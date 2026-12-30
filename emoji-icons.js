/* 丁丁老師班級工具：把表情符號換成同風格的手繪小圖示 */
(function(){
  var S = 'stroke="#5a4636" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  var T = 'stroke="#5a4636" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  var I = {
    pencil: '<path d="M12 52l4-14 30-30 10 10-30 30z" fill="#ffd166" '+S+'/><path d="M12 52l14-4-10-10z" fill="#fff2c9" '+S+'/><line x1="40" y1="14" x2="50" y2="24" '+S+'/>',
    full: '<rect x="8" y="8" width="48" height="48" rx="10" fill="#e1f1ff" '+S+'/><path d="M18 28V18h10M46 28V18H36M18 36v10h10M46 36v10H36" fill="none" '+S+'/>',
    right: '<path d="M8 24h24V12l24 20-24 20V40H8z" fill="#7fd8be" '+S+'/>',
    left: '<path d="M56 24H32V12L8 32l24 20V40h24z" fill="#7fd8be" '+S+'/>',
    up: '<path d="M24 56V32H12L32 8l20 24H40v24z" fill="#ffd166" '+S+'/>',
    close: '<circle cx="32" cy="32" r="24" fill="#ffb3a8" '+S+'/><path d="M23 23l18 18M41 23L23 41" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    plus: '<circle cx="32" cy="32" r="24" fill="#7fd8be" '+S+'/><path d="M32 20v24M20 32h24" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    minus: '<circle cx="32" cy="32" r="24" fill="#8ecbff" '+S+'/><path d="M20 32h24" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    check: '<circle cx="32" cy="32" r="24" fill="#7fd8be" '+S+'/><path d="M20 33l8 8 16-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
    refresh: '<path d="M50 30a18 18 0 1 1-6-13" fill="none" '+S+'/><path d="M46 6v13H33" fill="none" '+S+'/><circle cx="32" cy="32" r="5" fill="#ffd166" '+T+'/>',
    undo: '<path d="M22 22h18a14 14 0 0 1 0 28H24" fill="none" '+S+'/><path d="M28 10L14 22l14 12z" fill="#ffd166" '+S+'/>',
    stopwatch: '<line x1="26" y1="6" x2="38" y2="6" '+S+'/><line x1="32" y1="6" x2="32" y2="14" '+S+'/><circle cx="32" cy="36" r="22" fill="#fff2c9" '+S+'/><path d="M32 36V24M32 36l8 5" '+S+'/>',
    clock: '<circle cx="16" cy="14" r="7" fill="#ff9bb3" '+S+'/><circle cx="48" cy="14" r="7" fill="#ff9bb3" '+S+'/><circle cx="32" cy="35" r="21" fill="#fff2c9" '+S+'/><path d="M32 35V23M32 35l9 5" '+S+'/>',
    hourglass: '<path d="M16 6h32M16 58h32" '+S+'/><path d="M20 6c0 14 24 14 24 26S20 44 20 58h24c0-14-24-14-24-26S44 20 44 6z" fill="#e1f1ff" '+S+'/><path d="M26 52c2-4 10-4 12 0z" fill="#ffd166"/>',
    pause: '<circle cx="32" cy="32" r="24" fill="#ffd166" '+S+'/><path d="M26 22v20M38 22v20" stroke="#5a4636" stroke-width="6" stroke-linecap="round"/>',
    play: '<circle cx="32" cy="32" r="24" fill="#7fd8be" '+S+'/><path d="M27 21l16 11-16 11z" fill="#fff" '+T+'/>',
    calendar: '<path d="M8 27v-7a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v7z" fill="#ff9bb3"/><rect x="8" y="27" width="48" height="29" fill="#e1f1ff"/><rect x="8" y="12" width="48" height="44" rx="8" fill="none" '+S+'/><line x1="8" y1="27" x2="56" y2="27" '+S+'/><line x1="22" y1="6" x2="22" y2="17" '+S+'/><line x1="42" y1="6" x2="42" y2="17" '+S+'/><circle cx="20" cy="38" r="3" fill="#5a4636"/><circle cx="32" cy="38" r="3" fill="#5a4636"/><circle cx="44" cy="38" r="3" fill="#5a4636"/><circle cx="20" cy="47" r="3" fill="#5a4636"/><circle cx="32" cy="47" r="3" fill="#5a4636"/>',
    sun: '<g '+S+'><line x1="32" y1="4" x2="32" y2="12"/><line x1="32" y1="52" x2="32" y2="60"/><line x1="4" y1="32" x2="12" y2="32"/><line x1="52" y1="32" x2="60" y2="32"/><line x1="12" y1="12" x2="17" y2="17"/><line x1="47" y1="47" x2="52" y2="52"/><line x1="52" y1="12" x2="47" y2="17"/><line x1="17" y1="47" x2="12" y2="52"/></g><circle cx="32" cy="32" r="14" fill="#ffd166" '+S+'/>',
    bowl: '<line x1="40" y1="30" x2="58" y2="12" '+S+'/><line x1="46" y1="31" x2="60" y2="17" '+S+'/><path d="M15 31c3-9 31-9 34 0" fill="#fff" '+S+'/><path d="M8 31h48c0 13-10 23-24 23S8 44 8 31z" fill="#ffe1e8" '+S+'/>',
    honey: '<path d="M14 22h36" '+S+'/><path d="M18 22c-6 6-8 14-6 22 2 8 10 12 20 12s18-4 20-12c2-8 0-16-6-22z" fill="#ffd166" '+S+'/><rect x="20" y="12" width="24" height="10" rx="4" fill="#ffd8a3" '+S+'/><path d="M22 34c4 3 6-3 10 0s6-3 10 0" fill="none" stroke="#e9a23b" stroke-width="3" stroke-linecap="round"/>',
    balloon: '<path d="M32 46c-10 0-18-9-18-20s8-20 18-20 18 9 18 20-8 20-18 20z" fill="#ff9bb3" '+S+'/><path d="M28 46l4 5 4-5z" fill="#ff9bb3" '+T+'/><path d="M32 51c-4 4 4 6 0 10" fill="none" '+T+'/><path d="M24 18c2-4 6-6 9-6" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>',
    bag: '<path d="M22 18v-4a10 10 0 0 1 20 0v4" fill="none" '+S+'/><rect x="10" y="18" width="44" height="40" rx="9" fill="#e1f1ff" '+S+'/><rect x="20" y="34" width="24" height="12" rx="3" fill="#ffd166" '+T+'/>',
    hand: '<path d="M16 58V30a4 4 0 0 1 8 0v8V16a4 4 0 0 1 8 0v20V12a4 4 0 0 1 8 0v24V18a4 4 0 0 1 8 0v26c0 8-6 14-14 14z" fill="#ffe3cc" '+S+'/>',
    rainbow: '<path d="M6 50a26 26 0 0 1 52 0" fill="none" stroke="#ff9bb3" stroke-width="7"/><path d="M13 50a19 19 0 0 1 38 0" fill="none" stroke="#ffd166" stroke-width="7"/><path d="M20 50a12 12 0 0 1 24 0" fill="none" stroke="#8ecbff" stroke-width="7"/><path d="M4 50a28 28 0 0 1 56 0M24 50a8 8 0 0 1 16 0" fill="none" '+T+'/>',
    sparkle: '<path d="M26 8c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z" fill="#ffd166" '+S+'/><path d="M48 36c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" fill="#ff9bb3" '+T+'/>',
    star: '<path d="M32 6l7.6 15.4 17 2.5-12.3 12 2.9 16.9L32 44.8l-15.2 8 2.9-16.9-12.3-12 17-2.5z" fill="#ffd166" '+S+'/>',
    shoe: '<path d="M6 44V26c0-4 3-6 7-6h7c2 6 8 10 16 10l12 4c6 2 10 5 10 10v2H6z" fill="#8ecbff" '+S+'/><path d="M6 46h52v4a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="#fff" '+S+'/><path d="M24 28l4-4M30 31l4-4" '+T+'/>',
    smile: '<circle cx="32" cy="32" r="24" fill="#fff2c9" '+S+'/><circle cx="24" cy="28" r="3" fill="#5a4636"/><circle cx="40" cy="28" r="3" fill="#5a4636"/><path d="M22 38c5 7 15 7 20 0" fill="none" '+S+'/><ellipse cx="18" cy="36" rx="4" ry="2.5" fill="#ff9bb3" opacity=".8"/><ellipse cx="46" cy="36" rx="4" ry="2.5" fill="#ff9bb3" opacity=".8"/>',
    eyes: '<ellipse cx="20" cy="32" rx="12" ry="16" fill="#fff" '+S+'/><ellipse cx="44" cy="32" rx="12" ry="16" fill="#fff" '+S+'/><circle cx="23" cy="35" r="5" fill="#5a4636"/><circle cx="47" cy="35" r="5" fill="#5a4636"/>',
    party: '<path d="M8 56l12-36 24 24z" fill="#ffd166" '+S+'/><path d="M14 38l12 12M17 29l18 18" '+T+'/><circle cx="44" cy="12" r="3.5" fill="#ff9bb3" '+T+'/><circle cx="54" cy="26" r="3.5" fill="#8ecbff" '+T+'/><path d="M34 16c2-4 6-4 8-8M46 34c4-2 6 0 10-2" fill="none" '+T+'/>',
    warn: '<path d="M32 6l27 48H5z" fill="#ffd166" '+S+'/><path d="M32 24v14" stroke="#5a4636" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="46" r="3" fill="#5a4636"/>',
    bell: '<path d="M32 8c-10 0-16 8-16 18v10l-6 8h44l-6-8V26c0-10-6-18-16-18z" fill="#ffd166" '+S+'/><path d="M26 50a6 6 0 0 0 12 0" fill="#fff2c9" '+S+'/><circle cx="32" cy="7" r="3" fill="#ffd166" '+T+'/>',
    gear: '<path d="M28 6h8l1.5 7 5 2 6-4 5.6 5.6-4 6 2 5 7 1.5v8l-7 1.5-2 5 4 6-5.6 5.6-6-4-5 2L36 58h-8l-1.5-7-5-2-6 4-5.6-5.6 4-6-2-5L5 36v-8l7-1.5 2-5-4-6L15.6 10l6 4 5-2z" fill="#ffd166" '+S+'/><circle cx="32" cy="32" r="8" fill="#fff" '+S+'/>',
    broom: '<line x1="44" y1="6" x2="30" y2="34" '+S+'/><path d="M22 30l16 8-6 20c-8 0-16-4-20-10z" fill="#ffd166" '+S+'/><path d="M18 46l8 4M22 40l10 5" '+T+'/>',
    trash: '<path d="M14 20h36l-4 36H18z" fill="#dcf7ee" '+S+'/><line x1="8" y1="20" x2="56" y2="20" '+S+'/><path d="M24 20v-6h16v6" fill="none" '+S+'/><line x1="27" y1="28" x2="28" y2="48" '+T+'/><line x1="37" y1="28" x2="36" y2="48" '+T+'/>',
    shirt: '<path d="M23 9L9 17l6 12 6-3v29h22V26l6 3 6-12-14-8c-2 5-5 7-9 7s-7-2-9-7z" fill="#8ecbff" '+S+'/>',
    book: '<path d="M32 16C25 10 15 10 6 12v38c9-2 19-2 26 4 7-6 17-6 26-4V12c-9-2-19-2-26 4z" fill="#e1f1ff" '+S+'/><line x1="32" y1="16" x2="32" y2="54" '+S+'/>',
    pc: '<rect x="6" y="10" width="52" height="34" rx="5" fill="#e1f1ff" '+S+'/><path d="M24 54h16M32 44v10" '+S+'/><path d="M22 27l7 7 13-13" fill="none" stroke="#7fd8be" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    bear: '<circle cx="15" cy="15" r="9" fill="#e9b07a" '+T+'/><circle cx="49" cy="15" r="9" fill="#e9b07a" '+T+'/><circle cx="32" cy="35" r="24" fill="#f2c08e" '+S+'/><ellipse cx="32" cy="43" rx="11" ry="8" fill="#fff2c9" '+T+'/><ellipse cx="32" cy="39.5" rx="3.6" ry="2.6" fill="#5a4636"/><circle cx="22" cy="31" r="3" fill="#5a4636"/><circle cx="42" cy="31" r="3" fill="#5a4636"/>',
    heart: '<path d="M32 56C18 46 6 36 6 23c0-8 6-14 13-14 6 0 10 3 13 8 3-5 7-8 13-8 7 0 13 6 13 14 0 13-12 23-26 33z" fill="#ff9bb3" '+S+'/>',
    house: '<path d="M8 30L32 10l24 20" fill="none" '+S+'/><rect x="14" y="28" width="36" height="28" rx="5" fill="#ffe1e8" '+S+'/><rect x="27" y="40" width="10" height="16" rx="3" fill="#ffd166" '+T+'/>',
    tulip: '<path d="M32 36v22" '+S+'/><path d="M32 50c-6-8-14-8-18-6 4 6 10 8 18 6zM32 46c6-6 12-6 16-4-3 5-9 7-16 4z" fill="#7fd8be" '+S+'/><path d="M18 14l7 7 7-12 7 12 7-7v12c0 8-6 14-14 14s-14-6-14-14z" fill="#ff9bb3" '+S+'/>',
    speaker: '<path d="M8 24h10l14-12v40L18 40H8z" fill="#8ecbff" '+S+'/><path d="M42 24c4 4 4 12 0 16M48 18c8 8 8 20 0 28" fill="none" '+S+'/>',
    note: '<path d="M24 46V14l28-6v32" fill="none" '+S+'/><ellipse cx="17" cy="47" rx="8" ry="6" fill="#ff9bb3" '+S+'/><ellipse cx="45" cy="41" rx="8" ry="6" fill="#ff9bb3" '+S+'/>'
  };
  var MAP = {
    '✏':'pencil','📝':'pencil','⛶':'full','➜':'right','➡':'right','👉':'right','⬅':'left','👆':'up',
    '✕':'close','❌':'close','➕':'plus','➖':'minus','✅':'check','✔':'check','↺':'refresh','🔄':'refresh','↩':'undo',
    '⏱':'stopwatch','⏰':'clock','⏳':'hourglass','⌛':'hourglass','⏸':'pause','▶':'play',
    '📅':'calendar','📆':'calendar','☀':'sun','🌞':'sun','🍱':'bowl','🍚':'bowl','🍯':'honey','🎈':'balloon','🎒':'bag',
    '👋':'hand','✋':'hand','🖐':'hand','✊':'sparkle','💪':'sparkle','👏':'sparkle','✨':'sparkle',
    '🌈':'rainbow','⭐':'star','🌟':'star','🏃':'shoe','😎':'smile','😊':'smile','👍':'smile','👀':'eyes',
    '🎉':'party','🎊':'party','⚠':'warn','🔔':'bell','⚙':'gear','🧹':'broom','🗑':'trash','👕':'shirt','📘':'book','📖':'book',
    '💾':'pc','🐻':'bear','💖':'heart','❤':'heart','🏠':'house','🏫':'house','🌷':'tulip','🔈':'speaker','🔊':'speaker','🎵':'note'
  };
  var keys = Object.keys(MAP).sort(function(a,b){ return b.length - a.length; });
  var RE = new RegExp('(' + keys.map(function(k){ return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); }).join('|') + ')\uFE0F?', 'g');
  var SKIP = {SCRIPT:1, STYLE:1, TEXTAREA:1, OPTION:1, SELECT:1, TITLE:1, INPUT:1};

  var css = document.createElement('style');
  css.textContent = '.emo{display:inline-block;width:1.15em;height:1.15em;vertical-align:-.2em;line-height:0}.emo svg{width:100%;height:100%;display:block;overflow:visible}';
  (document.head || document.documentElement).appendChild(css);

  function icon(k){
    var sp = document.createElement('span'); sp.className = 'emo'; sp.setAttribute('aria-hidden','true');
    sp.innerHTML = '<svg viewBox="0 0 64 64">' + I[MAP[k]] + '</svg>';
    return sp;
  }
  function fixNode(n){
    var t = n.nodeValue; RE.lastIndex = 0;
    if(!t || !RE.test(t)) return;
    var p = n.parentNode; if(!p || SKIP[p.nodeName] || (p.closest && p.closest('svg'))) return;
    RE.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m;
    while((m = RE.exec(t))){
      if(m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      frag.appendChild(icon(m[1]));
      last = m.index + m[0].length;
    }
    if(last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    p.replaceChild(frag, n);
  }
  function scan(root){
    if(root.nodeType === 3){ fixNode(root); return; }
    if(root.nodeType !== 1 || SKIP[root.nodeName]) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
    while(w.nextNode()) list.push(w.currentNode);
    list.forEach(fixNode);
  }
  function start(){
    scan(document.body);
    new MutationObserver(function(ms){
      ms.forEach(function(m){
        if(m.type === 'characterData') fixNode(m.target);
        else m.addedNodes.forEach(scan);
      });
    }).observe(document.body, {childList:true, subtree:true, characterData:true});
  }
  if(document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
