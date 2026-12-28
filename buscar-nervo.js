/* Una sola barra para todo el tablero (dic 2026): buscar una venta, un cliente o un producto, ir a una solapa, crear algo o pasarle la pregunta a Luci.
   Solo lee lo que ya está cargado. Con Luci deja el mensaje escrito: lo manda la persona. */
(function(){
  if (window.__nvBuscar) return;
  var D, Q, R, L = [], sel = 0, foco = null, espera = 0;
  function el(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function N(){ return window.__nv || {}; }
  function S(){ return N().S || {}; }
  function nz(s){ return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function une(x){ return Array.isArray(x) ? x.filter(Boolean).join(", ") : String(x == null ? "" : x); }
  function pesos(n){ return n === "" || n == null || isNaN(+n) ? "" : "$\u00a0" + Math.round(+n).toLocaleString("es-AR"); }
  function fecha(f){ var p = String(f || "").slice(0, 10).split("-"); return p.length === 3 ? +p[2] + "/" + +p[1] + "/" + p[0].slice(2) : ""; }
  function A(k){ return (N().abrir || {})[k]; }
  function tocar(id){ var b = document.getElementById(id); if (b) b.click(); }
  /* abre la planilla de ventas ya filtrada en esa venta */
  function venta(k, q){
    tocar("tab-base"); var s = S();
    if (s.bzUI){ s.bzUI.tab = k; s.bzUI.q = q; if (s.bzUI.view) s.bzUI.view[k] = "Todas"; } else { s.bzWant = k; s.bzWantQ = q; }
    N().setTab("base");
  }
  function luci(t){
    /* Luci vive en el chat: primero se abre el chat y, cuando está armado, la conversación con ella */
    N().setTab("chat"); var n = 0;
    (function ir(){
      if (!document.querySelector(".cn-app,.chw")){ if (n++ < 40) setTimeout(ir, 100); return; }
      if (!window.__nvLuciChat) return; window.__nvLuciChat();
      var a = document.querySelector("#nluPane form textarea"); if (a){ a.value = t || ""; a.focus(); }
    })();
  }
  function solapas(){
    return [].filter.call(document.querySelectorAll("nav.tabs button.tab"), function(b){ return b.id && b.id !== "nnBuscar" && b.id !== "tab-mas" && b.style.display !== "none" && !b.hidden && b.id !== "nluNav"; }).map(function(b){
      var c = b.cloneNode(true); [].forEach.call(c.querySelectorAll(".ic,.badge,.nvmov-n,.g-lb,b,em,i"), function(x){ x.remove(); });
      var t = (b.id === "tab-base" ? "Nervo Design " + new Date().getFullYear() : c.textContent.replace(/\d+/g, "").trim());
      return { g: "Ir a", t: t, s: "", x: t, f: function(){ b.click(); } };
    }).filter(function(x){ return x.t; });
  }
  function crear(){
    var a = []; if (A("tarea")) a.push({ g: "Crear", t: "Nueva tarea", s: "", x: "nueva tarea crear agregar", f: function(){ A("tarea")(null); } });
    if (A("rec")) a.push({ g: "Crear", t: "Nuevo recordatorio", s: "", x: "nuevo recordatorio aviso crear agregar", f: function(){ A("rec")(null); } }); return a;
  }
  function todo(){
    var s = S(), B = s.bzData || {}, o = crear().concat(solapas());
    function ventas(k, g){ (B[k] || []).filter(function(r){ return !r.borrado; }).slice().sort(function(a, b){ return String(b.fecha || "").localeCompare(String(a.fecha || "")); }).forEach(function(r){
      var c = String(r.cliente || "Sin nombre").split("|")[0].trim(), n = r.num || r.venta || "";
      o.push({ g: g, t: c, s: [n, fecha(r.fecha), une(r.env || r.estado).toLowerCase(), une(r.prods).slice(0, 70)].filter(Boolean).join(" · "), x: [r.cliente, n, une(r.prods), r.tel, r.mail].join(" "), f: function(){ venta(k, k === "min" && n ? String(n) : c); } }); }); }
    ventas("min", "Ventas minoristas"); ventas("may", "Ventas mayoristas");
    (s.tareas || []).forEach(function(t){ if (t.estado !== "hecha") o.push({ g: "Tareas", t: t.titulo, s: fecha(t.fecha), x: t.titulo + " " + (t.nota || ""), f: function(){ A("tarea")(t); } }); });
    (s.recordatorios || []).forEach(function(r){ if (r.estado !== "hecho") o.push({ g: "Recordatorios", t: r.texto, s: fecha(r.fecha), x: r.texto + " " + (r.nota || ""), f: function(){ A("rec")(r); } }); });
    (s.proveedores || []).forEach(function(p){ o.push({ g: "Proveedores", t: p.proveedor, s: p.alias || "", x: [p.proveedor, p.alias, p.nota].join(" "), f: function(){ A("prov")(p); } }); });
    (s.stock || []).forEach(function(x){ o.push({ g: "Stock", t: x.producto, s: x.cantidad === "" || x.cantidad == null ? "sin contar" : x.cantidad + " u.", x: x.producto + " " + (x.categoria || ""), f: function(){ A("stock")(x); } }); });
    (s.presupuestos || []).forEach(function(x){ var c = x.cliente || {}; o.push({ g: "Presupuestos", t: "#" + x.num + " · " + (c.nombre || "Sin nombre"), s: [fecha(x.fecha), pesos(x.total)].filter(Boolean).join(" · "), x: x.num + " " + Object.keys(c).map(function(k){ return c[k]; }).join(" "), f: function(){ A("presu")(x); } }); });
    (s.catalogo || []).forEach(function(x){ o.push({ g: "Precios", t: x.nombre, s: [x.pmin && "minorista " + pesos(x.pmin), x.pmay && "mayorista " + pesos(x.pmay)].filter(Boolean).join(" · "), x: x.nombre + " precio " + (x.cat || ""), f: function(){ var z = S(); z.pzCQ = x.nombre; z.presView = "cat"; tocar("tab-pres"); z.presView = "cat"; N().setTab("presupuestos"); } }); });
    (s.tejedoras || []).forEach(function(t){ o.push({ g: "Equipo", t: t.nombre, s: "", x: t.nombre + " " + (t.alias || ""), f: function(){ var z = S(); z.provView = "eq"; z.tejView = "pag"; N().setTab("proveedores"); } }); });
    (s.links || []).forEach(function(l){ if (/^https?:/i.test(l.url || "")) o.push({ g: "Links", t: l.nombre || l.url, s: l.url, x: [l.nombre, l.url, l.nota].join(" "), f: function(){ window.open(l.url, "_blank", "noopener"); } }); });
    o.forEach(function(r){ r.n = nz(r.x + " " + r.s); r.m = nz(r.t); }); return o;
  }
  var BASE = [];
  function pintar(){
    var v = Q.value.trim(), w = nz(v).split(/\s+/).filter(Boolean), H, tope = 5; R.replaceChildren(); L = []; sel = 0;
    if (!w.length){ H = BASE.filter(function(r){ return r.g === "Crear" || r.g === "Ir a"; }); tope = 30; }
    else {
      H = BASE.filter(function(r){ return w.every(function(p){ return r.n.indexOf(p) >= 0 || r.m.indexOf(p) >= 0; }); });
      H.forEach(function(r){ r.p = r.m.indexOf(w[0]) === 0 ? 0 : r.m.indexOf(w[0]) > 0 ? 1 : 2; });
    }
    var G = {}, O = []; H.forEach(function(r){ if (!G[r.g]){ G[r.g] = []; O.push(r.g); } G[r.g].push(r); });
    if (w.length) O.sort(function(a, b){ function m(g){ return Math.min.apply(null, G[g].map(function(r){ return r.p; })); } return m(a) - m(b); });
    function fila(r, c){ var b = el("button", "nnb-i" + (c || "")); b.type = "button"; b.id = "nnb" + L.length; b.setAttribute("role", "option"); b.tabIndex = -1; b.append(el("b", null, r.t)); if (r.s) b.append(el("span", null, r.s)); b.onclick = function(){ cerrar(); r.f(); }; var i = L.length; b.onpointermove = function(){ if (sel !== i){ sel = i; marcar(); } }; L.push(b); return b; }
    O.forEach(function(g){
      var a = G[g]; if (w.length) a.sort(function(x, y){ return x.p - y.p; });
      var s = el("div", "nnb-g" + (w.length ? "" : " corta")); s.setAttribute("role", "group"); s.setAttribute("aria-label", g); var h = el("small", null, g); if (a.length > tope) h.append(el("em", null, tope + " de " + a.length)); s.append(h); a.slice(0, tope).forEach(function(r){ s.append(fila(r)); }); R.append(s);
    });
    if (w.length){
      if (!H.length) R.append(el("p", "nnb-v", "No hay nada cargado con “" + v + "”."));
      var s = el("div", "nnb-g"); s.append(fila({ t: "Preguntarle a Luci", s: "“" + v + "”", f: function(){ luci(v); } }, " luci")); R.append(s);
    }
    R.scrollTop = 0; marcar();
  }
  function marcar(ver){ L.forEach(function(b, i){ b.classList.toggle("on", i === sel); b.setAttribute("aria-selected", i === sel); }); if (L[sel]){ Q.setAttribute("aria-activedescendant", L[sel].id); if (ver) L[sel].scrollIntoView({ block: "nearest" }); } }
  function cerrar(){ if (D && D.open) D.close(); }
  function abrir(){
    if (!D){
      D = el("dialog", "nnb"); D.setAttribute("aria-label", "Buscar o pedir");
      var c = el("div", "nnb-c"), x = el("button", "nnb-x", "Cerrar"); x.type = "button"; x.onclick = cerrar;
      Q = el("input"); Q.type = "text"; Q.setAttribute("role", "combobox"); Q.setAttribute("aria-expanded", "true"); Q.setAttribute("aria-controls", "nnbR"); Q.setAttribute("aria-label", "Buscar o pedirle algo a Luci"); Q.placeholder = "Un cliente, un producto, una pregunta…"; Q.autocomplete = "off"; Q.spellcheck = false; Q.enterKeyHint = "go";
      R = el("div", "nnb-r"); R.id = "nnbR"; R.setAttribute("role", "listbox"); c.append(Q, x); D.append(c, R); document.body.append(D);
      Q.oninput = function(){ clearTimeout(espera); espera = setTimeout(function(){ espera = 0; pintar(); }, 60); };
      D.addEventListener("keydown", function(e){
        if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); sel = Math.max(0, Math.min(L.length - 1, sel + (e.key === "ArrowDown" ? 1 : -1))); marcar(true); }
        else if (e.key === "Enter" && e.target === Q && !e.isComposing){ e.preventDefault(); if (espera){ clearTimeout(espera); espera = 0; pintar(); } if (L[sel]) L[sel].click(); }
        e.stopPropagation();
      });
      D.addEventListener("click", function(e){ if (e.target === D) cerrar(); });
      D.addEventListener("close", function(){ BASE = []; if (foco && foco.isConnected) foco.focus({ preventScroll: true }); });
    }
    if (D.open) return; foco = document.activeElement; BASE = todo(); Q.value = ""; pintar(); D.showModal(); Q.focus();
  }
  window.__nvBuscar = { abrir: abrir, venta: venta, luci: luci };
  window.addEventListener("keydown", function(e){
    if (D && D.open){ if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"){ e.preventDefault(); e.stopImmediatePropagation(); cerrar(); } return; }
    if (!S().loaded) return;
    var t = e.target || {}, k = (e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k", b = e.key === "/" && !e.metaKey && !e.ctrlKey && !/INPUT|TEXTAREA|SELECT/.test(t.tagName || "") && !t.isContentEditable && !(t.shadowRoot && t.shadowRoot.activeElement);
    if (!(k || b) || document.querySelector("#sheetHost .scrim,.tkov,dialog[open]")) return;
    e.preventDefault(); e.stopImmediatePropagation(); abrir();
  }, true);
  var P = "html" + [1,2,3,4,5,6,7,8,9,10,11,12].map(function(n){ return ":not(#n" + n + ")"; }).join("") + " body ";
  function r(s, d){ return s.split("|").map(function(x){ return P + x; }).join(",") + "{" + d.split(";").map(function(x){ return x + "!important"; }).join(";") + "}"; }
  var st = el("style"); st.id = "nvtema-keep"; st.textContent = [
    ":root{--nb-r:16px;--nb-i:10px}",
    P + "dialog.nnb:not([open]){display:none!important}",
    r("dialog.nnb", "position:fixed;inset:0;margin:11vh auto auto;width:min(640px,calc(100vw - 32px));max-width:none;max-height:min(600px,76vh);padding:0;border:0;border-radius:var(--nb-r);background:#fff;color:#35261E;box-shadow:0 24px 70px rgba(53,38,30,.22);overflow:hidden;font-family:Outfit,system-ui,sans-serif"), P + "dialog.nnb[open]{display:flex!important;flex-direction:column!important}",
    P + "dialog.nnb::backdrop{background:rgba(53,38,30,.28)}",
    r(".nnb-c", "display:flex;align-items:center;gap:12px;padding:0 20px;border-bottom:1px solid #EFE6E7;flex:none"),
    r(".nnb-c input", "flex:1;min-width:0;height:60px;border:0;outline:0;background:none;box-shadow:none;padding:0;margin:0;font:400 18px Outfit,system-ui,sans-serif;letter-spacing:-.02em;color:#35261E"), P + ".nnb-c input::placeholder{color:#6F6058!important;opacity:1!important}",
    r(".nnb-x", "border:0;background:none;color:#8E2447;font:500 14px Outfit,system-ui,sans-serif;min-height:44px;padding:0;cursor:pointer"),
    r(".nnb-r", "overflow-y:auto;overscroll-behavior:contain;padding:8px 10px 14px;flex:1;min-height:0"),
    r(".nnb-g", "padding:8px 0 2px;display:block"), r(".nnb-g > small", "display:flex;justify-content:space-between;padding:4px 10px;font-size:13px;color:#6F6058;font-weight:400"), r(".nnb-g > small em", "font-style:normal"),
    r(".nnb-i", "display:flex;align-items:baseline;gap:12px;width:100%;min-height:44px;padding:11px 10px;border:0;background:none;border-radius:var(--nb-i);text-align:left;cursor:pointer;font:400 15px/1.4 Outfit,system-ui,sans-serif;color:#35261E;box-shadow:none"),
    r(".nnb-i b", "font-weight:500;flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"), r(".nnb-i span", "flex:1 1 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px;color:#6F6058"),
    r(".nnb-i.on", "background:#F9DCE4"), r(".nnb-i.luci b", "color:#8E2447"), r(".nnb-v", "margin:0;padding:18px 10px 6px;font-size:15px;color:#6F6058"),
    "@media(min-width:600px){" + r(".nnb-g.corta", "display:grid;grid-template-columns:1fr 1fr") + r(".nnb-g.corta > small", "grid-column:1/-1") + "}",
    r("#nnBuscar", "display:none"),
    "@media(min-width:900px){" + r("nav.tabs #nnBuscar", "display:flex;order:4;align-items:center;gap:10px;min-height:40px;width:100%;padding:0 10px;margin:4px 0 2px;border:1px solid #DDD0C0;border-radius:var(--nb-i);background:#fff;color:#6F6058;font:400 14px Outfit,system-ui,sans-serif;cursor:pointer;text-align:left") + r("#nnBuscar span", "flex:1") + r("#nnBuscar kbd", "font:inherit;font-size:12px;color:#6F6058;background:none;border:0;padding:0") + r("#nnBuscar:hover", "border-color:#8E2447;color:#35261E") + "}",
    r("#nnBuscar svg|.nn-bar svg", "width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round"),
    "@media(max-width:600px){" + r("dialog.nnb", "margin:0;width:100vw;max-height:none;height:100dvh;border-radius:0;padding-top:env(safe-area-inset-top)") + "}",
    "@media(prefers-reduced-motion:no-preference){" + P + "dialog.nnb[open]{animation:nnbA .16s ease-out}}@keyframes nnbA{from{opacity:0;transform:translateY(-6px)}}"
  ].join("\n"); document.head.append(st);
})();
