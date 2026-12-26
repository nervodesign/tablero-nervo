/* Nervo Pro (dic 2026): menú frambuesa, fondo rosado y tarjetas blancas en todo el tablero.
   Es aspecto: cada opción del menú toca el botón que ya existía, y Hoy muestra los mismos datos de siempre. No guarda nada. */
(function(){
  if (window.__nvPro) return; window.__nvPro = 1;
  var MES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  function el(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function $(s, r){ return (r || document).querySelector(s); }
  function N(){ return window.__nv || {}; }
  function pon(e, t){ if (e && e.textContent !== t) e.textContent = t; }
  function pesos(n){ return "$\u00a0" + Math.round(n || 0).toLocaleString("es-AR"); }
  function p2(n){ return String(n).padStart(2, "0"); }
  function une(x){ return Array.isArray(x) ? x.join(" ") : String(x || ""); }
  function ic(d){ return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; }
  var I = {
    hoy: '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>', ven: '<path d="M5 8h14l-1 12H6zM9 8V7a3 3 0 016 0v1"/>', may: '<path d="M9 5a3.500 3.500 0 110 7 3.500 3.500 0 010-7M3 20a6 6 0 0112 0M16 5.500a3 3 0 010 6M18 15a5 5 0 013 5"/>',
    pla: '<path d="M3 6h18v12H3zM3 10h18M7 15h3"/>', stk: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>', mkt: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>', tar: '<path d="M4 4h16v16H4zM8 12l3 3 5-6"/>',
    cha: '<path d="M4 5h16v11H9l-5 4z"/>', aju: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4"/>', ch: '<path d="M9 6l6 6-6 6"/>', mas: '<path d="M12 5v14M5 12h14"/>', lup: '<path d="M11 4.500a6.500 6.500 0 110 13 6.500 6.500 0 010-13M16 16l4.500 4.500"/>'
  };

  /* ---------- menú ---------- */
  var G = [
    ["Hoy", "hoy", ["#tab-hoy"]],
    ["Ventas", "ven", ["#tab-base", "#tab-web", "#tab-pres", "#tab-hist"]],
    ["Mayoristas", "may", ["#tab-may"]],
    ["Plata", "pla", ["#tab-mov", "#tab-pagos", "#tab-fact"]],
    ["Stock", "stk", ["#tab-stock", "#tab-cost"]],
    ["Marketing", "mkt", ["#tab-mails", "#tab-cont", "#tab-fotos", "#tab-links"]],
    null,
    ["Tareas", "tar", ["#tab-tareas", "#tab-cal"]],
    ["Chat", "cha", ["#tab-chat"]],
    ["Luci", "luci", ["#nluNav"]],
    ["Ajustes", "aju", [".nvcfg-tab"]]
  ];
  var L = null, abierto = null, ultimo = "";
  function mini(){ return !!L && L.offsetWidth < 120; }
  /* con el menú achicado, las opciones de adentro se abren en un panel al costado */
  function panel(w){
    if (!L) return; [].forEach.call(L.querySelectorAll(".npm-g.pop"), function(x){ if (x !== w) x.classList.remove("pop"); }); if (!w || w.classList.contains("pop")) return;
    var s = $(".npm-s", w), t = w.getBoundingClientRect().top; w.classList.add("pop"); s.style.top = Math.max(8, Math.min(t, window.innerHeight - s.offsetHeight - 8)) + "px";
  }
  document.addEventListener("pointerdown", function(e){ if (L && !(e.target.closest && e.target.closest(".npm-g.pop"))) panel(null); }, true);
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") panel(null); });
  function viejo(s){ return $("nav.tabs " + s); }
  function cuenta(b){ if (!b) return 0; var n = 0; [].forEach.call(b.querySelectorAll(".n,.nvmov-n,.g-lb"), function(x){ n = Math.max(n, parseInt(x.textContent, 10) || 0); }); return n; }
  function nombre(b){ var l = $(".lb", b), t = l ? l.cloneNode(true) : null; if (!t) return b.title || ""; [].forEach.call(t.querySelectorAll(".n,.g-lb"), function(x){ x.remove(); }); t = t.textContent.trim(); return b.id === "tab-base" ? "Nervo Design 2026" : t; }
  function menu(){
    var nav = $("nav.tabs"); if (!nav || !viejo("#tab-hoy")) return;
    if (!L){
      L = el("nav", "npm"); L.setAttribute("aria-label", "Menú principal");
      var lg = el("button", "npm-lg"); lg.type = "button"; lg.setAttribute("aria-label", "Nervo, ir a Hoy"); lg.onclick = function(){ viejo("#tab-hoy").click(); }; L.append(lg);
      var bu = el("button", "npm-bu"); bu.type = "button"; bu.title = "Buscar"; bu.innerHTML = ic(I.lup) + "<span>Buscar</span>"; bu.onclick = function(){ if (window.__nvBuscar) window.__nvBuscar.abrir(); }; L.append(bu);
      var c = el("div", "npm-c"); L.append(c);
      G.forEach(function(g, i){
        if (!g){ c.append(el("hr")); return; }
        var w = el("div", "npm-g"), b = el("button", "npm-b"); w.dataset.g = i; b.type = "button"; b.title = g[0]; b.innerHTML = (g[1] === "luci" ? '<i class="npm-lu"></i>' : ic(I[g[1]])) + "<span>" + g[0] + "</span><em></em>" + (g[2].length > 1 ? ic(I.ch).replace("<svg", '<svg class="fl"') : "");
        b.onclick = function(){ var v = viejo(g[2][0]); if (g[2].length > 1 && mini() && !w.classList.contains("pop")){ panel(w); return; } if (g[2].length > 1 && w.classList.contains("on")){ if (mini()) return; abierto = abierto === i ? -1 : i; estado(true); return; } abierto = i; if (v) v.click(); setTimeout(estado, 0); };
        w.append(b);
        if (g[2].length > 1){ var s = el("div", "npm-s"); g[2].forEach(function(q){ var h = el("button"); h.type = "button"; h.dataset.q = q; h.append(el("span"), el("em")); h.onclick = function(){ var v = viejo(q); panel(null); if (v && !h.classList.contains("on")) v.click(); setTimeout(estado, 0); }; s.append(h); }); w.append(s); }
        if (g[2].length > 1){ w.addEventListener("pointerenter", function(e){ if (e.pointerType === "mouse" && mini()) panel(w); }); w.addEventListener("pointerleave", function(e){ if (e.pointerType === "mouse") panel(null); }); }
        c.append(w);
      });
      var pie = el("div", "npm-p"), yo = el("button", "npm-yo"), ac = el("button", "npm-ac"); yo.type = ac.type = "button"; yo.setAttribute("aria-label", "Tu perfil y estado"); yo.onclick = function(e){ e.stopPropagation(); var v = viejo(".nvyo"); if (v) v.click(); };
      ac.innerHTML = ic(I.ch); ac.setAttribute("aria-label", "Achicar o agrandar el menú"); ac.title = "Achicar o agrandar el menú"; ac.onclick = function(){ var v = viejo(".nvmini-btn"); if (v) v.click(); }; pie.append(yo, ac); L.append(pie);
      document.body.append(L);
    }
    estado();
  }
  function estado(forzar){
    if (!L) return; var S = N().S || {}, act = null, act0 = null;
    if (!document.body.classList.contains("nvmov-on") && !document.body.classList.contains("nvf-on") && !document.body.classList.contains("nh-on") && S.tab === "provcat") act = "#nluNav";
    if (!act) G.forEach(function(g){ if (g) g[2].forEach(function(q){ var v = viejo(q); if (v && v.getAttribute("aria-selected") === "true" && !act) act = q; }); });
    act0 = act; if (act0 !== ultimo){ ultimo = act0; abierto = null; }
    G.forEach(function(g, i){
      if (!g) return; var w = $('.npm-g[data-g="' + i + '"]', L), on = g[2].indexOf(act) >= 0, ab = on ? abierto !== -1 : false, tot = 0;
      w.classList.toggle("on", on); w.classList.toggle("ab", ab && g[2].length > 1); var b = w.firstChild; if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); if (g[2].length > 1) b.setAttribute("aria-expanded", ab);
      g[2].forEach(function(q){ var v = viejo(q), n = cuenta(v), h = $('[data-q="' + q + '"]', w); tot += n; if (h){ h.hidden = !v; if (v) pon(h.firstChild, nombre(v)); pon(h.lastChild, n ? String(n) : ""); h.classList.toggle("on", q === act); if (q === act) h.setAttribute("aria-current", "page"); else h.removeAttribute("aria-current"); } });
      pon($("em", b), tot && !(ab && g[2].length > 1) ? String(tot) : "");
    });
    var im = $("#nluNav img"), lu = $(".npm-lu", L); if (im && lu && !lu.firstChild){ var z = el("img"); z.src = im.src; z.alt = ""; lu.append(z); }
    var y = viejo(".nvyo"), my = $(".npm-yo", L); if (y && my.__h !== y.innerHTML){ my.__h = y.innerHTML; my.innerHTML = y.innerHTML; }
  }
  menu(); setInterval(menu, 1000);
  try { new MutationObserver(function(){ if (L) estado(); }).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] }); } catch(e){}

  /* ---------- Hoy ---------- */
  function ventas(S, atras){
    if (!S || !S.ven || !S.ven.ord) return null; var h = new Date(), a = new Date(h.getFullYear(), h.getMonth() - atras, 1), mm = a.getFullYear() + "-" + p2(a.getMonth() + 1), n = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate(), D = [];
    for (var i = 0; i < n; i++) D.push(0);
    S.ven.ord.concat(S.ven.may || []).forEach(function(x){ var f = String(x.f || ""); if (f.slice(0, 7) === mm && D[+f.slice(8, 10) - 1] != null) D[+f.slice(8, 10) - 1] += Number(x.t) || 0; });
    return D;
  }
  function acum(D){ var t = 0; return D.map(function(v){ return t += v; }); }
  function corto(v){ return v >= 1e6 ? String(Math.round(v / 1e5) / 10).replace(".", ",") + "M" : v ? Math.round(v / 1e3) + "k" : "0"; }
  function grafico(W, S){
    var B = $(".npg", W);
    if (!B){
      B = el("div", "npg"); B.innerHTML = '<div class="npg-l"><span class="a"><i></i><b></b></span><span class="p"><i></i><b></b></span><output></output></div><div class="npg-g"></div>'; W.insertBefore(B, $(".nvh-meta", W));
      var g0 = $(".npg-g", B);
      function ver(e){ var d = B.__d; if (!d) return; var r = g0.getBoundingClientRect(), n = Math.max(0, Math.min(d.hoy - 1, Math.round((e.clientX - r.left - d.x0) / d.dx))); if (B.__n === n) return; B.__n = n; var q = $(".npg-q", g0); if (!q) return; q.setAttribute("transform", "translate(" + (d.x0 + n * d.dx) + ",0)"); q.lastChild.setAttribute("cy", d.y(d.A[n])); q.style.opacity = 1; pon($("output", B), (n + 1) + "/" + (new Date().getMonth() + 1) + ": vendido " + pesos(d.V[n]) + " · acumulado " + pesos(d.A[n])); B.classList.add("ve"); }
      function fuera(){ B.__n = null; var q = $(".npg-q", g0); if (q) q.style.opacity = 0; B.classList.remove("ve"); }
      g0.addEventListener("pointermove", ver); g0.addEventListener("pointerdown", ver); g0.addEventListener("pointerleave", fuera); g0.addEventListener("pointercancel", fuera);
    }
    var V = ventas(S, 0), P = ventas(S, 1), g = $(".npg-g", B), w = Math.round(g.clientWidth), hh = window.innerWidth < 760 ? 150 : 220, ahora = new Date(), M = window.__nvMetas, meta = M ? Number(M[ahora.getFullYear() + "-" + p2(ahora.getMonth() + 1)]) || 0 : 0;
    pon($(".a b", B), MES[ahora.getMonth()]); pon($(".p b", B), MES[(ahora.getMonth() + 11) % 12]);
    var k = JSON.stringify([V, P, w, hh, meta, ahora.getDate()]); if (!w || B.__k === k) return; B.__k = k; if (!V){ g.replaceChildren(); return; }
    var A = acum(V), Q = acum(P), hoy = ahora.getDate(), hayP = Q[Q.length - 1] > 0, tope = Math.max(A[A.length - 1], Q[Q.length - 1], meta, 1), L0 = [1e5, 2e5, 5e5, 1e6, 2e6, 5e6, 1e7, 2e7, 5e7, 1e8], paso = L0.filter(function(z){ return tope / z <= 4.2; })[0] || tope / 4, alto = Math.max(tope * 1.04, paso), x0 = 40, dx = (w - x0 - 10) / (Math.max(V.length, 31) - 1);
    function x(n){ return x0 + n * dx; } function y(v){ return hh - 24 - v / alto * (hh - 38); }
    function lin(a){ return a.map(function(v, n){ return (n ? "L" : "M") + x(n).toFixed(1) + " " + y(v).toFixed(1); }).join(""); }
    var o = "", v; for (v = 0; v <= alto; v += paso) if (!meta || Math.abs(y(v) - y(meta)) > 13) o += '<path class="r" d="M' + x0 + " " + y(v) + "H" + (w - 6) + '"/><text x="0" y="' + (y(v) + 4) + '">' + corto(v) + "</text>"; else if (Math.abs(v - meta) > 1) o += "";
    if (meta) o += '<path class="m" d="M' + x0 + " " + y(meta) + "H" + (w - 6) + '"/><text class="m" x="0" y="' + (y(meta) + 4) + '">meta</text>';
    [1, 10, 20, 30].forEach(function(n){ if (n <= V.length) o += '<text text-anchor="middle" x="' + x(n - 1) + '" y="' + (hh - 3) + '">' + n + "</text>"; });
    var H = A.slice(0, hoy), l = lin(H); if (hayP) o += '<path class="p" d="' + lin(Q) + '"/>'; o += '<path class="f" d="' + l + "L" + x(hoy - 1) + " " + y(0) + "L" + x0 + " " + y(0) + 'Z"/><path class="a" d="' + l + '"/><circle class="a" r="5" cx="' + x(hoy - 1) + '" cy="' + y(H[hoy - 1]) + '"/><g class="npg-q" style="opacity:0"><path d="M0 8V' + (hh - 24) + '"/><circle r="5"/></g>';
    $(".p", B).hidden = !hayP; g.innerHTML = '<svg role="img" aria-label="Ventas acumuladas de ' + MES[ahora.getMonth()] + ": " + pesos(A[hoy - 1]) + '" width="' + w + '" height="' + hh + '" viewBox="0 0 ' + w + " " + hh + '">' + o + "</svg>";
    B.__d = { A: A, V: V, x0: x0, dx: dx, y: y, hoy: hoy };
  }
  function hace(f){ var t = Date.parse(String(f || "").slice(0, 10) + "T12:00:00"), h = new Date(); h.setHours(12, 0, 0, 0); return isNaN(t) ? null : Math.round((h - t) / 864e5); }
  function dias(n){ return n + (n === 1 ? " día" : " días"); }
  function cli(r){ return String(r.cliente || "Sin nombre").split("|")[0].replace(/\(.*$/, "").trim(); }
  function mas(n){ return n > 1 ? ", y " + (n - 1) + " más" : ""; }
  function abiertos(S){ return ((S.bzData || {}).min || []).filter(function(r){ return !r.borrado && /HACER|PROCESO|EMBALAR|LISTO/i.test(une(r.env)); }).map(function(r){ return { r: r, d: hace(r.fecha) }; }).sort(function(a, b){ return b.d - a.d; }); }
  function pendientes(S){
    var o = [], V = window.__nvBuscar, n = cuenta($("#tab-mov")), act = abiertos(S), H = null; try { H = N().hoyData(); } catch(e){}
    function abre(x){ return function(){ V.venta("min", String(x.r.num || x.r.venta || cli(x.r))); }; }
    if (n) o.push({ t: n === 1 ? "Aprobar 1 movimiento" : "Aprobar " + n + " movimientos", s: "Esperan tu OK", v: "Revisar", f: function(){ $("#tab-mov").click(); } });
    var li = act.filter(function(x){ return /LISTO/i.test(une(x.r.env)); }), ta = act.filter(function(x){ return !/LISTO/i.test(une(x.r.env)) && x.d > 12; });
    if (li.length) o.push({ t: "Despachar a " + cli(li[0].r), s: "Listo, compró hace " + dias(li[0].d) + mas(li.length), v: "Abrir", f: abre(li[0]) });
    if (ta.length) o.push({ t: "Avanzar lo de " + cli(ta[0].r), s: "Compró hace " + dias(ta[0].d) + mas(ta.length), v: "Abrir", f: abre(ta[0]) });
    var pg = H && H.pagos[0]; if (pg) o.push({ t: "Pagarle a " + pg.p.proveedor, s: (pg.d < 0 ? "Venció hace " + dias(-pg.d) : pg.d === 0 ? "Vence hoy" : pg.d === 1 ? "Vence mañana" : "Vence en " + dias(pg.d)) + mas(H.pagos.length), v: "Ver", f: function(){ N().setTab("proveedores"); } });
    var co = ((S.bzData || {}).may || []).filter(function(r){ var p = une(r.pago).toUpperCase(); return !r.borrado && Number(r.saldo) > 0 && /NO ABONADO|SE[ÑN]A/.test(p) && !/COMPLETO/.test(p) && !/CANCEL/i.test(une(r.estado)); }).sort(function(a, b){ return b.saldo - a.saldo; });
    if (co.length) o.push({ t: "Cobrarle a " + cli(co[0]), s: "Debe " + pesos(co[0].saldo) + mas(co.length), v: "Abrir", f: function(){ V.venta("may", cli(co[0])); } });
    return o;
  }
  function resolver(K, S){
    var X = $(":scope > .np-re", K);
    if (!X){ X = el("section", "np-re"); X.append(el("h2", null, "Para resolver"), el("ol")); X.addEventListener("click", function(e){ var b = e.target.closest("button"), p = b && X.__o[+b.dataset.i]; if (p) p.f(); }); K.append(X); }
    var listo = S && S.loaded && S.bzData && window.__nvBuscar, o = listo ? pendientes(S) : [], k = (listo ? 1 : 0) + JSON.stringify(o); X.__o = o; if (X.__k === k) return; X.__k = k;
    var l = $("ol", X); l.replaceChildren(); if (!o.length) l.append(el("li", "ok", listo ? "Nada urgente. Está todo al día." : "Cargando…"));
    o.forEach(function(p, i){ var li = el("li"), b = el("button"), d = el("span", "d"); b.type = "button"; b.dataset.i = i; d.append(el("b", null, p.t), el("small", null, p.s)); b.append(d, el("span", "v", p.v)); li.append(b); l.append(li); });
  }
  function nuevaVenta(){
    var s = N().S; if (s.bzUI){ s.bzUI.tab = "min"; s.bzUI.q = ""; } else s.bzWant = "min"; viejo("#tab-base").click(); var n = 0;
    (function ir(){ var h = $(".bz-host"), b = h && h.shadowRoot && [].filter.call(h.shadowRoot.querySelectorAll("button"), function(x){ return /nueva venta/i.test(x.textContent); })[0]; if (b) b.click(); else if (n++ < 50) setTimeout(ir, 100); })();
  }
  function barra(H){
    var a = $(".nvh3-act", H); if (!a || $(".np-nv", a)) return;
    var v = el("button", "np-nv"); v.type = "button"; v.innerHTML = ic(I.mas) + "<span>Nueva venta</span>"; v.onclick = nuevaVenta; a.append(v);
  }
  function abiertosKpi(K, S){
    var c = $(".kp", K); if (!c){ c = el("button", "nvk kp"); c.type = "button"; c.append(el("small", null, "Pedidos abiertos"), el("b"), el("span")); c.onclick = function(){ var b = $(".nvpk-ver"); if (b) b.click(); }; K.append(c); }
    var o = S && S.bzData ? abiertos(S) : null, t = o ? o.filter(function(x){ return x.d > 12; }).length : 0; pon(c.children[1], o ? String(o.length) : "…"); pon(c.children[2], !o ? "" : t ? t + " con demora" : "ninguno demorado");
  }
  var antes = window.__nvHoyMas;
  window.__nvHoyMas = function(H, list){ if (antes) antes(H, list); var K = $(".nvh3-kpis", H), W = $(".nvh-main", H), S = N().S; if (!K || !W) return; barra(H); abiertosKpi(K, S); resolver(K, S); grafico(W, S); var em = $(".k3 em", W), bj = !!em && /^\s*[▼↓]/.test(em.textContent); if (em && em.hasAttribute("data-baja") !== bj) em.toggleAttribute("data-baja", bj); };
  /* cada pedido abre su venta */
  document.addEventListener("click", function(e){ var r = e.target.closest && e.target.closest("#nvHoy .nvp-r"); if (!r || !window.__nvBuscar) return; var n = /(WEB|WHATS)\s?\d+/i.exec(($("small", r) || {}).textContent || ""), c = $("b", r); e.stopPropagation(); window.__nvBuscar.venta("min", n ? n[0] : c ? c.textContent.trim() : ""); }, true);
  var ta = 0; window.addEventListener("resize", function(){ clearTimeout(ta); ta = setTimeout(function(){ if (window.__nvHoy3Run) window.__nvHoy3Run(); }, 150); });

  /* ---------- estilo ---------- */
  var ids = [1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(function(n){ return ":not(#n" + n + ")"; }).join(""), R = "html" + ids + " body", H = R + " #nvHoy ", ME = R + " .npm ";
  function r(p, sel, d){ return sel.split("|").map(function(s){ return p + s; }).join(",") + "{" + d.split(";").filter(Boolean).map(function(x){ return x + "!important"; }).join(";") + "}"; }
  var F = "#A83258", FO = "#8E2447", BL = ".hp-card|.nvh3-ped|.pz-cal|.nvh3-pag|.nvh3-top5", tarj = "background:#fff;border:0;border-radius:var(--np-r);box-shadow:none;transform:none";
  var css = [
    ":root{--np-r:14px;--np-k:20px;--np-0:0px;--np-bg:#F1E4E6;--np-b:10px;--np-c:99px}",
    "html:root" + ids + "{--bg:#F1E4E6!important;--sunk:#F8F0F1!important;--ink:#2B1E18!important;--muted:#6B5A50!important;--line:#EBDFE1!important;--accent:" + F + "!important;--btn:" + F + "!important;--btn-h:" + FO + "!important;--rosa:" + F + "!important;--rosa-s:#F9DCE4!important;background:#F1E4E6!important}",
    R + "{display:flow-root;background:#F1E4E6!important;color:#2B1E18!important;transition:none!important}",
    r(R, " .nv27-dk", "background:" + F + ";border-color:" + F + ";color:#fff"), r(R, " .nv27-dk:hover", "background:" + FO + ""),
    r(R, " #fab", "background:" + F + ";border-color:" + F + ";color:#fff;border-radius:var(--np-b)"),
    r(R, " header.top h2.sec", "color:#2B1E18"), r(R, " header.top h2.sec i", "color:" + F),
    /* menú */
    r(R, " .npm", "display:none"),
    "@media(min-width:900px){" + [
      r(R, " nav.tabs:not(.nv2)", "visibility:hidden"),
      r(R, " .npm", "display:flex;flex-direction:column;position:fixed;left:0;top:0;bottom:0;width:228px;z-index:60;background:" + F + ";color:#FBE3EA;padding:22px 0 14px 14px;font-family:Outfit,system-ui,sans-serif;overflow:visible"),
      r(R, " .npm::before| .npm::after", "content:'';position:absolute;left:100%;width:var(--np-k);height:var(--np-k);pointer-events:none"), r(R, " .npm::before", "top:0;background:radial-gradient(circle at 100% 100%,transparent calc(var(--np-k) - .5px)," + F + " var(--np-k))"), r(R, " .npm::after", "bottom:0;background:radial-gradient(circle at 100% 0,transparent calc(var(--np-k) - .5px)," + F + " var(--np-k))"),
      r(ME, "button", "all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;font:400 15px/1.2 Outfit,system-ui,sans-serif;color:#FBE3EA;border-radius:var(--np-b);width:100%"),
      r(ME, "button:focus-visible", "outline:2px solid #fff;outline-offset:-2px"),
      r(ME, "svg", "width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round"),
      r(ME, ".npm-lg", "height:36px;margin:0 0 18px 12px;width:104px;background:#fff;border-radius:0;-webkit-mask:url(img/nervo-nuevo.svg) left center/contain no-repeat;mask:url(img/nervo-nuevo.svg) left center/contain no-repeat;flex:none"),
      r(ME, ".npm-bu", "gap:12px;height:42px;padding:0 12px;margin:0 14px 0 0;width:calc(100% - 14px);background:" + FO + ";flex:none"), r(ME, ".npm-bu:hover", "color:#fff"),
      r(ME, ".npm-c", "flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;padding:20px 0"), r(ME, "hr", "border:0;height:1px;background:rgba(255,255,255,.2);margin:14px 26px 14px 12px"),
      r(ME, ".npm-b", "gap:12px;min-height:42px;padding:0 12px;margin:0 14px 2px 0;width:calc(100% - 14px);position:relative"), r(ME, ".npm-b > span", "flex:1;white-space:nowrap"), r(ME, ".npm-b:hover|.npm-s button:hover", "background:rgba(255,255,255,.1);color:#fff"),
      r(ME, "em", "font-style:normal;font-size:13px;font-variant-numeric:tabular-nums"), r(ME, ".fl", "width:14px;height:14px;opacity:.75;transition:transform .18s ease"), r(ME, ".ab .fl", "transform:rotate(90deg)"),
      r(ME, ".npm-g.on > .npm-b", "background:var(--np-bg);color:" + FO + ";font-weight:500;margin-right:0;width:100%;padding-right:26px;border-top-left-radius:var(--np-k);border-bottom-left-radius:var(--np-k);border-top-right-radius:var(--np-0);border-bottom-right-radius:var(--np-0)"),
      r(ME, ".npm-g.on > .npm-b::before|.npm-g.on > .npm-b::after", "content:'';position:absolute;right:0;width:var(--np-k);height:var(--np-k);pointer-events:none"), r(ME, ".npm-g.on > .npm-b::before", "bottom:100%;background:radial-gradient(circle at 0 0,transparent calc(var(--np-k) - .5px),var(--np-bg) var(--np-k))"), r(ME, ".npm-g.on > .npm-b::after", "top:100%;background:radial-gradient(circle at 0 100%,transparent calc(var(--np-k) - .5px),var(--np-bg) var(--np-k))"),
      r(ME, ".npm-s", "display:none;margin:4px 26px 8px 21px;padding-left:12px;border-left:1px solid rgba(255,255,255,.3)"), r(ME, ".ab .npm-s", "display:block"),
      r(ME, ".npm-s button", "min-height:36px;padding:0 10px;font-size:14px;gap:8px"), r(ME, ".npm-s button span", "flex:1"), r(ME, ".npm-s button[hidden]", "display:none"), r(ME, ".npm-s button.on", "color:#fff;font-weight:500;background:" + FO),
      r(ME, ".npm-lu", "width:22px;height:22px;border-radius:var(--np-c);overflow:hidden;margin:0 -1px;flex:none"), r(ME, ".npm-lu img", "width:100%;height:100%;object-fit:cover;display:block"),
      r(ME, ".npm-p", "display:flex;align-items:center;gap:6px;padding:10px 14px 0 0;flex:none"), r(ME, ".npm-yo", "flex:1;min-width:0;min-height:44px;gap:10px;padding:4px 8px;background:none"), r(ME, ".npm-yo *", "color:#FBE3EA"), r(ME, ".npm-yo .nvav", "color:" + FO), r(ME, ".npm-yo .nvyo-t", "flex:1;min-width:0;display:block"), r(ME, ".npm-yo b", "display:block;font-size:14px;font-weight:500;color:#fff"), r(ME, ".npm-yo small", "display:block;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"), r(ME, ".npm-yo .nvyo-x", "display:none"),
      r(ME, ".npm-ac", "width:36px;height:44px;justify-content:center;flex:none"), r(ME, ".npm-ac svg", "width:16px;height:16px;transform:rotate(180deg)")
    ].join("\n") + "\n" + ["html.nv-mini" + ids + " body .npm", "html" + ids + " body.nvmov-on.nvmc-on .npm"].map(function(q){ return [
      r(q, "", "width:84px;padding-left:12px;padding-right:0"), r(q, " span:not(.npm-yo span):not(.npm-s span)| .npm-b em| .fl| .npm-g:not(.pop) .npm-s| .npm-yo > :not(:first-child)", "display:none"), r(q, " .npm-g.pop .npm-s", "display:block;position:fixed;left:82px;width:210px;margin:0;padding:8px;border:0;border-radius:var(--np-r);background:" + F + ";box-shadow:0 12px 32px -8px rgba(43,30,24,.45);z-index:2"), r(q, " .npm-b| .npm-bu| .npm-yo", "justify-content:center;padding:0"), r(q, " .npm-b| .npm-bu", "margin-right:12px;width:calc(100% - 12px)"), r(q, " .npm-g.on > .npm-b", "margin-right:0;width:100%;padding-right:12px"), r(q, " .npm-lg", "width:30px;margin:0 15px 18px;-webkit-mask:url(img/n-nuevo.svg) center/contain no-repeat;mask:url(img/n-nuevo.svg) center/contain no-repeat"), r(q, " .npm-p", "flex-direction:column"), r(q, " .npm-ac svg", "transform:none") ].join("\n"); }).join("\n") + "}",
    /* celu */
    /* Chat: cada conversación se distingue. En compu, línea entre una y otra; en celu, una tarjeta blanca cada una */
    r(R, " .cn-fila", "border-bottom:1px solid #EFE6E7;border-radius:0;padding:13px 10px"), r(R, " .cn-fila:last-child", "border-bottom:0"), r(R, " .cn-fila:hover", "background:#FBF3F5"), r(R, " .cn-fila.on", "background:#F9DCE4;border-radius:var(--np-b);border-bottom-color:transparent"),
    r(R, " .cn-fila b", "color:#2B1E18"), r(R, " .cn-fila .cn-pv| .cn-fila time", "color:#6B5A50"), r(R, " .cn-fila.nuevo b| .cn-fila.nuevo .cn-pv", "color:#2B1E18;font-weight:600"), r(R, " .cn-fila.nuevo time", "color:" + FO + ";font-weight:600"),
    r(R, " .cn-fil button.on", "background:" + F + ";color:#fff"),
    "@media(max-width:899px){" + r(R, " .cn-filas", "display:flex;flex-direction:column;gap:8px;margin:0;padding:6px 0 20px") + r(R, " .cn-fila| .cn-fila:last-child| .cn-fila:hover", "background:#fff;border:0;border-radius:var(--np-r);padding:13px 14px;flex:none") + r(R, " .cn-fila:active", "background:#F9DCE4") + r(R, " .cn-fila.nuevo", "box-shadow:inset 0 0 0 1.5px " + F) + "}",
    /* pantallas bajas: el menú entra entero, sin tapar Luci ni Ajustes */
    "@media(min-width:900px) and (max-height:780px){" + r(R, " .npm", "padding-top:14px") + r(R, " .npm .npm-lg", "height:32px;margin-bottom:10px") + r(R, " .npm .npm-bu", "height:36px") + r(R, " .npm .npm-c", "padding:14px 0 6px") + r(R, " .npm .npm-b", "min-height:35px;margin-bottom:0") + r(R, " .npm hr", "margin-top:7px;margin-bottom:7px") + "}",
    /* iPhone: franja fija del color del encabezado; sin ella el sistema difumina el borde de arriba */
    ".np-tope{display:none}@media(max-width:899px){.np-tope{display:block;position:fixed;top:0;left:0;right:0;height:12px;z-index:4;background:" + F + "}}",
    /* Chat y Movimientos no llevan titulo en el encabezado: queda solo un filo de color, sin franja vacia */
    "@media(max-width:899px){" + r("html:is(.nv-chatd,.nv-movd)" + ids + ids + ids + " body", " header.top", "padding-top:0;padding-bottom:0;height:12px;min-height:0;overflow:hidden") + r("html:is(.nv-chatd,.nv-movd)" + ids + ids + ids + " body", " header.top .brand", "display:none") +
    /* dentro de una conversacion: arriba blanco como su encabezado, y todo mas abajo */
    "html.nv-chatd.cn-dentro .np-tope{background:#fff}" + r("html" + ids + ids + ids + " body", " .cn-cab| .cn-ph", "height:calc(78px + env(safe-area-inset-top,0px));padding-top:calc(16px + env(safe-area-inset-top,0px))") + "}",
    "@media(max-width:899px){" + r(R, " header.top", "padding-top:20px;padding-bottom:18px;margin-bottom:20px") + r(R, " header.top .nvt-eb", "margin:0 0 6px") + r(R, " header.top h2.sec", "margin:0;padding:0") + r("html" + ids + ids + ids + " body", " header.top #nvstTabs", "position:static;margin-top:14px") + r(R, " header.top .brand h1", "padding-bottom:0") + r(R, " .scrim > .sheet", "max-height:calc(100% - 32px)") + r(R, " .sheet .nvsh-x", "margin-top:0;top:4px") + "}",
    "@media(max-width:899px){" + r("html" + ids + " body.nv-arriba:has(#list.nvhoy-on)", " #fab", "display:none") + r(R, " header.top", "background:" + F + ";-webkit-backdrop-filter:none;backdrop-filter:none;transition:none") + r(R, " header.top .brand|" + " header.top .brand *", "color:#fff") + r(R, " header.top .brand h1", "filter:brightness(0) invert(1)") + r(R, " header.top", "width:calc(100% + 32px);max-width:none;min-width:calc(100% + 32px);flex:none;box-shadow:0 0 0 100vmax " + F + ";clip-path:inset(0 -100vmax)") + r(R, " .nvmovp", "padding-top:12px") + r(R, " nav.tabs:not(.nv2) > #tab-hoy[aria-selected=true]::before", "display:none") + ["nvmov-on", "nvf-on", "nh-on"].map(function(c){ return r("html" + ids + " body." + c, " header.top .nvt-eb| header.top h2.sec", "display:none"); }).join("") + r("html" + ids + " body.nv-arriba:has(#list.nvhoy-on)", " #fab", "background:none;top:calc(3px + var(--np-sa,0px))") +
      r(R, " nav.tabs:not(.nv2)", "grid-template-columns:minmax(0,52fr) minmax(0,52fr) minmax(0,58fr) minmax(0,74fr) minmax(0,78fr) minmax(0,51fr);background:" + F + ";border-color:" + F + ";box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none") + r(R, " nav.tabs:not(.nv2) > .tab", "background:none;box-shadow:none;color:#FBE3EA;border-color:transparent") + r(R, " nav.tabs:not(.nv2) > .tab .lb| nav.tabs:not(.nv2) > .tab .ic", "color:#FBE3EA;background:none;box-shadow:none") + r(R, " nav.tabs:not(.nv2) > .tab .ic svg", "stroke:currentColor") +
      r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true]", "background:var(--np-bg);border-top-left-radius:var(--np-0);border-top-right-radius:var(--np-0);border-bottom-left-radius:var(--np-r);border-bottom-right-radius:var(--np-r)") + r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true] .lb| nav.tabs:not(.nv2) > .tab[aria-selected=true] .ic", "color:" + FO) + r(R, " header.top h2.sec| header.top h2.sec *| header.top p| header.top .nvt-eb| header.top .eb", "color:#fff") + r(R, " header.top h2.sec i| header.top h2.sec::after", "color:#F3B7C8") +
      r(R, " nav.tabs:not(.nv2) > .tab .ic svg| nav.tabs:not(.nv2) > .tab .ic svg *", "stroke:#FBE3EA") + r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true] .ic svg| nav.tabs:not(.nv2) > .tab[aria-selected=true] .ic svg *", "stroke:" + FO) +
      r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true]", "position:relative;box-shadow:0 -8px 0 0 var(--np-bg)") + r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true]::before| nav.tabs:not(.nv2) > .tab[aria-selected=true]::after", "content:'';display:block;position:absolute;top:-7px;width:12px;height:12px;margin:0;border:0;border-radius:var(--np-0);opacity:1;transform:none;pointer-events:none") + r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true]::before", "left:-12px;right:auto;background:radial-gradient(circle at 0 100%,transparent 11.5px,var(--np-bg) 12px)") + r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true]::after", "right:-12px;left:auto;background:radial-gradient(circle at 100% 100%,transparent 11.5px,var(--np-bg) 12px)") +
      r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true] ~ #tab-mas[aria-selected=true]", "background:none;box-shadow:none") + r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true] ~ #tab-mas[aria-selected=true]::before| nav.tabs:not(.nv2) > .tab[aria-selected=true] ~ #tab-mas[aria-selected=true]::after", "display:none") + r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true] ~ #tab-mas[aria-selected=true] .lb", "color:#FBE3EA") + r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true] ~ #tab-mas[aria-selected=true] .ic svg *", "stroke:#FBE3EA") +
      r(R, " nav.tabs:not(.nv2) > .tab .n", "box-sizing:border-box;min-width:18px;width:auto;height:18px;min-height:0;padding:0 5px;margin:0;border:0;outline:0;box-shadow:none;border-radius:var(--np-c);background:#fff;color:" + FO + ";font:600 11px/18px Outfit,system-ui,sans-serif;letter-spacing:0;text-align:center;text-indent:0;transform:none") + r(R, " nav.tabs:not(.nv2) > .tab[aria-selected=true] .n", "background:" + F + ";color:#fff") + "}",
    /* Hoy */
    r(R, " #nvHoy", "display:flex;flex-direction:column;gap:14px;font-variant-numeric:tabular-nums;padding-top:6px"), r(H, "> *", "margin:0;width:100%"),
    r(H, ".nvh3-top", "display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:16px;padding:0"), r(H, ".nvh3-top > div:first-child", "min-width:0"), r(H, ".nvh3-eb", "font-size:14px;letter-spacing:0;text-transform:none;font-weight:400;color:#6B5A50"), r(H, ".nvh3-h1", "font-size:28px;line-height:1.15;font-weight:500;letter-spacing:-.03em;margin:2px 0 0;color:#2B1E18"), r(H, ".nvh3-h1 i", "font-style:normal;color:" + F),
    r(H, ".nvh3-act", "display:flex;flex:none;width:auto"), r(H, ".nvh3-act button", "all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:9px;min-height:44px;padding:0 16px;border-radius:var(--np-b);font:400 15px Outfit,system-ui,sans-serif"), r(H, ".nvh3-act svg", "width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;flex:none"),
    r(H, ".nvh3-act button.np-nv", "background:" + F + ";color:#fff;font-weight:500"), r(H, ".nvh3-act button.np-nv:hover", "background:" + FO),
    r(H, ".nvh3-kpis", "order:1;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:14px"), r(H, ".nvk.k1", "display:none"),
    r(H, ".nvk:not(.k3)", "grid-column:span 3;order:0;" + tarj + ";padding:18px 20px;min-height:0;justify-content:flex-start"), r(H, ".nvk.k5", "order:-3"), r(H, ".nvk.k2", "order:-2"), r(H, ".nvk.kp", "order:-1"),
    r(H, ".nvk small", "font-size:14.5px;color:#6B5A50"), r(H, ".nvk small::before", "display:none"), r(H, ".nvk:not(.k3) b", "font-size:26px;font-weight:500;letter-spacing:-.035em;color:#2B1E18;margin:4px 0 2px;line-height:1.15"), r(H, ".nvk:not(.k3) span", "font-size:13px;color:#6B5A50;line-height:1.35"),
    r(H, ".nvh-main", "grid-column:span 8;grid-row:auto;order:1;" + tarj + ";padding:18px 20px;display:block;overflow:visible;min-width:0"), r(H, ".nvh-main .k3", "padding:0;display:block;min-height:0"), r(H, ".nvh-main .k3 svg", "display:none"), r(H, ".nvh-main .k3 > small|.nvh-main .k3 > b", "display:block"), r(H, ".nvh-main .k3 b", "font-size:36px;font-weight:500;letter-spacing:-.04em;line-height:1.15;color:#2B1E18;margin:4px 0 2px"),
    r(H, ".nvh-main .k3 em", "color:#3F5630;font-size:14px;font-weight:500;margin-right:10px"), r(H, ".nvh-main .k3 em[data-baja]", "color:" + FO), r(H, ".nvh-main .k3 span", "color:#6B5A50;font-size:13.5px"),
    r(H, ".npg", "position:relative;margin-top:12px;font:400 13px Outfit,system-ui,sans-serif;color:#6B5A50"), r(H, ".npg-l", "display:flex;gap:16px;align-items:center;min-height:20px;margin-bottom:6px"), r(H, ".npg-l > span", "display:flex;align-items:center;gap:6px"), r(H, ".npg-l > span[hidden]", "display:none"), r(H, ".npg-l b", "font-weight:400"), r(H, ".npg-l i", "width:14px;height:3px;background:" + F), r(H, ".npg-l .p i", "background:#B3A297"),
    r(H, ".npg output", "margin-left:auto;color:#2B1E18;visibility:hidden"), r(H, ".npg.ve output", "visibility:visible"), r(H, ".npg-g", "touch-action:pan-y;cursor:crosshair;min-height:150px"), r(H, ".npg svg", "display:block;overflow:visible"),
    r(H, ".npg text", "font:400 12px Outfit,system-ui,sans-serif;fill:#6B5A50;stroke:none"), r(H, ".npg text.m", "fill:#2B1E18;font-weight:500"), r(H, ".npg path", "fill:none;stroke-linejoin:round;stroke-linecap:round"), r(H, ".npg path.r", "stroke:#EFE6E7;stroke-width:1"), r(H, ".npg path.m", "stroke:#2B1E18;stroke-width:1;stroke-dasharray:3 5"), r(H, ".npg path.p", "stroke:#B3A297;stroke-width:1.6"), r(H, ".npg path.a", "stroke:" + F + ";stroke-width:2.6"), r(H, ".npg path.f", "fill:" + F + ";fill-opacity:.1;stroke:none"), r(H, ".npg circle", "fill:" + F + ";stroke:#fff;stroke-width:2"), r(H, ".npg-q path", "stroke:#2B1E18;stroke-width:1"),
    r(H, ".nvh-meta", "padding:10px 0 0;gap:8px;font-size:14px;color:#2B1E18"), r(H, ".nvh-meta i", "height:6px;background:#F9DCE4;box-shadow:none;border-radius:var(--np-c)"), r(H, ".nvh-meta u", "background:" + F + ""), r(H, ".nvh-meta em", "color:#6B5A50"),
    r(H, ".np-re", "grid-column:span 4;order:2;" + tarj + ";padding:18px 20px 8px;min-width:0"), r(H, ".np-re h2|.hp-h > b|.nvp-h > b", "margin:0;font:500 16.5px/1.3 Outfit,system-ui,sans-serif;letter-spacing:-.01em;color:#2B1E18;display:block;text-transform:none"), H + ".hp-h > b::first-letter," + H + ".nvp-h > b::first-letter{text-transform:uppercase!important}",
    r(H, ".np-re ol", "list-style:none;margin:8px 0 0;padding:0"), r(H, ".np-re li", "border-top:1px solid #EFE6E7"), r(H, ".np-re li.ok", "padding:14px 0;color:#6B5A50;font-size:15px"), r(H, ".np-re li button", "all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:12px;width:100%;min-height:62px;padding:9px 0"),
    r(H, ".np-re .d", "flex:1;min-width:0"), r(H, ".np-re .d b", "display:block;font-size:15px;font-weight:500;line-height:1.3;color:#2B1E18"), r(H, ".np-re .d small", "display:block;font-size:13px;line-height:1.35;color:#6B5A50;margin-top:2px"), r(H, ".np-re .v", "background:#F9DCE4;color:" + FO + ";border-radius:var(--np-b);padding:8px 13px;font-size:14px;font-weight:500;flex:none"), r(H, ".np-re li button:hover .v", "background:" + F + ";color:#fff"),
    r(H, ".nvlb", "order:0;background:#F9DCE4;border:0;border-radius:var(--np-r);box-shadow:none;padding:12px 18px;gap:14px;transform:none"), r(H, ".nvlb .av", "width:36px;height:36px"), r(H, ".nvlb small", "display:none"), r(H, ".nvlb p", "font-size:15px;line-height:1.4;margin:0;color:#2B1E18"), r(H, ".nvlb .bt", "background:none;border:0;color:" + FO + ";font-size:14.5px;font-weight:500;padding:8px 0"),
    r(H, ".nvh3-grid", "order:3;display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:14px;align-items:start"), r(H, ".nvh3-l|.nvh3-r", "display:flex;flex-direction:column;gap:14px;min-width:0"), r(H, ".nvh3-ped", "order:-1"), r(H, ".nvh3-full", "order:4"), r(H, ".nvh3-full:empty", "display:none"), r(H, BL, tarj + ";margin:0;padding:18px 20px;width:100%"),
    r(H, ".nvp-r", "border-top:1px solid #EFE6E7;border-bottom:0;border-radius:0;background:none;cursor:pointer;min-height:54px"), r(H, ".nvp-r b|.nvg-r b|.nvg-r strong", "font-weight:500;color:#2B1E18"), r(H, ".nvp-r em", "border-radius:var(--np-b);font-size:13px;font-weight:500;padding:4px 9px"), r(H, ".nvp-r:hover b", "color:" + F),
    r(H, ".nvp-r em[data-st=hacer]", "background:#F8DCE4;color:#8A2F4C"), r(H, ".nvp-r em[data-st=proceso]", "background:#F7E6C4;color:#74501A"), r(H, ".nvp-r em[data-st=embalar]", "background:#D9E6F3;color:#2F5577"), r(H, ".nvp-r em[data-st=listo]", "background:#DCEBD3;color:#3F5630"),
    r(H, ".nvp-bar|.nvp-bar i", "height:6px"), r(H, ".nvp-bar [data-st=hacer]|.nvp-leg [data-st=hacer] i", "background:" + F), r(H, ".nvp-bar [data-st=proceso]|.nvp-leg [data-st=proceso] i", "background:#D29A3A"), r(H, ".nvp-bar [data-st=embalar]|.nvp-leg [data-st=embalar] i", "background:#5B87AF"), r(H, ".nvp-bar [data-st=listo]|.nvp-leg [data-st=listo] i", "background:#7FA066"), r(H, ".nvp-r .tarde", "color:" + FO + ";font-weight:500"),
    r(H, ".nvp-ver", "background:#F9DCE4;color:" + FO + ";border:0;border-radius:var(--np-b);min-height:42px;font-weight:500"), r(H, ".nvh3-top5 u", "background:" + F), r(H, ".nvh3-top5 li i", "background:#F9DCE4"),
    r(H, ".hp-card .check:not([aria-pressed=true]):not(.on)", "border:1.6px solid #9A877B;background-color:#fff"), r(H, ".pz-cal .d.today", "background:none;border-color:transparent;box-shadow:none;outline-color:transparent"), r(H, ".pz-cal .d.today > span:first-child", "display:inline-grid;place-items:center;width:26px;height:26px;border-radius:var(--np-c);background:" + F + ";color:#fff"),
    r(H, "button:focus-visible", "outline:2px solid " + FO + ";outline-offset:2px"),
    "@media(max-width:1100px){" + r(H, ".nvk:not(.k3)", "grid-column:span 6") + r(H, ".nvh-main|.np-re", "grid-column:1/-1") + r(H, ".nvh3-grid", "grid-template-columns:minmax(0,1fr)") + "}",
    "@media(max-width:760px){" + r(R, " #nvHoy", "gap:10px") + r(H, ".nvh3-kpis|.nvh3-grid|.nvh3-l|.nvh3-r", "gap:10px") + r(H, ".nvh-main", "order:-4;padding:16px") + r(H, ".nvk:not(.k3)", "padding:14px 16px") + r(H, ".nvk:not(.k3) b", "font-size:20px") + r(H, ".nvh-main .k3 b", "font-size:32px") + r(H, ".np-re|" + BL, "padding:16px") + r(H, ".nvh3-act button.np-nv", "display:none") + r(R + " main#list" + ids + ids, " .pc-tabs3", "display:grid;grid-template-columns:1fr 1fr;gap:10px;overflow:visible;grid-auto-flow:row") + r(R + " main#list" + ids + ids, " .pc-tabs3 > .stk-tab", "width:auto;min-width:0;padding:12px 14px;margin:0;grid-area:auto") + r(H, ".npg output", "position:absolute;right:0;top:-22px;font-size:12.5px;background:#fff") + "}",
    "@media(hover:hover){" + r(H, ".nvk:hover|.nvh-main:hover|.nvlb:hover|.hp-card:hover|.nvh3-ped:hover|.pz-cal:hover|.nvh3-pag:hover|.nvh3-top5:hover", "transform:none;box-shadow:none") + r(H, ".nvk:not(.k3):hover b", "color:" + F) + "}"
  ].join("\n");
  var st = el("style"); st.id = "nvtema-keep"; st.textContent = css; document.head.append(st);
  document.body.append(el("div", "np-tope"));
  /* el color que usa el celu alrededor de la hora acompana a la pantalla */
  var MT = document.querySelector('meta[name="theme-color"]'), HC = document.documentElement.classList;
  function hora(){ var c = HC.contains("nv-chatd") && HC.contains("cn-dentro") && innerWidth < 900 ? "#FFFFFF" : F; if (MT && MT.content !== c) MT.content = c; }
  new MutationObserver(hora).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] }); hora();
  /* Nervo 2026 vive aparte: se le pasa el mismo estilo adentro */
  var SH = ":host{--bg:#F1E4E6!important;--sunk:#F8F0F1!important;--ink:#2B1E18!important;--muted:#6B5A50!important;--line:#EBDFE1!important;--acc:" + F + "!important}*" + ids + ".nv27-dk{background:" + F + "!important;border-color:" + F + "!important;color:#fff!important}*" + ids + ".mca{background:#F9DCE4!important;border-color:#F9DCE4!important;color:" + FO + "!important}*" + ids + ".btn.pri{background:" + F + "!important;border-color:" + F + "!important;color:#fff!important}";
  /* cada estado con su color: el desplegable, el fondo del grupo y su botón de agregar */
  var EC = { hacer: ["#F8DCE4", "#8A2F4C", "#EFC3D0"], proceso: ["#F7E6C4", "#74501A", "#EBD29C"], embalar: ["#D9E6F3", "#2F5577", "#BDD2E6"], listo: ["#DCEBD3", "#3F5630", "#C2D9B5"], enviado: ["#CDE5E0", "#1F5A50", "#AED3CB"], revisar: ["#ECE7E2", "#5D524B", "#D8CFC7"], sena: ["#E7DEF4", "#57437A", "#D2C4E8"], cambio: ["#F6DCCF", "#8A4323", "#EBC2AE"], archivo: ["#E4E6E9", "#4C5560", "#CDD1D6"] };
  function deEstado(t){ t = String(t || "").replace(/^[\s→]+/, "").trim().toLowerCase(); return /^para hacer/.test(t) ? "hacer" : /^en proceso$/.test(t) ? "proceso" : /^para embalar/.test(t) ? "embalar" : /^list[oa]( para enviar)?$/.test(t) ? "listo" : /^(enviad[oa]s?\b|entregadas?$)/.test(t) ? "enviado" : /^(para|por|pendiente de) revisar/.test(t) ? "revisar" : /^(esperando seña|reservas?)$/.test(t) ? "sena" : /^(cambios?$|en proc de dev)/.test(t) ? "cambio" : /^(archivado|paquete retirado)/.test(t) ? "archivo" : ""; }
  function marca(e, k){ if ((e.getAttribute("data-np-e") || "") !== k){ if (k) e.setAttribute("data-np-e", k); else e.removeAttribute("data-np-e"); } }
  function estados(s){
    [].forEach.call(s.querySelectorAll("select"), function(e){ var o = e.options[e.selectedIndex]; marca(e, deEstado(o && o.textContent)); });
    [].forEach.call(s.querySelectorAll(".gs"), function(g){ var b = g.querySelector(".gsh b"); marca(g, deEstado(b && b.textContent)); });
    estadosMay(s);
  }
  /* Mayoristas: las mismas etiquetas de estado, con los mismos colores */
  function estadosMay(s){ [].forEach.call(s.querySelectorAll(".mf-chip,.mf-flow .p,div.p"), function(e){ var n = e.firstChild; marca(e, deEstado(n && n.textContent)); }); }
  Object.keys(EC).forEach(function(k){ var c = EC[k], a = "[data-np-e=" + k + "]";
    SH += "*" + ids + a + ":is(select){background-color:" + c[0] + "!important;color:" + c[1] + "!important;border-color:" + c[2] + "!important;font-weight:600!important}" +
      "*" + ids + a + ":is(.mf-chip,.p){background:" + c[0] + "!important;color:" + c[1] + "!important}*" + ids + a + ":is(.gs) .mc{background:color-mix(in srgb," + c[0] + " 62%,#fff)!important}*" + ids + a + ":is(.gs) .mca{background:" + c[1] + "!important;border-color:" + c[1] + "!important;color:#fff!important}*" + ids + a + ":is(.gs) tr.addr > td{background:color-mix(in srgb," + c[0] + " 62%,#fff)!important;color:" + c[1] + "!important}*" + ids + a + ":is(.gs) .gsh small{background:" + c[0] + "!important;color:" + c[1] + "!important}"; });
  function sombra(){ [].forEach.call(document.querySelectorAll(".bz-host"), function(h){ var s = h.shadowRoot; if (!s || s.__npSh) return; s.__npSh = 1; var x = el("style"); x.id = "nvtema-keep"; x.textContent = SH; s.append(x); estados(s); new MutationObserver(function(){ estados(s); }).observe(s, { childList: true, subtree: true, characterData: true }); s.addEventListener("change", function(){ estados(s); }); }); }
  /* los fondos marrones, negros y rosas viejos de los botones pasan a frambuesa en la hoja de estilo (no se toca ningún elemento) */
  var OSC = { "95,76,71": F, "111,78,55": F, "34,34,34": F, "59,36,24": F, "146,71,103": F, "207,106,132": F, "181,51,137": F, "216,112,140": F, "90,62,43": FO, "0,0,0": FO }, vistas = new WeakMap();
  function clave(c){ var m = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(c); return m ? OSC[m[1] + "," + m[2] + "," + m[3]] : null; }
  function regla(x){ if (x.cssRules && x.cssRules.length) [].forEach.call(x.cssRules, regla); var z = x.style; if (!z || /nv-login|npm|nvTapa/.test(x.selectorText || "")) return; ["background-color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color"].forEach(function(k){ var n = clave(z.getPropertyValue(k)); if (n) z.setProperty(k, n, z.getPropertyPriority(k)); }); }
  function hojas(raiz){ [].forEach.call(raiz.styleSheets, function(h){ try { var n = h.cssRules.length; if (h.ownerNode === st || vistas.get(h) === n) return; vistas.set(h, n); [].forEach.call(h.cssRules, regla); } catch(e){} }); }
  function repasar(){ hojas(document); [].forEach.call(document.querySelectorAll(".bz-host"), function(h){ if (h.shadowRoot) hojas(h.shadowRoot); }); }
  var tr = 0; new MutationObserver(function(ms){ if (!tr && ms.some(function(m){ return m.addedNodes.length; })) tr = requestAnimationFrame(function(){ tr = 0; repasar(); }); }).observe(document.documentElement, { childList: true, subtree: true }); repasar();
  new MutationObserver(sombra).observe(document.body, { childList: true, subtree: true }); sombra();
  if (window.__nvHoy3Run) try { window.__nvHoy3Run(); } catch(e){}
})();
