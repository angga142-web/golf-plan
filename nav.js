/* Parkutut tab bar, UX test (30 Nov 2026): Main · Evaluasi · Latihan · Saya.
   The test pages (caddy-sm, evaluasi, latihan) load it with data-ux="on", which also remembers on this phone that the tester
   is trying the new navigation. Other pages (me.html) load it plain: there it shows only for that tester, so everyone else
   sees the pages as before. data-flow="1": the bar sits in the page's own flex column (caddy-sm) instead of fixed at the bottom. */
(function(){
  var me=document.currentScript,on=!!me&&me.dataset.ux==="on",flow=!!me&&me.dataset.flow==="1";
  try{if(on)localStorage.setItem("parkutut-ux2","1");else if(localStorage.getItem("parkutut-ux2")!=="1")return;}catch(e){if(!on)return;}
  var page=(location.pathname.split("/").pop()||"home.html").toLowerCase();
  if(/[?&]ana=/.test(location.search))page="evaluasi.html";else if(/[?&]game=/.test(location.search))page="latihan.html";   // caddy-sm opened from Evaluasi / Latihan
  var ico={
    main:'<path d="M12 3v14M12 3l7 3.5-7 3.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="12" cy="19.5" rx="6.5" ry="2" fill="none" stroke="currentColor" stroke-width="2"/>',
    eval:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    latihan:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
    saya:'<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M4 21c1.2-4.2 4.3-6 8-6s6.8 1.8 8 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'};
  var tabs=[["main","Main","caddy-sm.html",/^caddy/],["eval","Evaluasi","evaluasi.html",/^(evaluasi|stats|replay-lab)/],["latihan","Latihan","latihan.html",/^(latihan|shortgame|swing)/],["saya","Saya","saya.html",/^(saya|me|bag)\.html/]];
  var css=".pk-tabs{display:grid;grid-template-columns:repeat(4,1fr);background:#123a4f;padding:4px max(6px,env(safe-area-inset-left,0px)) calc(4px + env(safe-area-inset-bottom,0px)) max(6px,env(safe-area-inset-right,0px));z-index:25;font-family:\"Barlow Condensed\",\"Arial Narrow\",system-ui,sans-serif}"+
    ".pk-tabs.fix{position:fixed;left:0;right:0;bottom:0}.pk-tabs.flow{position:relative;order:3;flex:0 0 auto}"+
    ".pk-tabs a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:50px;color:#b8cdd8;text-decoration:none;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;border-radius:10px}"+
    ".pk-tabs a svg{width:22px;height:22px}.pk-tabs a[aria-current=page]{color:#123a4f;background:#e3f27a}"+
    ".pk-tabs a:focus-visible{outline:3px solid #ffc400;outline-offset:-3px}"+
    "body.pk-has-tabs-fix{padding-bottom:calc(62px + env(safe-area-inset-bottom,0px))}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  var nav=document.createElement("nav");nav.className="pk-tabs "+(flow?"flow":"fix");nav.setAttribute("aria-label","Navigasi utama");
  nav.innerHTML=tabs.map(function(t){var cur=t[3].test(page);
    return '<a href="'+t[2]+'"'+(cur?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+ico[t[0]]+'</svg>'+t[1]+'</a>';}).join("");
  function add(){document.body.appendChild(nav);document.body.classList.add("pk-has-tabs",flow?"pk-has-tabs-flow":"pk-has-tabs-fix");}
  if(document.body)add();else document.addEventListener("DOMContentLoaded",add);
})();
