/* Sin titileo: cuando la pantalla se vuelve a armar, la que ya estás viendo se queda quieta encima
   hasta que la nueva termina de acomodarse. Recién ahí se cambia una por la otra, en un solo paso. */
(function(){
  if (window.__nvTelon) return;
  var st = document.createElement("style"); st.id = "nvtema-keep";
  st.textContent = "[data-nvtelon]{position:absolute!important;margin:0!important;pointer-events:none!important;z-index:1}" +
    "[data-nvtelon],[data-nvtelon] *{animation:none!important;transition:none!important}" +
    "html:not(#a):not(#b):not(#c) body main#list[data-nvarma]{opacity:0!important}" +
    "html:not(#a):not(#b):not(#c) body main#list[data-nvarma] *{transition:none!important}";
  document.head.appendChild(st);
  var TOQUE = 0, ULT = "", SOLAPA = "", CORTE = null;
  ["pointerdown", "keydown", "input"].forEach(function(ev){ document.addEventListener(ev, function(){ TOQUE = Date.now(); }, { capture: true, passive: true }); });
  var PROPIAS = { hoy: 1, base: 1, chat: 1 }; /* estas se cuidan solas */
  function sol(S){ return /^(ventas|envios)$/.test(S.tab) ? "base" : S.tab; } /* index.html las redirige a "base" */
  function vista(S){ return sol(S) + "|" + (S.tab === "proveedores" ? S.provView || "ped" : ""); }
  function clases(){ var b = document.body.classList; return ["nvf-on", "nh-on", "nvmov-on", "nmw-on", "nfi-on", "npl-on"].some(function(c){ return b.contains(c); }); }
  function correr(n){ try { if (window[n]) window[n](); } catch(e){} }
  /* las animaciones de entrada (no las que giran para siempre) se dan por terminadas */
  function asentar(L){ try { L.getAnimations({ subtree: true }).forEach(function(a){ var t = a.effect && a.effect.getTiming(); if (t && t.iterations !== Infinity) a.finish(); }); } catch(e){} }
  window.__nvAsentar = asentar;
  /* agregados de otros módulos que antes llegaban un rato después: ahora se ponen en el mismo paso */
  var DECO = window.__nvDeco = window.__nvDeco || [];
  function decorar(){ DECO.forEach(function(f){ try { f(); } catch(e){} }); correr("__nvTitulo"); correr("__nvEstiloRun"); correr("__nv27Run"); }
  /* foto de la pantalla actual: se ve igual pero no se puede tocar */
  function foto(L){
    var r = L.getBoundingClientRect(), pa = L.offsetParent || document.body, pr = pa.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    var T = L.cloneNode(true), A = L.querySelectorAll("*"), B = T.querySelectorAll("*"), sc = [], i;
    for (i = 0; i < A.length; i++){ var x = A[i], y = B[i]; if (x.scrollTop || x.scrollLeft) sc.push([y, x.scrollTop, x.scrollLeft]);
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName)){ if (x.type !== "file") y.value = x.value; if (x.checked != null) y.checked = x.checked; y.removeAttribute("autofocus"); if (x.type === "radio") y.removeAttribute("name"); } }
    T.setAttribute("data-nvtelon", ""); T.setAttribute("aria-hidden", "true");
    T.style.width = r.width + "px"; T.style.height = r.height + "px"; T.style.left = (r.left - pr.left + pa.scrollLeft - pa.clientLeft) + "px"; T.style.top = (r.top - pr.top + pa.scrollTop - pa.clientTop) + "px";
    L.insertAdjacentElement("afterend", T);
    sc.forEach(function(a){ a[0].scrollTop = a[1]; a[0].scrollLeft = a[2]; });
    var p = [].find.call(L.children, function(e){ return e.getClientRects().length; });
    if (p){ var q = T.children[[].indexOf.call(L.children, p)], d1 = p.getBoundingClientRect(), d2 = q.getBoundingClientRect(); T.style.top = (parseFloat(T.style.top) + d1.top - d2.top) + "px"; T.style.left = (parseFloat(T.style.left) + d1.left - d2.left) + "px"; }
    return T;
  }
  /* mientras está la foto, los módulos no la tienen que confundir con la pantalla de verdad */
  function esconder(T){
    var P = Document.prototype;
    function limpio(sel){ return [].find.call(P.querySelectorAll.call(document, sel), function(e){ return !T.contains(e); }) || null; }
    document.querySelector = function(sel){ var e = P.querySelector.call(document, sel); return e && T.contains(e) ? limpio(sel) : e; };
    document.getElementById = function(id){ var e = P.getElementById.call(document, id); return e && T.contains(e) ? limpio("#" + CSS.escape(id)) : e; };
    return function(){ delete document.querySelector; delete document.getElementById; };
  }
  window.__nvTelon = function(armar, S){
    if (CORTE) CORTE();
    var L = document.getElementById("list"), k = vista(S), misma = k === ULT, primera = !ULT, otra = sol(S) !== SOLAPA; ULT = k; SOLAPA = sol(S); if (otra && !primera && S.loaded) abrirSolapa();
    if (S.tab === "chat" && window.__nvCN && window.__nvCN.viva(L)){ window.__nvCN.pintar(); return; }
    var panel = clases(), ancha = document.body.classList.contains("wide"), res;
    if (panel && misma){ /* hay otra pantalla abierta encima (Facturación, Historial, Movimientos…): que no se mueva */
      var marcas = [].map.call(document.querySelectorAll("nav.tabs [aria-selected]"), function(b){ return [b, b.getAttribute("aria-selected")]; });
      res = armar(); document.body.classList.toggle("wide", ancha); marcas.forEach(function(m){ m[0].setAttribute("aria-selected", m[1]); }); decorar(); return res; }
    if (AB && !misma) AB.pide = false;
    if (!L || !S.loaded || PROPIAS[S.tab] || document.hidden) { res = armar(); if (S.loaded){ if (!misma) decorar(); correr("__nvTitulo"); } return res; }
    if (!misma || !L.children.length || L.matches(".nvml-on,.nvcl-on") || L.querySelector("iframe,video,canvas,.skel,.bz-host")){ if (AB && !misma) AB.pide = false; res = armar(); decorar(); if (misma) asentar(L); return res; }
    var T = foto(L); if (!T) return armar();
    var suelta = esconder(T), mh = L.style.minHeight; L.style.minHeight = L.offsetHeight + "px"; L.setAttribute("data-nvarma", "");
    var mia = Date.now() - TOQUE < 1500, t0 = performance.now(), quieto = mia ? 45 : 380, tope = mia ? 180 : 1100, ult = t0, listo = false;
    var mo = new MutationObserver(function(){ ult = performance.now(); }), iv = 0;
    function fin(){
      if (listo) return; listo = true; CORTE = null; mo.disconnect(); clearInterval(iv);
      suelta(); decorar(); asentar(L);
      L.style.minHeight = mh; L.removeAttribute("data-nvarma"); T.remove();
    }
    CORTE = fin;
    try { res = armar(); } catch(e){ fin(); throw e; }
    decorar(); asentar(L);
    mo.observe(L, { childList: true, subtree: true, characterData: true });
    iv = setInterval(function(){ var n = performance.now(); if (n - ult > quieto || n - t0 > tope) requestAnimationFrame(fin); }, 15);
    return res;
  };
  /* ---------- abrir una solapa: se arma sin que se vea y aparece lista, en un solo paso ---------- */
  var RA = document.documentElement, AB = null;
  var se = document.createElement("style"); se.id = "nvtema-keep";
  var Z = "html:not(#a):not(#b):not(#c):not(#d)", QUE = ["header.top", "main#list", "#secTitle", ".wrap > section", ".wrap > div", "section.nvmovp", "#nvmc", "#nhist", ".fab"];
  se.textContent = QUE.map(function(q){ return Z + ".nv-abre body " + q; }).join(",") + "{opacity:0!important;transition:none!important}" +
    QUE.map(function(q){ return Z + ".nv-abre body " + q + " *"; }).join(",") + "{transition:none!important}" +
    QUE.map(function(q){ return Z + ".nv-abrio body " + q; }).join(",") + "{transition:opacity .16s ease-out!important}" +
    "@media(min-width:901px){html{scrollbar-gutter:stable}}" + Z + " main#list .rise," + Z + " main#list > *{animation:none!important}" + "@media (prefers-reduced-motion:reduce){" + QUE.map(function(q){ return Z + ".nv-abrio body " + q; }).join(",") + "{transition:none!important}}";
  document.head.appendChild(se);
  /* las tarjetas ya no suben ni bajan al entrar: quedan en su lugar desde el primer momento */
  function firmes(){ var q = document.createElement("style"); q.textContent = ["rise", "cxIn", "cxPop", "hpUp", "p3in", "chUp", "fabin"].map(function(n){ return "@keyframes " + n + "{from{opacity:1}to{opacity:1}}"; }).join(""); document.head.appendChild(q); }
  firmes(); window.addEventListener("load", firmes);
  /* ¿todavía se ve la pantalla anterior, o dice "Cargando…"? */
  function falta(a){
    var L = document.getElementById("list");
    if (clases() && [].some.call(document.querySelectorAll(".wrap > section, #nhist, .wrap > div"), function(e){ return e.offsetHeight && /Cargando/.test(e.textContent.slice(0, 1500)); })) return true;
    if (a.pide && performance.now() - a.t0 < 450) return true;
    if (a.viejos.some(function(e){ return e.isConnected && e.offsetHeight; }) && performance.now() - a.t0 < 700) return true;
    if (!L || !L.offsetHeight) return false;
    return !!L.querySelector(".skel") || /Cargando/.test(L.textContent.slice(0, 1500));
  }
  function restos(){
    var V = []; [].forEach.call(document.querySelectorAll("main#list, .wrap > section, .wrap > div, #nhist, #nluPane"), function(c){ if (c.closest("[data-nvtelon]") || (!c.offsetHeight && c.id !== "list")) return; [].forEach.call(c.children, function(e){ if ((e.offsetHeight || c.id === "list") && !/^(H1|H2|HEADER|MAIN|STYLE)$/.test(e.tagName) && !e.querySelector("#secTitle,main")) V.push(e); }); });
    return V;
  }
  function abrirSolapa(){
    if (document.hidden) return; if (AB){ AB.ult = performance.now(); return; }
    var a = AB = { t0: performance.now(), ult: performance.now(), viejos: restos() }; RA.classList.remove("nv-abrio"); RA.classList.add("nv-abre");
    var mo = new MutationObserver(function(L){ for (var i = 0; i < L.length; i++){ var t = L[i].target; if (t.closest && t.closest("nav.tabs,head")) continue; a.ult = performance.now(); return; } });
    var ml = new MutationObserver(function(){ a.ult = performance.now(); }), li = document.getElementById("list"); if (li) ml.observe(li, { childList: true });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
    var iv = setInterval(function(){
      var n = performance.now(); if (a.hasta && n - a.t0 < 1500 && !a.hasta()) return; if (n - a.t0 < 850 && falta(a)) return; if (n - a.t0 < 120 || (n - a.ult < 90 && n - a.t0 < 480)) return;
      clearInterval(iv); mo.disconnect(); ml.disconnect(); AB = null; decorar(); asentar(document.body); try { ULT = vista(window.__nv.S); } catch(e){}
      requestAnimationFrame(function(){ asentar(document.body); if (AB) return; RA.classList.add("nv-abrio"); RA.classList.remove("nv-abre"); setTimeout(function(){ RA.classList.remove("nv-abrio"); }, 220); });
    }, 20);
  }
  window.__nvAbrir = function(hasta){ abrirSolapa(); if (AB && hasta) AB.hasta = hasta; };
  document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest("nav.tabs .tab"); if (b && b.id !== "tab-mas" && b.getAttribute("aria-selected") !== "true"){ abrirSolapa(); if (AB) AB.pide = !/^tab-(mov|fact|hist)$/.test(b.id); } }, true);

  /* cuando una pantalla termina de llegar tarde, sus agregados (pestañas, botones) se ponen antes de que se vea */
  function vigilar(){
    var L = document.getElementById("list"); if (!L){ setTimeout(vigilar, 200); return; }
    var mo = new MutationObserver(function(){ if (document.querySelector("[data-nvtelon]") || document.querySelector(".cn-app")) return; DECO.forEach(function(f){ try { f(); } catch(e){} }); mo.takeRecords(); });
    mo.observe(L, { childList: true });
  }
  vigilar();
  /* los botones negros ya nacen chocolate (antes nacían negros y otra parte los pintaba después) */
  var VISTA = new WeakMap(), pr = document.createElement("i"), MEMO = {};
  function negro(v){
    if (!v || /gradient|url|mix|currentcolor|transparent|inherit|none/i.test(v)) return false; if (v in MEMO) return MEMO[v];
    pr.style.cssText = "display:none;background-color:" + v; document.body.appendChild(pr); var m = getComputedStyle(pr).backgroundColor.match(/[\d.]+/g); pr.remove();
    return MEMO[v] = !!m && !(m.length > 3 && +m[3] < .9) && (+m[0] + +m[1] + +m[2]) / 3 < 50;
  }
  function reglas(R){ for (var i = 0; i < R.length; i++){ var x = R[i]; if (x.media && /dark/.test(x.media.mediaText)) continue; if (x.cssRules && x.cssRules.length) reglas(x.cssRules); if (!x.style || /dark|nvpv/.test((x.selectorText || "").replace(/:not\(\[data-theme="?dark"?\]\)/g, ""))) continue;
    ["background-color", "background"].some(function(p){ var v = x.style.getPropertyValue(p); if (!negro(v)) return false; x.style.setProperty("background-color", "#5F4C47", x.style.getPropertyPriority(p) || x.style.getPropertyPriority("background-color")); return true; }); } }
  function hojas(){ if (!document.body) return; [].forEach.call(document.styleSheets, function(h){ try { var n = h.cssRules.length; if (VISTA.get(h) === n) return; VISTA.set(h, n); reglas(h.cssRules); } catch(e){} }); }
  hojas(); new MutationObserver(hojas).observe(document.head, { childList: true }); window.addEventListener("load", hojas);

  /* el título de cada solapa se acomoda antes de que se llegue a ver (antes se escribía dos veces) */
  function titulo(){
    var h = document.getElementById("secTitle"); if (!h){ setTimeout(titulo, 200); return; }
    new MutationObserver(function(){ correr("__nvTitulo"); }).observe(h, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    correr("__nvTitulo");
  }
  titulo();
})();
