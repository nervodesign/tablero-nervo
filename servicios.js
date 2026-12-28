
/* Nervo · Servicios (dic 2026): los pagos fijos del local (luz, agua, internet…) con sus números, el vencimiento y si ya se pagó.
   Vive en Plata → Proveedores y pagos → Servicios. Cada servicio es una fila de "registros" (tabla "servicios"); los números NO van en este archivo.
   No toca Finanzas: el pago se carga en Movimientos como siempre. */
(function(){
  if (window.__nvServ) return;
  var MES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var DATA = null, ERR = false, ON = false, CAJA = null, ULT = 0;
  function SB(){ return window.__sb; }
  function soy(){ try { return window.__nv.S.soy || ""; } catch(e){ return ""; } }
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function plata(v){ return "$ " + Math.round(Number(v) || 0).toLocaleString("es-AR"); }
  function dos(n){ return String(n).padStart(2, "0"); }
  function hoy(){ var d = new Date(); return d.getFullYear() + "-" + dos(d.getMonth() + 1) + "-" + dos(d.getDate()); }
  function fecha(f){ var p = String(f || "").split("-"); return p.length === 3 ? +p[2] + " de " + MES[p[1] - 1] + (p[0] !== hoy().slice(0, 4) ? " de " + p[0] : "") : ""; }
  function faltan(f){ var a = f.split("-"), b = hoy().split("-"); return Math.round((Date.UTC(a[0], a[1] - 1, a[2]) - Date.UTC(b[0], b[1] - 1, b[2])) / 864e5); }
  function cuando(f){ var d = faltan(f); return d < -1 ? "Venció hace " + -d + " días" : d === -1 ? "Venció ayer" : d === 0 ? "Vence hoy" : d === 1 ? "Vence mañana" : d <= 10 ? "Vence en " + d + " días" : "Vence el " + fecha(f); }
  function nid(p){ return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function boletas(s){ return (s.boletas || []).slice().sort(function(a, b){ return a.vence < b.vence ? -1 : 1; }); }
  function abiertas(s){ return boletas(s).filter(function(b){ return !b.pagada; }); }

  /* ---------- leer y guardar (de a un servicio, sobre lo último guardado: nadie pisa a nadie) ---------- */
  function leer(){
    if (!SB()) return Promise.resolve();
    ULT = Date.now();
    return SB().from("registros").select("id,data").eq("tabla", "servicios").eq("borrado", false).order("id").then(function(r){
      if (r.error) throw r.error; ERR = false;
      DATA = (r.data || []).map(function(x){ return Object.assign({}, x.data, { id: x.id }); }).sort(function(a, b){ return String(a.nombre).localeCompare(String(b.nombre), "es"); });
    }).catch(function(){ ERR = !DATA; }).then(pintar);
  }
  function cambiar(id, fn, n){
    n = n || 0;
    return SB().from("registros").select("data,actualizado").eq("tabla", "servicios").eq("id", id).eq("borrado", false).maybeSingle().then(function(r){
      if (r.error) throw r.error; if (!r.data) throw new Error("no está");
      var d = JSON.parse(JSON.stringify(r.data.data || {})); fn(d);
      var q = SB().from("registros").update({ data: d, actualizado: new Date().toISOString(), por: soy() }).eq("tabla", "servicios").eq("id", id);
      q = r.data.actualizado ? q.eq("actualizado", r.data.actualizado) : q.is("actualizado", null);
      return q.select("id").then(function(z){ if (z.error) throw z.error; if (!(z.data || []).length){ if (n > 4) throw new Error("ocupado"); return cambiar(id, fn, n + 1); } });
    }).then(function(x){ return n ? x : leer(); });
  }
  function crear(d){
    var id = nid("sv"); return SB().from("registros").insert({ tabla: "servicios", id: id, data: Object.assign({ id: id, boletas: [] }, d), borrado: false, actualizado: new Date().toISOString(), por: soy() }).then(function(r){ if (r.error) throw r.error; return leer(); });
  }
  function archivar(id){ return SB().from("registros").update({ borrado: true, actualizado: new Date().toISOString(), por: soy() }).eq("tabla", "servicios").eq("id", id).select("id").then(function(r){ if (r.error || !(r.data || []).length) throw r.error || new Error("no"); return leer(); }); }

  /* ---------- ventanita para cargar ---------- */
  function ventana(titulo, campos, boton, listo, extra){
    if (document.querySelector(".nvsv-cap")) return;
    var vuelve = document.activeElement, cap = h("div", "nvsv-cap"), f = h("form", "nvsv-f"), t = h("h2", null, titulo), I = {}; t.id = "nvsv-t";
    f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-labelledby", "nvsv-t"); f.noValidate = true; f.append(t);
    campos.forEach(function(c){
      var l = h("label", null, c.t), i = h("input"); i.type = c.tipo === "fecha" ? "date" : "text"; i.autocomplete = "off"; if (c.ej) i.placeholder = c.ej; if (c.v) i.value = c.v; I[c.k] = i;
      if (c.tipo === "plata"){ i.inputMode = "numeric"; if (c.v) i.value = plata(c.v); i.addEventListener("input", function(){ var n = i.value.replace(/\D/g, "").slice(0, 11); i.value = n ? plata(+n) : ""; }); }
      l.append(i); f.append(l);
    });
    var nota = h("p", "no-ok"), pie = h("div", "pie"), no = h("button", "b2", "Cancelar"), si = h("button", "b1", boton); nota.setAttribute("role", "alert"); no.type = "button"; si.type = "submit"; pie.append(no, si); f.append(nota, pie);
    function cerrar(){ cap.remove(); document.removeEventListener("keydown", tecla, true); if (vuelve && vuelve.isConnected) vuelve.focus(); }
    function tecla(e){
      if (e.key === "Escape"){ e.stopPropagation(); cerrar(); }
      if (e.key === "Tab"){ var L = f.querySelectorAll("input,button"), a = L[0], z = L[L.length - 1]; if (e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); } }
    }
    function mandar(p){ [].forEach.call(f.querySelectorAll("button"), function(b){ b.disabled = true; }); p.then(cerrar, function(){ [].forEach.call(f.querySelectorAll("button"), function(b){ b.disabled = false; }); nota.textContent = "No se pudo guardar. Revisá internet y probá de nuevo."; }); }
    if (extra){ var x = h("button", "bx", extra.t), seguro = false; x.type = "button"; x.onclick = function(){ if (!seguro){ seguro = true; x.textContent = extra.seguro; return; } mandar(extra.f()); }; f.append(x); }
    no.onclick = cerrar; cap.addEventListener("pointerdown", function(e){ if (e.target === cap) cerrar(); }); document.addEventListener("keydown", tecla, true);
    f.onsubmit = function(e){
      e.preventDefault(); var o = {}, mal = null;
      campos.forEach(function(c){ var v = I[c.k].value.trim(); if (c.tipo === "plata") v = +v.replace(/\D/g, "") || 0; o[c.k] = v; if (c.hace && !v && !mal) mal = c; });
      if (mal){ nota.textContent = mal.hace; I[mal.k].focus(); return; }
      mandar(listo(o));
    };
    cap.append(f); document.body.append(cap); I[campos[0].k].focus();
  }
  var CAMPOS = [{ k: "nombre", t: "Servicio", ej: "Internet", hace: "Poné el nombre del servicio." }, { k: "cliente", t: "Número de cliente" }, { k: "contrato", t: "Contrato o cuenta" }, { k: "nota", t: "Dónde se paga (opcional)" }];
  function editar(s){
    ventana(s ? s.nombre : "Nuevo servicio", CAMPOS.map(function(c){ return Object.assign({}, c, { v: s ? s[c.k] : "" }); }), "Guardar", function(o){ return s ? cambiar(s.id, function(d){ Object.assign(d, o); }) : crear(o); },
      s ? { t: "Sacar de la lista", seguro: "Tocá de nuevo para sacarlo", f: function(){ return archivar(s.id); } } : null);
  }
  function boleta(s, b){
    ventana((b ? "Boleta de " : "Cargar boleta de ") + s.nombre, [{ k: "vence", t: "Vence el", tipo: "fecha", v: b && b.vence, hace: "Elegí la fecha de vencimiento." }, { k: "monto", t: "Monto", tipo: "plata", ej: "$ 45.000", v: b && b.monto, hace: "Poné el monto." }], "Guardar", function(o){
      return cambiar(s.id, function(d){ d.boletas = d.boletas || []; var y = b && d.boletas.find(function(z){ return z.id === b.id; }); if (y) Object.assign(y, o); else d.boletas.push(Object.assign({ id: nid("b"), por: soy() }, o)); });
    }, b ? { t: "Borrar esta boleta", seguro: "Tocá de nuevo para borrarla", f: function(){ return cambiar(s.id, function(d){ d.boletas = (d.boletas || []).filter(function(z){ return z.id !== b.id; }); }); } } : null);
  }
  function pagar(s, b, si, bt){
    bt.disabled = true; bt.textContent = "Guardando…";
    cambiar(s.id, function(d){ var y = (d.boletas || []).find(function(z){ return z.id === b.id; }); if (y){ if (si){ y.pagada = hoy(); y.pago = soy(); } else { delete y.pagada; delete y.pago; } } }).then(null, function(){ bt.disabled = false; bt.textContent = "No se guardó. Probar de nuevo"; });
  }
  function dato(t, v){
    var b = h("button", "dato"); b.type = "button"; b.setAttribute("aria-label", "Copiar " + t.toLowerCase() + " " + v); var c = h("i", null, "Copiar");
    b.append(h("small", null, t), h("b", null, v), c);
    b.onclick = function(){ navigator.clipboard.writeText(v).then(function(){ c.textContent = "Copiado"; setTimeout(function(){ c.textContent = "Copiar"; }, 1600); }, function(){ c.textContent = "No se pudo"; }); }; return b;
  }

  /* ---------- pantalla ---------- */
  function tarjeta(s){
    var c = h("section", "sv"), cab = h("div", "cab"), ed = h("button", "lk", "Editar"); ed.type = "button"; ed.setAttribute("aria-label", "Editar " + s.nombre); ed.onclick = function(){ editar(s); };
    cab.append(h("h3", null, s.nombre), ed); c.append(cab);
    var D = h("div", "datos"); if (s.cliente) D.append(dato("N° de cliente", s.cliente)); if (s.contrato) D.append(dato("Contrato", s.contrato)); if (D.children.length) c.append(D);
    if (s.nota) c.append(h("p", "nota", s.nota));
    abiertas(s).forEach(function(b){
      var f = h("div", "bo" + (faltan(b.vence) < 0 ? " mal" : faltan(b.vence) <= 3 ? " ya" : "")), i = h("button", "in"), p = h("button", "b1", "Ya se pagó"); i.type = p.type = "button"; i.setAttribute("aria-label", "Cambiar boleta de " + plata(b.monto));
      i.append(h("b", null, plata(b.monto)), h("span", null, cuando(b.vence))); i.onclick = function(){ boleta(s, b); }; p.onclick = function(){ pagar(s, b, true, p); }; f.append(i, p); c.append(f);
    });
    var mas = h("button", "b2", "Cargar boleta"); mas.type = "button"; mas.onclick = function(){ boleta(s); }; c.append(mas);
    var P = boletas(s).filter(function(b){ return b.pagada; }).reverse();
    if (P.length){
      var d = h("details"), su = h("summary", null, P.length === 1 ? "1 boleta pagada" : P.length + " boletas pagadas"); d.append(su); d.open = !!ABI[s.id]; d.addEventListener("toggle", function(){ ABI[s.id] = d.open; });
      P.slice(0, 24).forEach(function(b){ var l = h("div", "pg"), x = h("button", "lk", "Deshacer"); x.type = "button"; x.onclick = function(){ pagar(s, b, false, x); }; l.append(h("span", null, "Pagada el " + fecha(b.pagada) + (b.pago ? " · " + b.pago.charAt(0).toUpperCase() + b.pago.slice(1) : "")), h("b", null, plata(b.monto)), x); d.append(l); });
      c.append(d);
    }
    return c;
  }
  var ABI = {}, CLAVE = "";
  function pintar(){
    if (!ON || !CAJA) return;
    var k = hoy() + ERR + JSON.stringify(DATA); if (k === CLAVE && CAJA.children.length) return; CLAVE = k;
    var F = document.createDocumentFragment(), T = h("div", "arr"), tt = h("div"), mas = h("button", "b1", "Nuevo servicio"); mas.type = "button"; mas.onclick = function(){ editar(null); };
    var A = []; (DATA || []).forEach(function(s){ A = A.concat(abiertas(s)); });
    tt.append(h("h2", null, !DATA ? "Servicios" : A.length ? "Falta pagar " + plata(A.reduce(function(t, b){ return t + (+b.monto || 0); }, 0)) : "Nada para pagar"), h("p", null, "Marcar una boleta como pagada no mueve la plata: el pago cargalo en Movimientos, como siempre.")); T.append(tt, mas); F.append(T);
    if (!DATA) F.append(h("p", "vacio", ERR ? "No se pudo cargar. Revisá internet y volvé a entrar." : "Cargando…"));
    else if (!DATA.length) F.append(h("p", "vacio", "Sumá el primero: luz, agua, internet, alquiler."));
    else { var G = h("div", "gr"); DATA.forEach(function(s){ G.append(tarjeta(s)); }); F.append(G); }
    CAJA.replaceChildren(F);
  }
  function abrir(){
    var L = document.getElementById("list"); if (!L) return;
    ON = true; document.body.classList.add("nvsv-on"); if (!CAJA){ CAJA = h("div"); CAJA.id = "nvServ"; } L.parentNode.insertBefore(CAJA, L.nextSibling); CLAVE = ""; pintar(); leer(); window.scrollTo(0, 0);
  }
  function cerrar(){ if (!ON) return; ON = false; document.body.classList.remove("nvsv-on"); if (CAJA) CAJA.remove(); }
  /* lo que hay que resolver en Hoy: boletas vencidas o que vencen en los próximos 5 días */
  function pendientes(){
    if (SB() && Date.now() - ULT > (DATA ? 6e5 : 3e4)) leer();
    var o = []; (DATA || []).forEach(function(s){ abiertas(s).forEach(function(b){ if (faltan(b.vence) <= 5) o.push({ t: "Pagar " + s.nombre, s: cuando(b.vence), v: plata(b.monto), f: ir }); }); }); return o;
  }
  function ir(){ var t = document.getElementById("tab-pagos"); if (t) t.click(); setTimeout(abrir, 60); }
  document.addEventListener("click", function(e){ if (ON && e.target.closest && e.target.closest("nav.tabs .tab")) cerrar(); }, true);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden && ON) leer(); });

  var st = h("style"); st.id = "nvtema-keep"; st.textContent =
    "body.nvsv-on main#list,body.nvsv-on #gGrH,html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7) body.nvsv-on #fab{display:none!important}@media (max-width:640px){html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7) body #gSeg{display:flex!important;width:100%!important}html:not(#z1):not(#z2):not(#z3):not(#z4):not(#z5):not(#z6):not(#z7) body #gSeg button{flex:1 1 auto!important;padding:9px 5px!important;font-size:13px!important}}" +
    "#nvServ,.nvsv-cap{--r:14px;--ri:10px;color:#2B1E18;font-family:Outfit,system-ui,sans-serif}#nvServ{padding-bottom:110px}" +
    "#nvServ *,.nvsv-cap *{box-sizing:border-box}#nvServ h2,#nvServ h3,#nvServ p,.nvsv-cap h2,.nvsv-cap p{margin:0}" +
    "#nvServ button,.nvsv-cap button{font:inherit;font-size:15px;border:0;cursor:pointer;min-height:44px}#nvServ button:focus-visible,.nvsv-cap button:focus-visible,#nvServ summary:focus-visible{outline:2px solid #8E2447;outline-offset:2px}" +
    "#nvServ .b1,.nvsv-cap .b1{background:#A83258;color:#fff;border-radius:var(--ri);padding:0 18px;font-weight:500}#nvServ .b2,.nvsv-cap .b2{background:#F9DCE4;color:#8E2447;border-radius:var(--ri);padding:0 18px;font-weight:500}#nvServ button:disabled,.nvsv-cap button:disabled{opacity:.6;cursor:default}" +
    "#nvServ .lk{background:none;color:#8E2447;padding:0 4px;font-size:14px}" +
    "#nvServ .arr{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin:6px 0 22px}#nvServ h2{font-size:24px;font-weight:500;letter-spacing:-.01em}#nvServ .arr p{color:#6B5A50;font-size:14px;margin-top:4px;max-width:46ch;line-height:1.45}#nvServ .arr .b1{flex:none}" +
    "#nvServ .vacio{color:#6B5A50;font-size:15px;padding:24px 0}#nvServ .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:16px;align-items:start}" +
    "#nvServ .sv{background:#fff;border-radius:var(--r);padding:14px 18px 18px}#nvServ .cab{display:flex;justify-content:space-between;align-items:center}#nvServ h3{font-size:18px;font-weight:500}" +
    "#nvServ .datos{margin:2px 0 14px}#nvServ .dato{display:grid;grid-template-columns:1fr auto;width:100%;text-align:left;background:none;padding:8px 0;border-top:1px solid #F1E4E6;color:inherit;align-items:center}#nvServ .dato small{font-size:13px;color:#6B5A50;grid-column:1}#nvServ .dato b{font-weight:500;font-size:16px;grid-column:1;font-variant-numeric:tabular-nums}#nvServ .dato i{font-style:normal;font-size:14px;color:#8E2447;grid-column:2;grid-row:1/3}" +
    "#nvServ .nota{font-size:14px;color:#6B5A50;margin-bottom:14px}#nvServ .bo{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#F6EFF0;border-radius:var(--ri);padding:8px 8px 8px 14px;margin-bottom:10px}#nvServ .bo.ya{background:#FBEFD2}#nvServ .bo.mal{background:#FADAD6}#nvServ .bo .in{flex:1;min-width:0;background:none;color:inherit;text-align:left;padding:0}#nvServ .bo .in b{display:block;font-weight:500;font-size:16px}#nvServ .bo .in span{font-size:13.5px;color:#4F4038}#nvServ .bo .b1{padding:0 14px;flex:none}" +
    "#nvServ .sv>.b2{width:100%}#nvServ details{margin-top:8px}#nvServ summary{font-size:14px;color:#6B5A50;cursor:pointer;padding:12px 0 6px}#nvServ .pg{display:flex;align-items:center;gap:10px;font-size:14px;border-top:1px solid #F1E4E6}#nvServ .pg span{flex:1}#nvServ .pg b{font-weight:500}" +
    ".nvsv-cap{position:fixed;inset:0;z-index:99990;background:rgba(43,30,24,.45);display:grid;place-items:center;padding:16px;overflow:auto}.nvsv-f{background:#fff;border-radius:var(--r);padding:22px;width:100%;max-width:400px}.nvsv-f h2{font-size:20px;font-weight:500;margin-bottom:16px!important}.nvsv-f label{display:block;font-size:14px;color:#6B5A50;margin-bottom:12px}" +
    ".nvsv-f input{display:block;width:100%;min-width:0;-webkit-appearance:none;appearance:none;margin-top:5px;height:46px;padding:0 12px;border:1px solid #D9C6CA;border-radius:var(--ri);background:#fff;font:inherit;font-size:16px;color:#2B1E18;text-align:left}.nvsv-f input:focus{outline:2px solid #A83258;outline-offset:0;border-color:transparent}.nvsv-f .no-ok{color:#A02A22;font-size:14px;min-height:20px}.nvsv-f .pie{display:flex;gap:10px;margin-top:8px}.nvsv-f .pie button{flex:1}.nvsv-cap .bx{display:block;width:100%;background:none;color:#A02A22;margin-top:8px;font-size:14px}" +
    "@media (max-width:640px){#nvServ .arr{flex-direction:column}#nvServ .arr .b1{width:100%}#nvServ h2{font-size:21px}}";
  document.head.append(st);
  window.__nvServ = { abrir: abrir, cerrar: cerrar, pendientes: pendientes, on: function(){ return ON; }, leer: leer };
})();
