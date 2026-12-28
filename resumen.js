/* Nervo · Así fue el año: resumen interactivo (dic 2026). Solo lee los mismos números del Historial; no cambia ni borra nada. */
(function(){
  if (window.__nvResumen) return;
  var MESL = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"], INI = ["E","F","M","A","M","J","J","A","S","O","N","D"];
  var DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  var Y = 0, P = 0, U = null, HOST = null, R = null, TAPAS = null, FOCO = null;
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function plata(v){ v = Math.round(Number(v) || 0); return (v < 0 ? "−$ " : "$ ") + Math.abs(v).toLocaleString("es-AR"); }
  function mill(v){ var a = Math.abs(v), s = v < 0 ? "−$ " : "$ "; return a >= 1e6 ? s + (a / 1e6).toLocaleString("es-AR", { maximumFractionDigits: 1 }) + " millones" : a >= 1e3 ? s + Math.round(a / 1e3).toLocaleString("es-AR") + " mil" : s + Math.round(a); }
  function nn(v){ return Math.round(Number(v) || 0).toLocaleString("es-AR"); }
  function pct(a, b){ return b ? Math.round(a / b * 100) : 0; }
  function cap(s){ s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
  function lim(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim(); }
  function res(y, m, k){ var H = window.__nvHist; if (!H || !H._resumen || !H._datos()) return null; return (H._conMes && abierto(y) ? H._conMes : H._resumen)(y, m || 0, k); }
  /* en diciembre el año ya se muestra completo, con diciembre hasta hoy; el 1 de enero queda fijo */
  function abierto(y){ var d = new Date(); return y === d.getFullYear() && d.getMonth() === 11; }
  function cerrados(y){ var d = new Date(); return y < d.getFullYear() ? 12 : y > d.getFullYear() ? 0 : d.getMonth() === 11 ? 12 : d.getMonth(); }
  function esKit(x){ return /^kit\b/.test(lim(x.p)); }

  /* ---------- los números ---------- */
  function juntar(y){
    var T = res(y, 0), n = cerrados(y); if (!T || !T.ventas || !n) return null;
    var M = []; for (var i = 1; i <= n; i++){ var r = res(y, i), a = res(y - 1, i); M.push({ m: i, r: r, a: a && a.ventas ? a : null }); }
    var con = M.filter(function(x){ return x.r.tot > 0; }); if (!con.length) return null;
    var ab = abierto(y), cer = ab ? con.filter(function(x){ return x.m < 12; }) : con; if (!cer.length) return null;
    var ord = con.slice().sort(function(a, b){ return b.r.tot - a.r.tot; });
    var ant = res(y - 1, 1), comp = ant && ant.ventas ? res(y - 1, 0, n < 12 ? n : 0) : null;
    var dia = {}, sem = [0,0,0,0,0,0,0];
    T.mi.forEach(function(v){ dia[v.f] = (dia[v.f] || 0) + v.fac; var p = v.f.split("-"); sem[new Date(+p[0], p[1] - 1, +p[2]).getDay()]++; });
    var dm = Object.keys(dia).sort(function(a, b){ return dia[b] - dia[a]; })[0];
    function gente(L, k){ var o = {}; L.forEach(function(v){ var c = lim(v.cli); if (!c || c === "—") return; var x = o[c] = o[c] || { n: v.cli, t: 0, q: 0 }; x.t += v[k]; x.q++; }); return Object.keys(o).map(function(z){ return o[z]; }).sort(function(a, b){ return b.t - a.t; }); }
    return { y: y, n: n, T: T, M: M, mejor: ord[0], peor: ord.filter(function(x){ return cer.indexOf(x) >= 0; }).pop(), prom: cer.reduce(function(a, x){ return a + x.r.tot; }, 0) / cer.length, ab: ab, cer: cer, comp: comp, dm: dm, dmT: dia[dm], sem: sem.indexOf(Math.max.apply(null, sem)), min: gente(T.mi, "fac"), may: gente(T.ma, "t"), con: con };
  }
  function hasta(D){ if (D.ab) return "Enero a diciembre, hasta hoy " + new Date().getDate(); return D.n === 12 ? "Todo " + D.y : "Enero a " + MESL[D.n - 1] + " de " + D.y; }

  /* ---------- cosas a mejorar: salen de los números, con qué hacer ---------- */
  function mejoras(D){
    var T = D.T, L = [];
    function va(peso, t, x, q, tarea){ L.push({ peso: peso, t: t, x: x, q: q, tarea: tarea }); }
    var nc = D.cer[D.cer.length - 1].m, pa = res(D.y - 1, 1), p1 = 0, p0 = 0; if (pa && pa.ventas) for (var i = 1; i <= nc; i++){ p1 += res(D.y, i).tot; p0 += res(D.y - 1, i).tot; }
    var u1 = p0 ? enUsd(D.y, "tot", nc) : null, u0 = p0 ? enUsd(D.y - 1, "tot", nc) : null;
    if (u1 && u0 && p1 > p0 && u1 < u0 * .99) va(95, "Vendimos " + pct(p1 - p0, p0) + "% más en pesos, pero " + pct(u0 - u1, u0) + "% menos en dólares", "El dólar subió más rápido que lo vendido" + (nc < 12 ? ", de enero a " + MESL[nc - 1] : "") + ".", "Revisar los precios cada vez que sube el dólar y mirar las ventas también en dólares.", "Revisar precios según el dólar oficial");
    var neg = D.cer.filter(function(x){ return x.r.fi.length && x.r.res < 0; });
    var may = Object.keys(T.grp).sort(function(a, b){ return T.grp[b] - T.grp[a]; })[0];
    if (neg.length >= 2 && may) va(100, neg.length + " de " + D.cer.length + " meses cerraron en rojo", "Se gastó más de lo que quedó de las ventas. Lo que más pesa: " + may.toLowerCase() + ", " + pct(T.grp[may], T.gas) + "% del gasto.", "Poner un tope de gastos por mes según lo vendido el mes anterior.", "Definir el tope de gastos mensual para " + (D.y + 1));
    if (T.com > 0 && T.fac && T.com / T.fac > .05) va(90, mill(T.com) + " se fueron en comisiones", "Es el " + pct(T.com, T.fac) + "% de lo vendido por minorista: tarjetas, cuotas y envíos descontados.", "Empujar la transferencia. Si se ahorrara una quinta parte, quedarían unos " + mill(T.com / 5) + " más.", "Armar un beneficio por pagar con transferencia");
    if (T.vuelven != null && T.clientes > 20 && T.vuelven / T.clientes < .25) va(80, "Solo " + nn(T.vuelven) + " de " + nn(T.clientes) + " clientes ya habían comprado", "Casi todo lo que se vende es a gente nueva, que es la venta más cara de conseguir.", "Escribirles a quienes ya compraron: gracias, novedades y algo que combine.", "Revisar y prender el mail de primera compra");
    if (D.cer.length >= 6){ var fl = D.cer.slice().sort(function(a, b){ return a.r.tot - b.r.tot; }).slice(0, 2).sort(function(a, b){ return a.m - b.m; }); va(70, cap(MESL[fl[0].m - 1]) + " y " + MESL[fl[1].m - 1] + " fueron los más flojos", "Vendieron " + pct(D.prom - (fl[0].r.tot + fl[1].r.tot) / 2, D.prom) + "% menos que un mes promedio.", "Tener lista una campaña para esas fechas un mes antes.", "Preparar campaña para " + MESL[fl[0].m - 1] + " y " + MESL[fl[1].m - 1]); }
    var ls = T.top.filter(function(x){ return !esKit(x); }), po = ls.filter(function(x){ return x.q <= 2; });
    if (ls.length > 30 && po.length / ls.length > .3) va(60, nn(po.length) + " productos se vendieron una o dos veces", "Son el " + pct(po.length, ls.length) + "% de todo lo que se vendió, y cada uno ocupa fotos, stock y tiempo.", "Mirar cuáles conviene seguir y mostrar más los que ya funcionan.", "Revisar los productos que casi no se vendieron");
    if (D.may.length >= 5 && T.mayT){ var u = D.may.filter(function(c){ return c.q === 1; }); if (u.length / D.may.length > .4) va(75, nn(u.length) + " mayoristas compraron una sola vez", "El mayorista fue el " + pct(T.mayT, T.tot) + "% de lo vendido, con un pedido promedio de " + plata(T.mayT / Math.max(1, T.ma.filter(function(r){ return r.t > 0; }).length)) + ".", "Escribirles en enero con el catálogo nuevo.", "Escribirles a los mayoristas que compraron una sola vez"); }
    var ds = T.mi.filter(function(v){ return v.enviado && v.enviado >= v.f; }).map(function(v){ return Math.round((new Date(v.enviado) - new Date(v.f)) / 864e5); }).sort(function(a, b){ return a - b; });
    if (ds.length >= 30){ var md = ds[Math.floor(ds.length / 2)]; if (md > 7) va(65, md + " días entre la compra y el envío", "Es lo que tardó la mitad de los pedidos con fecha de envío cargada.", "Tener stock de los más vendidos baja la espera y las consultas.", "Definir el stock mínimo de los más vendidos"); }
    return L.sort(function(a, b){ return b.peso - a.peso; }).slice(0, 5);
  }

  /* ---------- páginas ---------- */
  function barra(nombre, v, mx, txt){ var r = h("div", "ba"), a = h("div", "bt"); a.append(h("span", null, nombre), h("b", null, txt)); var p = h("div", "bp"), i = h("i"); i.style.width = Math.max(2, v / mx * 100) + "%"; p.append(i); r.append(a, p); return r; }
  function elegir(ops, cb){ var w = h("div", "eg"); w.setAttribute("role", "group"); ops.forEach(function(o, i){ var b = h("button", i ? null : "on", o[1]); b.type = "button"; b.setAttribute("aria-pressed", i ? "false" : "true"); b.onclick = function(){ [].forEach.call(w.children, function(x){ x.className = x === b ? "on" : ""; x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); cb(o[0]); }; w.append(b); }); return w; }
  function dato(n, t){ var d = h("div", "da"); d.append(h("b", null, n), h("span", null, t)); return d; }
  function titulo(s, t, p){ s.append(h("h2", null, t)); if (p) s.append(h("p", "su", p)); }

  function pTotal(s, D){
    var T = D.T; s.classList.add("fu");
    s.append(h("p", "ep", hasta(D)), h("h2", null, "Así fue nuestro " + D.y), h("div", "gr", plata(T.tot)), h("p", "su", (D.ab ? "es lo que llevamos vendido" : "es lo que vendimos") + (D.comp && D.comp.tot ? ", " + Math.abs(pct(T.tot - D.comp.tot, D.comp.tot)) + "% " + (T.tot >= D.comp.tot ? "más" : "menos") + " que " + (D.ab ? "en todo " + (D.y - 1) : D.n === 12 ? "en " + (D.y - 1) : "en los mismos meses de " + (D.y - 1)) : "") + "."));
    var g = h("div", "ds"); g.append(dato(nn(T.ventas), "ventas"), dato(nn(T.unidades), "productos"), dato(nn(T.clientes), "clientes"), dato(plata(T.ticket), "por venta minorista")); s.append(g);
    var b = h("div", "pa"), i = h("i"); i.style.width = pct(T.fac, T.tot) + "%"; b.append(i); var l = h("div", "pl"); l.append(h("span", null, "Minorista " + pct(T.fac, T.tot) + "%"), h("span", null, "Mayorista " + (100 - pct(T.fac, T.tot)) + "%")); s.append(b, l);
    if (D.ab) s.append(h("p", "no", "Diciembre se actualiza solo. El 1 de enero queda cerrado."));
    if (D.n < 12) s.append(h("p", "no", cap(MESL[D.n]) + (D.n === 11 ? " se suma solo cuando empiece " + (D.y + 1) + "." : " se suma cuando termine el mes.")));
  }
  function pMeses(s, D){
    titulo(s, cap(MESL[D.mejor.m - 1]) + (D.ab && D.mejor.m === 12 ? " es" : " fue") + " el mejor mes", "y " + MESL[D.peor.m - 1] + " el más flojo. Tocá un mes para verlo.");
    var g = h("div", "me"), det = h("div", "ca md"), mx = D.mejor.r.tot, BB = {};
    function ver(x){
      Object.keys(BB).forEach(function(k){ BB[k].setAttribute("aria-pressed", +k === x.m ? "true" : "false"); });
      det.innerHTML = ""; var a = h("div", "mt"); a.append(h("h3", null, cap(MESL[x.m - 1]) + (D.ab && x.m === 12 ? ", hasta hoy" : "")), h("b", null, plata(x.r.tot))); det.append(a);
      var top = x.r.top.filter(function(z){ return !esKit(z); })[0], L = [[x.r.ventas + " ventas", x.a ? "En " + (D.y - 1) + ": " + x.a.ventas : ""]];
      if (x.a && x.a.tot && D.ab && x.m === 12) L.push(["Diciembre de " + (D.y - 1) + ", completo", plata(x.a.tot)]); else if (x.a && x.a.tot) L.push([Math.abs(pct(x.r.tot - x.a.tot, x.a.tot)) + "% " + (x.r.tot >= x.a.tot ? "más" : "menos") + " que " + MESL[x.m - 1] + " de " + (D.y - 1), plata(x.a.tot)]);
      if (top) L.push(["Lo más vendido: " + top.p, top.q + " u."]);
      var du = dol() && dol().mes(D.y, x.m); if (du) L.push(["En dólares", dol().fmt(x.r.tot / du)], ["Dólar oficial promedio", plata(du)]);
      if (x.r.fi.length) L.push(["Gastos del mes", plata(x.r.gas)], ["Lo que quedó", plata(x.r.res) + (du ? " · " + dol().fmt(x.r.res / du) : "")]);
      L.forEach(function(z){ var r = h("div", "li"); r.append(h("span", null, z[0]), h("b", null, z[1])); det.append(r); });
    }
    for (var i = 1; i <= 12; i++) (function(m){
      var x = D.M[m - 1], b = h("button", !x ? "va" : x === D.mejor ? "mj" : x === D.peor ? "pe" : ""); b.type = "button"; BB[m] = b;
      b.setAttribute("aria-label", cap(MESL[m - 1]) + (x ? ": " + plata(x.r.tot) : ": todavía no cerró")); if (!x){ b.disabled = true; delete BB[m]; }
      var c = h("span", "co"), f = h("i"); f.style.height = x ? Math.max(2, x.r.tot / mx * 100) + "%" : "0"; c.append(f); b.append(c, h("small", null, INI[m - 1])); if (x) b.onclick = function(){ ver(x); }; g.append(b);
    })(i);
    s.append(g, det); ver(D.mejor);
    if (D.dm){ var p = D.dm.split("-"); s.append(h("p", "no", "El mejor día fue el " + (+p[2]) + " de " + MESL[p[1] - 1] + ", con " + plata(D.dmT) + " en la minorista. El día que más se vende es el " + DIAS[D.sem] + ".")); }
  }
  function pProductos(s, D){
    var L = D.T.top.filter(function(x){ return !esKit(x); }), kit = D.T.top.filter(esKit)[0]; if (!L.length) return false;
    titulo(s, L[0].p + ", lo más vendido", nn(L[0].q) + " unidades en el año.");
    var c = h("div", "ca");
    function ver(k){ c.innerHTML = ""; var A = L.filter(function(x){ return x[k] > 0; }).sort(function(a, b){ return b[k] - a[k]; }).slice(0, 8); if (!A.length){ c.append(h("p", "su", "Sin productos cargados.")); return; } A.forEach(function(x){ c.append(barra(x.p, x[k], A[0][k], nn(x[k]) + " u.")); }); }
    s.append(elegir([["q", "Todo"], ["qn", "Minorista"], ["qm", "Mayorista"]], ver), c); ver("q");
    if (kit) s.append(h("p", "no", "Aparte, " + nn(kit.q) + " kits eléctricos."));
  }
  function pClientes(s, D){
    var T = D.T; titulo(s, nn(T.nuevos == null ? T.clientes : T.nuevos) + " clientes nuevos", T.vuelven != null ? "y " + nn(T.vuelven) + " que ya habían comprado y volvieron." : null);
    var c = h("div", "ca");
    function ver(k){ c.innerHTML = ""; var A = D[k].slice(0, 6); if (!A.length){ c.append(h("p", "su", "Sin clientes cargados.")); return; } A.forEach(function(x){ c.append(barra(cap(x.n), x.t, A[0].t || 1, plata(x.t))); }); }
    s.append(elegir([["may", "Mayoristas"], ["min", "Minoristas"]], ver), c); ver("may");
    var V = Object.keys(T.via).filter(function(k){ return k !== "Sin identificar"; }).sort(function(a, b){ return T.via[b].t - T.via[a].t; });
    if (V[0]) s.append(h("p", "no", "En la minorista, " + pct(T.via[V[0]].t, T.fac) + "% entró por " + V[0].toLowerCase().replace("tienda web", "la tienda web") + (V[1] ? " y " + pct(T.via[V[1]].t, T.fac) + "% por " + V[1] : "") + "."));
  }
  function pPlata(s, D){
    var T = D.T, G = Object.keys(T.grp).filter(function(k){ return Math.round(T.grp[k]) > 0; }).sort(function(a, b){ return T.grp[b] - T.grp[a]; }); if (!G.length) return false;
    titulo(s, "En qué se fue la plata", plata(T.gas) + " de gastos en el año, con los sueldos adentro.");
    var c = h("div", "ca"); G.forEach(function(k){ c.append(barra(k, T.grp[k], T.grp[G[0]], plata(T.grp[k]))); }); s.append(c);
    var q = h("div", "ca cu"); [["Vendido", T.tot], ["Comisiones", -T.com], ["Gastos y sueldos", -T.gas], ["Quedó", T.res]].forEach(function(x, i){ var r = h("div", "li" + (i === 3 ? " to" : "")); r.append(h("span", null, x[0]), h("b", null, plata(x[1]))); q.append(r); }); s.append(q); if (D.ab) s.append(h("p", "no", "Diciembre todavía no cerró: puede faltar cargar gastos y sueldos."));
  }
  function dol(){ return window.__nvDolar; }
  function enUsd(y, k, n, m){ return dol() ? dol().usd(res, y, m || 0, k, n) : null; }
  function pDolar(s, D){
    var O = dol(), v = enUsd(D.y, "tot", D.n); if (v == null || !v) return false; var T = D.T, a = D.comp && D.comp.tot ? enUsd(D.y - 1, "tot", D.n) : null, F = O.fmt;
    titulo(s, "En dólares vendimos " + F(v), (a ? Math.abs(pct(v - a, a)) + "% " + (v >= a ? "más" : "menos") + " que en " + (D.ab ? "todo " + (D.y - 1) : D.n === 12 ? D.y - 1 : "los mismos meses de " + (D.y - 1)) + ". " : "") + "Cada mes está pasado a su dólar oficial promedio.");
    if (T.fi.length){ var q = h("div", "ca cu"); [["Vendido", v], ["Comisiones", -enUsd(D.y, "com", D.n)], ["Gastos y sueldos", -enUsd(D.y, "gas", D.n)], ["Quedó", enUsd(D.y, "res", D.n)]].forEach(function(x, i){ var r = h("div", "li" + (i === 3 ? " to" : "")); r.append(h("span", null, x[0]), h("b", null, F(x[1]))); q.append(r); }); s.append(q); }
    var c = h("div", "ca dt"), t = h("table"), th = h("tr"), N = function(z){ z = Math.round(z); return (z < 0 ? "−" : "") + Math.abs(z).toLocaleString("es-AR"); }; ["Mes", "Dólar", "Vendido US$", "Quedó US$"].forEach(function(x){ th.append(h("th", null, x)); }); t.append(th);
    D.M.forEach(function(x){ var d = O.mes(D.y, x.m), r = h("tr"); if (!d) return; r.append(h("td", null, cap(MESL[x.m - 1])), h("td", null, plata(d)), h("td", null, N(x.r.tot / d)), h("td", x.r.res < 0 && x.r.fi.length ? "ne" : null, x.r.fi.length ? N(x.r.res / d) : "—")); t.append(r); });
    c.append(t); s.append(c, h("p", "no", "Dólar oficial minorista, precio de venta, según el Banco Central." + (D.ab ? " Diciembre va con el promedio hasta hoy." : "")));
  }
  function pMejorar(s, D){
    var L = mejoras(D); if (!L.length) return false;
    titulo(s, "Para mejorar en " + (D.y + 1), "Sale de nuestros propios números. Lo que quieras hacer, pasalo a tareas.");
    L.forEach(function(x){
      var c = h("div", "ca mo"); c.append(h("h3", null, x.t), h("p", null, x.x), h("p", "qh", x.q));
      if (window.__nvTareaNueva){ var b = h("button", "ta", "Pasar a tareas"); b.type = "button"; b.onclick = function(){ b.disabled = true; b.textContent = "Un segundo…"; Promise.resolve().then(function(){ return window.__nvTareaNueva({ titulo: x.tarea, desc: x.t + ". " + x.q }); }).then(function(ok){ if (ok === false) throw 0; b.textContent = "Ya está en Tareas"; b.classList.add("ok"); }).catch(function(){ b.disabled = false; b.textContent = "No se pudo. Probar de nuevo"; }); }; c.append(b); }
      s.append(c);
    });
  }
  var PG = [pTotal, pMeses, pProductos, pClientes, pPlata, pDolar, pMejorar];

  /* ---------- pantalla ---------- */
  var CSS = ":host{all:initial}*{box-sizing:border-box;margin:0}" +
    ".f{--f:#A83258;--fo:#8E2447;--bg:#F1E4E6;--su:#F9DCE4;--in:#2B1E18;--mu:#6B5A50;position:fixed;inset:0;z-index:99990;background:var(--bg);color:var(--in);font:400 16px/1.45 Outfit,system-ui,sans-serif;display:flex;flex-direction:column;-webkit-font-smoothing:antialiased;transition:background .3s}" +
    ".f.o{background:var(--f);color:#fff}button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:2px solid currentColor;outline-offset:2px}" +
    ".hd{flex:none;padding:calc(env(safe-area-inset-top) + 12px) 20px 0;width:100%;max-width:760px;margin:0 auto}.pr{display:flex;gap:5px}.pr button{flex:1;height:20px;padding:8px 0}.pr i{display:block;height:4px;border-radius:2px;background:currentColor;opacity:.2;transition:opacity .2s}.pr .ya i{opacity:1}" +
    ".f:not(.o) .pr .ya i{background:var(--f)}.hr{display:flex;justify-content:space-between;align-items:center;margin-top:4px}.lg{width:74px;height:17px;display:block}.x{width:44px;height:44px;margin-right:-10px;display:grid;place-items:center}.x svg{width:22px;height:22px;stroke:currentColor;stroke-width:1.8;fill:none;stroke-linecap:round}" +
    ".sc{flex:1;min-height:0;overflow:auto;scrollbar-width:none}.sc::-webkit-scrollbar{display:none}.pg{width:100%;max-width:760px;margin:0 auto;padding:18px 20px 28px;display:flex;flex-direction:column;gap:16px}" +
    "@media (prefers-reduced-motion:no-preference){.pg{animation:e .28s ease-out}@keyframes e{from{opacity:0;transform:translateY(8px)}}.bp i,.co i{animation:none}}" +
    "h2{font-size:28px;line-height:1.15;font-weight:500;letter-spacing:-.02em;text-wrap:balance}h3{font-size:17px;font-weight:500;line-height:1.3}.su{color:var(--mu);margin-top:-8px}.ep{font-size:15px;opacity:.85}.no{font-size:14px;color:var(--mu)}.o .su,.o .no{color:#fff;opacity:.9}" +
    ".fu{min-height:100%;justify-content:center}.gr{font-size:clamp(36px,11vw,64px);font-weight:500;letter-spacing:-.04em;line-height:1.05;white-space:nowrap}.ds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 16px;margin-top:10px}.da b{display:block;font-size:24px;font-weight:500;letter-spacing:-.02em}.da span{font-size:14px;opacity:.88}" +
    ".pa{height:10px;border-radius:5px;background:rgba(255,255,255,.28);overflow:hidden;margin-top:8px}.pa i{display:block;height:100%;background:#fff}.pl{display:flex;justify-content:space-between;font-size:14px;margin-top:-6px}" +
    ".ca{background:#fff;border-radius:16px;padding:18px}.ba+.ba{margin-top:14px}.bt{display:flex;justify-content:space-between;gap:12px;font-size:15px}.bt span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bt b,.li b,.mt b{font-weight:500;white-space:nowrap;font-variant-numeric:tabular-nums}.bp{height:8px;border-radius:4px;background:var(--su);margin-top:6px;overflow:hidden}.bp i{display:block;height:100%;border-radius:4px;background:var(--f)}" +
    ".eg{display:flex;gap:4px;background:var(--su);border-radius:12px;padding:4px;align-self:flex-start;max-width:100%}.eg button{min-height:40px;padding:0 16px;border-radius:9px;font-size:15px;color:var(--fo)}.eg .on{background:var(--f);color:#fff}" +
    ".me{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:4px;height:190px}.me button{display:flex;flex-direction:column;gap:6px;padding:0;height:100%;border-radius:8px}.co{flex:1;display:flex;align-items:flex-end;width:100%;min-height:0}.co i{display:block;width:100%;border-radius:6px 6px 2px 2px;background:#D9A3B4}.mj .co i{background:var(--f)}.pe .co i{background:#8A776C}.me small{font-size:13px;line-height:24px;width:100%;text-align:center;border-radius:6px;color:var(--mu)}.me [aria-pressed=true] small{background:var(--in);color:#fff}.me .va{cursor:default}.va small{opacity:.45}" +
    ".mt{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:6px}.mt b{font-size:20px}.li{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding:9px 0;font-size:15px;border-top:1px solid #F1E4E6}.cu .li:first-child{border-top:0;padding-top:0}.li span{color:var(--mu);min-width:0}.to{padding-bottom:0}.to span{color:var(--in);font-weight:500}.to b{font-size:20px}" +
    ".dt{overflow:hidden}.dt table{width:100%;border-collapse:collapse;font-size:15px;font-variant-numeric:tabular-nums}.dt th{font-weight:400;font-size:13px;color:var(--mu);text-align:right;padding:0 0 8px;vertical-align:bottom;line-height:1.25}.dt td{text-align:right;padding:8px 0;border-top:1px solid #F1E4E6;white-space:nowrap}.dt th:first-child,.dt td:first-child{text-align:left}.dt td:first-child{color:var(--mu)}.dt th+th,.dt td+td{padding-left:10px}.dt .ne{color:#A3242F}" +
    ".mo p{font-size:15px;color:var(--mu);margin-top:4px}.mo .qh{color:var(--in);margin-top:8px}.ta{margin-top:12px;min-height:44px;padding:0 16px;border-radius:10px;background:var(--su);color:var(--fo);font-size:15px;font-weight:500}.ta.ok{background:#E3ECDD;color:#36522C;cursor:default}" +
    ".ft{flex:none;width:100%;max-width:760px;margin:0 auto;padding:10px 20px calc(env(safe-area-inset-bottom) + 14px);display:flex;gap:10px}.ft button{min-height:48px;border-radius:12px;padding:0 20px;font-weight:500}.at{background:var(--su);color:var(--fo)}.si{flex:1;background:var(--f);color:#fff}.o .si{background:#fff;color:var(--fo)}" +
    "@media(min-width:760px){.pg{padding-top:26px;gap:18px}h2{font-size:34px}.ds{grid-template-columns:repeat(4,auto);justify-content:space-between}.me{height:240px;gap:8px}.ft{justify-content:flex-end}.si{flex:none;min-width:180px}}";
  function logo(){ var s = h("span", "lg"); s.setAttribute("role", "img"); s.setAttribute("aria-label", "Nervo"); s.style.cssText = "background:currentColor;-webkit-mask:url(img/nervo-nuevo.svg) left center/contain no-repeat;mask:url(img/nervo-nuevo.svg) left center/contain no-repeat"; return s; }
  function tecla(e){ if (!HOST) return; if (e.key === "Escape") cerrar(); else if (e.key === "ArrowRight") ir(P + 1); else if (e.key === "ArrowLeft") ir(P - 1); else return; e.preventDefault(); }
  function ir(p){
    if (p < 0) return; if (p >= U.pg.length){ cerrar(); return; } P = p; var f = U.f, k = U.pg[p];
    f.classList.toggle("o", k === pTotal); U.sc.innerHTML = ""; var s = h("section", "pg"); k(s, U.D); U.sc.append(s); U.sc.scrollTop = 0;
    [].forEach.call(U.pr.children, function(b, i){ b.className = i <= p ? "ya" : ""; });
    U.at.style.display = p ? "" : "none"; U.si.textContent = p === U.pg.length - 1 ? "Listo" : p ? "Seguir" : "Ver cómo fue";
  }
  function mostrar(D){
    cerrar(); FOCO = document.activeElement; HOST = h("div"); HOST.id = "nv-anio"; R = HOST.attachShadow({ mode: "closed" }); var st = h("style"); st.textContent = CSS;
    var f = h("div", "f"); f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", "Resumen de " + D.y);
    var hd = h("div", "hd"), pr = h("div", "pr"), hr = h("div", "hr"), x = h("button", "x"), sc = h("div", "sc"), ft = h("div", "ft"), at = h("button", "at", "Volver"), si = h("button", "si");
    x.type = at.type = si.type = "button"; x.setAttribute("aria-label", "Cerrar"); x.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'; x.onclick = cerrar;
    if (dol()) dol().traer(function(){ if (U && U.pg[P] === pDolar) ir(P); });
    var pg = PG.filter(function(k){ return k(h("div"), D) !== false; });
    pg.forEach(function(k, i){ var b = h("button"); b.type = "button"; b.setAttribute("aria-label", "Parte " + (i + 1) + " de " + pg.length); b.append(h("i")); b.onclick = function(){ ir(i); }; pr.append(b); });
    hr.append(logo(), x); hd.append(pr, hr); ft.append(at, si); f.append(hd, sc, ft); R.append(st, f);
    at.onclick = function(){ ir(P - 1); }; si.onclick = function(){ ir(P + 1); };
    var x0 = null, y0 = 0; sc.addEventListener("touchstart", function(e){ x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    sc.addEventListener("touchend", function(e){ if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2 && !(dx < 0 && P === U.pg.length - 1)) ir(P + (dx < 0 ? 1 : -1)); }, { passive: true });
    U = { D: D, f: f, sc: sc, pr: pr, at: at, si: si, pg: pg }; document.body.append(HOST); TAPAS = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden"; document.addEventListener("keydown", tecla); ir(0); si.focus({ preventScroll: true });
  }
  function cerrar(){ if (!HOST) return; HOST.remove(); HOST = R = U = null; document.documentElement.style.overflow = TAPAS || ""; document.removeEventListener("keydown", tecla); try { if (FOCO && FOCO.isConnected) FOCO.focus({ preventScroll: true }); } catch(e){} }

  /* la tarjeta del Historial */
  function tarjeta(y){
    var D = juntar(y); if (!D) return null;
    var c = h("button", "nv-anio-t"); c.type = "button"; c.style.cssText = "all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;padding:18px 20px;margin:0 0 16px;background:#A83258;color:#fff;border-radius:var(--nv-anio-r,16px);cursor:pointer;font-family:Outfit,system-ui,sans-serif";
    var t = h("span"), a = h("span", null, "Así fue nuestro " + y), b = h("span", null, "Mejor y peor mes, lo más vendido y qué mejorar en " + (y + 1)), v = h("span", null, "Ver");
    a.style.cssText = "display:block;font-size:19px;font-weight:500;line-height:1.25;color:#fff"; b.style.cssText = "display:block;font-size:14.5px;line-height:1.4;margin-top:2px;color:#fff"; v.style.cssText = "flex:none;background:#fff;color:#8E2447;font-weight:500;font-size:15px;padding:11px 18px;border-radius:var(--nv-anio-b,10px)";
    t.append(a, b); c.append(t, v); c.addEventListener("click", function(){ mostrar(D); }); return c;
  }
  /* en enero avisa una vez en cada aparato que el año que cerró ya está listo */
  function avisar(){
    var d = new Date(), y = d.getFullYear() - 1, k = "nv-anio-" + y; if (d.getMonth() !== 0) return;
    try { if (localStorage.getItem(k)) return; } catch(e){ return; }
    if (document.getElementById("nv-login") || !document.getElementById("tab-hist") || document.hidden || document.getElementById("nv-anio-av")) return;
    var w = h("div"); w.id = "nv-anio-av"; w.setAttribute("role", "status"); w.style.cssText = "position:fixed;z-index:9000;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 92px);width:min(420px,calc(100vw - 32px));background:#fff;color:#2B1E18;border-radius:var(--nv-anio-r,16px);padding:16px 18px;box-shadow:0 14px 40px -10px rgba(43,30,24,.35);font:400 16px/1.4 Outfit,system-ui,sans-serif";
    var t = h("div", null, "Ya está el resumen de " + y); t.style.fontWeight = "500"; var r = h("div"); r.style.cssText = "display:flex;gap:8px;margin-top:12px";
    [["Ver cómo fue", 1], ["Ahora no", 0]].forEach(function(x){ var b = h("button", null, x[0]); b.type = "button"; b.style.cssText = "all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:11px 16px;font-size:15px;font-weight:500;border-radius:var(--nv-anio-b,10px);" + (x[1] ? "background:#A83258;color:#fff;flex:1" : "background:#F9DCE4;color:#8E2447"); b.onclick = function(){ try { localStorage.setItem(k, "1"); } catch(e){} w.remove(); if (x[1]) abrir(y); }; r.append(b); });
    w.append(t, h("div", null, "Quedó guardado en Historial."), r); document.body.append(w);
  }
  function abrir(y){
    y = y || (new Date().getMonth() ? new Date().getFullYear() : new Date().getFullYear() - 1);
    if (window.__nvHist && !window.__nvHist._datos()) window.__nvHist.abrir();
    var n = 0, t = setInterval(function(){ var D = juntar(y); if (D || ++n > 60) clearInterval(t); if (D) mostrar(D); }, 400);
  }
  setInterval(avisar, 4000);
  window.__nvResumen = { tarjeta: tarjeta, abrir: abrir, cerrar: cerrar, _juntar: juntar, _mejoras: mejoras, _mostrar: mostrar, _raiz: function(){ return R; }, _ir: function(p){ ir(p); } };
})();
