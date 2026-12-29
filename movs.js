window.TACHO = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
/* #movimientos: cada mensaje del canal pasa por la IA y queda "pendiente de aprobación" en la solapa Movimientos */
(function(){
  if (window.__nvMov) return; window.__nvMov = 1;
  var SB = window.__sb; if (!SB) return;
  /* el lector (sin IA) viene en su propio archivo */
  (function(){ if (window.__nvLector) return; var cs = document.currentScript, v = cs && /[?&]v=(\d+)/.exec(cs.src);
    var sc = document.createElement("script"); sc.src = "lector.js" + (v ? "?v=" + v[1] : "?t=" + Date.now()); document.head.appendChild(sc); })();
  var CANAL = "mov", DESDE = Date.parse("2026-11-18T00:00:00-03:00");
  var TIPOS = [["venta","Venta minorista","+"],["mayorista","Venta mayorista","+"],["sena","Seña","+"],["pago","Pago","-"],["sueldo","Sueldo","-"],["envio","Envío","-"],["otro","Otro",""]];
  var QUIEN = { "eugeabdon@gmail.com": "euge", "mpauabdon@gmail.com": "pau", "nervodesigncordoba@gmail.com": "nervo" };
  var NOM = { euge: "Euge", pau: "Pau", nervo: "Nervo" };
  var CATS = ["1.1 VENTA MIN. EFTVO", "1.2 VENTA MIN. TARJETA FACTURADA", "1.3 VENTA MIN. TARJETA NO FACTURADA", "1.4 VENTA MIN. TRANSFERENCIA FACTURADA", "1.5 VENTA MIN. TRANSFERENCIA NO FACTURADA", "1.6 VENTA MAY. NO FACTURADA", "1.7 VENTA MAY. FACTURADA", "1.8 DEVOLUCIÓN RECIBIDA", "2.1 SUELDO - SUELDO PAU", "2.2 SUELDO - SUELDO EUGE", "2.3 MO - HERRERO GABRIEL", "2.4 MO - TEJEDORA LAURA", "2.5 MO - EMP DEPÓSITO DAMIÁN", "2.6 MO - TEJEDORA RAQUEL", "2.7 MO - TEJEDORA IRIS", "2.8 PEDRO CARPINTERO", "3.1 COMPRA PRODUCTOS - REVENTA", "3.2 INSUMO - HIERRO", "3.3 INSUMO - HILOS Y TEJIDOS", "3.4 INSUMO - KITS ELÉCTRICOS", "3.5 INSUMO- ADHESIVOS Y TERMINACIONES", "3.6 INSUMO - FERRETERÍA Y OTROS", "4.1 LOGISTICA - ET. DE TRANSP. PAG. X NERVO", "4.2 LOGISTICA - ET. DE TRANSP. PAG. X CLIENTE", "4.3 EMBALAJE - MATERIALES", "4.4 EMBALAJE- PACKAGING DE MARCA", "4.5 GASTOS DE ENVIOS PROVEEDORES", "5.1 FIJO - CONTADOR", "5.2 FIJO- MONOTRIBUTO E IMPUESTOS", "5.3 FIJO - ALQUILER DEPÓSITO", "5.4 FIJO - PLATAFORMAS DIGITALES", "5.5 FIJO - SERVICIOS DEPOSITO", "6.1 MKT - PUBLICIDAD DIGITAL", "6.2 MANTENIMIENTO - DEPÓSITO Y EQUIPOS", "6.3 OPERATIVO - COMIDAS Y VIÁTICOS", "6.4 OPERATIVO - REGALOS Y EVENTOS", "6.5 OPERATIVO -  LIMPIEZA Y DEPÓSITO", "6.6 DEVOLUCION AL CLIENTE", "7.4 FINANCIERO - SALDO INICIAL"];
  var GRUPOS_FIN = { "1": "1.0 INGRESOS", "2": "2.0 MANO DE OBRA", "3": "3.0 PRODUCCIÓN E INSUMOS", "4": "4.0 LOGÍSTICA Y ENVÍOS", "5": "5.0 GASTOS FIJOS", "6": "6.0 GASTOS VARIABLES OPERATIVOS", "7": "7.0 MOVIMIENTOS FINANCIEROS" };
  function catLimpia(c){ c = String(c || "").trim(); if (!c) return null; var k = c.split(" ")[0]; return CATS.find(function(x){ return x === c; }) || CATS.find(function(x){ return x.split(" ")[0] === k; }) || null; }
  function catCorta(c){ return String(c || "").replace(/^\d+\.\d+\s*/, ""); }
  /* "/venta mayorista …" o "/nueva venta … a Fulana cliente mayorista": es mayorista aunque empiece con /venta */
  window.__nvEsTextoMay = function(t){ var l = String(t || "").split("\n")[0]; return /^\s*\/?\s*(?:nueva\s+)?venta\b.*\bmayorista\b/i.test(l) && !/presup|prepus|ppto/i.test(l); };
  /* informacion: /info …, el aviso de venta web cancelada, o lo que pasaron a Información. No es plata: no suma en ningun lado */
  window.__nvEsInfo = function(t, id){ return /^\s*\/\s*info(rmaci[oó]n)?(?![a-záéíóúñ])/i.test(String(t || "")) || /^cancel-/.test(String(id || "")); };
  function esInfoR(r){ if (!r || r.cargado || r.estado === "aprobado") return false; return !!(r.cliente && r.cliente.info) || window.__nvEsInfo(r.texto, r.msg_id); }
  function esBorradorVenta(r){ if (esInfoR(r)) return false; if (/^venta:/.test(r.msg_id || "")) return false; return r.tipo === "venta" || esPedidoMay(r); }
  /* un mayorista escrito en el chat con su pedido se revisa como venta y pasa a Mayoristas. Sin pedido (solo plata) sigue como movimiento. Lo que ya se aprobó como plata no se mueve */
  function esPedidoMay(r){
    if (r.tipo !== "mayorista" || (r.cargado && !/^base_may/.test(r.cargado)) || (r.estado === "aprobado" && !r.cargado)) return false;
    if (r.cliente && r.cliente.presu) return true;
    var L = window.__nvLector; if (!L || !L.leerMay) return false; if (r.__mt !== r.texto){ r.__mt = r.texto; r.__mp = !!L.leerMay(r.texto).pedido; } return r.__mp;
  }
  var ROWS = [], SOY = null, LISTO = false, ENCURSO = {}, FILTRO = "pend", RECIEN = {}, COLAP = { ventas: true, plata: true, info: true }, VERINFO = false; /* siempre arranca contraído: se ve cuántos hay y se abre a mano */
  function h(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function plata(n){ n = Number(n) || 0; return "$" + Math.round(n).toLocaleString("es-AR"); }
  function tipoDe(k){ return TIPOS.find(function(t){ return t[0] === k; }) || TIPOS[6]; }
  function signoDe(r){ return r.signo === "ingreso" ? "+" : r.signo === "egreso" ? "-" : tipoDe(r.tipo)[2]; }
  function toast(t){ var d = h("div", "nvtoast", t); document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 3500); }
  function diaDe(ts){ var d = new Date(ts); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function diaLargo(k){ var p = k.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]); var s = d.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" }); return s.charAt(0).toUpperCase() + s.slice(1); }
  function destino(r){
    var q = NOM[r.por] || "❓";
    return "Finanzas " + q + " · " + (r.cat ? catCorta(r.cat) : "❓ categoría");
  }

  /* ---------- datos ---------- */
  function cargar(){
    var t0 = Date.now();
    return SB.from("movimientos").select("*").order("msg_at", { ascending: false }).limit(2000).then(function(r){
      if (r.error){ console.warn("movimientos:", r.error.message); return; }
      ROWS = r.data || []; LISTO = true; ULTC = t0; pintar();
    });
  }
  /* Las demás partes (resumen del canal, chat al lado) usan esta misma lista en vez de bajarla de nuevo cada 8 segundos.
     Con el aviso en vivo andando se repasa completa cada 20 minutos; si el aviso se corta, cada 20 segundos. */
  var ULTC = 0, VIVO = false, YENDO = null, OCULTA = 0;
  function alDia(){ return LISTO && Date.now() - ULTC < (VIVO ? 20 * 60e3 : 20e3); }
  window.__nvMovs = { leer: function(ya){
    if (!ya && alDia()) return Promise.resolve(ROWS);
    if (!YENDO || ya){ var p = cargar(), fin = function(){ if (YENDO === p) YENDO = null; }; YENDO = p; p.then(fin, fin); }
    return YENDO.then(function(){ return LISTO ? ROWS : null; });
  } };
  document.addEventListener("visibilitychange", function(){ if (document.hidden) OCULTA = Date.now(); else if (OCULTA && Date.now() - OCULTA > 30e3) ULTC = 0; });
  function upsertLocal(row){ var i = ROWS.findIndex(function(x){ return x.id === row.id; }); if (i >= 0) ROWS[i] = Object.assign({}, ROWS[i], row); else ROWS.unshift(row); }
  /* ¿ya lo aprobó alguien desde otro dispositivo? (se mira en la base antes de cargar plata o ventas) */
  function yaCargado(row){
    return SB.from("movimientos").select("estado,cargado,aprobado_por,aprobado_at").eq("id", row.id).then(function(x){
      if (x.error) throw x.error; var d = x.data && x.data[0]; if (!d) throw new Error("Este movimiento ya no está.");
      if (d.cargado){ Object.assign(row, d); return d.cargado; }
      if (d.estado === "descartado" && row.estado !== "descartado"){ Object.assign(row, d); pintar(); throw new Error("Lo descartaron desde otro dispositivo."); }
      return null;
    });
  }
  /* igual que guardar, pero si falla vuelve atrás y avisa a quien lo llamó */
  function guardarFirme(row, campos){
    var c = Object.assign({}, campos, { cambiado: new Date().toISOString(), cambiado_por: SOY });
    return SB.from("movimientos").update(c).eq("id", row.id).then(function(r){ if (r.error) throw r.error; Object.assign(row, c); pintar(); });
  }
  function guardar(row, campos){
    Object.assign(row, campos, { cambiado: new Date().toISOString(), cambiado_por: SOY });
    pintar();
    return SB.from("movimientos").update(Object.assign({}, campos, { cambiado: row.cambiado, cambiado_por: SOY })).eq("id", row.id).then(function(r){ if (r.error) toast("No se pudo guardar: " + r.error.message); });
  }
  function enVivo(){
    SB.channel("nervo-mov").on("postgres_changes", { event: "*", schema: "public", table: "movimientos" }, function(p){
      if (window.__nvHubo) window.__nvHubo("movimientos");
      if (p.eventType === "DELETE"){ ROWS = ROWS.filter(function(x){ return x.id !== (p.old || {}).id; }); }
      else if (p.new) upsertLocal(p.new);
      pintarSuave();
    }).subscribe(function(est){ var antes = VIVO; VIVO = est === "SUBSCRIBED"; if (VIVO && !antes && LISTO) ULTC = Math.min(ULTC, Date.now() - 19 * 60e3); if (window.__nvVivo) window.__nvVivo("movimientos", VIVO); });
  }

  /* ---------- la IA lee cada mensaje nuevo del canal ---------- */
  function ia(m){
    return new Promise(function(ok, mal){
      try { google.script.run.withSuccessHandler(ok).withFailureHandler(mal).iaMovimiento(m.texto || "", m.adj || [], NOM[m.por] || m.por || "", CATS); } catch(e){ mal(e); }
    });
  }
  function esperarLector(){ return new Promise(function(ok){ (function mirar(n){ if (window.__nvLector || n > 60) ok(); else setTimeout(function(){ mirar(n + 1); }, 250); })(0); }); }
  var IDX_P = null;
  function indice(){
    if (IDX_P) return IDX_P;
    IDX_P = new Promise(function(ok){
      try { google.script.run.withSuccessHandler(function(d){ try { window.__nvLector.armarIndice((d.fin_euge || []).concat(d.fin_pau || []), CATS); } catch(e){} ok(); })
        .withFailureHandler(function(){ window.__nvLector.armarIndice([], CATS); ok(); }).baseLeer(); } catch(e){ ok(); }
    });
    return IDX_P;
  }
  function ayudaIA(x, m){
    ia(m).then(function(res){
      res = res || {}; var c = {};
      if (!x.monto && Number(res.monto)) c.monto = Number(res.monto);
      if (!x.por && /^(euge|pau)$/.test(res.por || res.cuenta)) c.por = /^(euge|pau)$/.test(res.por) ? res.por : res.cuenta;
      if (!x.fecha && /^\d{4}-\d{2}-\d{2}$/.test(res.fecha || "")) c.fecha = res.fecha;
      if (!x.contraparte && res.contraparte) c.contraparte = res.contraparte;
      if (!x.cat && catLimpia(res.cat)) c.cat = catLimpia(res.cat);
      if (!Object.keys(c).length || x.estado !== "pendiente") return;
      c.falta = (x.falta || []).filter(function(f){ return !((f === "monto" && c.monto) || (f === "a quién se carga" && c.por) || (f === "categoría" && c.cat)); });
      guardar(x, c);
    }, function(){});
  }
  /* un mensaje que ya está en la base no se vuelve a cargar: se trae esa fila y listo */
  var YAEN = {};
  function yaEstaba(id){ YAEN[id] = Date.now(); SB.from("movimientos").select("*").eq("msg_id", id).limit(1).then(function(r){ var x = r && r.data && r.data[0]; if (x){ upsertLocal(x); pintarSuave(); } }, function(){}); }
  function procesar(){
    var N = window.__nv, S = N && N.S; if (!LISTO || !S || !S.chat || !S.chat.m || !SOY) return;
    try { pegarSenas(); pegarPagosMay(); } catch(e){ console.warn(e); }
    var ahora = Date.now();
    var nuevos = S.chat.m.filter(function(m){
      return m.canal === CANAL && !m.borrado && !m.padre && !(m.reac && m.reac.__p) && m.creado >= DESDE && ahora - m.creado > 6000 && !ENCURSO[m.id] && !(ahora - YAEN[m.id] < 10 * 60e3) && !/^\s*✅\s*TODO ACTUALIZADO/i.test(m.texto || "");
    });
    nuevos.forEach(function(m){
      var row = ROWS.find(function(x){ return String(x.msg_id) === String(m.id); });
      if (row && !(row.estado === "procesando" && ahora - Date.parse(row.cambiado || row.creado) > 120000)) return;
      ENCURSO[m.id] = 1;
      var paso = row ? Promise.resolve(row) : SB.from("movimientos").insert({ msg_id: m.id, msg_at: new Date(m.creado).toISOString(), autor: m.por, texto: m.texto || "", adj: m.adj || [], estado: "procesando" }).select().then(function(r){
        if (r.error) throw r.error; var x = r.data[0]; upsertLocal(x); pintarSuave(); return x;
      });
      paso.then(function(x){
        if (esInfoR(x)) return guardar(x, { tipo: "otro", signo: null, monto: null, falta: [], ia: { lector: "información" }, estado: "pendiente" }); /* no es plata: no se lee nada */
        return esperarLector().then(indice).then(function(){
          var S2 = window.__nv && window.__nv.S;
          return window.__nvLector.leer(m, (S2 && S2.presupuestos) || []);
        }).then(function(res){
          return guardar(x, { tipo: tipoDe(res.tipo)[0], cat: catLimpia(res.cat), signo: /^(ingreso|egreso)$/.test(res.signo) ? res.signo : null, monto: Number(res.monto) || null,
            fecha: /^\d{4}-\d{2}-\d{2}$/.test(res.fecha || "") ? res.fecha : null, por: /^(euge|pau)$/.test(res.por) ? res.por : null, cuenta: /^(euge|pau)$/.test(res.cuenta) ? res.cuenta : null,
            contraparte: res.contraparte || null, concepto: res.concepto || null, medio: res.medio || null, presupuesto: res.presupuesto || null,
            cliente: res.cliente || (res.datos ? { datos: res.datos } : null), falta: res.falta || [], ia: { lector: res.leido, errores: res.errores || null }, estado: "pendiente" }).then(function(){
            /* solo si quedó sin monto o sin dueño y hay un archivo, pedimos ayuda a la IA (si está saturada, no pasa nada) */
            if (!esInfoR(x) && (!x.monto || !x.por) && (m.adj || []).length) ayudaIA(x, m);
            if (res.nota) aplicarNota(x, res.nota);
          });
        });
      }).catch(function(e){ if (/duplicate|23505/i.test(String(e && (e.code || "") + " " + (e.message || "")))) yaEstaba(m.id); else console.warn(e); }).then(function(){ delete ENCURSO[m.id]; });
    });
  }

  /* /nota WEB 1583 … → se suma a las observaciones de esa venta (no es un movimiento de plata) */
  var RX_VTA = /\b(web|whats(?:app)?|wa|insta(?:gram)?|ig)\s*[#n°º.:]*\s*(\d{2,6})\b/i;
  window.__nvRxVta = RX_VTA;
  function esOjoVenta(t){ t = String(t || ""); return /^\s*\/ojo/i.test(t) && RX_VTA.test(t.replace(/^\s*\/ojo\s*/i, "")); }
  window.__nvEsOjoVenta = esOjoVenta;
  /* /ojo WEB 1599 … también va a la venta (no es un movimiento de plata) */
  function esNotaR(r){ if (esInfoR(r)) return true; var t = (r && r.texto) || ""; return /^\s*\/nota/i.test(t) || esOjoVenta(t); }
  /* si la nota llegó antes de que la venta esté aprobada, se vuelve a probar sola cuando aparece */
  function reintentarNotas(){
    if (!baseMin().length) return;
    var nn = function(s){ return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); };
    ROWS.forEach(function(r){
      if (esInfoR(r) || !esNotaR(r) || r.estado !== "pendiente" || r._nt) return;
      var ojo = esOjoVenta(r.texto), rr = String(r.texto).replace(/^\s*\/(nota|ojo)\s*/i, ""), mm = RX_VTA.exec(rr); if (!mm) return;
      var num = (/^web/i.test(mm[1]) ? "WEB" : /^(insta|ig)/i.test(mm[1]) ? "INSTA" : "WHATS") + " " + mm[2];
      if (!baseMin().some(function(z){ return nn(z.num) === nn(num) || nn(z.venta) === nn(num); })) return;
      r._nt = 1; aplicarNota(r, { num: num, texto: (ojo ? "⚠️ OJO: " : "") + (rr.slice(0, mm.index) + rr.slice(mm.index + mm[0].length)).replace(/^[\s:·\-–]+/, "").trim() });
    });
  }
  function aplicarNota(x, nt){
    var nn = function(s){ return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); };
    var v = baseMin().find(function(z){ return nn(z.num) === nn(nt.num) || nn(z.venta) === nn(nt.num); });
    if (!v){ guardar(x, { falta: ["No encontré la venta " + nt.num + ": revisá el número"] }); return; }
    var esOjo = /^⚠️/.test(nt.texto), obs = (v.obs ? String(v.obs).trim() + "\n\n" : "") + (esOjo ? "" : "📝 ") + nt.texto;
    v.obs = obs;
    try { google.script.run.withFailureHandler(function(e){ guardar(x, { falta: ["No se pudo guardar la nota en " + nt.num] }); }).baseGuardarVarios("base_min", [{ id: v.id, obs: obs, cambiado: Date.now(), por: SOY }]); } catch(e){}
    guardar(x, { estado: "descartado", concepto: (esOjo ? "⚠️ OJO agregado a " : "📝 Nota agregada a ") + nt.num, falta: [] });
  }
  /* /seña Pau Valeria Damonte (+ comprobante): se pega sola a la venta mayorista pendiente de esa clienta */
  function nomN(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim(); }
  function esSena(r){ return /^\s*\/\s*(se(ñ|n)a\b|cobro\b(?![^\n]*\bsaldo\b)[^\n]*\sse(ñ|n)a(?![a-zñ]))/i.test((r && r.texto) || ""); }
  function pegarSenas(){
    ROWS.forEach(function(r){
      if (r.estado !== "pendiente" || r._sn || !esSena(r) || !(Number(r.monto) > 0)) return;
      var t = " " + nomN(String(r.texto).replace(/^\s*\/\s*se(ñ|n)a/i, "") + " " + (r.contraparte || "")) + " ";
      var cand = ROWS.filter(function(v){
        if (v === r || v.estado !== "pendiente") return false;
        var c = v.cliente || {}; if (!(c.tipoV === "may" || v.tipo === "mayorista")) return false;
        var ps = nomN((c.may && c.may.cliente) || v.contraparte || "").split(" ").filter(function(w){ return w.length > 2; });
        return ps.length && ps.every(function(w){ return t.indexOf(" " + w + " ") >= 0; });
      });
      if (r.cliente && (r.cliente.mayRef || r.cliente.sinPedido)) return;
      if (!cand.length){ r._svta = 0; return; }
      r._svta = 1; if (cand.length !== 1) return;
      r._sn = 1;
      var v = cand[0], c = Object.assign({}, v.cliente || {}), may = Object.assign({}, c.may || {});
      may.sena = (Number(may.sena) || 0) + Number(r.monto);
      var q = /\bpau\b/i.test(r.texto) ? "pau" : /\beuge\b/i.test(r.texto) ? "euge" : (r.autor === "pau" || r.autor === "euge") ? r.autor : (may.cobra || "");
      if (q) may.cobra = q;
      if (!may.cliente && v.contraparte) may.cliente = v.contraparte;
      c.may = may; c.tipoV = "may";
      guardar(v, { cliente: c });
      guardar(r, { estado: "descartado", concepto: "💰 Seña sumada a la venta mayorista de " + (may.cliente || "la clienta"), falta: [] });
    });
  }
  /* /saldo y /seña de un pedido que ya está en Mayoristas: se busca el pedido y, al aprobar, se descuenta solo */
  function esSaldo(r){ return /^\s*\/\s*(saldo\b|cobro\b[^\n]*\bsaldo\b)/i.test((r && r.texto) || ""); }
  function esPagoMay(r){ return esSaldo(r) || esSena(r); }
  function refMay(r){ var c = r && r.cliente; return (c && c.mayRef) || null; }
  function asignarPedido(r, p, monto){
    var MP = window.__nvMayPago, d = MP.pedido(p.id); if (!d) return;
    var t = esSaldo(r) && !d.arranca ? "saldo" : "sena", m = Number(monto) || Number(r.monto) || 0, c = Object.assign({}, r.cliente || {});
    delete c.sinPedido; delete c.elegir; c.mayRef = { id: d.id, t: t, monto: Math.round(m), quien: r.por || "" };
    var campos = { cliente: c, contraparte: (t === "sena" ? "Seña" : "Saldo") + " mayorista · " + d.cliente + (d.orden ? " · " + d.orden : ""), tipo: "sena", signo: "ingreso", falta: (r.falta || []).filter(function(f){ return !/pedido/i.test(f) && !(m && /monto|total/i.test(f)); }) };
    if (!c.catManual) campos.cat = d.fact ? "1.7 VENTA MAY. FACTURADA" : "1.6 VENTA MAY. NO FACTURADA";
    if (m && !Number(r.monto)) campos.monto = Math.round(m);
    guardar(r, campos); MP.marcar(d.id, r.id, t, m, r.por);
  }
  function soltarPedido(r, extra){ var f = refMay(r), c = Object.assign({}, r.cliente || {}, extra || {}); delete c.mayRef; if (f) window.__nvMayPago.marcar(f.id, r.id, ""); guardar(r, { cliente: c }); }
  function pegarPagosMay(){
    var MP = window.__nvMayPago; if (!MP || !MP.listo()) return;
    ROWS.forEach(function(r){
      if (r.estado !== "pendiente" || !esPagoMay(r) || refMay(r) || r._svta) return;
      var c = r.cliente || {}; if (c.sinPedido || c.elegir) return;
      var L = MP.buscar(r.texto, esSaldo(r) ? "saldo" : "sena"); if (L.length !== 1 || L[0].dudoso || L[0].esperando) return;
      asignarPedido(r, L[0]);
    });
  }
  /* ¿falta decir de qué pedido es? (la seña puede ser de una venta que todavía no se cargó) */
  function faltaPedido(r){ if (!esPagoMay(r) || r.estado !== "pendiente" || refMay(r) || (r.cliente || {}).sinPedido || r._svta) return false; var MP = window.__nvMayPago; if (!MP || !MP.listo()) return esSaldo(r); return esSaldo(r) || MP.buscar(r.texto, "sena").length > 0; }
  function tiraPago(r){
    var MP = window.__nvMayPago; if (!MP || !MP.listo() || !(esPagoMay(r) || refMay(r)) || r.estado !== "pendiente" || r._svta) return null;
    if (!document.getElementById("nvpm-css")){ var st = h("style"); st.id = "nvpm-css"; var P = "html:not(#a):not(#b):not(#c):not(#d):not(#e) body .nvpm";
      st.textContent = P + "{display:block!important;margin:4px 18px 12px!important;padding:12px 14px!important;background:#FBF7F3!important;border:1px solid #EFE5DC!important;border-radius:12px!important;font-size:13.5px!important;line-height:1.4!important;color:#2B201C!important;box-sizing:border-box}" +
        P + " b{font-weight:600!important}" + P + " small{display:block;font-size:12.5px!important;color:#7A6E67!important}" + P + " .l{display:flex!important;justify-content:space-between;gap:14px;padding:6px 0;border-top:1px solid #F1EAE4}" + P + " .l:first-of-type{margin-top:8px}" + P + " .l span:last-child," + P + " .l b:last-child{white-space:nowrap}" +
        P + " .op{display:flex!important;flex-wrap:wrap;gap:8px;margin-top:10px}" + P + " .op button{min-height:44px!important;max-width:100%;padding:7px 15px!important;border-radius:14px!important;border:1px solid #E1D5CB!important;background:#fff!important;color:#2B201C!important;font:inherit!important;font-size:13.5px!important;line-height:1.3!important;text-align:left;white-space:normal!important;cursor:pointer}" + P + " .op button small{display:block}" + P + " .op button:disabled{opacity:.55;cursor:default}" +
        P + " .lk{min-height:36px;padding:6px 0!important;border:0!important;background:none!important;color:#6A4531!important;font:inherit!important;font-size:13px!important;text-decoration:underline;cursor:pointer}" + P + " .av{margin-top:8px;color:#8E3C5E!important}";
      document.head.appendChild(st); }
    var $ = function(n){ return "$ " + Math.round(n).toLocaleString("es-AR"); }, w = h("div", "nvpm"), f = refMay(r), m = Number(r.monto) || 0, c = r.cliente || {};
    function lin(a, b, neg){ var l = h("div", "l"); l.append(h(neg ? "b" : "span", null, a), h(neg ? "b" : "span", null, b)); w.append(l); }
    if (f){
      var d = MP.pedido(f.id); if (!d) return null;
      w.append(h("b", null, (f.t === "sena" ? "Seña" : "Saldo") + " de " + d.cliente), h("small", null, "Pedido" + (d.orden ? " " + d.orden : "") + " del " + d.fecha));
      lin("Total del pedido", $(d.total)); lin("Ya pagado", $(d.pagado)); if (m) lin("Este pago", $(m));
      var q = d.falta - m; if (m) lin(q > 1 ? "Queda por cobrar" : "Queda completo", q > 1 ? $(q) : "✓", 1); else lin("Falta cobrar", $(d.falta), 1);
      if (q < -1) w.append(h("div", "av", "Ojo: es más de lo que falta (" + $(d.falta) + "). Revisá el monto o el pedido."));
      if (d.esperando && String(d.mov) !== String(r.id)) w.append(h("div", "av", "Ojo: este pedido tiene otro pago esperando aprobación. Fijate que no esté repetido."));
      if (!m && f.t === "saldo"){ var o1 = h("div", "op"), b1 = h("button", null, "Pagó todo: " + $(d.falta)); b1.type = "button"; b1.onclick = function(){ guardar(r, { monto: Math.round(d.falta), falta: (r.falta || []).filter(function(x){ return !/monto|total/i.test(x); }) }); }; o1.append(b1); w.append(o1); }
      if (esPagoMay(r)){ var lk = h("button", "lk", "No es este pedido"); lk.type = "button"; lk.onclick = function(){ soltarPedido(r, { elegir: true }); }; w.append(lk); }
      return w;
    }
    if (c.sinPedido){ w.append(h("small", null, "Va solo a Finanzas, sin descontar de ningún pedido.")); var l2 = h("button", "lk", "Elegir un pedido"); l2.type = "button"; l2.onclick = function(){ var z = Object.assign({}, r.cliente); delete z.sinPedido; z.elegir = true; guardar(r, { cliente: z }); }; w.append(l2); return w; }
    var L = MP.buscar(r.texto, esSaldo(r) ? "saldo" : "sena"), hay = L.length;
    if (!hay && !esSaldo(r) && !c.elegir) return null;
    if (c.elegir || !hay){ var ya = {}; L.forEach(function(p){ ya[p.id] = 1; }); L = L.concat(MP.todos().filter(function(p){ return !ya[p.id]; })); }
    w.append(h("b", null, hay || c.elegir ? "¿De qué pedido es?" : "No encontré ese cliente. ¿De qué pedido es?"));
    var op = h("div", "op"); L.slice(0, 8).forEach(function(p){ var b = h("button"); b.type = "button"; b.append(h("span", null, p.cliente + (p.orden ? " · " + p.orden : "") + " · " + p.fecha), h("small", null, p.esperando ? "ya tiene un pago esperando aprobación" : "falta " + $(p.falta))); b.onclick = function(){ asignarPedido(r, p); }; op.append(b); });
    var nb = h("button", null, "No es de un pedido"); nb.type = "button"; nb.onclick = function(){ var z = Object.assign({}, r.cliente || {}, { sinPedido: true }); delete z.elegir; guardar(r, { cliente: z }); }; op.append(nb); w.append(op);
    return w;
  }
  /* ---------- en el chat: etiqueta debajo de cada mensaje ---------- */
  function etiqueta(r){
    if (esInfoR(r)) return r.estado === "descartado" ? ["✓ " + hechoTx(r), "ok"] : ["Información · no suma plata", "inf"];
    if (/^\s*\/nota/i.test(r.texto || "")) return /^📝 Nota agregada/.test(r.concepto || "") ? ["📝 " + String(r.concepto).replace(/^📝\s*/, ""), "ok"] : ["📝 Nota · no encontré la venta", "pen"];
    if (esOjoVenta(r.texto)) return /^⚠️ OJO agregado/.test(r.concepto || "") ? [String(r.concepto), "ok"] : ["⚠️ Ojo · " + (((r.falta || [])[0]) || "buscando la venta…"), "pen"];
    if (/^\s*\/ojo/i.test(r.texto || "")) return (r.estado === "aprobado" || r.estado === "descartado") ? ["✓ Ojo resuelto", "ok"] : ["⚠ Ojo · para corregir", "pen"];
    if (/^💰 Seña sumada/.test(r.concepto || "")) return [String(r.concepto), "ok"];
    if (/^web-/.test(r.msg_id || "")){ var wr = baseMin().find(function(x){ return "web-" + x.id === r.msg_id; }); return wr && !/REVISAR/i.test(wr.env || "") ? ["✓ Venta web revisada", "ok"] : ["● Venta web · para revisar en Movimientos", "pen"]; }
    if (r.estado === "procesando") return ["⏳ Leyendo…", "lee"];
    if (r.estado === "descartado") return ["✖ Descartado", "des"];
    if (r.cliente && r.cliente.presu && r.estado === "pendiente") return ["🧾 Presupuesto " + r.cliente.presu.num + " · venta lista para revisar", "pen"];
    if (faltaPedido(r)) return ["❓ " + (esSaldo(r) ? "Saldo" : "Seña") + (r.monto ? " · " + plata(r.monto) : "") + " · elegí el pedido en Movimientos", "pen"];
    if (refMay(r) && r.estado !== "descartado") return [(r.estado === "aprobado" ? "✓ Aprobado · " : "● Pendiente · ") + String(r.contraparte || "Pago mayorista") + (r.monto ? " · " + plata(r.monto) : "") + " · " + (NOM[r.por] || "❓"), r.estado === "aprobado" ? "ok" : "pen"];
    var t = tipoDe(r.tipo)[1] + (r.monto ? " · " + plata(r.monto) : "") + " · " + (NOM[r.por] || "❓");
    return r.estado === "aprobado" ? ["✓ Aprobado · " + t, "ok"] : ["● Pendiente · " + t, "pen"];
  }
  window.__nvMovChip = function(id){ var r = ROWS.find(function(x){ return x.msg_id === id; }); return r ? etiqueta(r) : null; };
  window.__nvMovBorrarMsg = function(id){
    var r = ROWS.find(function(x){ return x.msg_id === id; }); if (!r) return;
    if (r.estado === "aprobado"){ toast("Lo borraste del chat. En Movimientos queda porque ya está cargado en Finanzas."); return; }
    if (refMay(r)){ guardar(r, { estado: "descartado" }); return; } /* así el pedido deja de esperar ese pago */
    SB.from("movimientos").delete().eq("id", r.id).then(function(res){
      if (res.error){ guardar(r, { estado: "descartado" }); return; }
      var i = ROWS.indexOf(r); if (i >= 0) ROWS.splice(i, 1); pintarSuave();
    });
  };
  function decorarChat(){
    if (window.__nvCN && document.querySelector(".cn-app")){ var hu = ROWS.length + "|" + ROWS.map(function(r){ return r.estado + (r.cambiado || "") + (r.monto || "") + (r.falta || []).length; }).join(""); if (hu !== decorarChat.h){ decorarChat.h = hu; window.__nvCN.pronto(); } return; }
    var S = window.__nv && window.__nv.S, ay = document.querySelector(".chw .nvmov-ayuda");
    if (!S || !S.chat || S.chat.canal !== CANAL){ if (ay) ay.remove(); return; }
    if (!ay){ var fo = document.querySelector(".chw form.chf"); if (fo){ ay = h("div", "nvmov-ayuda"); ay.innerHTML = '<b>Cómo cargar</b><span>“Pagué 200000 a Licari por lámparas, transferencia”</span><span>“Venta Juana Pérez 85000 transferencia, cobró Pau”</span><span>“Me pagó Pintegral 50000 en efectivo”</span>'; fo.before(ay); } }
    document.querySelectorAll(".chw .chmsg[data-id]").forEach(function(el){
      var r = ROWS.find(function(x){ return x.msg_id === el.dataset.id; }); if (!r) return;
      var e = etiqueta(r), b = el.querySelector(".nvmovchip");
      if (!b){ b = h("button", "nvmovchip"); b.type = "button"; b.onclick = function(ev){ ev.stopPropagation(); abrir(); }; (el.querySelector(".chx") || el).after(b); }
      if (b.dataset.t !== e[0]){ b.dataset.t = e[0]; b.textContent = e[0]; b.className = "nvmovchip " + e[1]; }
    });
  }

  /* ---------- aprender: si una vez corregiste la categoría de "Licari", la próxima vez la pone sola ---------- */
  function claveCp(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim(); }
  function aprendido(r){
    var k = claveCp(r.contraparte); if (!k) return null; var best = null;
    ROWS.forEach(function(x){
      if (x === r || !x.cat || claveCp(x.contraparte) !== k) return;
      if (!(x.cliente && x.cliente.catManual) && x.estado !== "aprobado") return;
      var t = Date.parse(x.cambiado || x.creado || "") || 0; if (!best || t > best.t) best = { cat: x.cat, t: t };
    });
    return best && best.cat;
  }
  function aplicarAprendido(){
    ROWS.forEach(function(r){
      if (r.estado !== "pendiente" || esInfoR(r) || esBorradorVenta(r) || (r.cliente && (r.cliente.catManual || r.cliente.catAprendida))) return;
      var c = aprendido(r); if (!c) return;
      var cl = Object.assign({}, r.cliente || {}, { catAprendida: true });
      if (c !== r.cat){ Object.assign(r, { cat: c, cliente: cl }); SB.from("movimientos").update({ cat: c, cliente: cl }).eq("id", r.id).then(function(){}); }
      else { r.cliente = cl; }
    });
  }
  /* ---------- borrar un mensaje del chat = borrarlo de Movimientos (si todavía no está en Finanzas) ---------- */
  document.addEventListener("click", function(e){
    var d = e.target.closest && e.target.closest(".chw .chmsg .chdel"); if (!d || !d.classList.contains("arm")) return;
    var el = d.closest(".chmsg"), id = el && el.dataset.id; if (!id) return;
    var r = ROWS.find(function(x){ return x.msg_id === id; }); if (!r) return;
    if (r.estado === "aprobado"){ toast("Lo borraste del chat. En Movimientos queda porque ya está cargado en Finanzas."); return; }
    if (refMay(r)){ guardar(r, { estado: "descartado" }); return; } /* así el pedido deja de esperar ese pago */
    SB.from("movimientos").delete().eq("id", r.id).then(function(res){
      if (res.error){ guardar(r, { estado: "descartado" }); return; }
      var i = ROWS.indexOf(r); if (i >= 0) ROWS.splice(i, 1); pintarSuave();
    });
  }, true);

  /* ---------- solapa Movimientos ---------- */
  function tabBtn(){
    var nav = document.querySelector("nav.tabs"); if (!nav) return;
    var b = nav.querySelector(".nvmov-tab");
    if (!b){
      b = h("button", "tab nvmov-tab"); b.type = "button"; b.id = "tab-mov";
      b.innerHTML = '<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3"></rect><circle cx="12" cy="12" r="2.5"></circle><path d="M7 9.5v5M17 9.5v5"></path></svg><span class="n nvmov-n"></span></span><span class="lb">Movimientos</span>';
      b.onclick = function(e){ e.stopPropagation(); abrir(); };
      var ref = nav.querySelector("#tab-ven"); if (ref && ref.nextSibling) nav.insertBefore(b, ref.nextSibling); else nav.appendChild(b);
    }
    var n = ROWS.filter(function(r){ return (r.estado === "pendiente" || r.estado === "procesando") && !esNotaR(r); }).length + ventasWeb().length;
    var c = b.querySelector(".nvmov-n"), t = n ? String(n) : "";
    if (c.textContent !== t) c.textContent = t;
    var on = document.body.classList.contains("nvmov-on");
    if (on) nav.querySelectorAll(".tab").forEach(function(x){ var s = x === b ? "true" : "false"; if (x.getAttribute("aria-selected") !== s) x.setAttribute("aria-selected", s); });
  }
  document.addEventListener("click", function(e){
    var t = e.target.closest && e.target.closest("nav.tabs .tab, .bnav button, .mnav button");
    if (t && !t.classList.contains("nvmov-tab") && document.body.classList.contains("nvmov-on")) cerrarPanel();
  }, true);
  function panel(){
    var w = document.querySelector(".wrap"); if (!w) return null;
    var p = w.querySelector(".nvmovp"); if (!p){ p = h("section", "nvmovp"); w.appendChild(p); }
    return p;
  }
  function abrir(){ document.body.classList.add("nvmov-on"); RECIEN = {}; pintar(); window.scrollTo(0, 0); }
  function cerrarPanel(){ document.body.classList.remove("nvmov-on"); var b = document.querySelector(".nvmov-tab"); if (b) b.setAttribute("aria-selected", "false"); }

  var tSuave = null;
  /* al repintar, no perder dónde estabas: scroll de la página, scroll de cada tabla y el casillero en el que estabas parada */
  var _pintarBase = pintar;
  var tEspera = null;
  pintar = function(){
    /* si estás escribiendo en un casillero (ej: total cobrado), no repintar hasta que salgas: si no, se pierde lo escrito */
    var p = document.querySelector(".nvmovp"), ae0 = document.activeElement;
    if (p && ae0 && p.contains(ae0) && (ae0.tagName === "TEXTAREA" || (ae0.tagName === "INPUT" && !/^(checkbox|radio|button|submit|date|file|color|range)$/i.test(ae0.type || "")))){ clearTimeout(tEspera); tEspera = setTimeout(function(){ pintar(); }, 1200); return; }
    var sy = window.scrollY, sl = [], fi = -1, fs = null, ab = [], abK = {};
    if (p){
      sl = Array.prototype.map.call(p.querySelectorAll(".nvmov-tb"), function(e){ return e.scrollLeft; });
      var cs = p.querySelectorAll("input,select,textarea"), a = document.activeElement;
      fi = Array.prototype.indexOf.call(cs, a); if (fi >= 0 && a.selectionStart != null) { try { fs = [a.selectionStart, a.selectionEnd]; } catch(e){} }
      ab = Array.prototype.map.call(p.querySelectorAll(".nvmov-det"), function(d){ return !d.hidden; });
      Array.prototype.forEach.call(p.querySelectorAll(".nvpc .nvmov-det"), function(d){ var it = d.closest(".nvpc"); if (!d.hidden && it && it.dataset.msg) abK[it.dataset.msg] = 1; });
    }
    try { aplicarAprendido(); } catch(e){}
    _pintarBase.apply(this, arguments);
    if (window.__nvMovMontar) try { window.__nvMovMontar(); window.__nvMovMarcar(); } catch(e){}
    p = document.querySelector(".nvmovp"); if (!p) return;
    Array.prototype.forEach.call(p.querySelectorAll(".nvmov-tb"), function(e, i){ if (sl[i]) e.scrollLeft = sl[i]; });
    Array.prototype.forEach.call(p.querySelectorAll(".nvpc .nvmov-det"), function(d){ var it = d.closest(".nvpc"); if (it && it.dataset.msg && abK[it.dataset.msg]){ d.hidden = false; var b = it.querySelector(".nvmov-mas"); if (b){ b.classList.add("on"); b.textContent = "Cerrar"; } } });
    Array.prototype.forEach.call(p.querySelectorAll(".nvmov-det"), function(d, i){ if (d.closest(".nvpc")) return; if (ab[i]){ d.hidden = false; var b = d.parentNode && d.parentNode.querySelector(".nvmov-mas"); if (b){ b.classList.add("on"); b.textContent = "Cerrar"; } } });
    if (fi >= 0){ var n = p.querySelectorAll("input,select,textarea")[fi]; if (n){ try { n.focus({ preventScroll: true }); if (fs && n.setSelectionRange) n.setSelectionRange(fs[0], fs[1]); } catch(e){} } }
    if (Math.abs(window.scrollY - sy) > 2) window.scrollTo(0, sy);
  };
  function pintarSuave(){ clearTimeout(tSuave); tSuave = setTimeout(function(){
    var a = document.activeElement; if (a && a.closest && a.closest(".nvmovp") && /INPUT|SELECT|TEXTAREA/.test(a.tagName)){ tabBtn(); decorarChat(); return; }
    pintar();
  }, 250); }
  function pintar(){
    tabBtn(); decorarChat();
    if (!document.body.classList.contains("nvmov-on")) return;
    var p = panel(); if (!p) return; var y = window.scrollY;
    try { reintentarNotas(); } catch(e){}
    try { pegarSenas(); pegarPagosMay(); } catch(e){ console.warn(e); }
    p.replaceChildren();
    var vivos = ROWS.filter(function(r){ return r.estado !== "descartado" && !esBorradorVenta(r) && !esNotaR(r); });
    var pend = vivos.filter(function(r){ return r.estado === "pendiente" || r.estado === "procesando"; });
    var apro = vivos.filter(function(r){ return r.estado === "aprobado"; });
    var cab = h("div", "nvmov-cab");
    var ult = 0; ROWS.forEach(function(r){ var t = Date.parse(r.cambiado || r.creado || r.msg_at || "") || 0; if (t > ult) ult = t; });
    ventasWeb().forEach(function(r){ var t = Number(r.cambiado || r.creado) || Date.parse(r.cambiado || "") || 0; if (t > ult) ult = t; });
    var ultTx = ult ? new Date(ult).toLocaleDateString("es-AR", { day: "numeric", month: "long" }) + " · " + new Date(ult).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" }) : "—";
    var tt = h("div"); tt.append(h("h1", null, "Canal Movimientos"), h("p", null, "Todo esto está pendiente de aprobar · Última actualización: " + ultTx));
    cab.append(tt); p.append(cab);
    var vw = ventasTodas(), plataPend = pend.length;
    function bloque(k, titulo, sub, n, pal){
      var s = h("section", "nvmov-blq" + (COLAP[k] ? " cerr" : "")); var hd = h("button", "nvmov-blqh"); hd.type = "button";
      hd.append(h("i", "nvmov-chev", "›"), h("b", null, titulo), h("em", n ? "pen" : "", n ? n + (pal || " para revisar") : "al día"), h("small", null, sub));
      hd.onclick = function(){ COLAP[k] = !COLAP[k]; try { localStorage.setItem("nvmov-colap", JSON.stringify(COLAP)); } catch(e){} pintar(); };
      var bd = h("div", "nvmov-blqb"); s.append(hd, bd); if (k === "info") s.id = "nvInfoBlq"; p.append(s); return bd;
    }
    var bv = bloque("ventas", "🛍 Ventas", "Tienda Nube, WhatsApp e Instagram · al aprobar pasan a Ventas minoristas", vw.length);
    if (!COLAP.ventas) pintarVentas(bv, vw);
    var bp = bloque("plata", "💵 Movimientos de plata", "Lo que entra y sale de las cuentas · al aprobar pasa a Finanzas de quien corresponda", plataPend);
    var LI = infoLista(), bi = bloque("info", "📌 Información", "Avisos y notas del equipo, como una venta cancelada · no suman ni restan plata", LI.filter(function(r){ return r.estado !== "descartado"; }).length, " por ver");
    if (!COLAP.info) pintarInfo(bi, LI);
    if (COLAP.plata){ window.scrollTo(0, y); return; }
    p = bp;
    var st = h("div", "nvmov-st");
    [["Total en #movimientos", vivos.length, ""], ["Pendientes", pend.length, "pen"], ["Aprobados", apro.length, "ok"]].forEach(function(x){
      var c = h("div", "nvmov-k " + x[2]); c.append(h("b", null, String(x[1])), h("small", null, x[0])); st.append(c);
    });
    p.append(st);
    var seg = h("div", "nvmov-seg");
    [["pend","Pendientes"],["apro","Aprobados"],["todo","Todos"],["desc","Descartados"]].forEach(function(o){
      var b = h("button", FILTRO === o[0] ? "on" : "", o[1]); b.type = "button"; b.onclick = function(){ FILTRO = o[0]; RECIEN = {}; pintar(); }; seg.append(b);
    });
    p.append(seg);
    if (!LISTO){ p.append(h("div", "nvmov-vacio", "Cargando…")); return; }
    var lista = ROWS.filter(function(r){
      if (esBorradorVenta(r)) return false;
      if (esNotaR(r)) return false; /* las notas y los /ojo de una venta van a la venta, no son movimientos */
      if (FILTRO === "pend") return r.estado === "pendiente" || r.estado === "procesando" || RECIEN[r.id];
      if (FILTRO === "apro") return r.estado === "aprobado";
      if (FILTRO === "desc") return r.estado === "descartado";
      return r.estado !== "descartado";
    });
    if (!lista.length){
      var v = h("div", "nvmov-vacio");
      v.append(h("b", null, FILTRO === "pend" ? "No hay nada pendiente 🎉" : "No hay movimientos acá."),
        h("small", null, "Mandá en #movimientos el comprobante + una línea, por ejemplo: “Pago Licari por Euge”, “Venta Juana Pérez por Pau”, “Sueldo Damián $30.000 por Euge”."));
      p.append(v); window.scrollTo(0, y); return;
    }
    var dias = {};
    lista.forEach(function(r){ var k = diaDe(r.msg_at || r.creado); (dias[k] = dias[k] || []).push(r); });
    Object.keys(dias).sort().forEach(function(k){
      var rs = dias[k].slice().sort(function(a, b){ return String(a.msg_at || a.creado || "").localeCompare(String(b.msg_at || b.creado || "")); }), np = rs.filter(function(r){ return r.estado !== "aprobado"; }).length;
      var ing = 0, egr = 0; rs.forEach(function(r){ var s = signoDe(r); if (s === "+") ing += Number(r.monto) || 0; else if (s === "-") egr += Number(r.monto) || 0; });
      var g = h("div", "nvmov-dia");
      var gh = h("div", "nvmov-diah");
      gh.append(h("b", null, diaLargo(k)), h("span", "nvmov-cnt", np ? np + (np === 1 ? " pendiente" : " pendientes") : "todo aprobado"),
        h("span", "nvmov-tot", (ing ? "+" + plata(ing) : "") + (ing && egr ? "  ·  " : "") + (egr ? "−" + plata(egr) : "")));
      g.append(gh);
      var tb = h("div", "nvpc-lista");
      rs.forEach(function(r){ var fr = fila(r); try { fr.dataset.msg = r.msg_id || ""; } catch(e){} tb.append(fr); });
      g.append(tb);
      p.append(g);
    });
    window.scrollTo(0, y);
  }
  /* ---------- Información: se lee, se corrige lo que haga falta y se tilda ---------- */
  function infoLista(){ return ROWS.filter(esInfoR).sort(function(a, b){ return String(b.msg_at || b.creado || "").localeCompare(String(a.msg_at || a.creado || "")); }); }
  function hechoTx(r){ var k = (r.cliente && r.cliente.infoHecho) || {}; return "Hecho" + (NOM[k.por] ? " · " + NOM[k.por] : ""); }
  function infoTexto(r){ return String(r.texto || "").replace(/^\s*\/\s*info(rmaci[oó]n)?(?![a-záéíóúñ])[\s:·\-–]*/i, "").trim(); }
  /* si nombra una venta (WEB 1651), se muestra cómo está cargada y se puede ir a corregirla */
  function infoVenta(r){
    var m = RX_VTA.exec(String(r.texto || "")); if (!m) return null;
    var num = (/^web/i.test(m[1]) ? "WEB" : /^(insta|ig)/i.test(m[1]) ? "INSTA" : "WHATS") + " " + m[2], nn = function(s){ return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); };
    var v = baseMin().find(function(z){ return nn(z.num) === nn(num) || nn(z.venta) === nn(num); });
    return { num: num, v: v, mov: v && ROWS.find(function(x){ return x.msg_id === "venta:" + v.id && x.estado !== "descartado"; }) };
  }
  window.__nvMovInfo = { cuantas: function(){ return ROWS.filter(function(r){ return esInfoR(r) && r.estado !== "descartado"; }).length; },
    abrir: function(){ COLAP.info = false; abrir(); setTimeout(function(){ var e = document.getElementById("nvInfoBlq"); if (e) e.scrollIntoView({ block: "start", behavior: "smooth" }); }, 350); } };
  function infoFila(r){
    var ok = r.estado === "descartado", w = h("div", "nvmov-it nvpc nvinf" + (ok ? " ok" : "")); w.dataset.msg = r.msg_id || "";
    var d = new Date(r.msg_at || r.creado), top = h("div", "nvpc-top"), iz = h("div");
    iz.append(h("b", "nvpc-con", infoTexto(r) || "Archivo adjunto"), h("span", "nvpc-meta", (r.autor === "web" ? "Tienda Nube" : NOM[r.autor] || r.autor || "") + " · " + d.toLocaleDateString("es-AR", { day: "numeric", month: "long" }) + " · " + d.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" })));
    top.append(iz); w.append(top);
    var ad = (r.adj || []).filter(function(a){ return a && a.id; });
    if (ad.length){ var ch = h("div", "nvpc-chips"); ad.forEach(function(a){ var l = h("a", "nvpc-adj", "📎 " + (a.n || "Archivo")); l.href = "https://drive.google.com/file/d/" + a.id + "/view"; l.target = "_blank"; l.rel = "noopener"; ch.append(l); }); w.append(ch); }
    var q = infoVenta(r);
    if (q && q.v){
      var c = h("div", "nvinf-v"), tx = h("div"), mv = q.mov, en = mv && mv.estado === "aprobado";
      tx.append(h("b", null, q.num + " · " + String(q.v.cliente || "").split("|")[0].trim()), h("small", null, mv ? plata(mv.monto) + " · " + (en ? "ya está en Finanzas de " : "sin aprobar, a nombre de ") + (NOM[mv.por] || "❓") : "Todavía no tiene un movimiento cargado"));
      var bs = h("div", "nvinf-b"), b1 = h("button", "nvpc-b", "Abrir la venta"); b1.type = "button"; b1.onclick = function(){ window.__nvBuscar.venta("min", q.num); }; if (window.__nvBuscar) bs.append(b1);
      if (en && mv.por && window.__nvBuscar){ var b2 = h("button", "nvpc-b", "Corregir en Finanzas"); b2.type = "button"; b2.onclick = function(){ window.__nvBuscar.venta(mv.por, q.num); }; bs.append(b2); }
      c.append(tx, bs); w.append(c);
    }
    var pie = h("div", "nvpc-pie"), bt = h("span", "nvpc-bt");
    pie.append(h("span", "nvpc-est" + (ok ? " ok" : ""), ok ? "✓ " + hechoTx(r) : "No suma ni resta plata"));
    function pone(cl, est){ guardar(r, { cliente: cl, estado: est }); }
    if (ok){ var v0 = h("button", "nvpc-b", "Volver a por ver"); v0.type = "button"; v0.onclick = function(){ var cl = Object.assign({}, r.cliente || {}); delete cl.infoHecho; pone(cl, "pendiente"); }; bt.append(v0); }
    else {
      if (r.cliente && r.cliente.info){ var no = h("button", "nvpc-b", "Es un movimiento"); no.type = "button"; no.onclick = function(){ var cl = Object.assign({}, r.cliente); delete cl.info; pone(cl, "pendiente"); toast("Volvió a Movimientos de plata."); }; bt.append(no); }
      var si = h("button", "nvpc-b ok", "✓ Hecho"); si.type = "button"; si.disabled = r.estado === "procesando"; si.onclick = function(){ pone(Object.assign({}, r.cliente || {}, { infoHecho: { por: SOY, at: Date.now() } }), "descartado"); }; bt.append(si);
    }
    pie.append(bt); w.append(pie); return w;
  }
  function pintarInfo(bd, L){
    if (!document.getElementById("nvinf-css")){ var s = document.createElement("style"); s.id = "nvinf-css"; var P = "html:not(#a):not(#b):not(#c):not(#d) body ";
      s.textContent = ".nvinf .nvpc-con{white-space:pre-wrap;font-size:15.5px;font-weight:500}.nvinf-v{display:flex;justify-content:space-between;align-items:center;gap:10px 14px;flex-wrap:wrap;margin:0 18px 14px;padding:11px 14px;background:#EEF3F8;border-radius:var(--a,10px)}.nvinf-v b{display:block;font-size:14px;font-weight:600;color:#2F4A67}.nvinf-v small{display:block;font-size:13px;color:#3D5A7A;margin-top:2px}.nvinf-b{display:flex;gap:8px;flex-wrap:wrap}" +
        P + "section.nvmovp .nvinf-mas{border:0!important;background:none!important;box-shadow:none!important;padding:10px 4px!important;margin:0!important;min-height:40px!important;font:inherit!important;font-size:13.5px!important;color:#6A4531!important;text-decoration:underline!important;text-transform:none!important;letter-spacing:0!important;cursor:pointer!important}" +
        P + "section.nvmovp #nvInfoBlq .nvmov-blqh em.pen{background:#E3EBF4!important;color:#3D5A7A!important}";
      document.head.appendChild(s); }
    var P1 = L.filter(function(r){ return r.estado !== "descartado"; }), H = L.filter(function(r){ return r.estado === "descartado"; });
    if (!P1.length){ var v = h("div", "nvmov-vacio"); v.append(h("b", null, "No hay nada por ver ✓"), h("small", null, "Para avisar algo sin cargar plata, escribí en #movimientos: /info WEB 1651 se canceló, cambia de modelo")); bd.append(v); }
    var l = h("div", "nvpc-lista"); P1.concat(VERINFO ? H.slice(0, 60) : []).forEach(function(r){ l.append(infoFila(r)); }); bd.append(l);
    if (H.length){ var m = h("button", "nvinf-mas", VERINFO ? "Ocultar las hechas" : "Ver las hechas (" + H.length + ")"); m.type = "button"; m.onclick = function(){ VERINFO = !VERINFO; pintar(); }; bd.append(m); }
  }
  function cargarFinanzas(r){
    var hoja = r.por === "pau" ? "fin_pau" : "fin_euge";
    var id = "mov" + r.id; /* siempre el mismo: si se aprueba dos veces, es la misma fila */
    var fecha = r.fecha || diaDe(r.msg_at || r.creado);
    var monto = Math.abs(Number(r.monto) || 0), total = signoDe(r) === "-" ? -monto : monto;
    var esV = /^venta:/.test(r.msg_id || "");
    var fila = { id: id, concepto: esV ? String(r.contraparte || "") : String(r.contraparte || r.concepto || tipoDe(r.tipo)[1]).toUpperCase(), fecha: fecha, cat: r.cat,
      total: total, cuenta: (r.cliente && r.cliente.finCuenta) || GRUPOS_FIN[String(r.cat).split(".")[0]] || "", notas: (r.concepto ? r.concepto + " · " : "") + (esV ? "Creado desde Movimientos (venta aprobada)" : "desde #movimientos") };
    var idV = esV ? String(r.msg_id).slice(6) : (r.cliente && r.cliente.mayRef && r.cliente.mayRef.id) || ""; if (idV) fila.ventaId = idV;
    return new Promise(function(ok, mal){
      google.script.run.withSuccessHandler(function(){ ok(id); }).withFailureHandler(mal).baseGuardarVarios(hoja, [fila]);
    });
  }
  /* una fila = los mismos casilleros que Finanzas: Concepto · Fecha · Categoría · Total · Cuenta · Notas (+ a quién se carga) */
  var COLS = ["", "Concepto", "Fecha", "Categoría", "Total", "Cuenta", "Notas", "Se carga a", "", ""];
  function cabecera(){ var t = h("div", "nvmov-tr nvmov-th"); COLS.forEach(function(x){ t.append(h("span", null, x)); }); return t; }
  function numAR(v){ var s = String(v || "").trim(); if (!s) return null; var neg = /^-|^−/.test(s) || /-\s*\$/.test(s); s = s.replace(/[^\d,]/g, "").replace(",", "."); var n = Number(s); if (!n) return null; return neg ? -n : n; }
  /* movimiento de plata: una tarjeta clara (arriba qué es y cuánto, al medio lo que falta contestar, abajo qué pasa y los botones) */
  var DESC_OK = {};
  (function(){
    if (document.getElementById("nvpc-css")) return;
    var P = "html:not(#a):not(#b):not(#c):not(#d) body ";
    var s = document.createElement("style"); s.id = "nvpc-css";
    s.textContent = [
      P + "section.nvmovp .nvpc-lista{display:flex!important;flex-direction:column!important;gap:12px!important;padding:4px 2px 6px!important;border:0!important;background:transparent!important;overflow:visible!important;max-height:none!important}",
      P + "section.nvmovp .nvpc-lista>.nvpc{min-width:0!important;width:auto!important;max-width:980px!important;margin:0!important;padding:0!important;background:#fff!important;border:1px solid #E6DAD0!important;border-radius:14px!important;box-shadow:0 1px 3px rgba(74,63,55,.06)!important;display:block!important;overflow:hidden!important;color:#2B201C;font-size:14px;line-height:1.35}",
      P + "section.nvmovp .nvpc-lista>.nvpc::before," + P + "section.nvmovp .nvpc-lista>.nvpc::after{display:none!important;content:none!important}",
      "html:not(#a):not(#b):not(#c):not(#d):not(#e):not(#f):not(#g) body section.nvmovp .nvpc-lista>.nvpc{border:1px solid #E6DAD0!important;border-radius:14px!important}",
      P + "section.nvmovp .nvpc-lista>.nvpc.nvlk{box-shadow:0 0 0 2px #B7704F!important}",
      P + "section.nvmovp .nvpc-lista>.nvpc.ok{background:#FBFDFA!important}",
      P + "section.nvmovp .nvpc-lista>.nvpc.des{opacity:.7}",
      ".nvpc-top{display:flex;justify-content:space-between;gap:14px;padding:14px 18px 10px}",
      ".nvpc-con{display:block;font-size:16.5px;font-weight:600;color:#2B201C;overflow-wrap:anywhere}",
      ".nvpc-meta{display:block;font-size:13px;color:#8D827C;margin-top:3px}",
      ".nvpc-mon{font-size:19px;font-weight:600;white-space:nowrap;text-align:right;color:#2B201C}.nvpc-mon.eg{color:#A3324F}.nvpc-mon.in{color:#3E6B3A}.nvpc-mon.sin{color:#B04A6E;font-size:15px}",
      ".nvpc-mon small{display:block;font-size:12px;font-weight:400;color:#8D827C}",
      ".nvpc-chips{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:0 18px 12px}",
      ".nvpc-chip{font-size:12.5px;border-radius:8px;padding:4px 10px;background:#EEF3F8;color:#3D5A7A}.nvpc-chip.g{background:#F3EEE9;color:#6E625B}.nvpc-chip.mal{background:#FBE8EF;color:#8E3C5E}",
      P + ".nvpc a.nvpc-adj{font-size:12.5px;color:#6B5047!important;text-decoration:underline!important}",
      ".nvpc-q{display:flex;flex-wrap:wrap;gap:10px 18px;padding:12px 18px;border-top:1px solid #F1EAE4;background:#FCFAF8}",
      ".nvpc-qq{display:flex;align-items:center;gap:8px;font-size:13px;color:#6E625B}.nvpc-qq>em{font-style:normal;color:#B04A6E}",
      ".nvpc-seg{display:inline-flex;border:1px solid #E1D5CB;border-radius:999px;padding:2px;background:#fff}",
      P + ".nvpc .nvpc-seg button{border:0!important;background:transparent!important;font-family:inherit!important;font-size:13px!important;padding:5px 13px!important;border-radius:999px!important;color:#4A3F37!important;cursor:pointer!important;height:auto!important;min-height:0!important;box-shadow:none!important;text-transform:none!important;letter-spacing:0!important;font-weight:400!important}",
      P + ".nvpc .nvpc-seg button.on{background:#2B201C!important;color:#fff!important}",
      ".nvpc-qq.falta .nvpc-seg{border-color:#E7A9BF;background:#FFF7FA}",
      ".nvpc-msg{font-size:12.5px;color:#8D827C;padding:10px 18px 12px;border-top:1px solid #F1EAE4;white-space:normal;overflow-wrap:anywhere}",
      P + ".nvpc .nvpc-msg .nvmov-mas{border:0!important;background:none!important;padding:0!important;margin:0 0 0 4px!important;font-family:inherit!important;font-size:12.5px!important;font-weight:500!important;color:#8A6E58!important;text-decoration:underline!important;cursor:pointer!important;height:auto!important;min-height:0!important;box-shadow:none!important;text-transform:none!important;letter-spacing:0!important}",
      ".nvpc-al{display:block;margin-top:6px;color:#B04A6E}",
      "html:not(#a):not(#b):not(#c):not(#d):not(#e):not(#f):not(#g) body section.nvmovp .nvpc .nvpc-det{display:block!important;grid-template-columns:none!important;padding:12px 18px 16px!important;margin:0!important;border-top:1px solid #F1EAE4!important;background:#fff!important}",
      "html:not(#a):not(#b):not(#c):not(#d):not(#e):not(#f):not(#g) body section.nvmovp .nvpc .nvpc-det[hidden]{display:none!important}",
      ".nvpc-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 16px}.nvpc-g .d2{grid-column:span 2}",
      ".nvpc-f{display:flex;flex-direction:column;gap:5px;margin:0;min-width:0}.nvpc-f>span{font-size:12.5px;font-weight:500;color:#6E625B}",
      P + ".nvpc .nvpc-in{display:block!important;width:100%!important;box-sizing:border-box!important;height:40px!important;min-height:40px!important;margin:0!important;padding:8px 12px!important;border:1px solid #E1D5CB!important;border-radius:9px!important;background:#fff!important;color:#2B201C!important;font-family:inherit!important;font-size:14px!important;font-weight:400!important;text-transform:none!important;letter-spacing:0!important;text-align:left!important;box-shadow:none!important}",
      P + ".nvpc select.nvpc-in{-webkit-appearance:none!important;appearance:none!important;padding-right:30px!important;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%238A6E58' stroke-width='1.6'/%3E%3C/svg%3E\") no-repeat right 12px center!important;cursor:pointer!important}",
      P + ".nvpc .nvpc-in:focus{outline:0!important;border-color:#B08A76!important;box-shadow:0 0 0 3px rgba(176,138,118,.15)!important}",
      P + ".nvpc .nvpc-in.falta{border-color:#E7A9BF!important;background-color:#FFF7FA!important}",
      P + ".nvpc .nvpc-in:disabled{background-color:#F7F3EF!important;color:#8D827C!important}",
      ".nvpc-pie{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 18px;border-top:1px solid #EFE5DC;background:#FBF7F3}",
      ".nvpc-est{font-size:13px;color:#6E625B}.nvpc-est.mal{color:#B04A6E;font-weight:500}.nvpc-est.ok{color:#3E6B3A;font-weight:500}",
      ".nvpc-bt{display:flex;gap:8px;flex:none}",
      P + ".nvpc .nvpc-b{height:38px!important;min-height:0!important;border-radius:999px!important;padding:0 16px!important;font-family:inherit!important;font-size:13.5px!important;font-weight:500!important;border:1px solid #E1D5CB!important;background:#fff!important;color:#4A3F37!important;cursor:pointer!important;white-space:nowrap!important;text-transform:none!important;letter-spacing:0!important;box-shadow:none!important}",
      P + ".nvpc .nvpc-b.d{color:#8E3C5E!important}",
      P + ".nvpc .nvpc-b.d.seguro{background:#B04A6E!important;border-color:#B04A6E!important;color:#fff!important}",
      P + ".nvpc .nvpc-b.ok{background:#2B201C!important;border-color:#2B201C!important;color:#fff!important}",
      P + ".nvpc .nvpc-b.ok[disabled]{background:#D8CEC4!important;border-color:#D8CEC4!important;cursor:default!important}",
      "@media(max-width:760px){.nvpc-q{flex-direction:column;align-items:flex-start}.nvpc-pie{flex-direction:column;align-items:stretch}.nvpc-bt>*{flex:1}.nvpc-g{grid-template-columns:repeat(2,minmax(0,1fr))}.nvpc-meta .lg{display:none}}",
      "@media(max-width:420px){.nvpc-g{grid-template-columns:1fr}.nvpc-g .d2{grid-column:auto}}"
    ].join("");
    document.head.appendChild(s);
  })();
  function fila(r){
    var w = h("div", "nvmov-it nvpc " + (r.estado === "aprobado" ? "ok" : r.estado === "procesando" ? "lee" : r.estado === "descartado" ? "des" : ""));
    var pend = r.estado === "pendiente", s = signoDe(r), mon = Number(r.monto) || 0;
    var esEtq = /^4\.[12]\b/.test(String(r.cat || "")) || (/^4\./.test(String(r.cat || "")) && /etiqueta|env[ií]o\s*nube|andreani|v[ií]a\s*cargo/i.test((r.texto || "") + " " + (r.contraparte || "")));
    var envP = (r.cliente && r.cliente.envPago) || "";
    var cuSel = (r.cliente && r.cliente.finCuenta) || (r.cat ? (GRUPOS_FIN[String(r.cat).split(".")[0]] || "") : "");
    var fec = r.fecha || diaDe(r.msg_at || r.creado);
    var hora = new Date(r.msg_at || r.creado).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
    /* arriba: qué es y cuánto */
    var top = h("div", "nvpc-top"), iz = h("div");
    var cn = String(r.contraparte || tipoDe(r.tipo)[1] || "Movimiento"); if (cn === cn.toUpperCase()) cn = cn.toLowerCase().replace(/(^|[\s·(/-])([a-záéíóúñü])/g, function(a, b, x){ return b + x.toUpperCase(); });
    iz.append(h("b", "nvpc-con", cn));
    var me = h("span", "nvpc-meta", (NOM[r.autor] || r.autor || "") + " · " + hora); me.append(h("span", "lg", " · " + (fec ? fec.split("-").reverse().join("/") : ""))); iz.append(me);
    var mo = h("div", "nvpc-mon " + (!mon ? "sin" : s === "-" ? "eg" : s === "+" ? "in" : ""), mon ? (s === "-" ? "−" : s === "+" ? "+" : "") + "$ " + Math.round(mon).toLocaleString("es-AR") : "Falta el total");
    if (mon) mo.append(h("small", null, s === "-" ? "sale plata" : s === "+" ? "entra plata" : "¿entra o sale?"));
    top.append(iz, mo); w.append(top);
    /* categoría, cuenta y comprobantes */
    var chips = h("div", "nvpc-chips");
    chips.append(h("span", "nvpc-chip" + (r.cat ? "" : " mal"), r.cat ? catCorta2(r.cat) : "❓ Sin categoría"));
    if (cuSel) chips.append(h("span", "nvpc-chip g", "Cuenta " + cuSel));
    (r.adj || []).forEach(function(a){ if (!a || !a.id) return; var l = h("a", "nvpc-adj", /pdf/i.test(a.t || a.n || "") ? "📄 Comprobante PDF" : "📎 Comprobante"); l.title = a.n || "Ver comprobante"; l.href = "https://drive.google.com/file/d/" + a.id + "/view"; l.target = "_blank"; l.rel = "noopener"; chips.append(l); });
    w.append(chips);
    try { var tpm = tiraPago(r); if (tpm) w.append(tpm); } catch(e){ console.warn(e); }
    /* al medio: solo las preguntas */
    function seg(tit, ops, val, on, falta){
      var q = h("div", "nvpc-qq" + (falta ? " falta" : "")); q.append(h("span", null, tit)); var sg = h("span", "nvpc-seg");
      ops.forEach(function(o){ var b = h("button", o[0] === val ? "on" : "", o[1]); b.type = "button"; b.onclick = function(){ if (o[0] !== val) on(o[0]); }; sg.append(b); });
      q.append(sg); if (falta) q.append(h("em", null, "falta")); return q;
    }
    if (pend){
      var qs = h("div", "nvpc-q");
      qs.append(seg("¿A quién se carga?", [["euge", "Euge"], ["pau", "Pau"]], r.por || "", function(v){ guardar(r, { por: v }); }, !r.por));
      if (esEtq) qs.append(seg("¿Quién pagó el envío?", [["cliente", "Cliente"], ["nervo", "Nervo"]], envP, function(v){
        guardar(r, { cat: v === "cliente" ? "4.2 LOGISTICA - ET. DE TRANSP. PAG. X CLIENTE" : "4.1 LOGISTICA - ET. DE TRANSP. PAG. X NERVO", cliente: Object.assign({}, r.cliente || {}, { envPago: v, catManual: true, finCuenta: "4.0 LOGÍSTICA Y ENVÍOS" }) });
      }, !envP));
      w.append(qs);
    }
    /* el mensaje original + editar los datos */
    var msg = h("div", "nvpc-msg", "💬 “" + String(r.texto || "sin texto").replace(/\s*\n+\s*/g, " · ") + "” ");
    var ed = h("button", "nvmov-mas", "Editar datos"); ed.type = "button";
    var det = h("div", "nvmov-det nvpc-det"); det.hidden = true;
    ed.onclick = function(){ det.hidden = !det.hidden; ed.textContent = det.hidden ? "Editar datos" : "Cerrar"; ed.classList.toggle("on", !det.hidden); };
    msg.append(ed);
    if (pend && !refMay(r) && !esPagoMay(r)){ var pi = h("button", "nvmov-mas", "Es solo información"); pi.type = "button"; pi.style.setProperty("margin-left", "12px", "important"); pi.onclick = function(){ guardar(r, { cliente: Object.assign({}, r.cliente || {}, { info: 1 }) }); toast("Pasó a Información: no suma plata."); }; msg.append(pi); }
    if (r.por && r.cuenta && r.por !== r.cuenta) msg.append(h("span", "nvpc-al", "⚠️ El comprobante es de la cuenta de " + NOM[r.cuenta]));
    (r.falta || []).forEach(function(t){ var tt = String(t); if ((r.por && /qui[eé]n se carga|a qui[eé]n/i.test(tt)) || (r.cat && /categor/i.test(tt)) || (mon && /total|monto/i.test(tt))) return; msg.append(h("span", "nvpc-al", "Falta: " + tt)); });
    w.append(msg);
    function campo(t, el, cls){ var l = h("label", "nvpc-f " + (cls || "")); l.append(h("span", null, t), el); return l; }
    var co = h("input", "nvpc-in"); co.value = String(r.contraparte || ""); co.placeholder = "Ej: Herrero Gabriel"; co.onchange = function(){ guardar(r, { contraparte: co.value.trim().toUpperCase() || null }); };
    var fe = h("input", "nvpc-in"); fe.type = "date"; fe.value = fec || ""; fe.onchange = function(){ guardar(r, { fecha: fe.value || null }); };
    var to = h("input", "nvpc-in" + (mon ? "" : " falta")); to.inputMode = "decimal"; to.value = mon ? (s === "-" ? "-" : "") + Math.round(mon).toLocaleString("es-AR") : ""; to.placeholder = "-0 si sale plata";
    to.onchange = function(){ var n = numAR(to.value); if (n == null){ guardar(r, { monto: null }); return; } guardar(r, { monto: Math.abs(n), signo: n < 0 ? "egreso" : "ingreso" }); };
    var ca = h("select", "nvpc-in" + (r.cat ? "" : " falta")); var o0 = h("option", null, "Elegí la categoría…"); o0.value = ""; ca.append(o0);
    CATS.forEach(function(c){ var o = h("option", null, c); o.value = c; ca.append(o); }); ca.value = r.cat || "";
    ca.onchange = function(){ guardar(r, { cat: ca.value || null, cliente: Object.assign({}, r.cliente || {}, { catManual: true }) }); };
    var cu = h("select", "nvpc-in"); var cu0 = h("option", null, "Elegí la cuenta…"); cu0.value = ""; cu.append(cu0);
    Object.keys(GRUPOS_FIN).forEach(function(k){ var o = h("option", null, GRUPOS_FIN[k]); o.value = GRUPOS_FIN[k]; cu.append(o); }); cu.value = cuSel;
    cu.onchange = function(){ guardar(r, { cliente: Object.assign({}, r.cliente || {}, { finCuenta: cu.value || null }) }); };
    var no = h("input", "nvpc-in"); no.value = r.concepto || ""; no.placeholder = "Notas"; no.onchange = function(){ guardar(r, { concepto: no.value.trim() || null }); };
    var g = h("div", "nvpc-g");
    g.append(campo("Concepto", co, "d2"), campo("Fecha", fe), campo("Categoría", ca, "d2"), campo("Total (negativo si sale)", to), campo("Cuenta de Finanzas", cu), campo("Notas", no, "d2"));
    if (r.cargado) [co, fe, ca, cu, to, no].forEach(function(e){ e.disabled = true; });
    det.append(g); w.append(det);
    /* abajo: qué va a pasar + botones */
    var pie = h("div", "nvpc-pie"), est = h("span", "nvpc-est"), bt = h("span", "nvpc-bt");
    function faltan(){
      var f = []; if (faltaPedido(r)) f.push("elegir el pedido"); if (!r.por) f.push("a quién se carga"); if (esEtq && !envP) f.push("quién pagó el envío");
      if (!r.cat) f.push("la categoría"); if (!mon) f.push("el total"); else if (s !== "+" && s !== "-") f.push("si entra o sale plata");
      return f;
    }
    if (pend){
      var f = faltan();
      est.textContent = f.length ? "Falta: " + f.join(", ") + (/categoría|total|entra/.test(f.join()) ? " (tocá Editar datos)" : "") : "Al aprobar entra en Finanzas " + NOM[r.por] + ".";
      if (f.length) est.classList.add("mal");
      var des = h("button", "nvpc-b d", "Descartar"); des.type = "button";
      if (DESC_OK[r.id] && Date.now() - DESC_OK[r.id] < 4000){ des.classList.add("seguro"); des.textContent = "¿Seguro? Tocá de nuevo"; }
      des.onclick = function(){
        if (DESC_OK[r.id] && Date.now() - DESC_OK[r.id] < 4000){ delete DESC_OK[r.id]; des.disabled = true; guardar(r, { estado: "descartado" }); toast("Descartado. Queda en Descartados y se puede recuperar."); return; }
        DESC_OK[r.id] = Date.now(); des.classList.add("seguro"); des.textContent = "¿Seguro? Tocá de nuevo";
        setTimeout(function(){ if (DESC_OK[r.id] && Date.now() - DESC_OK[r.id] >= 3900){ delete DESC_OK[r.id]; des.classList.remove("seguro"); des.textContent = "Descartar"; } }, 4000);
      };
      var ok = h("button", "nvpc-b ok", "✓ Aprobar"); ok.type = "button"; ok.disabled = !!f.length;
      ok.onclick = function(){
        if (faltan().length) return;
        RECIEN[r.id] = 1; ok.disabled = true; des.disabled = true; ok.textContent = "Cargando…";
        yaCargado(r).then(function(ya){ if (ya){ pintar(); throw { ya: 1 }; } return cargarFinanzas(r); }).then(function(idFin){
          return guardarFirme(r, { estado: "aprobado", aprobado_por: SOY, aprobado_at: new Date().toISOString(), cargado: "fin_" + r.por + ":" + idFin });
        }).then(function(){ toast("Cargado en Finanzas " + NOM[r.por] + "."); }, function(e){
          if (e && e.ya){ toast("Ya estaba aprobado: no se cargó de nuevo."); return; }
          ok.disabled = false; des.disabled = false; ok.textContent = "✓ Aprobar"; toast("No se pudo cargar en Finanzas: " + String(e && e.message || e));
        });
      };
      bt.append(des, ok);
    } else if (r.estado === "aprobado"){
      est.classList.add("ok"); est.textContent = "✓ En Finanzas " + (NOM[r.por] || "") + (r.aprobado_por ? " · aprobó " + (NOM[r.aprobado_por] || r.aprobado_por) : "");
      if (!r.cargado){ var vp = h("button", "nvpc-b", "Volver a pendiente"); vp.type = "button"; vp.onclick = function(){ guardar(r, { estado: "pendiente", aprobado_por: null, aprobado_at: null }); }; bt.append(vp); }
    } else if (r.estado === "descartado"){
      est.textContent = "✖ Descartado";
      var rc = h("button", "nvpc-b", "↺ Recuperar"); rc.type = "button"; rc.onclick = function(){ var f0 = refMay(r), cc = { estado: "pendiente" }; if (f0 && f0.hecho){ var f1 = Object.assign({}, f0); delete f1.hecho; cc.cliente = Object.assign({}, r.cliente, { mayRef: f1 }); } guardar(r, cc); }; bt.append(rc);
    } else {
      est.textContent = "⏳ Leyendo el mensaje…";
    }
    pie.append(est, bt); w.append(pie);
    return w;
  }
  function catCorta2(c){ var m = /^(\d+\.\d+)\s*(.*)$/.exec(String(c || "")); if (!m) return String(c || ""); var t = m[2].toLowerCase().replace(/(^|\s|-\s)([a-záéíóúñ])/g, function(a, b, x){ return b + x.toUpperCase(); }); return m[1] + " · " + t; }

  /* ---------- VENTAS: lo que entra de Tienda Nube (Pendiente de revisar) + lo que se manda por chat ---------- */
  var METODOS = ["PAGO NUBE", "Transferencia / Depósito", "Efectivo", "MERCADO PAGO"];
  var VCOLS = ["", "#", "Productos", "Cantidades", "Fecha de compra", "Cliente", "Datos personales", "Observaciones de envío", "Sucursal", "Etiqueta", "Total cobrado", "Total a facturar", "Costo de envío", "Pago", "Método de pago", "Método de envío", "Tipo de envío", "Cobro por", "", ""];
  function arr(v){ if (Array.isArray(v)) return v; try { var x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : [String(x)]; } catch(e){ return v ? [String(v)] : []; } }
  function quienDeCobro(v){ var s = arr(v).join(" ").toUpperCase(); return /PAU/.test(s) ? "pau" : /EUGE/.test(s) ? "euge" : null; }
  function cobroDeQuien(q){ return q === "pau" ? ["PAU"] : q === "euge" ? ["EUGE "] : []; }
  function catVenta(metodo, fact){
    var m = arr(metodo).join(" ").toUpperCase(), f = !!String(fact || "").trim();
    if (/EFECTIVO/.test(m)) return "1.1 VENTA MIN. EFTVO";
    if (/TRANSF|DEP/.test(m)) return f ? "1.4 VENTA MIN. TRANSFERENCIA FACTURADA" : "1.5 VENTA MIN. TRANSFERENCIA NO FACTURADA";
    return f ? "1.2 VENTA MIN. TARJETA FACTURADA" : "1.3 VENTA MIN. TARJETA NO FACTURADA";
  }
  function baseMin(){ var S = window.__nv && window.__nv.S; return (S && S.bzData && S.bzData.min) || []; }
  /* lo que se escribió en una venta web y todavía puede no haber llegado al servidor: se mantiene aunque se recarguen los datos */
  var VOVL = {};
  function ventasWeb(){ return baseMin().filter(function(r){ if (!/REVISAR/i.test(r.env || "")) return false; var o = VOVL[r.id]; if (o && Date.now() - o.t < 90000) Object.assign(r, o.c); return true; }); }
  /* venta de WhatsApp con la plantilla: /nueva venta Pau · Productos: · total: · datos de la persona */
  function leerVentaWA(tx){
    var s = String(tx || ""); if (!/productos?\s*:/i.test(s) && !/total\s*:/i.test(s)) return null;
    var L = s.split(/\n/).map(function(x){ return x.replace(/^\s*[•·\-*–]+\s*/, "").trim(); });
    var o = { prods: [], cant: [], total: 0, datos: [], nombre: "", envio: 0, menv: "", tipo: "" };
    function num(x){ var t = String(x || "").replace(/[^\d.,]/g, ""); if (!t) return 0; if (/,\d{1,2}$/.test(t)) t = t.replace(/\./g, "").replace(",", "."); else t = t.replace(/[.,]/g, ""); return Number(t) || 0; }
    var stock = ((window.__nv && window.__nv.S && window.__nv.S.stock) || []).map(function(x){ return String(x.producto || ""); });
    function catalogo(n){ var k = n.toLowerCase(); var best = ""; stock.forEach(function(p){ var b = p.split(" — ")[0].toLowerCase(); if (b.length > 4 && k.indexOf(b) >= 0 && b.length > best.length) best = p.split(" — ")[0]; }); return best ? (n.toLowerCase() === best.toLowerCase() ? best : n) : n; }
    var modo = "";
    L.forEach(function(l){
      if (!l) return;
      var lw = l.toLowerCase();
      if (/^\/\S+/.test(l)) return;
      if (/^necesitar|^muchas gracias|^gracias/i.test(l)) return;
      var m;
      if ((m = l.match(/^productos?\s*:\s*(.*)$/i))){ modo = "p"; if (m[1]) l = m[1]; else return; }
      else if ((m = l.match(/^total\s*:?\s*(.*)$/i))){ o.total = num(m[1]); modo = "d"; return; }
      else if ((m = l.match(/^env[ií]o\s*:?\s*(.*)$/i))){ var e = m[1]; o.envio = num(e.replace(/\b\d{4}\b(?=.*\d{4,})/, "")); if (/v[ií]a\s*cargo/i.test(e)) o.menv = "Vía Cargo"; else if (/andreani/i.test(e)) o.menv = "Andreani"; else if (/retir/i.test(e)) o.menv = "Retira en Nervo"; else if (/buspack/i.test(e)) o.menv = "BUSPACK"; if (/sucursal/i.test(e)) o.tipo = "Sucursal"; else if (/domicilio/i.test(e)) o.tipo = "Domicilio"; return; }
      if (modo === "p"){
        var q = 1, n = l, a = l.match(/^(\d{1,3})\s*(?:x|×|u\.?|unid\w*)?\s+(.+)$/i), b = l.match(/^(.+?)\s*(?:x|×)\s*(\d{1,3})$/i);
        if (a){ q = Number(a[1]); n = a[2]; } else if (b){ n = b[1]; q = Number(b[2]); }
        o.prods.push(catalogo(n.trim())); o.cant.push("[ ] " + q); return;
      }
      var lb = l.match(/^(nombre\s*y\s*apellido|nombre|cliente|dni|cuit|cuil|domicilio|direcci[oó]n|provincia\s*y\s*ciudad|ciudad|provincia|localidad|cp|c[oó]digo\s*postal|cel(?:ular)?|tel(?:[eé]fono)?|mail|e-?mail|correo)\b\s*[:\-]?\s*(.*)$/i);
      if (lb){ var val = lb[2].trim(); if (!val) return; var k = lb[1].toLowerCase();
        if (/^(nombre|cliente)/.test(k)){ if (!o.nombre) o.nombre = val; o.datos.unshift(val); return; }
        var et = /dni|cuit|cuil/.test(k) ? "DNI" : /domic|direc/.test(k) ? "Dirección" : /prov|ciudad|local/.test(k) ? "Localidad" : /cp|postal/.test(k) ? "CP" : /cel|tel/.test(k) ? "Celular" : "Mail";
        o.datos.push(et + ": " + val); return; }
      o.datos.push(l);
    });
    if (!o.nombre){ var f = o.datos.filter(function(d){ return !/:/.test(d) && !/\d/.test(d) && !/@/.test(d) && d.split(" ").length >= 2; })[0]; if (f) o.nombre = f; }
    return o;
  }
  /* para "Hoy": las ventas del chat que todavía están por revisar en Movimientos */
  window.__nvVentasChat = function(){ try { return ventasTodas().filter(function(it){ return it.src !== "web"; }).map(function(it){ var v = it.row || {}; return { id: it.id, num: v.num || "WHATS APP", cliente: v.cliente || "", prods: arr(v.prods), fecha: v.fecha || "" }; }); } catch(e){ return []; } };
  function ventasTodas(){
    var w = ventasWeb().map(function(r){ return { src: "web", id: "w" + r.id, row: r }; });
    var ch = ROWS.filter(function(r){ return esBorradorVenta(r) && (r.estado === "pendiente" || r.estado === "procesando"); }).map(function(m){
      var v = (m.cliente && m.cliente.venta) || null;
      if (!v){ v = { num: "", fecha: m.fecha || diaDe(m.msg_at || m.creado), cliente: m.contraparte || "", datos: (m.cliente && m.cliente.datos) || "", prods: "[]", cant: "", obs: "",
        facturar: m.monto || "", cobrado: m.monto || "", metodo: JSON.stringify(m.medio ? [/transf/i.test(m.medio) ? "Transferencia / Depósito" : /efect/i.test(m.medio) ? "Efectivo" : /mercado/i.test(m.medio) ? "MERCADO PAGO" : m.medio] : []),
        cobro: JSON.stringify(cobroDeQuien(m.por)), menv: "", tipo: "", suc: "", fact: "" };
        var wa = leerVentaWA(m.texto);
        if (wa){
          if (wa.prods.length){ v.prods = JSON.stringify(wa.prods); v.cant = wa.cant.join("\n"); }
          if (wa.total){ v.facturar = String(wa.total); v.cobrado = String(wa.total); }
          if (wa.datos.length) v.datos = wa.datos.join("\n");
          if (wa.nombre) v.cliente = wa.nombre;
          if (wa.envio) v.costoEnv = String(wa.envio);
          if (wa.menv) v.menv = wa.menv; if (wa.tipo) v.tipo = wa.tipo;
          if (!m.medio) v.metodo = JSON.stringify(["Transferencia / Depósito"]);
        } }
      if (!v.fecha && m.cliente && m.cliente.presu) v.fecha = m.fecha || diaDe(m.msg_at || m.creado);
      return { src: "chat", id: "c" + m.id, row: v, mov: m };
    });
    return w.concat(ch).sort(function(a, b){ return String(a.row.fecha || "").localeCompare(String(b.row.fecha || "")) || String(a.row.num || "").localeCompare(String(b.row.num || ""), "es", { numeric: true }); });
  }
  var tVen = {};
  var tVenC = {};
  function guardarVenta(it, campos){
    Object.assign(it.row, campos);
    if (it.src === "web"){
      /* se juntan todos los cambios (antes, si cambiabas dos cosas seguidas, se perdía la primera: por ej. el total cobrado) */
      tVenC[it.id] = Object.assign(tVenC[it.id] || {}, campos);
      VOVL[it.row.id] = { c: Object.assign((VOVL[it.row.id] && Date.now() - VOVL[it.row.id].t < 90000) ? VOVL[it.row.id].c : {}, campos), t: Date.now() };
      clearTimeout(tVen[it.id]); tVen[it.id] = setTimeout(function(){
        var x = Object.assign({ id: it.row.id, cambiado: Date.now(), por: SOY }, tVenC[it.id] || campos); delete tVenC[it.id];
        try { google.script.run.withFailureHandler(function(e){ toast("No se pudo guardar la venta: " + (e && e.message || e)); }).baseGuardarVarios("base_min", [x]); } catch(e){}
      }, 400);
    } else {
      var cl = Object.assign({}, it.mov.cliente || {}, { venta: it.row }); it.mov.cliente = cl;
      SB.from("movimientos").update({ cliente: cl, cambiado: new Date().toISOString(), cambiado_por: SOY }).eq("id", it.mov.id).then(function(r){ if (r.error) toast("No se pudo guardar: " + r.error.message); });
    }
  }
  function proxNumWhats(){
    var mx = 0; baseMin().forEach(function(r){ var m = /WHATS\s*(\d+)/i.exec(r.num || ""); if (m) mx = Math.max(mx, +m[1]); }); return "WHATS " + (mx + 1);
  }
  function crearPlata(v, f){
    var q = quienDeCobro(v.cobro), monto = Number(String(v.cobrado || "").replace(",", ".")) || null; f = f || {};
    return SB.from("movimientos").insert({ msg_id: "venta:" + v.id, msg_at: new Date().toISOString(), autor: SOY, texto: "Venta " + (v.num || "") + " · " + (v.cliente || ""), adj: [],
      tipo: "venta", signo: "ingreso", monto: f.total || monto, fecha: f.fecha || v.fecha || null, por: q, cuenta: q, contraparte: f.concepto || ("Venta #" + (v.num || "") + " · " + (v.cliente || "")),
      concepto: f.notas || null, cat: f.cat || catVenta(v.metodo, v.fact), falta: [], estado: "pendiente" }).select().then(function(r){
      if (r.error && !/duplicate|23505/i.test(r.error.message + r.error.code)) throw r.error; if (r.data && r.data[0]){ upsertLocal(r.data[0]); return r.data[0]; }
      return SB.from("movimientos").select("*").eq("msg_id", "venta:" + v.id).then(function(z){ var y = z.data && z.data[0]; if (!y || y.estado === "descartado") return null; upsertLocal(y); return y; });
    }).then(function(row){
      /* al aprobar la venta, el cobro entra directo en Finanzas (un solo paso) */
      if (!row || !row.por || !Number(row.monto) || row.cargado) return row;
      return cargarFinanzas(row).then(function(idFin){ return guardarFirme(row, { estado: "aprobado", aprobado_por: SOY, aprobado_at: new Date().toISOString(), cargado: "fin_" + row.por + ":" + idFin }); }).then(function(){ return row; });
    });
  }
  function aprobarVenta(it){
    var v = it.row;
    if (!v.cliente){ toast("Falta el cliente."); return Promise.reject(); }
    if (!quienDeCobro(v.cobro)){ toast("Elegí quién cobró (Euge o Pau)."); return Promise.reject(); }
    if (!Number(v.cobrado)){ toast("Falta el total cobrado."); return Promise.reject(); }
    var dest = DEST[it.id] || "PARA HACER";
    var paso, conFin = FIN[it.id] !== false;
    if (it.src === "web"){
      paso = Promise.resolve(conFin ? crearPlata(v, finFinal(it)) : null)
        .then(function(){ return new Promise(function(ok, mal){ google.script.run.withSuccessHandler(ok).withFailureHandler(mal).baseGuardarVarios("base_min", [{ id: v.id, env: dest, cobrado: v.cobrado || "", cambiado: Date.now(), por: SOY }]); }); })
        .then(function(){ v.env = dest; });
    } else {
      var id = "minmov" + it.mov.id, pre = baseMin().find(function(z){ return z.id === id; }), num = v.num || (pre && pre.num) || proxNumWhats();
      var fila = { id: id, num: num, venta: num, env: dest, prods: v.prods || "[]", cant: v.cant || "", obs: v.obs || "", fecha: v.fecha || diaDe(Date.now()), cliente: v.cliente, datos: v.datos || "",
        etq: "[]", suc: v.suc || "", cobrado: v.cobrado || "", facturar: v.facturar || v.cobrado || "", costoEnv: "0", pago: "Finalizado", metodo: v.metodo || "[]", menv: v.menv || "", tipo: v.tipo || "",
        cobro: v.cobro || "[]", fact: v.fact || "", web: "", creado: Date.now(), cambiado: Date.now(), por: SOY };
      paso = yaCargado(it.mov).then(function(ya){ if (ya){ pintar(); throw new Error("ya estaba aprobada desde otro dispositivo"); }
        return new Promise(function(ok, mal){ google.script.run.withSuccessHandler(ok).withFailureHandler(mal).baseGuardarVarios("base_min", [fila]); }); })
        .then(function(){ if (!baseMin().some(function(z){ return z.id === id; })) baseMin().push(fila); return conFin ? crearPlata(Object.assign({}, fila), finFinal(it)) : null; })
        .then(function(){ return guardarFirme(it.mov, { estado: "aprobado", aprobado_por: SOY, aprobado_at: new Date().toISOString(), cargado: "base_min:" + id }); });
    }
    return paso.then(function(){ toast(conFin ? "Venta aprobada: pasó a Ventas minoristas · " + dest + " y se cargó en Finanzas " + (NOM[quienDeCobro(v.cobro)] || "") + "." : "Venta aprobada: pasó a Ventas minoristas · " + dest + " (sin Finanzas)."); pintar(); });
  }
  function pintarVentas(p, lista){
    if (!lista.length){ var v = h("div", "nvmov-vacio"); v.append(h("b", null, "No hay ventas para revisar 🎉"), h("small", null, "Las de Tienda Nube aparecen solas. Las de WhatsApp o Instagram mandalas a #movimientos, por ejemplo: “Venta Juana Pérez $85.000 transferencia por Pau”.")); p.append(v); return; }
    var esMay = function(it){ return it.src !== "web" && tipoVentaDe(it) === "may"; };
    var mays = lista.filter(esMay), resto = lista.filter(function(it){ return !esMay(it); });
    if (mays.length){
      var ml = h("div", "nvvm-lista");
      mays.forEach(function(it){ var fr = filaMayorista(it); try { fr.dataset.msg = (it.mov && it.mov.msg_id) || ""; } catch(e){} ml.append(fr); });
      p.append(ml);
    }
    if (!resto.length) return;
    var tb = h("div", "nvmov-dia nvmov-vt"); var t = h("div", "nvmov-tb");
    var th = h("div", "nvmov-tr nvmov-vr nvmov-th"); VCOLS.forEach(function(x){ th.append(h("span", null, x)); }); t.append(th);
    resto.forEach(function(it){ var fr = filaVenta(it); try { fr.dataset.msg = it.src === "web" ? "web-" + it.row.id : ((it.mov && it.mov.msg_id) || ""); } catch(e){} t.append(fr); });
    tb.append(t); p.append(tb);
  }
  function inp(val, ph, cls, on){ var e = h("input", "nvmov-in " + (cls || "")); e.value = val == null ? "" : val; e.placeholder = ph || ""; e.onchange = function(){ on(e.value.trim()); }; return e; }
  var FIN = {}, DEST = {};
  /* ===== Ventas: mismas columnas que el tablero de Ventas minoristas ===== */
  var PAGOS = ["Finalizado", "Pendiente", "PARCIAL", "FALTA ENVIO"];
  var MENVS = ["Vía Cargo", "Andreani", "Retira en Nervo", "Acordar envío", "Retira depósito cliente", "Retira depósito transporte", "BUSPACK", "Sendbox"];
  var ETQS = ["VIA CARGO", "CREADA", "ENVIO NUBE ANDREANI A DOMICILIO", "ENVIO NUBE A SUCURSAL ANDREANI", "COORDINAR POR OTRO TRANSPORTE (SENDBOX, BUSPACk)", "S/ ETIQUETA - POR DEPOSITO", "RETIRA EN NERVO", "PAQUETE ENVIADO"];
  var TIPOSENV = ["Domicilio", "Sucursal"];
  function sel(val, ops, ph, on){
    var e = h("select", "nvmov-in cat"); var o0 = h("option", null, ph || "—"); o0.value = ""; e.append(o0);
    ops.concat(val && ops.indexOf(val) < 0 ? [val] : []).forEach(function(m){ var o = h("option", null, m); o.value = m; e.append(o); });
    e.value = val || ""; e.dataset.g = val ? "1" : ""; e.onchange = function(){ e.dataset.g = e.value ? "1" : ""; on(e.value); }; return e;
  }
  function plataN(n){ return n && Number(n) ? Math.round(Number(n)).toLocaleString("es-AR") : ""; }
  function caja(val, ph, on){ var t = h("textarea", "nvmov-in nvmov-ta"); t.value = val || ""; t.placeholder = ph || ""; t.rows = 2; t.title = val || ""; t.onchange = function(){ t.title = t.value; on(t.value); }; return t; }
  /* productos y cantidades: dos columnas alineadas, una línea por producto (como en la tabla de ventas) */
  function partirCant(l){ var m = /^\s*\[(.?)\]\s*/.exec(l || ""); return m ? { ck: m[1], tx: String(l).slice(m[0].length) } : { ck: " ", tx: String(l || "") }; }
  /* buscador de productos: mismos nombres que el catálogo / stock / ventas anteriores (así se cuentan bien) */
  function listaCatalogo(){
    var id = "nvmov-catl", dl = document.getElementById(id); if (dl) return id;
    dl = document.createElement("datalist"); dl.id = id; var S = (window.__nv && window.__nv.S) || {}, vis = {};
    function add(n){ n = String(n || "").trim(); if (!n || vis[n.toLowerCase()]) return; vis[n.toLowerCase()] = 1; var o = document.createElement("option"); o.value = n; dl.appendChild(o); }
    baseMin().forEach(function(r){ arr(r.prods).forEach(add); });
    (S.stock || []).forEach(function(x){ add(x.producto); }); (S.catalogo || []).forEach(function(x){ add(x.nombre); });
    document.body.appendChild(dl); return id;
  }
  function prodsYCants(it, alCambiar){
    var v = it.row, cp = h("div", "nvmov-prods"), cc = h("div", "nvmov-prods");
    var ps = arr(v.prods).slice(), cs = String(v.cant || "").split("\n");
    while (cs.length < ps.length) cs.push("[ ] 1");
    function guardar2(){ guardarVenta(it, { prods: JSON.stringify(ps), cant: cs.slice(0, ps.length).join("\n") }); if (alCambiar) alCambiar(); }
    function pintarL(){
      cp.innerHTML = ""; cc.innerHTML = "";
      ps.forEach(function(p, i){
        var r = h("div", "nvmov-pl");
        var pi = h("span", "nvmov-chip", p || ""); pi.title = p || "";
        var del = h("button", "nvmov-pdel", ""); del.innerHTML = TACHO; del.setAttribute("aria-label", "Sacar este producto"); del.type = "button"; del.title = "Sacar este producto";
        del.onclick = function(){ if (!confirm("Sacar “" + (p || "este producto") + "” de la venta?")) return; ps.splice(i, 1); cs.splice(i, 1); guardar2(); pintarL(); };
        r.append(pi, del); cp.append(r);
        var pc = partirCant(cs[i]);
        var ci = h("input", "nvmov-in nvmov-pn"); ci.value = pc.tx; ci.placeholder = "1"; ci.title = "Cantidad / detalle";
        ci.onchange = function(){ cs[i] = "[" + (pc.ck || " ") + "] " + ci.value.trim(); guardar2(); };
        var rc = h("div", "nvmov-pl nvmov-plc"); rc.append(ci); cc.append(rc);
      });
      var bus = h("input", "nvmov-in nvmov-bus"); bus.placeholder = "🔍 Buscar producto…"; bus.setAttribute("list", listaCatalogo());
      bus.onchange = function(){ var t = bus.value.trim(); if (!t) return; ps.push(t); cs.splice(ps.length - 1, 0, "[ ] 1"); guardar2(); pintarL(); var u = cp.querySelector(".nvmov-bus"); if (u) u.focus(); };
      cp.append(bus);
    }
    pintarL(); return [cp, cc];
  }
  /* cómo queda en Finanzas */
  /* lo que va a Finanzas se puede corregir a mano en la venta (se guarda hasta que se aprueba) */
  /* correcciones de Finanzas: se guardan en la base, así las ven todas en todos los dispositivos */
  var OV = null, OVH = "";
  function ovDe(id){ var o = OV && OV[String(id)]; if (o) return JSON.parse(JSON.stringify(o)); try { return JSON.parse(localStorage.getItem("nvfinov_" + id) || "{}") || {}; } catch(e){ return {}; } }
  function ovSet(id, o){ OV = OV || {}; OV[String(id)] = o; try { localStorage.removeItem("nvfinov_" + id); } catch(e){} SB.from("fin_ajustes").upsert({ id: String(id), datos: o, cambiado: new Date().toISOString(), cambiado_por: (typeof SOY !== "undefined" ? SOY : null) }).then(function(){}, function(){}); }
  function ovTraer(){ SB.from("fin_ajustes").select("id,datos").then(function(r){ if (!r || r.error) return; var nu = {}; (r.data || []).forEach(function(x){ nu[x.id] = x.datos || {}; }); var hh = JSON.stringify(nu); if (hh === OVH) return; OVH = hh; OV = nu; var a = document.activeElement; if (document.body.classList.contains("nvmov-on") && !(a && a.closest && a.closest(".nvmovp"))) { try { pintar(); } catch(e){} } }, function(){}); }
  setTimeout(ovTraer, 1500); setInterval(function(){ if (!document.hidden) ovTraer(); }, 60000);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) ovTraer(); });
  function finAuto(it){
    var v = it.row, cat = catVenta(v.metodo, v.fact), mon = Number(v.cobrado) || 0;
    return { concepto: ("Venta #" + (v.num || "") + " · " + (v.cliente || "")).toUpperCase(), fecha: v.fecha || "", cat: cat, total: mon, notas: "" };
  }
  function finFinal(it){ var a = finAuto(it), o = ovDe(it.id); return { concepto: o.concepto || a.concepto, fecha: o.fecha || a.fecha, cat: o.cat || a.cat, total: o.total != null && o.total !== "" ? Number(o.total) : a.total, notas: o.notas != null ? o.notas : a.notas }; }
  function datosFin(it){
    var v = it.row, q = quienDeCobro(v.cobro), f = finFinal(it);
    return { q: q, quien: q === "pau" ? "Pau" : q === "euge" ? "Euge" : "", f: f, cols: [["Concepto", f.concepto], ["Fecha", f.fecha ? f.fecha.split("-").reverse().join("/") : "—"], ["Categoría", f.cat], ["Total", f.total ? "$ " + Math.round(f.total).toLocaleString("es-AR") : "—"], ["Cuenta", GRUPOS_FIN[String(f.cat).split(".")[0]] || ""], ["Notas", f.notas || "Creado desde Movimientos (venta aprobada)"]] };
  }
  /* ver la venta completa en un recuadro, todo entero y fácil de leer */
  function verCompleta(it){
    /* la venta completa en un recuadro, editable como en Ventas minoristas */
    var v = it.row, pend = {};
    var cap = h("div", "nvvc-cap"), p = h("div", "nvvc nvvc-ed"); cap.append(p);
    var x = h("button", "nvvc-x", "✕"); x.type = "button";
    function cerrar(){ try { Array.prototype.forEach.call(cap.querySelectorAll("input,textarea"), function(e){ if (e.__nv0 !== undefined && e.value !== e.__nv0){ e.__nv0 = e.value; e.dispatchEvent(new Event("change", { bubbles: true })); } }); } catch(e){} cap.remove(); document.removeEventListener("keydown", esc); try { pintar(); } catch(e){} }
    function esc(e){ if (e.key === "Escape" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) cerrar(); }
    x.onclick = cerrar; cap.onclick = function(e){ if (e.target === cap) cerrar(); }; document.addEventListener("keydown", esc);
    /* iPhone: al tocar Listo el cuadro no pierde el foco y no se guardaba lo escrito; se recuerda el valor al entrar y al cerrar se guarda lo que cambió */
    cap.addEventListener("focusin", function(e){ var z = e.target; if (z && /^(INPUT|TEXTAREA)$/.test(z.tagName) && z.__nv0 === undefined) z.__nv0 = z.value; }, true);
    cap.addEventListener("change", function(e){ var z = e.target; if (z && /^(INPUT|TEXTAREA)$/.test(z.tagName)) z.__nv0 = z.value; });
    var titB = h("b", null, (v.num || "Venta") + " · " + (v.cliente || "—"));
    var tit = h("div", "nvvc-t"); tit.append(titB, h("small", null, (it.src === "web" ? "Tienda Nube" : "WhatsApp / IG") + " · los cambios se guardan solos"));
    p.append(x, tit);
    function ed(campos){ Object.assign(pend, campos); guardarVenta(it, Object.assign({}, pend)); titB.textContent = (v.num || "Venta") + " · " + (v.cliente || "—"); pintarFin(); }
    function sec(nom, filas){ var s = h("div", "nvvc-s"); s.append(h("h4", null, nom)); var g = h("div", "nvvc-g"); filas.forEach(function(f){ if (!f) return; var e = h("label", f[2] ? "full" : ""); e.append(h("small", null, f[0]), f[1]); g.append(e); }); s.append(g); p.append(s); return s; }
    function tx(val, on, ph){ var e = h("input", "nvmov-in"); e.value = val == null ? "" : val; e.placeholder = ph || ""; e.onchange = function(){ on(e.value.trim()); }; return e; }
    function ar(val, on, ph){ var e = h("textarea", "nvmov-in"); e.value = val || ""; e.rows = 3; e.placeholder = ph || ""; e.onchange = function(){ on(e.value); }; return e; }
    function pl(val, on){ var e = h("input", "nvmov-in"); e.inputMode = "decimal"; e.value = plataN(val); e.placeholder = "$"; e.onchange = function(){ var n = numAR(e.value); e.value = plataN(n); on(String(n || "")); }; return e; }
    var fe = h("input", "nvmov-in"); fe.type = "date"; fe.value = v.fecha || ""; fe.onchange = function(){ ed({ fecha: fe.value }); };
    sec("Venta", [["#", tx(v.num, function(z){ ed({ num: z, venta: z }); })], ["Fecha de compra", fe]]);
    /* productos: una fila por producto, con su cantidad al lado */
    var sp = h("div", "nvvc-s"); sp.append(h("h4", null, "Productos y cantidades")); var gp = h("div", "nvvc-pr"); sp.append(gp); p.append(sp);
    var ps = arr(v.prods).slice(), cs = String(v.cant || "").split("\n"); while (cs.length < ps.length) cs.push("[ ] 1");
    function guardarP(){ ed({ prods: JSON.stringify(ps), cant: cs.slice(0, ps.length).join("\n") }); }
    function pintarP(){
      gp.innerHTML = "";
      var hd = h("div", "nvvc-prf nvvc-prh"); hd.append(h("small", null, "Producto"), h("small", null, "Cantidad"), h("span")); gp.append(hd);
      ps.forEach(function(pr, i){
        var r = h("div", "nvvc-prf"), pc0 = partirCant(cs[i]);
        var pn = h("input", "nvmov-in"); pn.value = pr; pn.setAttribute("list", listaCatalogo()); pn.onchange = function(){ ps[i] = pn.value.trim(); guardarP(); };
        var cn = h("input", "nvmov-in"); cn.value = pc0.tx; cn.placeholder = "1"; cn.onchange = function(){ cs[i] = "[" + (pc0.ck || " ") + "] " + cn.value.trim(); guardarP(); };
        var dl = h("button", "nvvc-del", "✕"); dl.type = "button"; dl.title = "Sacar este producto"; dl.onclick = function(){ ps.splice(i, 1); cs.splice(i, 1); guardarP(); pintarP(); };
        r.append(pn, cn, dl); gp.append(r);
      });
      var bus = h("input", "nvmov-in"); bus.placeholder = "🔍 Agregar producto…"; bus.setAttribute("list", listaCatalogo());
      bus.onchange = function(){ var tt = bus.value.trim(); if (!tt) return; ps.push(tt); cs.splice(ps.length - 1, 0, "[ ] 1"); guardarP(); pintarP(); };
      var ra = h("div", "nvvc-prf"); ra.append(bus); gp.append(ra);
    }
    pintarP();
    sec("Cliente", [["Nombre", tx(v.cliente, function(z){ ed({ cliente: z }); })], ["Datos personales", ar(v.datos, function(z){ ed({ datos: z }); }, "DNI, mail, celular, dirección"), 1]]);
    var qu = h("select", "nvmov-in"); [["","❓"],["euge","Euge"],["pau","Pau"]].forEach(function(o){ var e = h("option", null, o[1]); e.value = o[0]; qu.append(e); }); qu.value = quienDeCobro(v.cobro) || ""; qu.onchange = function(){ ed({ cobro: JSON.stringify(cobroDeQuien(qu.value)) }); };
    sec("Plata", [["Total cobrado", pl(v.cobrado, function(z){ ed({ cobrado: z }); })], ["Total a facturar", pl(v.facturar, function(z){ ed({ facturar: z }); })], ["Costo de envío", pl(v.costoEnv, function(z){ ed({ costoEnv: z || "0" }); })],
      ["Pago", sel(v.pago, PAGOS, "Pago", function(z){ ed({ pago: z }); })], ["Método de pago", sel(arr(v.metodo)[0] || "", METODOS, "❓ Medio", function(z){ ed({ metodo: JSON.stringify(z ? [z] : []) }); })], ["Cobró", qu]]);
    var et0 = String(arr(v.etq)[0] || "").trim(), et1 = ETQS.filter(function(o){ return o.toLowerCase() === et0.toLowerCase(); })[0] || et0;
    sec("Envío", [["Método de envío", sel(v.menv, MENVS, "Método de envío", function(z){ ed({ menv: z }); })], ["Tipo de envío", sel(v.tipo, TIPOSENV, "Domicilio / Sucursal", function(z){ ed({ tipo: z }); })],
      ["Etiqueta", sel(et1, ETQS, "Etiqueta", function(z){ ed({ etq: JSON.stringify(z ? [z] : []) }); }), 1],
      ["Sucursal / retiro", ar(v.suc, function(z){ ed({ suc: z }); }), 1], ["Observaciones de envío", ar(v.obs, function(z){ ed({ obs: z }); }), 1]]);
    sec("Factura", [["Datos de factura", ar(v.fact, function(z){ ed({ fact: z }); }), 1]]);
    var sf = h("div", "nvvc-s"); p.append(sf);
    function pintarFin(){ var d = datosFin(it); sf.innerHTML = ""; sf.append(h("h4", null, "Así entra en Finanzas " + (d.quien || ""))); var g = h("div", "nvvc-g nvvc-ro"); d.cols.forEach(function(c){ var e = h("div"); e.append(h("small", null, c[0]), h("span", null, c[1] == null || c[1] === "" ? "—" : String(c[1]))); g.append(e); }); sf.append(g); }
    pintarFin();
    var pie = h("div", "nvvc-pie"); var lis = h("button", "nvmov-ok", "Listo"); lis.type = "button"; lis.onclick = cerrar; pie.append(lis); p.append(pie);
    if (!document.getElementById("nvvc-css")){ var st = h("style"); st.id = "nvvc-css"; st.textContent = ".nvvc-cap{position:fixed;inset:0;background:rgba(43,32,28,.35);z-index:9999;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:40px 16px}.nvvc{position:relative;background:#fff;border-radius:8px;max-width:640px;width:100%;padding:22px 24px 18px;box-shadow:0 10px 40px rgba(0,0,0,.18);font-size:14px;color:#2B201C}.nvvc-x{position:absolute;right:12px;top:10px;border:0;background:none;font-size:18px;cursor:pointer;color:#8D827C}.nvvc-t b{display:block;font-size:18px;font-weight:600}.nvvc-t small{color:#8D827C}.nvvc-s{border-top:1px solid #ECE5E0;margin-top:14px;padding-top:12px}.nvvc-s h4{margin:0 0 8px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#6B5047;font-weight:600}.nvvc-g{display:grid;grid-template-columns:1fr 1fr;gap:10px 18px}.nvvc-g>div.full{grid-column:1/-1}.nvvc-g small{display:block;font-size:11px;color:#8D827C;margin-bottom:2px}.nvvc-g span{white-space:pre-wrap;word-break:break-word}.nvvc .vac{color:#B9AFA9}.nvvc-p{display:flex;gap:8px;padding:5px 0;border-bottom:1px dashed #F0EAE6}.nvvc-p .q{min-width:34px;color:#6B5047;font-weight:600}@media(max-width:560px){.nvvc-g{grid-template-columns:1fr}}"; document.head.append(st); }
    if (!document.getElementById("nvvc-css2")){ var s2 = h("style"); s2.id = "nvvc-css2"; s2.textContent = "html body .nvvc-ed .nvmov-in,html body .nvvc-ed select.nvmov-in{display:block!important;width:100%!important;box-sizing:border-box!important;min-height:38px!important;height:auto!important;padding:8px 10px!important;border:1px solid #E4D9D1!important;border-radius:8px!important;background:#fff!important;color:#2B201C!important;font:inherit!important;font-size:14px!important;font-weight:400!important;text-transform:none!important;letter-spacing:0!important;box-shadow:none!important;text-align:left!important}html body .nvvc-ed .nvmov-in:focus{outline:0!important;border-color:#B08A76!important}html body .nvvc-ed textarea.nvmov-in{min-height:120px!important;resize:vertical!important;white-space:pre-wrap!important;line-height:1.45!important}.nvvc-pr{display:grid;gap:8px}.nvvc-prf{display:grid;grid-template-columns:minmax(0,1fr) 110px 32px;gap:8px;align-items:center}.nvvc-prf>input:only-child{grid-column:1/-1}.nvvc-prh small{font-size:11px;color:#8D827C}.nvvc-del{border:0;background:#F4EEEA;color:#8D6E60;border-radius:8px;height:38px;cursor:pointer}.nvvc-ed .nvvc-g{gap:14px 18px}.nvvc-ed .nvvc-g label small{margin-bottom:4px}.nvvc-ed{max-width:760px}.nvvc-ed .nvvc-g label{display:block;margin:0}.nvvc-ed .nvvc-g label.full{grid-column:1/-1}.nvvc-ed .nvmov-in{width:100%;box-sizing:border-box;min-height:34px;font:inherit;font-size:13.5px}.nvvc-ed textarea.nvmov-in{resize:vertical;min-height:64px}.nvvc-pc{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:10px}.nvvc-pie{display:flex;justify-content:flex-end;margin-top:16px}.nvvc-ro span{white-space:pre-wrap}@media(max-width:560px){.nvvc-pc{grid-template-columns:1fr}}"; document.head.append(s2); }
    document.body.append(cap);
  }
  function filaVenta(it){
    if (it.src !== "web" && tipoVentaDe(it) === "may") return filaMayorista(it);
    var row = filaVenta0(it);
    if (it.src === "web") return row;
    var tp = tiraPresu(it); if (tp) row.prepend(tp);
    row.prepend(switchTipo(it));
    return row;
  }
  /* venta armada desde un presupuesto: qué se presupuestó, con precios, y el total según cómo pagó */
  function tiraPresu(it){
    var p = it.mov && it.mov.cliente && it.mov.cliente.presu; if (!p) return null;
    if (!document.getElementById("nvpre-css")){ var st = h("style"); st.id = "nvpre-css"; var P = "html:not(#a):not(#b):not(#c):not(#d):not(#e) body .nvpre";
      st.textContent = P + "{display:block!important;margin:10px!important;padding:12px 14px!important;background:#FBF7F3!important;border:1px solid #EFE5DC!important;border-radius:12px!important;font-size:13.5px!important;line-height:1.4!important;color:#2B201C!important;max-width:560px;box-sizing:border-box;white-space:normal!important}" +
        P + " b{font-weight:600!important}" + P + " small{display:block;font-size:12px!important;color:#8D827C!important}" + P + " .l{display:flex!important;justify-content:space-between;gap:14px;padding:5px 0;border-top:1px solid #F1EAE4}" + P + " .l span:last-child{white-space:nowrap}" + P + " .its{margin:8px 0 4px}" +
        P + " .op{display:flex!important;flex-wrap:wrap;gap:8px;margin-top:8px}" + P + " .op button{min-height:40px!important;padding:6px 14px!important;border-radius:999px!important;border:1px solid #E1D5CB!important;background:#fff!important;color:#2B201C!important;font:inherit!important;font-size:13px!important;cursor:pointer}" + P + " .op button.on{background:#2B201C!important;border-color:#2B201C!important;color:#fff!important}" + P + " .av{margin-top:8px;color:#8E3C5E!important}";
      document.head.appendChild(st); }
    var $ = function(n){ return "$ " + plataN(n); }, w = h("div", "nvpre"); w.append(h("b", null, "🧾 Presupuesto " + p.num), h("small", null, [p.fecha ? p.fecha.split("-").reverse().join("/") : "", p.por ? "lo hizo " + (NOM[p.por] || p.por) : ""].filter(Boolean).join(" · ")));
    var g = h("div", "its"); (p.items || []).forEach(function(i){ var l = h("div", "l"); l.append(h("span", null, i[0] + " × " + i[1]), h("span", null, $(i[2]))); g.append(l); });
    if (p.dg){ var ld = h("div", "l"); ld.append(h("span", null, "Descuento general"), h("span", null, "−" + p.dg + "%")); g.append(ld); }
    var lt = h("div", "l"); lt.append(h("b", null, "Total"), h("b", null, $(p.total))); g.append(lt); w.append(g);
    if (tipoVentaDe(it) === "may"){ if (p.sena) w.append(h("small", null, "Seña pedida: " + $(p.sena) + (Number((it.mov.cliente.may || {}).sena) ? "" : ". Cargala abajo cuando entre."))); return w; }
    var cob = Number(it.row.cobrado) || 0;
    if (p.dt){
      w.append(h("small", null, cob ? "Total según cómo pagó:" : "¿Cómo pagó? Tocá una y se completa el total:"));
      var op = h("div", "op"); [["Transferencia " + $(p.transf), p.transf, 1], ["Lista o tarjeta " + $(p.total), p.total, 0]].forEach(function(o){
        var b = h("button", cob === o[1] ? "on" : "", o[0]); b.type = "button";
        b.onclick = function(){ var c = { cobrado: String(o[1]), facturar: String(o[1]) }, tr = /TRANSF/i.test(arr(it.row.metodo).join("")); if (o[2]) c.metodo = JSON.stringify(["Transferencia / Depósito"]); else if (tr) c.metodo = "[]"; guardarVenta(it, c); pintar(); };
        op.append(b); }); w.append(op);
    }
    if (cob && Math.abs(cob - p.total) > 1 && Math.abs(cob - p.transf) > 1) w.append(h("div", "av", "Ojo: lo cobrado (" + $(cob) + ") no coincide con el presupuesto."));
    return w;
  }
  function switchTipo(it){
    var sw = h("div", "nvmay-sw"), act = tipoVentaDe(it);
    [["min", "🛍️ Minorista"], ["may", "📦 Mayorista"]].forEach(function(o){
      var b = h("button", o[0] === act ? "on" : "", o[1]); b.type = "button";
      b.onclick = function(){ if (o[0] === act) return; guardarCliVenta(it, { tipoV: o[0] }); pintar(); };
      sw.append(b);
    });
    return sw;
  }
  function tipoVentaDe(it){ var c = (it.mov && it.mov.cliente) || {}; if (c.tipoV) return c.tipoV; return it.mov && (it.mov.tipo === "mayorista" || (!c.venta && window.__nvEsTextoMay(it.mov.texto))) ? "may" : "min"; }
  function guardarCliVenta(it, campos){
    if (!it.mov) return;
    var cl = Object.assign({}, it.mov.cliente || {}, campos); it.mov.cliente = cl;
    SB.from("movimientos").update({ cliente: cl, cambiado: new Date().toISOString(), cambiado_por: SOY }).eq("id", it.mov.id).then(function(r){ if (r.error) toast("No se pudo guardar: " + r.error.message); });
  }
  (function(){
    if (document.getElementById("nvmay-css")) return;
    var s = document.createElement("style"); s.id = "nvmay-css";
    s.textContent = ".nvmay-sw{display:inline-flex;gap:4px;margin:8px 0 6px 10px;padding:3px;border-radius:999px;background:#ECE6DF;box-shadow:inset 2px 2px 5px rgba(120,100,85,.16),inset -2px -2px 5px rgba(255,255,255,.8)}" +
      ".nvmay-sw button{border:0;background:transparent;font:inherit;font-size:12.5px;padding:5px 12px;border-radius:999px;color:#8C7D71;cursor:pointer}.nvmay-sw button.on{background:#fff;color:#4A3F37;font-weight:600;box-shadow:0 1px 3px rgba(74,63,55,.12)}" +
      ".nvmay-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 10px;padding:6px 10px 12px}.nvmay-g label{display:flex;flex-direction:column;gap:3px;font-size:11px;letter-spacing:.04em;text-transform:uppercase;color:#9C7B62}" +
      ".nvmay-g label.ancho{grid-column:span 2}.nvmay-g textarea{min-height:58px;resize:vertical;font:inherit;text-transform:none}.nvmay-g .nvmov-in{width:100%;box-sizing:border-box;text-transform:none;letter-spacing:0}" +
      ".nvmay-pie{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 10px 12px;font-size:13px;color:#8C7D71}.nvmay-ok{border:0;border-radius:999px;padding:8px 16px;font:inherit;font-size:13px;background:#9C7B62;color:#fff;cursor:pointer}.nvmay-ok[disabled]{background:#D8CEC4;cursor:default}" +
      "@media(max-width:700px){.nvmay-g{grid-template-columns:repeat(2,minmax(0,1fr))}}";
    document.head.appendChild(s);
  })();
  /* venta mayorista para revisar: una tarjeta clara, aparte de la tabla de minoristas */
  (function(){
    if (document.getElementById("nvvm-css")) return;
    var P = "html:not(#a):not(#b):not(#c):not(#d) body ";
    var s = document.createElement("style"); s.id = "nvvm-css";
    s.textContent = [
      ".nvvm-lista{display:flex;flex-direction:column;gap:14px;margin:4px 0 16px}",
      ".nvvm{background:#fff;border:1px solid #E6DAD0;border-radius:14px;box-shadow:0 1px 3px rgba(74,63,55,.06);overflow:hidden;max-width:980px;color:#2B201C;font-size:14px;line-height:1.35}",
      P + "section.nvmovp .nvvm-lista>.nvvm{min-width:0!important;width:auto!important;max-width:980px!important;margin:0!important;padding:0!important;background:#fff!important;border:1px solid #E6DAD0!important;border-radius:14px!important;box-shadow:0 1px 3px rgba(74,63,55,.06)!important;display:block!important}",
      P + "section.nvmovp .nvvm-lista>.nvvm.nvlk{box-shadow:0 0 0 2px #B7704F!important}",
      "html:not(#a):not(#b):not(#c):not(#d):not(#e):not(#f):not(#g) body section.nvmovp .nvvm-lista>.nvvm{border:1px solid #E6DAD0!important;border-radius:14px!important}",
      P + "section.nvmovp .nvvm-lista{padding:4px 2px!important}",
      P + "section.nvmovp .nvvm-lista>.nvvm::before,"+P+"section.nvmovp .nvvm-lista>.nvvm::after{display:none!important;content:none!important}",
      ".nvvm-h{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:16px 20px 14px;background:#FBF7F3;border-bottom:1px solid #EFE5DC}",
      ".nvvm-tag{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#8A6E58;margin-bottom:6px}",
      ".nvvm-tag i{font-style:normal;font-weight:500;background:#FBE8EF;color:#8E3C5E;border-radius:999px;padding:2px 9px}",
      ".nvvm-nom{display:block;font-size:19px;font-weight:600;color:#2B201C;overflow-wrap:anywhere}",
      ".nvvm-nom.vacio{color:#B9AFA9;font-weight:500}",
      ".nvvm-det{display:block;margin-top:3px;font-size:13px;color:#8D827C}",
      ".nvvm-der{display:flex;flex-direction:column;align-items:flex-end;gap:10px;flex:none}",
      ".nvvm-tot{font-size:20px;font-weight:600;color:#2B201C;white-space:nowrap}",
      ".nvvm-tot small{display:block;text-align:right;font-size:11.5px;font-weight:400;color:#8D827C}",
      ".nvvm .nvmay-sw{margin:0}",
      ".nvvm-b{padding:6px 20px 4px}",
      ".nvvm-s{padding:14px 0;border-bottom:1px solid #F1EAE4}",
      ".nvvm-s:last-child{border-bottom:0}",
      ".nvvm-s h4{margin:0 0 10px;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#8A6E58}",
      ".nvvm-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 16px}",
      ".nvvm-g .d2{grid-column:span 2}.nvvm-g .d4{grid-column:1/-1}",
      ".nvvm-f{display:flex;flex-direction:column;gap:5px;margin:0;min-width:0}",
      ".nvvm-f>span{font-size:12.5px;font-weight:500;color:#6E625B}",
      ".nvvm-f>span em{font-style:normal;color:#B04A6E}",
      P + ".nvvm .nvvm-in{display:block!important;width:100%!important;box-sizing:border-box!important;height:40px!important;min-height:40px!important;margin:0!important;padding:8px 12px!important;border:1px solid #E1D5CB!important;border-radius:9px!important;background:#fff!important;color:#2B201C!important;font-family:inherit!important;font-size:14px!important;font-weight:400!important;line-height:1.3!important;text-transform:none!important;letter-spacing:0!important;text-align:left!important;box-shadow:none!important}",
      P + ".nvvm textarea.nvvm-in{height:auto!important;min-height:84px!important;resize:vertical!important;white-space:pre-wrap!important;line-height:1.45!important}",
      P + ".nvvm select.nvvm-in{-webkit-appearance:none!important;appearance:none!important;padding-right:30px!important;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%238A6E58' stroke-width='1.6'/%3E%3C/svg%3E\") no-repeat right 12px center!important;cursor:pointer!important}",
      P + ".nvvm .nvvm-in:focus{outline:0!important;border-color:#B08A76!important;box-shadow:0 0 0 3px rgba(176,138,118,.15)!important}",
      P + ".nvvm .nvvm-in.falta{border-color:#E7A9BF!important;background-color:#FFF7FA!important}",
      P + ".nvvm .nvvm-in:disabled{background-color:#F7F3EF!important;color:#B9AFA9!important;cursor:default!important}",
      ".nvvm-pie{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;background:#FBF7F3;border-top:1px solid #EFE5DC}",
      ".nvvm-msg{font-size:13px;color:#6E625B}.nvvm-msg.mal{color:#B04A6E;font-weight:500}",
      ".nvvm-bt{display:flex;gap:10px;flex:none}",
      P + ".nvvm .nvvm-ok,"+P+".nvvm .nvvm-des{height:40px!important;border-radius:999px!important;padding:0 18px!important;font-family:inherit!important;font-size:14px!important;font-weight:500!important;cursor:pointer!important;white-space:nowrap!important;text-transform:none!important;letter-spacing:0!important}",
      P + ".nvvm .nvvm-ok{border:0!important;background:#2B201C!important;color:#fff!important}",
      P + ".nvvm .nvvm-ok[disabled]{background:#D8CEC4!important;cursor:default!important}",
      P + ".nvvm .nvvm-des{border:1px solid #E1D5CB!important;background:#fff!important;color:#8E3C5E!important}",
      P + ".nvvm .nvvm-des.seguro{background:#B04A6E!important;border-color:#B04A6E!important;color:#fff!important}",
      "@media(max-width:760px){.nvvm-g{grid-template-columns:repeat(2,minmax(0,1fr))}.nvvm-h{flex-direction:column}.nvvm-der{flex-direction:row-reverse;align-items:center;justify-content:space-between;width:100%}.nvvm-pie{flex-direction:column;align-items:stretch}.nvvm-bt>*{flex:1}}",
      "@media(max-width:420px){.nvvm-g{grid-template-columns:1fr}.nvvm-g .d2{grid-column:1/-1}}"
    ].join("");
    document.head.appendChild(s);
  })();
  function filaMayorista(it){
    var v = it.row || {}, c = (it.mov && it.mov.cliente) || {};
    var hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    var y = it.mov && !(it.mov.cliente && it.mov.cliente.presu) && window.__nvLector && window.__nvLector.leerMay ? window.__nvLector.leerMay(it.mov.texto) : null;
    if (y && !v.cant && !/productos?\s*:/i.test(it.mov.texto || "")) y = { cliente: y.cliente || v.cliente || "", pedido: y.pedido, total: y.total || (y.sena ? "" : Number(v.facturar) || ""), sena: y.sena || "", cobra: y.cobra || quienDeCobro(v.cobro) || "", facturas: y.facturas || "no" }; else y = null;
    var m = Object.assign({ cliente: v.cliente || "", pedido: v.cant || "", total: Number(v.cobrado) || Number(v.facturar) || (it.mov && Number(it.mov.monto)) || "", sena: "", cobra: quienDeCobro(v.cobro) || "", fecha: v.fecha || hoy, limite: "", facturas: "no", canal: "WHATS" }, y || {}, c.may || {});
    var w = h("div", "nvmov-it nvvm");
    function set(k, val){ m[k] = val; guardarCliVenta(it, { may: Object.assign({}, m) }); revisar(); }
    function fFecha(x){ return x ? x.split("-").reverse().slice(0, 2).join("/") : ""; }
    function campo(t, el, cls, req){ var l = h("label", "nvvm-f " + (cls || "")); var s = h("span", null, t); if (req){ var e = h("em", null, " *"); s.append(e); } l.append(s, el); return l; }
    function caja(val, ph, on, tipo){ var e = h("input", "nvvm-in"); if (tipo) e.type = tipo; e.value = val == null ? "" : val; e.placeholder = ph || ""; e.onchange = function(){ on(e.value.trim()); }; return e; }
    function lista(val, ops, ph, on){ var e = h("select", "nvvm-in"); var o0 = h("option", null, ph); o0.value = ""; e.append(o0); ops.forEach(function(o){ var x = h("option", null, o[1]); x.value = o[0]; e.append(x); }); e.value = val || ""; e.onchange = function(){ on(e.value); }; return e; }
    /* arriba: de un vistazo quién es, cuánto y para cuándo */
    var cab = h("div", "nvvm-h"), iz = h("div"), der = h("div", "nvvm-der");
    var tag = h("div", "nvvm-tag", "📦 Venta mayorista "); tag.append(h("i", null, "para revisar"));
    var nom = h("b", "nvvm-nom"), det = h("span", "nvvm-det"), tot = h("div", "nvvm-tot");
    iz.append(tag, nom, det);
    der.append(tot, switchTipo(it)); cab.append(iz, der);
    function resumen(){
      nom.textContent = m.cliente || "Falta el nombre del mayorista"; nom.classList.toggle("vacio", !m.cliente);
      var d = []; if (m.fecha) d.push("Pedido " + fFecha(m.fecha)); if (m.limite) d.push("entregar antes del " + fFecha(m.limite)); if (m.canal) d.push(String(m.canal).toUpperCase());
      det.textContent = d.join(" · ");
      tot.textContent = m.total ? "$ " + plataN(m.total) : "$ —"; var sm = h("small", null, Number(m.sena) > 0 ? "Seña $ " + plataN(m.sena) : "Sin seña"); tot.append(sm);
    }
    /* los datos, ordenados en tres grupos */
    var cl = caja(m.cliente, "Nombre del mayorista", function(x){ set("cliente", x); });
    var ca = lista(String(m.canal || "").toUpperCase(), [["WHATS", "WhatsApp"], ["INSTA", "Instagram"], ["LOCAL", "Local"], ["MAIL", "Mail"]], "Elegí…", function(x){ set("canal", x); });
    if (m.canal && !/^(WHATS|INSTA|LOCAL|MAIL)$/i.test(m.canal)){ var ox = h("option", null, m.canal); ox.value = m.canal; ca.append(ox); ca.value = m.canal; }
    var pe = h("textarea", "nvvm-in"); pe.value = m.pedido; pe.rows = 3; pe.placeholder = "Una línea por producto, ej.:\n2 Firenze XL kraft tostado\n1 Toscana 65x40"; pe.onchange = function(){ set("pedido", pe.value.trim()); };
    var fe = caja(m.fecha, "", function(x){ set("fecha", x); }, "date");
    var li = caja(m.limite, "", function(x){ set("limite", x); }, "date");
    var to = caja(plataN(m.total), "$ 0", function(x){ var n = numAR(x) || ""; to.value = plataN(n); set("total", n); }); to.inputMode = "decimal";
    var se = caja(plataN(m.sena), "$ 0 (si dejó)", function(x){ var n = numAR(x) || ""; se.value = plataN(n); set("sena", n); }); se.inputMode = "decimal";
    var qu = lista(m.cobra, [["euge", "Euge"], ["pau", "Pau"]], "Elegí…", function(x){ set("cobra", x); });
    var fa = lista(m.facturas === "si" ? "si" : "no", [["si", "Sí"], ["no", "No"]], "Elegí…", function(x){ set("facturas", x || "no"); });
    var cuerpo = h("div", "nvvm-b");
    function grupo(t, campos){ var s = h("div", "nvvm-s"); s.append(h("h4", null, t)); var g = h("div", "nvvm-g"); campos.forEach(function(x){ g.append(x); }); s.append(g); cuerpo.append(s); }
    var lqu = campo("Quién cobró la seña", qu);
    grupo("Cliente y pedido", [campo("Mayorista", cl, "d2", true), campo("Canal", ca), campo("¿Lleva factura?", fa), campo("Pedido", pe, "d4")]);
    grupo("Fechas", [campo("Fecha del pedido", fe), campo("Entregar antes del", li)]);
    grupo("Plata", [campo("Total del pedido", to), campo("Seña", se), lqu]);
    /* abajo: qué va a pasar + descartar / aprobar */
    var pie = h("div", "nvvm-pie"), msg = h("span", "nvvm-msg"), bts = h("div", "nvvm-bt");
    var des = h("button", "nvvm-des", "Descartar"); des.type = "button"; des.title = "Saca esta venta de la lista para revisar";
    var ok = h("button", "nvvm-ok", "✓ Aprobar como mayorista"); ok.type = "button";
    bts.append(des, ok); pie.append(msg, bts);
    var tp = tiraPresu(it); w.append(cab); if (tp) w.append(tp); w.append(cuerpo, pie);
    var kD = "may" + it.id;
    if (DESC_OK[kD] && Date.now() - DESC_OK[kD] < 4000){ des.classList.add("seguro"); des.textContent = "¿Seguro? Tocá de nuevo"; }
    des.onclick = function(){
      if (!(DESC_OK[kD] && Date.now() - DESC_OK[kD] < 4000)){ DESC_OK[kD] = Date.now(); des.classList.add("seguro"); des.textContent = "¿Seguro? Tocá de nuevo";
        setTimeout(function(){ if (DESC_OK[kD] && Date.now() - DESC_OK[kD] >= 3900){ delete DESC_OK[kD]; des.classList.remove("seguro"); des.textContent = "Descartar"; } }, 4000); return; }
      delete DESC_OK[kD]; des.disabled = true; ok.disabled = true;
      guardar(it.mov, { estado: "descartado" }); toast("Listo: se descartó la venta mayorista" + (m.cliente ? " de " + m.cliente : "") + ".");
    };
    function faltan(){
      var f = []; if (!m.cliente) f.push("el nombre del mayorista");
      if (Number(m.sena) > 0 && !m.cobra) f.push("quién cobró la seña"); return f;
    }
    function revisar(){
      var f = faltan(), conSena = Number(m.sena) > 0;
      ok.disabled = !!f.length;
      msg.classList.toggle("mal", !!f.length);
      msg.textContent = f.length ? "Falta " + f.join(" y ") : (conSena ? "Al aprobar pasa a Mayoristas, y la seña entra en Finanzas " + (m.cobra === "pau" ? "Pau" : "Euge") + "." : "Al aprobar pasa a Mayoristas (sin seña" + (Number(m.total) > 0 ? "" : " y sin total: conviene ponerlo antes") + ").");
      cl.classList.toggle("falta", !m.cliente);
      qu.disabled = !conSena; qu.classList.toggle("falta", conSena && !m.cobra);
      lqu.style.opacity = conSena ? "" : ".55";
      resumen();
    }
    revisar();
    ok.onclick = function(e){
      if (faltan().length) return; ok.disabled = true; des.disabled = true; ok.textContent = "Guardando…";
      var total = Number(m.total) || 0, sena = Math.min(Number(m.sena) || 0, total), now = Date.now(), id = "maymov" + it.mov.id;
      var fila = { id: id, fecha: m.fecha, cliente: m.cliente, pedido: m.pedido, sena: sena ? String(sena) : "", saldo: String(total - sena), limite: m.limite,
        estado: JSON.stringify(["PARA HACER"]), pago: JSON.stringify(sena >= total ? ["COMPLETO"] : sena > 0 ? ["SÓLO SEÑA"] : ["NO ABONADO"]),
        cobrado: JSON.stringify(sena > 0 ? [m.cobra === "pau" ? "PAU" : "EUGE"] : []), canal: m.canal || "", facturas: m.facturas, obs: "", orden: "", at: "", creado: String(now), cambiado: String(now), por: SOY };
      yaCargado(it.mov).then(function(ya){ if (ya){ pintar(); throw new Error("ya estaba aprobada desde otro dispositivo"); }
        return new Promise(function(res, mal){ google.script.run.withSuccessHandler(res).withFailureHandler(mal).baseGuardarVarios("base_may", [fila]); }); })
        .then(function(){ if (!(sena > 0)) return null;
          return crearPlata({ id: id, num: "MAY", cliente: m.cliente, cobro: JSON.stringify([m.cobra === "pau" ? "PAU" : "EUGE"]), cobrado: String(sena), fecha: m.fecha },
            { cat: m.facturas === "si" ? "1.7 VENTA MAY. FACTURADA" : "1.6 VENTA MAY. NO FACTURADA", total: sena, fecha: m.fecha, concepto: (sena >= total ? "Venta mayorista · " : "Seña mayorista · ") + m.cliente }); })
        .then(function(){ return guardarFirme(it.mov, { estado: "aprobado", aprobado_por: SOY, aprobado_at: new Date().toISOString(), cargado: "base_may:" + id }); })
        .then(function(){ toast("Listo: pasó a Mayoristas" + (sena > 0 ? " y la seña se cargó en Finanzas." : ".")); pintar(); },
              function(er){ ok.disabled = false; des.disabled = false; ok.textContent = "✓ Aprobar como mayorista"; toast("No se pudo aprobar: " + (er && er.message || er)); });
    };
    return w;
  }
  function cartaCss(){
    if (document.getElementById("nvcard-css")) return;
    var s = document.createElement("style"); s.id = "nvcard-css";
    var P = "html:not(#a):not(#b):not(#c):not(#d):not(#e) body ";
    s.textContent = P + ".nvcard{display:flex!important;flex-direction:column!important;gap:8px!important;padding:12px!important;margin:0!important;font-size:14px!important;line-height:1.3!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important}" +
      P + ".nvcard-t{display:flex!important;justify-content:space-between!important;align-items:flex-start!important;gap:10px!important}" +
      P + ".nvcard-t b{display:block!important;font-size:15px!important;font-weight:700!important;color:#2B201C!important}" +
      P + ".nvcard-t small{display:block!important;font-size:11.5px!important;color:#A48C7E!important}" +
      P + ".nvcard-cli{font-size:14.5px!important;font-weight:600!important;color:#2B201C!important;text-align:right!important;overflow:hidden!important;text-overflow:ellipsis!important}" +
      P + ".nvcard-m{display:flex!important;justify-content:space-between!important;align-items:baseline!important}" +
      P + ".nvcard-m small{font-size:11px!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:#A48C7E!important}" +
      P + ".nvcard-m b{font-size:14.5px!important;font-weight:600!important;color:#2B201C!important}" +
      P + ".nvcard-falta{display:block!important;font-size:12px!important;line-height:1.35!important;white-space:normal!important;background:#FBE8EF!important;color:#8E3C5E!important;border-radius:8px!important;padding:6px 8px!important;margin:0!important}" +
      P + ".nvcard-falta[hidden]{display:none!important}" +
      P + ".nvcard-b{display:flex!important;flex-direction:row!important;gap:6px!important;align-items:stretch!important}" +
      P + ".nvcard-b > *{flex:1 1 0!important;min-width:0!important;width:auto!important;height:36px!important;min-height:0!important;margin:0!important;padding:0 6px!important;font-size:13px!important;line-height:34px!important;border-radius:10px!important;box-sizing:border-box!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;text-align:center!important;display:block!important}" +
      P + ".nvcard-ver{background:#EFEAE6!important;border:0!important;color:#3B2418!important}" +
      P + ".nvcard-dest{-webkit-appearance:none!important;appearance:none!important;background:#FBE8EF!important;border:1px solid #F0C9D8!important;color:#8E3C5E!important;font-weight:600!important;text-align-last:center!important}" +
      P + ".nvcard-fin{align-self:flex-start!important;font-size:12.5px!important;padding:4px 10px!important;margin:0!important}";
    document.head.appendChild(s);
  }
  function filaVenta0(it){
    var v = it.row, w = h("div", "nvmov-it"), f = h("div", "nvmov-tr nvmov-vr");
    var ck = h("input"); ck.type = "checkbox"; ck.className = "nvmov-ck"; ck.title = "Aprobar venta";
    ck.onchange = function(){ if (!ck.checked) return; ck.disabled = true; aprobarVenta(it).catch(function(e){ ck.checked = false; ck.disabled = false; if (ck.__bv){ ck.__bv.disabled = false; ck.__bv.textContent = "✓ Aprobar"; } if (e) toast("No se pudo aprobar: " + (e.message || e)); }); };
    var ckw = h("label", "nvmov-ckw"); ckw.append(ck, h("i"));
    var refrescar = function(){};
    var nu = h("div", "nvmov-num"); var nui = inp(v.num, it.src === "web" ? "" : "WHATS / INSTA", "up", function(x){ guardarVenta(it, { num: x, venta: x }); refrescar(); });
    nu.append(nui, h("small", null, it.src === "web" ? "Tienda Nube" : "WhatsApp / IG"));
    var pc = prodsYCants(it, function(){ refrescar(); });
    var fe = h("input", "nvmov-in"); fe.type = "date"; fe.value = v.fecha || ""; fe.onchange = function(){ guardarVenta(it, { fecha: fe.value }); refrescar(); };
    var cl = inp(v.cliente, "Cliente", "fuerte", function(x){ guardarVenta(it, { cliente: x }); refrescar(); });
    var dp = caja(v.datos, "DNI, mail, celular, dirección", function(x){ guardarVenta(it, { datos: x }); });
    var ob = caja(v.obs, "Observaciones de envío", function(x){ guardarVenta(it, { obs: x }); });
    var su = caja(v.suc, "Sucursal", function(x){ guardarVenta(it, { suc: x }); });
    var et0 = String(arr(v.etq)[0] || "").trim(), et1 = ETQS.filter(function(o){ return o.toLowerCase() === et0.toLowerCase(); })[0] || et0;
    var et = sel(et1, ETQS, "Etiqueta", function(x){ guardarVenta(it, { etq: JSON.stringify(x ? [x] : []) }); refrescar(); });
    var co = inp(plataN(v.cobrado), "$ cobrado", "tot in", function(x){ guardarVenta(it, { cobrado: String(numAR(x) || "") }); refrescar(); });
    var to = inp(plataN(v.facturar), "$ a facturar", "tot", function(x){ guardarVenta(it, { facturar: String(numAR(x) || "") }); refrescar(); });
    var ce = inp(plataN(v.costoEnv), "$ envío", "tot", function(x){ guardarVenta(it, { costoEnv: String(numAR(x) || "0") }); });
    var pa = sel(v.pago, PAGOS, "Pago", function(x){ guardarVenta(it, { pago: x }); refrescar(); });
    var me = sel(arr(v.metodo)[0] || "", METODOS, "❓ Medio", function(x){ guardarVenta(it, { metodo: JSON.stringify(x ? [x] : []) }); refrescar(); });
    var mn = sel(v.menv, MENVS, "Método de envío", function(x){ guardarVenta(it, { menv: x }); refrescar(); });
    var ti = sel(v.tipo, TIPOSENV, "Domicilio / Sucursal", function(x){ guardarVenta(it, { tipo: x }); refrescar(); });
    var qu = h("select", "nvmov-in quien" + (quienDeCobro(v.cobro) ? "" : " falta")); [["","❓"],["euge","Euge"],["pau","Pau"]].forEach(function(o){ var e = h("option", null, o[1]); e.value = o[0]; qu.append(e); });
    qu.value = quienDeCobro(v.cobro) || ""; qu.onchange = function(){ guardarVenta(it, { cobro: JSON.stringify(cobroDeQuien(qu.value)) }); qu.classList.toggle("falta", !qu.value); refrescar(); };
    var ab = h("span", "nvmov-vacio");
    var x = h("button", "nvmov-x", "✕"); x.type = "button"; x.title = it.src === "web" ? "No se puede descartar una venta de la tienda (se revisa y aprueba)" : "Descartar";
    if (it.src === "web") x.disabled = true; else x.onclick = function(){ guardar(it.mov, { estado: "descartado" }); };
    [ckw, nu, pc[0], pc[1], fe, cl, dp, ob, su, et, co, to, ce, pa, me, mn, ti, qu, ab, x].forEach(function(e){ var cc = h("div", "nvmov-c"); cc.append(e); f.append(cc); }); w.append(f);
    /* debajo: a Finanzas sí/no + cómo queda + aprobar */
    var sub = h("div", "nvmov-sub");
    var fw = h("label", "nvmov-fin"); var fc = h("input"); fc.type = "checkbox"; fc.checked = FIN[it.id] !== false; var ft = h("span");
    fw.title = "Si está tildado, al aprobar la venta el cobro entra directo en Finanzas."; fw.append(fc, ft);
    var lf = h("div", "nvmov-lfin"); var fa = h("span", "nvmov-al nvmov-falt");
    var lfEm = h("em"), lfCon = h("input", "nvmov-in"), lfFe = h("input", "nvmov-in"), lfCat = h("select", "nvmov-in"), lfTot = h("input", "nvmov-in"), lfCta = h("b"), lfNot = h("input", "nvmov-in"), lfVol = h("button", "nvmov-lfvol", "↺"), lfArm = false;
    lfFe.type = "date"; lfTot.inputMode = "decimal"; lfNot.placeholder = "Notas"; lfVol.type = "button"; lfVol.title = "Volver a lo que sale de la venta";
    CATS.forEach(function(c){ var op = h("option", null, c); op.value = c; lfCat.append(op); });
    function lfCelda(lab, el, cls){ var e = h("span", cls || ""); e.append(h("small", null, lab), el); lf.append(e); }
    function lfGuardar(k, val){ var a = finAuto(it), o = ovDe(it.id); if (val === "" || val == null || String(val) === String(a[k])) delete o[k]; else o[k] = val; ovSet(it.id, o); refrescar(); }
    lfCon.onchange = function(){ lfGuardar("concepto", lfCon.value.trim().toUpperCase()); };
    lfFe.onchange = function(){ lfGuardar("fecha", lfFe.value); };
    lfCat.onchange = function(){ lfGuardar("cat", lfCat.value); };
    lfTot.onchange = function(){ var n = numAR(lfTot.value); lfGuardar("total", n == null ? "" : Math.abs(n)); };
    lfNot.onchange = function(){ lfGuardar("notas", lfNot.value.trim()); };
    lfVol.onclick = function(){ ovSet(it.id, {}); refrescar(); };
    function pintarLf(d){
      if (!lfArm){ lfArm = true; lf.append(lfEm); lfCelda("Concepto", lfCon, "w"); lfCelda("Fecha", lfFe); lfCelda("Categoría", lfCat, "w"); lfCelda("Total", lfTot); lfCelda("Cuenta", lfCta); lfCelda("Notas", lfNot); lf.append(lfVol); }
      var f = d.f, o = ovDe(it.id), a = document.activeElement;
      lfEm.textContent = "Entra en Finanzas " + (d.quien || "—") + " así:";
      if (a !== lfCon) lfCon.value = f.concepto; if (a !== lfFe) lfFe.value = f.fecha || ""; if (a !== lfCat) lfCat.value = f.cat;
      if (a !== lfTot) lfTot.value = f.total ? "$ " + Math.round(f.total).toLocaleString("es-AR") : ""; if (a !== lfNot) lfNot.value = f.notas || "";
      lfCta.textContent = GRUPOS_FIN[String(f.cat).split(".")[0]] || "";
      [[lfCon, "concepto"], [lfFe, "fecha"], [lfCat, "cat"], [lfTot, "total"], [lfNot, "notas"]].forEach(function(z){ z[0].classList.toggle("ed", o[z[1]] != null); });
      lfVol.hidden = !Object.keys(o).length;
    }
    var bv = h("button", "nvmov-ok", "✓ Aprobar"); bv.type = "button"; bv.onclick = function(){ if (ck.disabled) return; ck.checked = true; ck.__bv = bv; bv.disabled = true; bv.textContent = "Aprobando…"; ck.dispatchEvent(new Event("change")); };
    sub.append(fa, fw, lf);
    /* el mensaje original ya se ve en el chat de al lado: no se repite acá */
    if (v.cobrado && v.facturar && Number(v.cobrado) && Math.abs(Number(v.cobrado) - Number(v.facturar)) > 1) sub.append(h("span", "nvmov-al", "Cobrado distinto de lo a facturar"));
    var de = h("select", "nvmov-dest"); de.title = "A qué estado pasa en Ventas minoristas al aprobar";
    ["PARA HACER", "EN PROCESO", "PARA EMBALAR", "LISTO PARA ENVIAR"].forEach(function(e){ var o = h("option", null, e.charAt(0) + e.slice(1).toLowerCase()); o.value = e; de.append(o); });
    de.value = DEST[it.id] || "PARA HACER"; de.onchange = function(){ DEST[it.id] = de.value; };
    var c1 = f.firstChild; c1.append(bv); c1.append(h("small", "nvmov-destl", "pasa a")); c1.append(de); w.append(sub);
    /* al abrir: todo el detalle + cómo queda en Finanzas */
    var det = h("div", "nvmov-det"); det.hidden = true;
    function area(lab, val, on){ var l = h("label", "nvmov-f"); var t = h("textarea", "nvmov-in"); t.value = val || ""; t.rows = 4; t.onchange = function(){ on(t.value); }; l.append(h("span", null, lab), t); return l; }
    var vf = h("div", "nvmov-vfin");
    det.append(vf, area("Datos personales", v.datos, function(x){ guardarVenta(it, { datos: x }); dp.value = x; }),
      area("Observaciones de envío", v.obs, function(x){ guardarVenta(it, { obs: x }); ob.value = x; }),
      area("Sucursal", v.suc, function(x){ guardarVenta(it, { suc: x }); su.value = x; }),
      area("Factura", v.fact, function(x){ guardarVenta(it, { fact: x }); refrescar(); }));
    w.append(det);
    refrescar = function(){
      var d = datosFin(it), si = fc.checked;
      var falt = [[!v.cliente, "Cliente", cl], [!arr(v.prods).length, "Productos", null], [!Number(v.cobrado), "Total cobrado", co], [!Number(v.facturar), "Total a facturar", to], [!v.pago, "Pago", pa], [!arr(v.metodo).length, "Método de pago", me], [!v.menv, "Método de envío", mn], [!v.tipo, "Tipo de envío", ti], [!quienDeCobro(v.cobro), "Cobro por", qu]];
      falt.forEach(function(z){ if (z[2]) z[2].classList.toggle("falta", !!z[0]); });
      var fl = falt.filter(function(z){ return z[0]; }).map(function(z){ return z[1]; });
      fa.textContent = fl.length ? "Campos faltantes: " + fl.join(", ") : ""; fa.hidden = !fl.length;
      bv.disabled = !!fl.length; bv.classList.toggle("off", !!fl.length); bv.textContent = fl.length ? "Faltan datos" : "✓ Aprobar";
      ft.textContent = si ? "💰 También a Finanzas " + (d.quien || "(elegí quién cobró)") : "Solo a Ventas minoristas";
      fw.classList.toggle("off", !si);
      lf.hidden = !si; pintarLf(d);
      bv.title = "Pasa a Ventas minoristas" + (si ? " y crea el cobro para Finanzas " + d.quien : "");
      vf.innerHTML = "";
      if (!si){ vf.append(h("b", null, "Esta venta no va a Finanzas"), h("p", null, "Tildá “También a Finanzas” si querés que se cargue.")); return; }
      vf.append(h("b", null, "Así se carga en Finanzas " + (d.quien || "(elegí quién cobró)")));
      var g = h("div", "nvmov-vfg"); d.cols.forEach(function(c){ var e = h("div"); e.append(h("small", null, c[0]), h("span", null, c[1])); g.append(e); });
      vf.append(g, h("p", null, "Al aprobar la venta, este cobro entra directo en Finanzas."));
    };
    fc.onchange = function(){ FIN[it.id] = fc.checked; refrescar(); };
    refrescar();
    var vc = h("button", "nvmov-mas nvmov-vc", "Ver venta"); vc.type = "button"; vc.title = "Ver y editar la venta completa"; vc.onclick = function(){ verCompleta(it); };
    vc.style.cssText = "display:block;margin:0 0 6px;width:100%"; c1.prepend(vc);
    /* en el celu: tarjeta simple (lo demás se edita en "Ver venta") */
    if (window.matchMedia && matchMedia("(max-width:700px)").matches){
      cartaCss();
      var cd = h("div", "nvcard");
      var t1 = h("div", "nvcard-t"); var tn = h("div"); tn.append(h("b", null, v.num || "Venta"), h("small", null, it.src === "web" ? "Tienda Nube" : "WhatsApp / IG"));
      t1.append(tn, h("span", "nvcard-cli", v.cliente || "Sin cliente")); cd.append(t1);
      var t2 = h("div", "nvcard-m"); t2.append(h("small", null, "Cobrado"), h("b", null, Number(v.cobrado) ? "$ " + plataN(v.cobrado) : "—")); cd.append(t2);
      fa.className = "nvcard-falta"; cd.append(fa);
      var bt = h("div", "nvcard-b"); vc.removeAttribute("style"); vc.className = "nvcard-ver"; bv.classList.add("nvcard-ok"); de.className = "nvcard-dest";
      bt.append(vc, bv, de); cd.append(bt);
      fw.classList.add("nvcard-fin"); cd.append(fw);
      f.style.setProperty("display", "none", "important"); sub.style.setProperty("display", "none", "important"); w.append(cd);
    }
    return w;
  }

  /* ---------- canal en el chat ---------- */
  var canalOk = false;
  function asegurarCanal(){
    if (canalOk) return; var N = window.__nv; if (!N || !N.getCH) return;
    var ch; try { ch = N.getCH(); } catch(e){ return; } if (!Array.isArray(ch)) return;
    if (!ch.some(function(c){ return c[0] === CANAL; })){ ch.unshift([CANAL, "Movimientos", "#7FA88A", "💰"]); try { N.render(); } catch(e){} }
    canalOk = true;
  }

  /* ---------- arranque ---------- */
  SB.auth.getSession().then(function(s){
    var em = s && s.data && s.data.session && s.data.session.user.email; SOY = QUIEN[String(em || "").toLowerCase()] || null;
    cargar(); enVivo();
  });
  SB.auth.onAuthStateChange(function(ev, s){ if (s && s.user && !SOY){ SOY = QUIEN[String(s.user.email || "").toLowerCase()] || null; cargar(); } });
  var pend = false;
  new MutationObserver(function(){ if (pend) return; pend = true; requestAnimationFrame(function(){ pend = false; try { asegurarCanal(); tabBtn(); decorarChat(); } catch(e){} }); })
    .observe(document.documentElement, { childList: true, subtree: true });
  setInterval(function(){ try { asegurarCanal(); procesar(); } catch(e){ console.warn(e); } }, 4000);
})();

/* ---------- columnas estirables: arrastrá el borde del título de cada columna ---------- */
(function(){
  if (window.__nvEstirar) return; window.__nvEstirar = 1;
  function clave(th){ return th.classList.contains("nvmov-vr") ? "ven" : "pla"; }
  function leer(k){ if (k === "ven") { try { var z = JSON.parse(localStorage.getItem("nvcols_ven") || "null"); if (z && z[0] < 80) localStorage.removeItem("nvcols_ven"); } catch(e){} } try { return JSON.parse(localStorage.getItem("nvcols_" + k) || "null"); } catch(e){ return null; } }
  function grabar(k, w){ try { localStorage.setItem("nvcols_" + k, JSON.stringify(w)); } catch(e){} }
  function aplicar(k, w){
    var tpl = w.map(function(x){ return Math.round(x) + "px"; }).join(" ");
    document.querySelectorAll(".nvmov-tb").forEach(function(tb){ var th = tb.querySelector(".nvmov-th"); if (th && clave(th) === k) tb.style.setProperty("--nvcols", tpl); });
  }
  function preparar(th){
    if (th.dataset.est) return; th.dataset.est = "1";
    var k = clave(th), g = leer(k); if (g && g.length === th.children.length) aplicar(k, g);
    Array.prototype.forEach.call(th.children, function(c, i){
      if (!c.textContent.trim()) return;
      var a = document.createElement("i"); a.className = "nvmov-asa"; a.title = "Arrastrá para agrandar o achicar la columna"; c.append(a);
      a.addEventListener("pointerdown", function(ev){
        ev.preventDefault(); ev.stopPropagation();
        var ws = Array.prototype.map.call(th.children, function(x){ return x.getBoundingClientRect().width; });
        var x0 = ev.clientX, w0 = ws[i]; document.body.classList.add("nvmov-estirando");
        function mv(e){ ws[i] = Math.max(44, w0 + e.clientX - x0); aplicar(k, ws); }
        function up(){ document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.body.classList.remove("nvmov-estirando"); grabar(k, ws); }
        document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
      });
      a.addEventListener("dblclick", function(){ try { localStorage.removeItem("nvcols_" + k); } catch(e){} document.querySelectorAll(".nvmov-tb").forEach(function(tb){ var t2 = tb.querySelector(".nvmov-th"); if (t2 && clave(t2) === k) tb.style.removeProperty("--nvcols"); }); });
    });
  }
  var pend = false;
  new MutationObserver(function(){ if (pend) return; pend = true; requestAnimationFrame(function(){ pend = false; document.querySelectorAll(".nvmov-th:not([data-est])").forEach(function(th){ try { preparar(th); } catch(e){} }); }); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();

/* ---------- Ventas minoristas: lo "Pendiente de revisar" ya se revisa en Movimientos, así que acá no se muestra ---------- */
(function(){
  if (window.__nvOcultarRev) return; window.__nvOcultarRev = 1;
  function ocultar(){
    var host = document.querySelector(".bz-host"), r = host && host.shadowRoot; if (!r) return;
    if (!r.getElementById("nvocu")){ var st = document.createElement("style"); st.id = "nvocu"; st.textContent = "[data-nvocu]{display:none!important}"; r.appendChild(st); }
    r.querySelectorAll(".gs").forEach(function(g){ var b = g.querySelector(".gsh"); if (b && /PENDIENTE DE REVISAR/i.test(b.textContent) && !g.hasAttribute("data-nvocu")) g.setAttribute("data-nvocu", ""); });
    r.querySelectorAll("tr").forEach(function(tr){ var p = tr.querySelector(".pill"); if (p && /^PENDIENTE DE REVISAR$/i.test(p.textContent.trim()) && !tr.hasAttribute("data-nvocu")) tr.setAttribute("data-nvocu", ""); });
    var cand = Array.prototype.filter.call(r.querySelectorAll("div,p,section"), function(e){ return /entraron solas/.test(e.textContent) && e.textContent.length < 400; });
    cand.sort(function(a, b){ return a.textContent.length - b.textContent.length; });
    var ban = cand[0]; if (ban){ while (ban.parentElement && ban.parentElement.textContent.length < 400 && /entraron solas/.test(ban.parentElement.textContent) && ban.parentElement.childElementCount <= 3) ban = ban.parentElement; if (!ban.hasAttribute("data-nvocu")) ban.setAttribute("data-nvocu", ""); }
  }
  setInterval(function(){ try { ocultar(); } catch(e){} }, 1200);
  (window.__nvBaseP = window.__nvBaseP || []).push([42, ocultar]);
})();

/* ---------- Configuración: qué avisos recibir, horarios, por persona (se guarda en la cuenta de cada una) ---------- */
(function(){
  if (window.__nvCfg) return; window.__nvCfg = 1;
  var DEF = { mov: true, ventas: true, buendia: true, chat: true, canales: {}, tareas: true, tareasNuevas: true, tareasHora: "09:00", vencidas: true, pagos: true, pagosDias: 2, silencio: false, silDesde: "22:00", silHasta: "08:00" };
  var AJ = Object.assign({}, DEF), CARGADO = false;
  function sb(){ return window.__sb; }
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function aplicar(){ document.body.classList.toggle("nvcfg-sinmov", !AJ.mov && !AJ.ventas); window.__nvAjustes = AJ; }
  function cargar(){
    if (!sb()) return Promise.resolve();
    return sb().auth.getUser().then(function(r){
      var u = r && r.data && r.data.user, a = u && u.user_metadata && u.user_metadata.ajustes;
      AJ = Object.assign({}, DEF, a || {}); AJ.canales = Object.assign({}, (a && a.canales) || {}); CARGADO = true; aplicar();
    }).catch(function(){});
  }
  var tG = null;
  function guardar(){
    aplicar(); clearTimeout(tG);
    tG = setTimeout(function(){ if (sb()) sb().auth.updateUser({ data: { ajustes: AJ } }).then(function(r){ marcar(r && r.error ? "No se pudo guardar" : "Guardado ✓"); }); }, 500);
  }
  var est = null; function marcar(t){ if (est){ est.textContent = t; est.classList.add("on"); setTimeout(function(){ est.classList.remove("on"); }, 1600); } }
  function sw(on, f){ var l = h("label", "nvcfg-sw"); var i = h("input"); i.type = "checkbox"; i.checked = !!on; i.onchange = function(){ f(i.checked); }; l.append(i, h("i")); return l; }
  function fila(tit, sub, ctrl){ var r = h("div", "nvcfg-f"); var t = h("div"); t.append(h("b", null, tit)); if (sub) t.append(h("small", null, sub)); r.append(t, ctrl); return r; }
  function hora(v, f){ var i = h("input", "nvcfg-in"); i.type = "time"; i.value = v || ""; i.onchange = function(){ f(i.value); }; return i; }
  function canales(){ try { var c = window.__nv && window.__nv.getCH && window.__nv.getCH(); return Array.isArray(c) ? c : []; } catch(e){ return []; } }
  var caja = null;
  function abrir(){
    if (caja) return; caja = h("div", "nvcfg"); var p = h("div", "nvcfg-p"); caja.append(p);
    caja.onclick = function(e){ if (e.target === caja) cerrar(); };
    var cab = h("div", "nvcfg-cab"); cab.append(h("h2", null, "Configuración")); est = h("span", "nvcfg-est"); var x = h("button", "nvcfg-x", "✕"); x.type = "button"; x.onclick = cerrar; cab.append(est, x); p.append(cab);
    function pintar(){
      while (p.children.length > 1) p.removeChild(p.lastChild);
      /* al celu */
      var s0 = h("section", "nvcfg-s"); s0.append(h("h3", null, "Avisos al celu"));
      var perm = ("Notification" in window) ? Notification.permission : "no";
      var txt = perm === "granted" ? "Este dispositivo tiene permiso para avisos ✓" : perm === "denied" ? "Este dispositivo bloqueó los avisos (se cambia en los ajustes del navegador)" : "Todavía no le diste permiso a este dispositivo";
      var bt = h("button", "nvcfg-bt", perm === "granted" ? "Probar un aviso" : "Activar avisos en este dispositivo"); bt.type = "button";
      if (window.__nvPushListo && window.__nvPushListo()){ txt = "Avisos activados en este dispositivo ✓"; bt.textContent = "Mandarme un aviso de prueba"; }
      bt.onclick = function(){
        if (!window.__nvPushActivar){ marcar("Recargá la app y probá de nuevo"); return; }
        bt.disabled = true; bt.textContent = "Un segundo…";
        var p = window.__nvPushListo() ? window.__nvPushProbar() : window.__nvPushActivar().then(function(){ return window.__nvPushProbar(); });
        p.then(function(){ marcar("Te mandé un aviso de prueba ✓"); pintar(); }).catch(function(e){ var m = String((e && e.message) || e); marcar(m === "ios" ? "Primero agregá la app a la pantalla de inicio" : m === "permiso" ? "No diste permiso para los avisos" : "No se pudo activar"); pintar(); });
      };
      s0.append(fila("Este dispositivo", txt, bt));
      s0.append(h("p", "nvcfg-nota", "Para que lleguen con la app cerrada en el iPhone: abrí la app en Safari → Compartir → “Agregar a inicio”, entrá desde ese ícono y tocá “Activar avisos”."));
      p.append(s0);
      /* qué avisos */
      var s1 = h("section", "nvcfg-s"); s1.append(h("h3", null, "Qué quiero recibir"));
      s1.append(fila("Movimientos para revisar", "Cuando alguien carga un pago o cobro en #movimientos", sw(AJ.mov, function(v){ AJ.mov = v; guardar(); })));
      s1.append(fila("Ventas nuevas", "Cuando entra una venta de Tienda Nube o por WhatsApp / IG", sw(AJ.ventas, function(v){ AJ.ventas = v; guardar(); })));
      s1.append(fila("Mensajes del chat", "Mensajes nuevos de los canales que elijas abajo", sw(AJ.chat, function(v){ AJ.chat = v; guardar(); pintar(); })));
      if (AJ.chat){
        var lc = h("div", "nvcfg-can");
        canales().forEach(function(c){ var id = c[0], nom = c[1]; var on = AJ.canales[id] !== false; var b = h("button", "nvcfg-chip" + (on ? " on" : ""), (c[3] ? c[3] + " " : "") + nom); b.type = "button"; b.onclick = function(){ AJ.canales[id] = !on; guardar(); pintar(); }; lc.append(b); });
        s1.append(lc);
      }
      p.append(s1);
      /* tareas */
      var s2 = h("section", "nvcfg-s"); s2.append(h("h3", null, "Tareas"));
      s2.append(fila("Resumen de tareas del día", "Un aviso con lo que tenés para hoy", sw(AJ.tareas, function(v){ AJ.tareas = v; guardar(); pintar(); })));
      if (AJ.tareas) s2.append(fila("¿A qué hora?", null, hora(AJ.tareasHora, function(v){ AJ.tareasHora = v; guardar(); })));
      s1.append(fila("Buen día ✨", "Lunes a viernes a las 9: “Hoy es día de muchas ventas 🔥”", sw(AJ.buendia, function(v){ AJ.buendia = v; guardar(); })));
      s2.append(fila("Cuando me cargan una tarea", "Te avisa al celu si te asignan una tarea nueva", sw(AJ.tareasNuevas !== false, function(v){ AJ.tareasNuevas = v; guardar(); })));
      s2.append(fila("Tareas vencidas", "Te avisa si quedó algo sin hacer", sw(AJ.vencidas, function(v){ AJ.vencidas = v; guardar(); })));
      p.append(s2);
      /* pagos */
      var s3 = h("section", "nvcfg-s"); s3.append(h("h3", null, "Pagos a proveedores"));
      s3.append(fila("Avisarme de vencimientos", "Lo que hay que pagar en “A pagar”", sw(AJ.pagos, function(v){ AJ.pagos = v; guardar(); pintar(); })));
      if (AJ.pagos){ var d = h("select", "nvcfg-in"); [[0, "El mismo día"], [1, "1 día antes"], [2, "2 días antes"], [3, "3 días antes"], [7, "Una semana antes"]].forEach(function(o){ var op = h("option", null, o[1]); op.value = o[0]; d.append(op); }); d.value = AJ.pagosDias; d.onchange = function(){ AJ.pagosDias = Number(d.value); guardar(); }; s3.append(fila("¿Cuándo?", null, d)); }
      p.append(s3);
      /* silencio */
      var s4 = h("section", "nvcfg-s"); s4.append(h("h3", null, "Horario de silencio"));
      s4.append(fila("No molestar", "En este horario no te llega ningún aviso", sw(AJ.silencio, function(v){ AJ.silencio = v; guardar(); pintar(); })));
      if (AJ.silencio){ var hh = h("div", "nvcfg-hh"); hh.append(h("span", null, "de"), hora(AJ.silDesde, function(v){ AJ.silDesde = v; guardar(); }), h("span", null, "a"), hora(AJ.silHasta, function(v){ AJ.silHasta = v; guardar(); })); s4.append(fila("Horario", null, hh)); }
      p.append(s4);
      p.append(h("p", "nvcfg-nota", "Cada una tiene su propia configuración: lo que elijas acá no cambia lo de Pau (o lo de Euge)."));
    }
    (CARGADO ? Promise.resolve() : cargar()).then(pintar);
    document.body.append(caja); requestAnimationFrame(function(){ caja.classList.add("on"); });
  }
  function cerrar(){ if (!caja) return; var c = caja; caja = null; c.classList.remove("on"); setTimeout(function(){ c.remove(); }, 250); }
  window.__nvAbrirCfg = abrir;
  /* botón ⚙ arriba, al lado del perfil */
  function boton(){
    var top = document.querySelector("header.top"); if (!top || top.querySelector(".nvcfg-btn")) return;
    var b = h("button", "nvcfg-btn"); b.type = "button"; b.title = "Configuración";
    b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
    b.onclick = abrir;
    var ref = top.querySelector(".nvyo, .av, [class*=avatar]");
    var srch = Array.prototype.find.call(top.querySelectorAll("button"), function(x){ return /buscar|⌘K/i.test(x.textContent) || x.querySelector("svg circle"); });
    if (srch && srch.parentNode) srch.parentNode.insertBefore(b, srch.nextSibling); else top.append(b);
  }
  setInterval(function(){ try { boton(); } catch(e){} }, 1500);
  setTimeout(cargar, 3000);
})();

/* ---------- Celu: menú "Más" nuevo (mismo orden y grupos que el menú de la compu, sin repetir lo que ya está abajo) ---------- */
(function(){
  if (window.__nvMas) return; window.__nvMas = 1;
  var NUNCA = { "tab-env": 1, "tab-ven": 1, "tab-tej": 1, "tab-promo": 1, "tab-mas": 1, "tab-provcat": 1 };
  var TONO = { "Día a día": "cel", "Ventas": "ros", "Gestión": "ver", "Contenido": "are" };
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var CHEV = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  var GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7"/></svg>';
  function rehacer(sh){
    if (sh.__nvMas) return; sh.__nvMas = 1;
    var menu = sh.querySelector(".menu"), cerrarBt = sh.querySelector(".btn.ghost"); if (!menu) return;
    var nav = document.querySelector("nav.tabs"); if (!nav) return;
    function cerrar(){ if (cerrarBt) cerrarBt.click(); else { var s = sh.closest(".scrim"); if (s) s.remove(); } }
    var usados = {}, cont = h("div", "nvmas"), grupo = null, card = null, tono = "cel";
    Array.prototype.forEach.call(nav.children, function(e){
      if (e.classList.contains("navsec")){ grupo = e.textContent.trim(); tono = TONO[grupo] || "cel"; card = null; return; }
      if (!e.classList.contains("tab") || NUNCA[e.id] || e.classList.contains("nvcfg-tab")) return;
      if (getComputedStyle(e).display !== "none") return; /* ya está en el menú de abajo */
      var lb = e.querySelector(".lb"), ic = e.querySelector(".ic"), n = e.querySelector(".n");
      var nom = (lb ? lb.textContent : e.textContent).trim(); if (!nom) return;
      usados[nom.split(" ")[0].toLowerCase()] = 1;
      if (!card){ cont.append(h("div", "nvmas-g", grupo || "")); card = h("div", "nvmas-c"); cont.append(card); }
      var b = h("button", "nvmas-i"); b.type = "button";
      var i = h("i", "nvmas-ic " + tono); if (ic){ var cl = ic.cloneNode(true); Array.prototype.forEach.call(cl.querySelectorAll(".n"), function(z){ z.remove(); }); var sv = cl.querySelector("svg"); if (sv) i.append(sv); } b.append(i, h("span", "nvmas-t", nom));
      var num = n && n.textContent.trim(); if (num && num !== "0") b.append(h("b", "nvmas-n", num));
      var ch = h("span", "nvmas-ch"); ch.innerHTML = CHEV; b.append(ch);
      b.onclick = function(){ cerrar(); setTimeout(function(){ e.click(); }, 30); };
      card.append(b);
    });
    /* lo que el menú viejo tenía y no está en la barra (ej. archivo de tareas) */
    var todos = {}; Array.prototype.forEach.call(nav.querySelectorAll(".tab"), function(t){ var l = t.querySelector(".lb"); (l ? l.textContent : t.textContent).trim().split(/\s+/).forEach(function(w){ todos[w.toLowerCase()] = 1; }); });
    var extra = Array.prototype.filter.call(menu.querySelectorAll("button"), function(b){ var t = (b.querySelector("span") || b).textContent.trim().split(" ")[0].toLowerCase(); return t && !todos[t]; });
    var otros = h("div", "nvmas-c");
    extra.forEach(function(b){ b.className = "nvmas-i"; var sv = b.querySelector("svg"); var i = h("i", "nvmas-ic are"); if (sv) i.append(sv); b.prepend(i); var sp = b.querySelector("span"); if (sp) sp.className = "nvmas-t"; var sm = b.querySelector("small"); if (sm) sm.className = "nvmas-n"; var ch = h("span", "nvmas-ch"); ch.innerHTML = CHEV; b.append(ch); otros.append(b); });
    var cf = h("button", "nvmas-i"); cf.type = "button"; var ci = h("i", "nvmas-ic cho"); ci.innerHTML = GEAR; cf.append(ci, h("span", "nvmas-t", "Configuración")); var cc = h("span", "nvmas-ch"); cc.innerHTML = CHEV; cf.append(cc);
    cf.onclick = function(){ cerrar(); setTimeout(function(){ if (window.__nvAbrirCfg) window.__nvAbrirCfg(); }, 60); };
    if (window.__nvBuscar){ var bu = h("button", "nvmas-i"); bu.type = "button"; var bi = h("i", "nvmas-ic cel"); bi.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M11 4.5a6.5 6.5 0 110 13 6.5 6.5 0 010-13M16 16l4.5 4.5"/></svg>'; bu.append(bi, h("span", "nvmas-t", "Buscar")); var bc = h("span", "nvmas-ch"); bc.innerHTML = CHEV; bu.append(bc); bu.onclick = function(){ cerrar(); setTimeout(function(){ window.__nvBuscar.abrir(); }, 60); }; otros.append(bu); }
    otros.append(cf);
    cont.append(h("div", "nvmas-g", "Más"), otros);
    menu.replaceWith(cont);
    sh.classList.add("nvmas-sh");
    var tt = sh.querySelector("h2"); if (tt) tt.textContent = "Todo lo demás";
  }
  new MutationObserver(function(){
    document.querySelectorAll(".scrim .sheet").forEach(function(sh){ var t = sh.querySelector("h2"); if (t && /Más secciones/.test(t.textContent)) rehacer(sh); });
  }).observe(document.body, { childList: true, subtree: true });
})();

/* ---------- Tienda web: más clara y más proactiva ---------- */
(function(){
  if (window.__nvWeb) return; window.__nvWeb = 1;
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function dias(card){ var c = Array.prototype.find.call(card.querySelectorAll(".web-chip"), function(x){ return /^hace /.test(x.textContent.trim()); }); if (!c) return 0; var m = c.textContent.match(/(\d+)\s*d/); return m ? Number(m[1]) : 0; }
  var WA = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.3a8.5 8.5 0 1 1 15.5-4.6z"/><path d="M9 8.6c.2 2.9 2.6 5.5 5.6 6l1.2-1.3-1.7-1-1 .7a4.3 4.3 0 0 1-2.4-2.4l.7-1-1-1.7z"/></svg>';
  function mejorar(){
    var m = document.querySelector("main#list"); if (!m || !m.querySelector(".web-top")) return;
    m.classList.add("nvweb");
    var cards = m.querySelectorAll(".web-card.web-v");
    var help = m.querySelector(".web-help");
    var ban = m.querySelector(".nvweb-ban");
    if (cards.length){
      if (help && /PENDIENTE DE REVISAR/.test(help.textContent)) help.hidden = true;
      var max = 0; Array.prototype.forEach.call(cards, function(c){ var d = dias(c); if (d > max) max = d; });
      if (!ban){
        ban = h("div", "nvweb-ban"); var tx = h("div", "nvweb-bt"); var b1 = h("b"), s1 = h("span"); tx.append(b1, s1);
        var go = h("button", "nvweb-go", "Revisar en Movimientos →"); go.type = "button"; go.onclick = function(){ var t = document.getElementById("tab-mov"); if (t) t.click(); };
        ban.append(h("i", "nvweb-dot"), tx, go); m.querySelector(".web-top").after(ban);
      }
      ban.querySelector("b").textContent = cards.length === 1 ? "1 venta web esperando aprobación" : cards.length + " ventas web esperando aprobación";
      ban.querySelector("span").textContent = (max >= 1 ? "La más vieja entró hace " + max + (max === 1 ? " día" : " días") + ". " : "") + "Se aprueban en Movimientos, junto con lo que va a Finanzas.";
      ban.classList.toggle("tarde", max >= 2);
    } else if (ban) ban.remove();
    Array.prototype.forEach.call(cards, function(c){
      if (c.__nv) return; c.__nv = 1;
      var d = dias(c); if (d >= 2) c.classList.add("nvweb-tarde");
      Array.prototype.forEach.call(c.querySelectorAll(".web-chip"), function(x){ if (/^hace /.test(x.textContent.trim()) && d >= 2) x.classList.add("nvweb-urg"); });
      Array.prototype.forEach.call(c.querySelectorAll(".web-items li"), function(li){ if (/^\s*\d+\s*$/.test(li.textContent)) { li.classList.add("nvweb-sin"); li.append(h("small", null, " · producto sin nombre en la tienda")); } });
      var tel = c.querySelector(".web-tel"), ct = c.querySelector(".web-contact");
      var dig = tel ? tel.textContent.replace(/\D/g, "") : "";
      if (ct && dig.length >= 10 && !ct.querySelector(".nvweb-wa")){
        var a = h("a", "nvweb-wa"); a.href = "https://wa.me/" + dig; a.target = "_blank"; a.rel = "noopener"; a.innerHTML = WA; a.append(document.createTextNode(" WhatsApp")); ct.append(a);
      }
    });
    var k = m.querySelector(".web-kpi"); if (k){ var n = k.querySelector(".web-kn"); k.classList.toggle("nvweb-ok", !!n && n.textContent.trim() === "0"); }
  }
  setInterval(function(){ try { mejorar(); } catch(e){} }, 800);
})();

/* ---------- Canal #movimientos: resumen arriba (cuántos hay, en qué estado, y si falta pasar algún mensaje) ---------- */
(function(){
  if (window.__nvMovRes) return; window.__nvMovRes = 1;
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var DATA = null, ULT = 0, CARG = false;
  function traer(){
    if (CARG || !window.__sb) return; CARG = true;
    if (!window.__nvMovs){ CARG = false; return; }
    window.__nvMovs.leer().then(function(R){ CARG = false; ULT = Date.now(); if (R){ DATA = R; pintar(); } }, function(){ CARG = false; });
  }
  function f2(n){ return String(n).padStart(2, "0"); }
  function pintar(){
    var ay = document.querySelector(".chw .nvmov-ayuda"); var w = document.querySelector(".chw");
    var box = w && w.querySelector(".nvmov-res");
    if (!ay){ if (box) box.remove(); return; }
    if (!box){ box = h("div", "nvmov-res"); var lst = w.querySelector(".chlist"); (lst || ay).parentNode.insertBefore(box, lst || ay); }
    if (!DATA){ box.textContent = "Cargando resumen…"; return; }
    var rows = DATA.filter(function(r){ return !/^venta:/.test(r.msg_id || "") && !(window.__nvEsInfo(r.texto, r.msg_id) || (r.cliente && r.cliente.info && r.estado !== "aprobado")); });
    var pend = rows.filter(function(r){ return r.estado === "pendiente"; }).length;
    var apr = rows.filter(function(r){ return r.estado === "aprobado"; }).length;
    var ids = {}; DATA.forEach(function(r){ ids[r.msg_id] = 1; });
    var msgs = Array.prototype.filter.call(w.querySelectorAll(".chmsg[data-id]"), function(m){ return !/TODO ACTUALIZADO/i.test(m.textContent || ""); }).map(function(m){ return m.getAttribute("data-id"); });
    var falt = msgs.filter(function(id){ return !ids[id]; }).length;
    var d = new Date(ULT);
    box.innerHTML = "";
    var t = h("div", "nvmov-rt"); t.append(h("b", null, "Resumen de movimientos"), h("small", null, "Actualizado al " + f2(d.getDate()) + "/" + f2(d.getMonth() + 1) + " · " + f2(d.getHours()) + ":" + f2(d.getMinutes())));
    var k = h("div", "nvmov-rk");
    function kp(n, l, c){ var e = h("span", "nvmov-kp " + (c || "")); e.append(h("b", null, String(n)), h("small", null, l)); k.append(e); }
    kp(rows.length, rows.length === 1 ? "cargado" : "cargados");
    kp(pend, pend === 1 ? "pendiente" : "pendientes", pend ? "pe" : "");
    kp(apr, apr === 1 ? "aprobado" : "aprobados", "ok");
    var ok = h("span", "nvmov-chk " + (falt ? "mal" : "bien"), falt ? (falt === 1 ? "1 mensaje del canal no pasó a Movimientos" : falt + " mensajes del canal no pasaron a Movimientos") : "✓ Todos los mensajes del canal están en Movimientos");
    box.append(t, k, ok);
    if (pend){ var go = h("button", "nvmov-rgo", "Revisar →"); go.type = "button"; go.onclick = function(){ var x = document.getElementById("tab-mov"); if (x) x.click(); }; box.append(go); }
  }
  setInterval(function(){
    try {
      var ay = document.querySelector(".chw .nvmov-ayuda");
      if (ay && Date.now() - ULT > 20000) traer();
      pintar();
    } catch(e){}
  }, 1500);
})();

/* ---------- Compu: "Configuración" abajo en el menú de la izquierda ---------- */
(function(){
  if (window.__nvCfgSide) return; window.__nvCfgSide = 1;
  setInterval(function(){
    try {
      var nav = document.querySelector("nav.tabs"), yo = nav && nav.querySelector(".nvyo"); if (!yo || nav.querySelector(".nvcfg-tab")) return;
      var sec = document.createElement("div"); sec.className = "navsec nvcfg-sec"; sec.textContent = "Ajustes";
      var b = document.createElement("button"); b.type = "button"; b.className = "tab desk nvcfg-tab";
      b.innerHTML = '<span class="ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7"/></svg></span><span class="lb">Configuración</span>';
      b.onclick = function(){ if (window.__nvAbrirCfg) window.__nvAbrirCfg(); };
      nav.insertBefore(sec, yo); nav.insertBefore(b, yo);
    } catch(e){}
  }, 1500);
})();

/* ---------- Avisos al celu (con la app cerrada): activar en este dispositivo, avisar mensajes del chat ---------- */
(function(){
  if (window.__nvPush) return; window.__nvPush = 1;
  function b64(s){ var p = "=".repeat((4 - s.length % 4) % 4); var r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); var a = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; }
  function llamar(body){ return window.__sb.functions.invoke("avisos", { body: body }).then(function(r){ if (r.error) throw r.error; return r.data || {}; }); }
  function esIOS(){ return /iphone|ipad|ipod/i.test(navigator.userAgent); }
  function instalada(){ try { return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch(e){ return false; } }
  function activar(){
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return Promise.reject(new Error(esIOS() && !instalada() ? "ios" : "no"));
    return Notification.requestPermission().then(function(p){
      if (p !== "granted") throw new Error("permiso");
      return Promise.all([navigator.serviceWorker.register("avisos-sw.js", { scope: "./" }).then(function(){ return navigator.serviceWorker.ready; }), llamar({ accion: "clave" })]);
    }).then(function(x){
      var reg = x[0], k = x[1].publica; if (!k) throw new Error("no");
      return reg.pushManager.getSubscription().then(function(s){ return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(k) }); });
    }).then(function(sub){ return llamar({ accion: "suscribir", sub: sub.toJSON(), dispositivo: navigator.userAgent }); })
      .then(function(r){ if (r && r.error) throw new Error(r.error); try { localStorage.setItem("nv-push", "1"); } catch(e){} return r; });
  }
  window.__nvPushActivar = activar;
  window.__nvPushProbar = function(){ return llamar({ accion: "probar" }); };
  window.__nvPushListo = function(){ try { return localStorage.getItem("nv-push") === "1" && Notification.permission === "granted"; } catch(e){ return false; } };
  /* si ya estaba activado en este dispositivo, se renueva solo */
  setTimeout(function(){ if (window.__nvPushListo()) activar().catch(function(){}); }, 6000);

  /* chat: cuando mandás un mensaje, les llega el aviso a las demás */
  var ult = "";
  function canalActual(){
    var b = document.querySelector(".chw .chtt b"), nom = b ? b.textContent.trim() : "";
    var id = nom.toLowerCase();
    try { (window.__nv.getCH() || []).forEach(function(c){ if (String(c[1]).toLowerCase() === nom.toLowerCase()) id = String(c[0]); }); } catch(e){}
    return { id: id, nom: nom };
  }
  function avisarChat(form){ if (window.__nvChatAvisoDatos) return;
    var ta = form.querySelector("textarea, input[type=text]"); var tx = ta ? ta.value.trim() : "";
    var c = canalActual(); if (!c.id || /movimiento/i.test(c.nom)) return;
    var clave = c.id + "|" + tx; if (clave === ult) return; ult = clave; setTimeout(function(){ if (ult === clave) ult = ""; }, 3000);
    if (!tx && !form.querySelector(".chatt, .chadj, [data-adj]")) return;
    llamar({ accion: "chat", canal: c.id, canalNombre: c.nom, texto: tx }).catch(function(){});
  }
  document.addEventListener("submit", function(e){ var f = e.target; if (f && f.matches && f.matches(".chw form.chf")) avisarChat(f); }, true);
  document.addEventListener("keydown", function(e){ if (e.key === "Enter" && !e.shiftKey && !e.isComposing){ var f = e.target && e.target.closest && e.target.closest(".chw form.chf"); if (f) avisarChat(f); } }, true);
  document.addEventListener("click", function(e){ var b = e.target && e.target.closest && e.target.closest(".chw form.chf button[type=submit], .chw form.chf .chsend"); if (b) avisarChat(b.closest("form")); }, true);

  /* al tocar un aviso, abrir donde corresponde */
  try { var ir = new URLSearchParams(location.search).get("ir"); if (ir) { var n = 0, t = setInterval(function(){ var el = document.getElementById(ir === "mov" ? "tab-mov" : "tab-chat"); if (el || ++n > 30){ clearInterval(t); if (el) el.click(); } }, 500); } } catch(e){}
})();

/* ---------- Ventas y Finanzas al día en todos los dispositivos: si alguien carga algo en otro celu o compu, aparece solo ---------- */
(function(){
  if (window.__nvBaseSync) return; window.__nvBaseSync = 1;
  var SB = window.__sb; if (!SB) return;
  var VISTO = null, ULT = "", PEND = false, corriendo = false;
  function editando(){
    var a = document.activeElement;
    while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
    if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return true;
    if (document.querySelector("#sheetHost .scrim, .scrim .sheet, .nvcfg")) return true;
    var bh = document.querySelector(".bz-host"); if (bh && bh.shadowRoot && bh.shadowRoot.querySelector(".ov, .pop, td.editing")) return true;
    return false;
  }
  function aplicar(){
    var nv = window.__nv; if (!nv || !nv.S || !nv.S.bzData) { PEND = false; return; }
    if (editando()){ PEND = true; return; }
    PEND = false; ULT = "";
    var y = window.scrollY;
    var antes = nv.S.bzAt || 0;
    if (window.__nvBzLoad) window.__nvBzLoad(); else { nv.S.bzData = null; antes = -1; try { nv.render(); } catch(e){} }
    var n = 0, t = setInterval(function(){ var ya = nv.S.bzData && (nv.S.bzAt || 0) > antes; if (!ya && ++n <= 60) return; clearInterval(t); if (!ya) return;
      if (nv.S.tab === "hoy" && antes >= 0){ try { nv.render(); } catch(e){} }
      setTimeout(function(){ if (!(window.__nvBzForm && window.__nvBzForm())) window.scrollTo(0, y); }, 60); }, 250);
  }
  /* aviso liviano: cada vez que alguien guarda algo de la Base, queda la hora en "cambios" */
  window.__nvBaseCambio = function(){ var ahora = new Date().toISOString(); MIOS[Date.parse(ahora)] = 1; SB.from("cambios").upsert({ id: "base", cuando: ahora }).then(function(){}, function(){}); };
  /* la otra persona guardó algo: se actualiza la pantalla enseguida (si no se está escribiendo) */
  var MIOS = {}, tNueva = null;
  window.__nvBaseNueva = function(){ clearTimeout(tNueva); tNueva = setTimeout(function(){ if (document.hidden){ PEND = true; return; } aplicar(); }, 1200); };
  function mirar(){
    if (document.hidden) return;
    SB.from("cambios").select("cuando").eq("id", "base").maybeSingle().then(function(r){
      var c = r && r.data && r.data.cuando; if (!c) return;
      if (VISTO === null){ VISTO = c; return; }
      if (Date.parse(c) > Date.parse(VISTO)){ VISTO = c; if (!MIOS[Date.parse(c)]) aplicar(); }
    }, function(){});
  }
  /* al volver a la app: revisión completa (por si entró algo solo, como una venta de Tienda Nube) */
  function completa(){
    var nv = window.__nv; if (!nv || !nv.S || !nv.S.bzData || corriendo) return; corriendo = true;
    try {
      google.script.run.withSuccessHandler(function(d){
        corriendo = false; var h = ""; try { h = JSON.stringify(d); } catch(e){}
        if (!h) return; if (!ULT){ ULT = h; return; }
        if (h !== ULT){ ULT = h; aplicar(); }
      }).withFailureHandler(function(){ corriendo = false; }).baseLeer();
    } catch(e){ corriendo = false; }
  }
  setTimeout(mirar, 3000); setTimeout(completa, 12000);
  setInterval(function(){ if (!document.hidden && (!window.__nvHay || window.__nvHay("cambios", "base", 60e3))) mirar(); if (PEND && !editando()) aplicar(); }, 12000);
  var oculto = 0;
  document.addEventListener("visibilitychange", function(){ if (document.hidden){ oculto = Date.now(); return; } mirar(); if (oculto && Date.now() - oculto > 60000) completa(); });
})();

/* ---------- Movimientos: las filas siempre alineadas con los títulos de columna (también al estirar) ---------- */
(function(){
  if (window.__nvAlinear) return; window.__nvAlinear = 1;
  function alinear(){
    document.querySelectorAll(".nvmov-tb").forEach(function(tb){
      var th = tb.querySelector(".nvmov-th"); if (!th) return;
      var g = getComputedStyle(th).gridTemplateColumns; if (!g || g === "none") return;
      tb.querySelectorAll(".nvmov-tr").forEach(function(r){ if (r.style.getPropertyValue("grid-template-columns") !== g) r.style.setProperty("grid-template-columns", g, "important"); });
    });
  }
  setInterval(function(){ if (document.body.classList.contains("nvmov-on")) alinear(); }, 300);
  document.addEventListener("pointermove", function(e){ if (e.buttons && document.body.classList.contains("nvmov-on")) alinear(); }, true);
  window.addEventListener("resize", alinear);
})();

/* ---------- Facturación (archivo aparte) ---------- */
(function(){ if (window.__nvFactCarga) return; window.__nvFactCarga = 1; var cs = document.currentScript, v = cs && /[?&]v=(\d+)/.exec(cs.src); var sc = document.createElement("script"); sc.src = "fact.js" + (v ? "?v=" + v[1] : "?t=" + Date.now()); document.head.appendChild(sc); })();

/* ---------- Mayoristas: diseño y WhatsApp (archivo aparte) ---------- */
(function(){ if (window.__nvMayCarga) return; window.__nvMayCarga = 1; var cs = document.currentScript, v = cs && /[?&]v=(\d+)/.exec(cs.src); var sc = document.createElement("script"); sc.src = "may.js" + (v ? "?v=" + v[1] : "?t=" + Date.now()); document.head.appendChild(sc); })();

/* ---------- Si se borra un mensaje en #movimientos (desde cualquier celu o compu), se borra también en Movimientos ---------- */
(function(){
  if (window.__nvMovBorrados) return; window.__nvMovBorrados = 1;
  var hechos = {};
  function limpiar(){
    try {
      var S = window.__nv && window.__nv.S, SB = window.__sb; if (!S || !S.chat || !S.chat.m || !SB) return;
      var ids = S.chat.m.filter(function(m){ return m.canal === "mov" && m.borrado && !hechos[m.id]; }).map(function(m){ return String(m.id); });
      if (!ids.length) return;
      SB.from("movimientos").select("id,msg_id,estado").in("msg_id", ids).then(function(r){
        if (r.error) return;
        var aBorrar = (r.data || []).filter(function(x){ return x.estado !== "aprobado"; });
        (r.data || []).forEach(function(x){ if (x.estado === "aprobado") hechos[x.msg_id] = 1; });
        ids.forEach(function(id){ if (!(r.data || []).some(function(x){ return x.msg_id === id; })) hechos[id] = 1; });
        if (!aBorrar.length) return;
        SB.from("movimientos").delete().in("id", aBorrar.map(function(x){ return x.id; })).then(function(d){
          if (!d.error) aBorrar.forEach(function(x){ hechos[x.msg_id] = 1; });
        });
      });
    } catch(e){}
  }
  setInterval(limpiar, 8000); setTimeout(limpiar, 3000);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) setTimeout(limpiar, 1500); });
})();

/* ---------- Mayoristas · Mails (archivo aparte) ---------- */
(function(){ if (window.__nvMailsCarga) return; window.__nvMailsCarga = 1; var cs = document.currentScript, v = cs && /[?&]v=(\d+)/.exec(cs.src); var sc = document.createElement("script"); sc.src = "mails.js" + (v ? "?v=" + v[1] : "?t=" + Date.now()); document.head.appendChild(sc); })();

/* ---------- Tareas: días que se repite + aviso de tarea nueva (archivo aparte) ---------- */
(function(){ if (window.__nvTareasCarga) return; window.__nvTareasCarga = 1; var cs = document.currentScript, v = cs && /[?&]v=(\d+)/.exec(cs.src); var sc = document.createElement("script"); sc.src = "tareas.js" + (v ? "?v=" + v[1] : "?t=" + Date.now()); document.head.appendChild(sc); })();

/* resumen de la semana (lunes) */
(function(){ if (window.__nvLunesCarga) return; window.__nvLunesCarga = 1; var cs = document.currentScript, v = cs && /[?&]v=(\d+)/.exec(cs.src); var sc = document.createElement("script"); sc.src = "lunes.js" + (v ? "?v=" + v[1] : "?t=" + Date.now()); document.head.appendChild(sc); })();

/* buscador de categoría y cuenta */
(function(){ if (window.__nvBCCarga) return; window.__nvBCCarga = 1; var cs = document.currentScript, v = cs && /[?&]v=(\d+)/.exec(cs.src); var sc = document.createElement("script"); sc.src = "buscacat.js" + (v ? "?v=" + v[1] : "?t=" + Date.now()); document.head.appendChild(sc); })();

/* mayoristas: clientes */
(function(){ if (window.__nvCliCarga) return; window.__nvCliCarga = 1; var cs = document.currentScript, v = cs && /[?&]v=(\d+)/.exec(cs.src); var sc = document.createElement("script"); sc.src = "clientes.js" + (v ? "?v=" + v[1] : "?t=" + Date.now()); document.head.appendChild(sc); })();


/* ===== Movimientos: chat al lado + comandos con / ===== */
(function(){
  if (window.__nvMovChat) return; window.__nvMovChat = 1;
  var SB = function(){ return window.__sb; };
  var QUIEN = { "eugeabdon@gmail.com": "euge", "mpauabdon@gmail.com": "pau", "nervodesigncordoba@gmail.com": "euge" };
  var NOM = { euge: "Euge", pau: "Pau", web: "🛒 Venta web" };
  var SOY = "";
  try { SB().auth.getUser().then(function(r){ var e = r && r.data && r.data.user && r.data.user.email; SOY = QUIEN[e] || ""; }); } catch(e){}

  /* ---------- comandos ---------- */
    var CMDS = [
    { c: "/pago Euge", d: "Euge pagó algo (transferencia o efectivo)", top: 1 },
    { c: "/pago Pau", d: "Pau pagó algo (transferencia o efectivo)", top: 1 },
    { c: "/nueva venta", d: "Pasar una venta minorista", top: 1 },
    { c: "/nota", d: "Agregar un dato a una venta (ej: /nota WEB 1583 …) · no va a Movimientos", top: 1 },
    { c: "/info", d: "Avisar algo sin cargar plata. Ej: /info WEB 1651 se canceló", top: 1 },
    { c: "/ojo", d: "Algo importante de una venta (ej: /ojo WEB 1599 cambió la dirección) · va a esa venta" },
    { c: "/cobro Euge", d: "Entró plata a la cuenta de Euge" },
    { c: "/cobro Pau", d: "Entró plata a la cuenta de Pau" },
    { c: "/seña", d: "Seña de un mayorista: /seña Pau Valeria Damonte $200000 · va sola a su pedido" },
    { c: "/saldo", d: "Saldo de un mayorista: /saldo Pau Valeria Damonte $500000 · va solo a su pedido" },
    { c: "/mayorista", d: "Venta mayorista. Ej: /mayorista MCJR 4 mini firenze invertidas total $480000", top: 1 },
    { c: "/sueldo", d: "Pago de sueldo (Damián, tejedoras…)" },
    { c: "/envío", d: "Pago de un envío o flete" }
  ];
  function N(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function esTextoMay(t){ return window.__nvEsTextoMay(t); }
  function leerCmd(txt){
    var t = String(txt || ""), m = /^\s*\/\s*([a-záéíóúñ]+)(?:\s+(venta))?(?:\s+(euge|pau))?\b\s*/i.exec(t);
    if (!m) return null;
    var k = N(m[1]), quien = m[3] ? m[3].toLowerCase() : "", resto = t.slice(m[0].length);
    if (k === "nueva" && m[2]) k = "venta";
    if (k === "venta" && esTextoMay(t)){ k = "mayorista"; resto = t.replace(/^\s*\/\s*/, ""); }
    var ok = { pago: 1, venta: 1, ojo: 1, nota: 1, cobro: 1, sena: 1, saldo: 1, mayorista: 1, sueldo: 1, envio: 1 };
    if (!ok[k]) return null;
    if (k === "cobro"){ var l1 = resto.split("\n")[0]; if (/\bsaldo\b/i.test(l1)) k = "saldo"; else if (/\bse[ñn]a(?![a-zñ])/i.test(l1)) k = "sena"; }
    return { k: k, quien: quien, resto: resto };
  }
  var CATS_MAY = "1.6 VENTA MAY. NO FACTURADA";
  window.__nvLeerCmd = leerCmd;
  // envuelve al lector: el comando manda sobre lo que adivina el lector
  function envolver(){
    var L = window.__nvLector; if (!L || !L.leer || L.leer.__cmd) return;
    var orig = L.leer;
    L.leer = function(m, pres){
      if (m && window.__nvEsInfo(m.texto, m.id)) return Promise.resolve({ tipo: "otro", signo: null, monto: null, falta: [], leido: "información" });
      var c = leerCmd(m && m.texto);
      if (!c) return orig.apply(this, arguments);
      if (c.k === "nota"){
        var rr = c.resto, mm = /\b(web|whats(?:app)?|wa|insta(?:gram)?|ig)\s*[#n°º.:]*\s*(\d{2,6})\b/i.exec(rr);
        if (!mm) return Promise.resolve({ tipo: "otro", concepto: "📝 Nota sin número de venta", falta: ["Poné el número de venta, ej: /nota WEB 1583 …"], leido: "comando /nota" });
        var pre = /^web/i.test(mm[1]) ? "WEB" : /^(insta|ig)/i.test(mm[1]) ? "INSTA" : "WHATS";
        var txt = (rr.slice(0, mm.index) + rr.slice(mm.index + mm[0].length)).replace(/^[\s:·\-–]+/, "").trim();
        return Promise.resolve({ tipo: "otro", concepto: "📝 Nota para " + pre + " " + mm[2], falta: [], leido: "comando /nota", nota: { num: pre + " " + mm[2], texto: txt } });
      }
      if (c.k === "ojo" && window.__nvRxVta.test(c.resto || "")){
        var ro = c.resto, mo = window.__nvRxVta.exec(ro), po = /^web/i.test(mo[1]) ? "WEB" : /^(insta|ig)/i.test(mo[1]) ? "INSTA" : "WHATS";
        var to = (ro.slice(0, mo.index) + ro.slice(mo.index + mo[0].length)).replace(/^[\s:·\-–]+/, "").trim();
        return Promise.resolve({ tipo: "otro", concepto: "⚠️ OJO para " + po + " " + mo[2], falta: [], leido: "comando /ojo", nota: { num: po + " " + mo[2], texto: "⚠️ OJO: " + to } });
      }
      if (c.k === "ojo") return Promise.resolve({ tipo: "otro", signo: null, monto: null, por: null, cuenta: null, concepto: "⚠ OJO: " + c.resto.trim(), falta: ["corregir lo que dice el mensaje"], leido: "comando /ojo" });
      var m2 = Object.assign({}, m, { texto: c.k === "saldo" || c.k === "sena" ? c.resto.replace(/\bweb\s*#?\s*\d{2,6}\b/ig, " ") : c.resto }); /* "web 1701" es el pedido, no plata */
      return Promise.resolve(orig.call(this, m2, pres)).then(function(res){
        res = res || {};
        if (c.k === "pago"){ res.tipo = "pago"; res.signo = "egreso"; }
        if (c.k === "venta"){ res.tipo = "venta"; res.signo = "ingreso"; }
        if (c.k === "mayorista"){ res.tipo = "mayorista"; res.signo = "ingreso"; if (!res.presupuesto && window.__nvLector.ponerMay){ window.__nvLector.ponerMay(res, c.resto); res.falta = res.contraparte ? [] : ["el nombre del mayorista"]; if (!res.cat) res.cat = CATS_MAY; } }
        if (c.k === "sena" || c.k === "saldo"){ res.tipo = "sena"; res.signo = "ingreso"; if (!res.cat) res.cat = CATS_MAY; if (res.falta) res.falta = res.falta.filter(function(f){ return !/categor/i.test(f); }); }
        if (c.k === "sueldo"){ res.tipo = "sueldo"; res.signo = "egreso"; }
        if (c.k === "envio"){ res.tipo = "envio"; res.signo = "egreso"; }
        if (c.k === "cobro"){ res.tipo = res.tipo && res.tipo !== "pago" ? res.tipo : "otro"; res.signo = "ingreso"; }
        if (c.quien){ res.por = c.quien; res.cuenta = c.quien; if (res.falta) res.falta = res.falta.filter(function(f){ return !/qui[eé]n|cuenta|carga/i.test(f); }); }
        return res;
      });
    };
    L.leer.__cmd = 1;
  }
  setInterval(envolver, 800);

  /* ---------- sugerencias al escribir / ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".nvsl{position:fixed;z-index:9500;background:#FFFDFB;border:1px solid #E8DED4;border-radius:16px;box-shadow:0 14px 36px rgba(58,36,28,.18);padding:6px;width:300px;max-width:calc(100vw - 20px);font-family:Outfit,system-ui,sans-serif;color:#3B2418}",
    ".nvsl button{display:flex;flex-direction:column;align-items:flex-start;width:100%;border:0;background:none;border-radius:11px;padding:8px 10px;font:inherit;text-align:left;cursor:pointer}",
    ".nvsl button:hover,.nvsl button.sel{background:#F3EBE3}",
    ".nvsl b{font-size:14px;font-weight:600}.nvsl small{font-size:12px;color:#8C7D71}",
    ".nvsl .mas{font-size:12px;color:#9C7B62;padding:6px 10px 4px;border-top:1px solid #F0E8E0;margin-top:4px}",
    ".nvcmd-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:4px}",
    ".nvcmd-bar button{border:1px solid #E4D9CE;background:#fff;border-radius:999px;padding:4px 11px;font:inherit;font-size:12.5px;color:#5A4638;cursor:pointer}",
    ".nvcmd-bar button:hover{background:#F3EBE3}"
  ].join("\n");
  document.head.appendChild(css);
  var POP = null, POPT = null, SEL = 0;
  function cerrarPop(){ if (POP){ POP.remove(); POP = null; POPT = null; } }
  function enMov(ta){
    if (ta.closest("#nvmc")) return true;
    if (ta.classList.contains("cn-ta")) return !!(window.__nv && window.__nv.S.chat && window.__nv.S.chat.canal === "mov");
    var chw = ta.closest(".chw"); if (!chw) return false;
    var t = chw.querySelector(".chtt b"); return !!t && /movimientos/i.test(t.textContent);
  }
  function poner(ta, c){
    ta.value = c + " "; ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
    ta.dispatchEvent(new Event("input", { bubbles: true })); cerrarPop();
  }
  function sugerir(ta){
    var v = ta.value;
    if (!/^\/[^\n]*$/.test(v) || v.length > 16 || / \S+ \S/.test(v) || !enMov(ta)){ cerrarPop(); return; }
    var q = N(v.slice(1)).trim();
    var L = q ? CMDS.filter(function(x){ return N(x.c.slice(1)).indexOf(q) === 0 || N(x.c).indexOf(q) >= 0; }) : CMDS.filter(function(x){ return x.top; });
    if (!L.length){ cerrarPop(); return; }
    if (!POP){ POP = document.createElement("div"); POP.className = "nvsl"; document.body.appendChild(POP); }
    POPT = ta; SEL = Math.min(SEL, L.length - 1); POP.innerHTML = "";
    L.forEach(function(x, i){ var b = document.createElement("button"); b.type = "button"; if (i === SEL) b.className = "sel"; b.innerHTML = "<b></b><small></small>"; b.firstChild.textContent = x.c; b.lastChild.textContent = x.d; b.onmousedown = function(e){ e.preventDefault(); poner(ta, x.c); }; POP.appendChild(b); });
    if (!q){ var m = document.createElement("div"); m.className = "mas"; m.textContent = "Seguí escribiendo para ver más: /ojo, /cobro, /seña, /saldo, /sueldo…"; POP.appendChild(m); }
    var r = ta.getBoundingClientRect();
    POP.style.left = Math.max(10, Math.min(r.left, innerWidth - POP.offsetWidth - 10)) + "px";
    var vt = window.visualViewport ? visualViewport.offsetTop : 0; POP.style.top = Math.max(vt + 10, r.top - POP.offsetHeight - 8) + "px";
  }
  document.addEventListener("input", function(e){ var ta = e.target; if (ta && ta.tagName === "TEXTAREA") sugerir(ta); }, true);
  document.addEventListener("keydown", function(e){
    if (!POP || e.target !== POPT) return;
    var bs = POP.querySelectorAll("button");
    if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); SEL = (SEL + (e.key === "ArrowDown" ? 1 : bs.length - 1)) % bs.length; sugerir(POPT); }
    else if (e.key === "Enter" || e.key === "Tab"){ e.preventDefault(); e.stopPropagation(); poner(POPT, bs[SEL].firstChild.textContent); }
    else if (e.key === "Escape") cerrarPop();
  }, true);
  document.addEventListener("focusout", function(){ setTimeout(function(){ if (POPT && document.activeElement !== POPT) cerrarPop(); }, 150); });

  // en el chat de Movimientos: lista de comandos en lugar de los ejemplos
  setInterval(function(){
    var a = document.querySelector(".chw .nvmov-ayuda");
    if (a && !a.__cmd){
      a.__cmd = 1; a.innerHTML = "<b>Comandos</b>";
      var bar = document.createElement("div"); bar.className = "nvcmd-bar";
      CMDS.slice(0, 7).forEach(function(x){ var b = document.createElement("button"); b.type = "button"; b.textContent = x.c; b.title = x.d; b.onclick = function(){ var ta = document.querySelector(".chw .chf textarea"); if (ta) poner(ta, x.c); }; bar.appendChild(b); });
      a.appendChild(bar);
    }
    var ta = document.querySelector(".chw .chf textarea");
    if (ta && enMov(ta) && !ta.__ph){ ta.__ph = 1; ta.placeholder = "Escribí… (con / ves los comandos)"; }
  }, 700);

  /* ---------- chat al lado en Movimientos ---------- */
  var st = document.createElement("style");
  st.textContent = [
    "#nvmc{position:fixed;z-index:30;display:none;flex-direction:column;background:#FFFDFB;border:1px solid #EDE5DC;border-radius:20px;box-shadow:0 10px 30px rgba(58,36,28,.08);overflow:hidden;font-family:Outfit,system-ui,sans-serif;color:#3B2418}",
    "body.nvmov-on.nvmc-on #nvmc{display:flex}",
    "@media(min-width:901px){body.nvmov-on.nvmc-on .wrap{max-width:none!important}}",
    "@media(max-width:900px){html.nv-kb body.nvmc-on #nvmc{top:var(--vvt,0px)!important;height:var(--vvh,100vh)!important;bottom:auto!important;z-index:6000;border-radius:0}}",
    "@media(min-width:901px){body.nvmov-on.nvmc-on section.nvmovp{margin-right:calc(min(420px,34vw) + 22px)!important}}",
    "#nvmc .h{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #F0E8E0}",
    "#nvmc .h b{font-size:15px}#nvmc .h small{display:block;font-size:12px;color:#8C7D71;font-weight:400}",
    "#nvmc .f{display:flex;gap:6px;padding:8px 12px;border-bottom:1px solid #F0E8E0;flex-wrap:wrap}",
    "#nvmc .f button{border:0;border-radius:999px;padding:4px 11px;font:inherit;font-size:12.5px;background:#F1EAE2;color:#6B5A4E;cursor:pointer}",
    "#nvmc .f button.on{background:#3B2418;color:#fff}",
    "#nvmc .bq{display:flex;align-items:center;gap:8px;margin:8px 12px 0;padding:0 6px 0 12px;border:1px solid #E1D5CB;border-radius:10px;background:#fff}",
    "#nvmc .bq:focus-within{border-color:#B08A76;box-shadow:0 0 0 3px rgba(176,138,118,.15)}",
    "#nvmc .bq span{color:#8A6E58;font-size:14px}",
    "#nvmc .bq input{flex:1;min-width:0;border:0!important;outline:0!important;background:transparent!important;box-shadow:none!important;font:inherit;font-size:14px;color:#2B201C;height:38px;padding:0!important;margin:0!important;-webkit-appearance:none;appearance:none}",
    "#nvmc .bq input::-webkit-search-cancel-button{display:none}",
    "#nvmc .bq button{border:0;background:none;color:#8D827C;font-size:13px;cursor:pointer;padding:6px;display:none}#nvmc.buscando .bq button{display:block}",
    "#nvmc .bres{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:8px 12px 0;padding:9px 12px;background:#FBF7F3;border-radius:10px;font-size:13px;color:#6E625B}#nvmc .bres[hidden]{display:none}",
    "#nvmc .bres b{font-size:15px;font-weight:600}#nvmc .bres b.eg{color:#A3324F}#nvmc .bres b.in{color:#3E6B3A}",
    "html body #nvmc .m mark{background:#FFE6A8!important;color:inherit!important;border-radius:3px;padding:0 1px}",
    "#nvmc .l{flex:1;overflow-y:auto;overflow-x:hidden;padding:12px;display:flex;flex-direction:column;gap:9px;overscroll-behavior:contain}",
    "#nvmc .m{background:#fff;border:1px solid #EDE5DC;border-radius:14px;padding:8px 11px;font-size:13.5px;line-height:1.45;max-width:94%;white-space:pre-wrap;word-break:break-word}",
    "#nvmc .m.yo{align-self:flex-end;background:#F8EDEA}",
    "#nvmc .m.falta{border:1.5px dashed #E0A994}",
    "#nvmc .m .w{display:flex;justify-content:space-between;gap:10px;font-size:12px;font-weight:600;color:#9C7B62;margin-bottom:2px}#nvmc .m .w i{font-style:normal;font-weight:400;color:#A99A8E}",
    "#nvmc .dia{align-self:center;font-size:11.5px;background:#F3EEE8;border-radius:999px;padding:3px 10px;color:#8C7D71}",
    "#nvmc .chip{display:inline-block;margin-top:6px;font-size:11.5px;padding:3px 9px;border-radius:999px;white-space:normal}",
    "#nvmc .c-ok{background:#E3EEDF;color:#3E6B3A}#nvmc .c-pen{background:#F6ECD5;color:#8A6420}#nvmc .c-no{background:#F3E2DC;color:#9A4B36}#nvmc .c-gr{background:#F1EAE2;color:#8C7D71}html:not(#c1):not(#c2):not(#c3):not(#c4):not(#c5):not(#c6) body #nvmc .m .chip.c-inf{background:#E6EDF5!important;color:#3D5A7A!important}html:not(#c1):not(#c2):not(#c3):not(#c4):not(#c5):not(#c6) body .cn-ms .cn-m .cn-glo .cn-chip.inf{background:#E6EDF5!important;color:#3D5A7A!important}.cn-ms .cn-m .cn-glo .cn-chip.inf::before{display:none}",
    "#nvmc .cta{display:flex;gap:6px;margin-top:6px}#nvmc .cta button{border:1px solid #DCCFC2;background:#fff;border-radius:999px;padding:4px 11px;font:inherit;font-size:12px;cursor:pointer}#nvmc .cta button.p{background:#3B2418;color:#fff;border-color:#3B2418}",
    "#nvmc form{display:flex;gap:8px;align-items:flex-end;padding:10px;border-top:1px solid #F0E8E0;background:#fff;margin:0}",
    "#nvmc textarea{flex:1;min-width:0;border:0;outline:0;background:#F3EEE8;border-radius:20px;padding:10px 14px;font:inherit;font-size:14px;color:#3B2418;resize:none;height:40px;max-height:120px;line-height:1.35}",
    "#nvmc form button{width:40px;height:40px;border-radius:50%;border:0;background:#3B2418;color:#fff;font-size:15px;cursor:pointer;flex:none}",
    "#nvmc form .adj{width:40px;height:40px;border-radius:50%;background:#F4EEEA;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;font-size:17px}",
    "#nvmc .pend{display:none;flex-wrap:wrap;gap:6px;padding:8px 10px 0;background:#fff}#nvmc .pend span{background:#F4EEEA;border-radius:999px;padding:4px 6px 4px 10px;font-size:12px;display:inline-flex;gap:6px;align-items:center}#nvmc .pend button{border:0;background:none;cursor:pointer;font-size:14px;color:#8D6E60}",
    "#nvmc .m .w .acc{margin-left:auto;display:inline-flex;gap:2px;opacity:0;transition:opacity .15s}#nvmc .m:hover .w .acc,#nvmc .m:focus-within .w .acc{opacity:1}@media(hover:none){#nvmc .m .w .acc{opacity:.7}}",
    "#nvmc .m .w .acc button{border:0;background:none;cursor:pointer;font-size:12px;padding:0 3px}#nvmc .m .w .edt{font-size:10.5px;color:#A4968C;margin-left:4px}",
    "#nvmc .m .tx{white-space:pre-wrap;word-break:break-word}#nvmc .m .adjs{display:flex;flex-direction:column;gap:3px;margin:4px 0}#nvmc .m .adjs a{font-size:12.5px;color:#6B5047;text-decoration:underline}",
    "#nvmc .m .edc textarea{width:100%;box-sizing:border-box;border:1px solid #E4D9D1;border-radius:8px;padding:6px 8px;font:inherit;font-size:13px;resize:vertical}",
    ".nvmc-sw{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:#ECE6DF;margin-left:auto}",
    ".nvmc-sw button{border:0;background:transparent;border-radius:999px;padding:6px 13px;font:inherit;font-size:13px;color:#7A5E50;cursor:pointer}",
    ".nvmc-sw button.on{background:#fff;color:#3B2418;font-weight:600;box-shadow:0 1px 3px rgba(58,36,28,.1)}",
    ".nvmov-cab{display:flex!important;align-items:center;gap:12px;flex-wrap:wrap}",
    "@media(max-width:900px){",
    "  #nvmc{left:0!important;right:0!important;border-radius:18px 18px 0 0;border-left:0;border-right:0}",
    "  body.nvmov-on.nvmc-solo section.nvmovp > :not(.nvmov-cab){display:none!important}",
    "  .nvmc-sw{margin-left:0;width:100%;justify-content:space-between}.nvmc-sw button{flex:1;padding:8px 6px;font-size:13.5px}",
    "  #nvmc .m{font-size:14px}",
    "  #nvmc .h{display:none}",
    "}"
  ].join("\n");
  document.head.appendChild(st);

  var MODO = (function(){ try { return localStorage.getItem("nv-mc-modo") || ""; } catch(e){ return ""; } })();
  function modo(){ if (MODO) return MODO; return innerWidth > 900 ? "dos" : "lista"; }
  function setModo(m){ MODO = m; try { localStorage.setItem("nv-mc-modo", m); } catch(e){} pintarSw(); acomodar(); if (m !== "lista") setTimeout(alFondo, 50); }
  var FIL = "todo", ROWS = {}, ULTR = 0, CARGO1 = false, BOX = null, LISTA = null, CL = "", Q = "";
  function nrm(t){ return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  /* marca la palabra buscada dentro del texto, sin tocar el resto */
  function marcar(el, txt, q){
    var nq = nrm(q), n = nq.length, out = document.createDocumentFragment(), i = 0, j = 0, T = String(txt || "");
    if (!n){ el.textContent = T; return; }
    while (i <= T.length - n){ if (nrm(T.substr(i, n)) === nq){ if (i > j) out.append(T.slice(j, i)); var mk = document.createElement("mark"); mk.textContent = T.substr(i, n); out.append(mk); i += n; j = i; } else i++; }
    if (j < T.length) out.append(T.slice(j));
    el.textContent = ""; el.appendChild(out);
  }

  var EDIT = false;
  function caja(){
    if (BOX) return BOX;
    BOX = document.createElement("div"); BOX.id = "nvmc";
    BOX.innerHTML = '<div class="h"><div><b># Movimientos</b><small>El chat entero, en orden</small></div></div><div class="f"></div><div class="bq"><span>🔍</span><input type="search" placeholder="Buscar en el chat (ej: herrero)" aria-label="Buscar en el chat"><button type="button" aria-label="Borrar búsqueda">✕</button></div><div class="bres" hidden></div><div class="l"></div>' +
      '<div class="pend"></div><form><label class="adj" title="Adjuntar comprobante o foto">📎<input type="file" multiple hidden></label><textarea rows="1" placeholder="Escribí… (con / ves los comandos)"></textarea><button type="submit" aria-label="Enviar">➤</button></form>';
    document.body.appendChild(BOX);
    LISTA = BOX.querySelector(".l");
    var f = BOX.querySelector(".f");
    [["todo", "Todo"], ["rev", "Sin revisar"], ["falta", "⚠ Falta cargar"]].forEach(function(x){ var b = document.createElement("button"); b.type = "button"; b.textContent = x[1]; b.dataset.k = x[0]; b.onclick = function(){ FIL = x[0]; pintar(true); }; f.appendChild(b); });
    var bi = BOX.querySelector(".bq input"), bx = BOX.querySelector(".bq button"), tQ = null;
    bi.addEventListener("input", function(){ clearTimeout(tQ); tQ = setTimeout(function(){ Q = bi.value.trim(); BOX.classList.toggle("buscando", !!Q); pintar(true); if (!Q) alFondo(); else LISTA.scrollTop = 0; }, 180); });
    bi.addEventListener("keydown", function(e){ if (e.key === "Escape"){ bi.value = ""; bi.dispatchEvent(new Event("input")); } });
    bx.onclick = function(){ bi.value = ""; Q = ""; BOX.classList.remove("buscando"); pintar(true); alFondo(); bi.focus(); };
    var fm = BOX.querySelector("form"), ta = fm.querySelector("textarea");
    ta.addEventListener("input", function(){ ta.style.height = "40px"; ta.style.height = Math.min(120, ta.scrollHeight) + "px"; });
    ta.addEventListener("keydown", function(e){ if (e.key === "Enter" && !e.shiftKey && !POP && innerWidth > 900){ e.preventDefault(); fm.requestSubmit ? fm.requestSubmit() : fm.dispatchEvent(new Event("submit", { cancelable: true })); } });
    /* adjuntos: igual que en el chat principal */
    var fi = fm.querySelector("input[type=file]"), pw = BOX.querySelector(".pend"), PEND = [];
    function pintarPend(){ pw.innerHTML = ""; PEND.forEach(function(f, i){ var c = document.createElement("span"); c.textContent = "📎 " + f.name; var x = document.createElement("button"); x.type = "button"; x.textContent = "×"; x.onclick = function(){ PEND.splice(i, 1); pintarPend(); }; c.appendChild(x); pw.appendChild(c); }); pw.style.display = PEND.length ? "flex" : "none"; }
    fi.onchange = function(){ [].forEach.call(fi.files, function(f){ PEND.push(f); }); fi.value = ""; pintarPend(); ta.focus(); };
    function prep(file){ return new Promise(function(res, rej){ var rd = new FileReader();
      if (/^image\/(jpeg|png|webp|heic|heif)/i.test(file.type)){ var img = new Image(), u = URL.createObjectURL(file); img.onload = function(){ var M = 1600, w = img.naturalWidth, hh = img.naturalHeight, k = Math.min(1, M / Math.max(w, hh)); w = Math.round(w * k); hh = Math.round(hh * k); var c = document.createElement("canvas"); c.width = w; c.height = hh; c.getContext("2d").drawImage(img, 0, 0, w, hh); URL.revokeObjectURL(u); res({ n: (file.name || "foto").replace(/\.\w+$/, "") + ".jpg", t: "image/jpeg", b: c.toDataURL("image/jpeg", 0.85).split(",")[1] }); }; img.onerror = function(){ URL.revokeObjectURL(u); rd.onload = function(){ res({ n: file.name, t: file.type, b: String(rd.result).split(",")[1] }); }; rd.onerror = rej; rd.readAsDataURL(file); }; img.src = u; return; }
      if (file.size > 15 * 1048576){ rej(new Error("El archivo es muy grande (máx. 15 MB)")); return; }
      rd.onload = function(){ res({ n: file.name || "archivo", t: file.type || "application/octet-stream", b: String(rd.result).split(",")[1] }); }; rd.onerror = rej; rd.readAsDataURL(file); }); }
    var bEnv = fm.querySelector("button[type=submit]");
    fm.onsubmit = function(e){
      e.preventDefault(); var t = ta.value.trim(), files = PEND.slice(); if (!t && !files.length) return;
      if (!window.__nvLocal || !window.__nvLocal.chatEnviar){ alert("Todavía está cargando, probá en un segundo"); return; }
      ta.value = ""; ta.style.height = "40px"; PEND = []; pintarPend(); bEnv.disabled = true;
      var adj = [], sube = Promise.resolve();
      files.forEach(function(f){ sube = sube.then(function(){ return prep(f); }).then(function(p){ return window.__nvGRun("chatSubir", [p.n, p.t, p.b]); }).then(function(r){ if (r) adj.push(r); }); });
      sube.then(function(){ return window.__nvLocal.chatEnviar([{ canal: "mov", texto: t, por: SOY || "euge", adj: adj }]); })
        .then(function(){ bEnv.disabled = false; setTimeout(function(){ pintar(true); alFondo(); }, 300); }, function(err){ bEnv.disabled = false; ta.value = t; PEND = files; pintarPend(); alert("No se pudo mandar: " + (err && err.message || err)); });
    };
    return BOX;
  }
  function msgs(){
    var S = window.__nv && window.__nv.S, M = (S && S.chat && S.chat.m) || [];
    var desde = Date.now() - 45 * 864e5;
    return M.filter(function(m){ return m.canal === "mov" && !m.borrado && !m.padre && !(m.reac && m.reac.__p) && Number(m.creado) >= desde; })
      .sort(function(a, b){ return a.creado - b.creado; });
  }
  function cargarRows(){
    if (Date.now() - ULTR < 2000 || !window.__nvMovs) return; var ya = !ULTR && CARGO1; ULTR = Date.now();
    window.__nvMovs.leer(ya).then(function(R){
      if (!R) return; CARGO1 = true; var o = {}, lim = Date.now() - 46 * 864e5; R.forEach(function(x){ if (x.msg_id && Date.parse(x.msg_at) >= lim) o[x.msg_id] = x; }); ROWS = o; pintar();
    }, function(){});
  }
  function plata(n){ return "$" + String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function estado(m){ if (/^\s*✅\s*TODO ACTUALIZADO/i.test(m.texto || "")) return ["✅ Revisión cerrada hasta acá", "c-ok", "ok"];
    var r = ROWS[m.id];
    if (/^web-/.test(m.id)){ var w = ((window.__nv && window.__nv.S && window.__nv.S.bzData && window.__nv.S.bzData.min) || []).find(function(x){ return "web-" + x.id === m.id; }); return w && !/REVISAR/i.test(w.env || "") ? ["✓ Venta web revisada", "c-ok", "ok"] : ["● Venta web · para revisar", "c-pen", "rev"]; }
    if (window.__nvEsInfo(m.texto, m.id) || (r && r.cliente && r.cliente.info && r.estado !== "aprobado")){ var ch = r && r.estado === "descartado", qh = ch && r.cliente && r.cliente.infoHecho; return ch ? ["✓ Hecho" + (qh && NOM[qh.por] ? " · " + NOM[qh.por] : ""), "c-ok", "ok"] : ["Información · no suma plata", "c-inf", "rev"]; }
    if (/^\s*\/nota/i.test(m.texto || "")){ if (!r || r.estado === "procesando") return ["⏳ Agregando a la venta…", "c-gr", "rev"]; if (r.estado === "descartado" && !(r.falta || []).length) return ["📝 " + (/^📝 Nota agregada/.test(r.concepto || "") ? String(r.concepto).replace(/^📝\s*/, "") : "Nota agregada a la venta"), "c-ok", "ok"]; return ["📝 Nota · " + (((r.falta || [])[0]) || "no encontré la venta"), "c-no", "rev"]; }
    if (window.__nvEsOjoVenta && window.__nvEsOjoVenta(m.texto)){ if (!r || r.estado === "procesando") return ["⏳ Agregando a la venta…", "c-gr", "rev"]; if (r.estado === "descartado" && /^⚠️ OJO agregado/.test(r.concepto || "")) return [String(r.concepto), "c-ok", "ok"]; return ["⚠️ Ojo · " + (((r.falta || [])[0]) || "buscando la venta…"), "c-no", "rev"]; }
    if (/^\s*\/ojo/i.test(m.texto || "")) return r && (r.estado === "aprobado" || r.estado === "descartado") ? ["✓ Ojo resuelto", "c-ok", "ok"] : ["⚠ Ojo · para corregir", "c-no", "rev"];
    if (!r) return Date.now() - m.creado < 60000 ? ["⏳ Leyendo…", "c-gr", "rev"] : ["⚠ Falta cargar", "c-no", "falta"];
    if (r.estado === "procesando") return ["⏳ Leyendo…", "c-gr", "rev"];
    if (r.estado === "descartado") return /^💰 Seña sumada/.test(r.concepto || "") ? [String(r.concepto), "c-ok", "ok"] : ["✖ Descartado", "c-gr", "ok"];
    var cf = r.estado === "pendiente" && window.__nvMovChip && window.__nvMovChip(m.id); if (cf && /^❓/.test(cf[0])) return ["❓ Elegí el pedido" + (r.monto ? " · " + plata(r.monto) : ""), "c-no", "rev"];
    var t = (r.monto ? " · " + plata(r.monto) : "") + (r.por ? " · " + (NOM[r.por] || r.por) : "");
    return r.estado === "aprobado" ? ["✓ Aprobado" + t, "c-ok", "ok"] : ["● Pendiente" + t, "c-pen", "rev"];
  }
  /* si se edita un mensaje del canal, el movimiento pendiente se vuelve a leer con el texto nuevo */
  window.__nvMovReleer = function(id, texto){
    function aviso(t){ var d = document.createElement("div"); d.className = "nvtoast"; d.textContent = t; d.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#4A3630;color:#fff;padding:10px 16px;border-radius:8px;z-index:10000;font-size:14px;max-width:90vw"; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 5000); }
    return SB().from("movimientos").select("*").eq("msg_id", id).then(function(r){
      var row = r && r.data && r.data[0]; if (!row) return;
      if (row.estado === "descartado") return;
      if (row.estado === "aprobado" || row.cargado){ aviso("Ese movimiento ya estaba aprobado y está en Finanzas: el cambio hay que hacerlo en Finanzas."); return; }
      var L = window.__nvLector, S = window.__nv && window.__nv.S;
      var m = { id: id, texto: texto, por: row.autor, creado: Date.parse(row.msg_at) || Date.now(), adj: row.adj || [] };
      var lee = L && L.leer ? Promise.resolve(L.leer(m, (S && S.presupuestos) || [])) : Promise.resolve({});
      return lee.catch(function(){ return {}; }).then(function(res){
        res = res || {}; var T = ["venta","mayorista","sena","pago","sueldo","envio","otro"], cm = row.cliente || {};
        var up = { texto: texto, falta: res.falta || [], cambiado: new Date().toISOString() };
        if (T.indexOf(res.tipo) >= 0) up.tipo = res.tipo;
        if (/^(ingreso|egreso)$/.test(res.signo)) up.signo = res.signo;
        if (Number(res.monto)) up.monto = Number(res.monto);
        if (res.cat && !cm.catManual) up.cat = res.cat;
        if (/^(euge|pau)$/.test(res.por)) up.por = res.por;
        if (/^(euge|pau)$/.test(res.cuenta)) up.cuenta = res.cuenta;
        if (res.contraparte) up.contraparte = res.contraparte;
        if (res.concepto) up.concepto = res.concepto;
        if (res.medio) up.medio = res.medio;
        if (/^\d{4}-\d{2}-\d{2}$/.test(res.fecha || "")) up.fecha = res.fecha;
        if (res.datos) up.cliente = Object.assign({}, cm, { datos: res.datos });
        if (res.cliente && !(cm.presu && cm.presu.id === res.cliente.presu.id)) up.cliente = Object.assign({}, cm, res.cliente); /* si ya la estaban completando, no se pisa */
        /* si cambió un /saldo o una /seña, se vuelve a buscar el pedido */
        if (/^\s*\/\s*(saldo|se[ñn]a|cobro)(?![a-zñ])/i.test(texto) && (cm.mayRef || cm.elegir || cm.sinPedido)){ var cz = Object.assign({}, up.cliente || cm); delete cz.mayRef; delete cz.elegir; delete cz.sinPedido; up.cliente = cz; if (cm.mayRef && window.__nvMayPago) window.__nvMayPago.marcar(cm.mayRef.id, row.id, ""); }
        return SB().from("movimientos").update(up).eq("id", row.id).then(function(x){ if (x && x.error) aviso("No se pudo actualizar el movimiento: " + x.error.message); else aviso("Movimiento actualizado con el mensaje editado ✓"); });
      });
    });
  };
  function cargarAhora(m, btn){
    btn.disabled = true; btn.textContent = "Leyendo…";
    var L = window.__nvLector, S = window.__nv && window.__nv.S;
    var lee = L && L.leer ? Promise.resolve(L.leer(m, (S && S.presupuestos) || [])) : Promise.resolve({});
    lee.catch(function(){ return {}; }).then(function(res){
      res = res || {}; var T = ["venta","mayorista","sena","pago","sueldo","envio","otro"];
      return SB().from("movimientos").insert({ msg_id: m.id, msg_at: new Date(m.creado).toISOString(), autor: m.por, texto: m.texto || "", adj: m.adj || [], estado: "pendiente",
        tipo: T.indexOf(res.tipo) >= 0 ? res.tipo : "otro", cat: res.cat || null, signo: /^(ingreso|egreso)$/.test(res.signo) ? res.signo : null, monto: Number(res.monto) || null,
        fecha: /^\d{4}-\d{2}-\d{2}$/.test(res.fecha || "") ? res.fecha : new Date(Number(m.creado) - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10),
        por: /^(euge|pau)$/.test(res.por) ? res.por : null, cuenta: /^(euge|pau)$/.test(res.cuenta) ? res.cuenta : null,
        contraparte: res.contraparte || null, concepto: res.concepto || null, medio: res.medio || null, presupuesto: res.presupuesto || null, cliente: res.cliente || null, falta: res.falta || [], ia: { lector: res.leido || null, aMano: true } });
    }).then(function(r){
      if (r && r.error && !/duplicate|23505/i.test(r.error.message + r.error.code)){ btn.disabled = false; btn.textContent = "+ Cargar"; alert("No se pudo: " + r.error.message); return; }
      ULTR = 0; cargarRows(); btn.textContent = "Listo: quedó en Movimientos para revisar";
    });
  }
  function noEs(m, btn){
    btn.disabled = true;
    SB().from("movimientos").insert({ msg_id: m.id, msg_at: new Date(m.creado).toISOString(), autor: m.por, texto: m.texto || "", estado: "descartado" }).then(function(){ ULTR = 0; cargarRows(); });
  }
  function alFondo(){ if (LISTA) LISTA.scrollTop = LISTA.scrollHeight; }
  function pintar(forzar){
    if (!BOX || !document.body.classList.contains("nvmov-on")) return;
    if (EDIT && !forzar) return;
    var M = msgs(), clave = FIL + "|" + Q + "|" + M.length + "|" + M.map(function(m){ return estado(m)[0]; }).join(",");
    if (clave === CL && !forzar) return; CL = clave;
    [].forEach.call(BOX.querySelectorAll(".f button"), function(b){ b.classList.toggle("on", b.dataset.k === FIL); });
    var abajo = LISTA.scrollHeight - LISTA.scrollTop - LISTA.clientHeight < 60;
    LISTA.innerHTML = ""; var dia = "";
    var nq = nrm(Q);
    var V = M.filter(function(m){ var e = estado(m)[2]; if (nq && nrm(m.texto).indexOf(nq) < 0) return false; return FIL === "todo" || (FIL === "rev" && e === "rev") || (FIL === "falta" && e === "falta"); });
    var br = BOX.querySelector(".bres");
    if (br){
      br.hidden = !Q; br.innerHTML = "";
      if (Q){
        var tot = 0, con = 0;
        V.forEach(function(m){ var r = ROWS[m.id]; if (!r || r.estado === "descartado" || !Number(r.monto)) return; var sg = r.signo === "egreso" ? -1 : r.signo === "ingreso" ? 1 : /^(pago|sueldo|envio)$/.test(r.tipo) ? -1 : 1; tot += sg * Number(r.monto); con++; });
        var c1 = document.createElement("span"); c1.textContent = V.length + (V.length === 1 ? " mensaje encontrado" : " mensajes encontrados"); br.appendChild(c1);
        if (con){ var c2 = document.createElement("span"); c2.textContent = "Total "; var bt = document.createElement("b"); bt.className = tot < 0 ? "eg" : "in"; bt.textContent = (tot < 0 ? "−" : "+") + plata(tot); c2.appendChild(bt); br.appendChild(c2); }
      }
    }
    if (!V.length){ var v = document.createElement("div"); v.className = "dia"; v.textContent = Q ? "No hay mensajes con “" + Q + "” (busca en los últimos 45 días)" : FIL === "todo" ? "Todavía no hay mensajes" : "Nada por acá ✓"; LISTA.appendChild(v); }
    V.forEach(function(m){
      var d = new Date(Number(m.creado)), dk = d.toDateString();
      if (dk !== dia){ dia = dk; var x = document.createElement("div"); x.className = "dia"; x.textContent = dk === new Date().toDateString() ? "Hoy" : d.toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "short" }); LISTA.appendChild(x); }
      var e = estado(m), b = document.createElement("div");
      b.className = "m" + (m.por === SOY ? " yo" : "") + (e[2] === "falta" ? " falta" : ""); b.dataset.msg = m.id;
      var w = document.createElement("div"); w.className = "w"; w.innerHTML = "<span></span><i></i>";
      w.firstChild.textContent = NOM[m.por] || m.por || ""; w.lastChild.textContent = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
      var tx = document.createElement("div"); tx.className = "tx"; if (Q) marcar(tx, m.texto || "", Q); else tx.textContent = m.texto || "";
      var ch = document.createElement("span"); ch.className = "chip " + e[1]; ch.textContent = e[0];
      b.appendChild(w); b.appendChild(tx);
      if ((m.adj || []).length){ var aw = document.createElement("div"); aw.className = "adjs"; m.adj.forEach(function(a){ if (!a || !a.id) return; var l = document.createElement("a"); l.href = "https://drive.google.com/file/d/" + a.id + "/view"; l.target = "_blank"; l.rel = "noopener"; l.textContent = (/audio/i.test(a.t || "") ? "🎤 " : /pdf/i.test(a.t || a.n || "") ? "📄 " : "📎 ") + (a.n || "Archivo"); aw.appendChild(l); }); b.appendChild(aw); }
      b.appendChild(ch);
      if (m.editado){ var ed0 = document.createElement("small"); ed0.className = "edt"; ed0.textContent = "editado"; w.appendChild(ed0); }
      (function(m, b, tx){
        var ac = document.createElement("span"); ac.className = "acc";
        var be = document.createElement("button"); be.type = "button"; be.title = "Editar"; be.textContent = "✏️";
        var bb = document.createElement("button"); bb.type = "button"; bb.title = "Borrar"; bb.textContent = "🗑";
        be.onclick = function(){
          var ar = document.createElement("textarea"); ar.value = m.texto || ""; ar.rows = Math.min(8, String(m.texto || "").split("\n").length + 1);
          var ok = document.createElement("button"); ok.type = "button"; ok.className = "p"; ok.textContent = "Guardar";
          var no = document.createElement("button"); no.type = "button"; no.textContent = "Cancelar";
          var cj = document.createElement("div"); cj.className = "edc"; var bt = document.createElement("div"); bt.className = "cta"; bt.append(ok, no); cj.append(ar, bt);
          tx.replaceWith(cj); ar.focus(); EDIT = true;
          no.onclick = function(){ EDIT = false; cj.replaceWith(tx); };
          ok.onclick = function(){ var nv = ar.value.trim(); if (!nv || nv === m.texto){ no.onclick(); return; } ok.disabled = true;
            window.__nvLocal.chatEditar([m.id, nv]).then(function(){ m.texto = nv; tx.textContent = nv; EDIT = false; cj.replaceWith(tx); setTimeout(function(){ pintar(true); }, 400); }, function(err){ ok.disabled = false; alert("No se pudo editar: " + (err && err.message || err)); }); };
        };
        bb.onclick = function(){ if (!confirm("¿Borrar este mensaje?")) return; window.__nvLocal.chatBorrar([m.id]).then(function(){ m.borrado = true; b.remove(); }, function(err){ alert("No se pudo borrar: " + (err && err.message || err)); }); };
        ac.append(be, bb); w.insertBefore(ac, w.lastChild);
      })(m, b, tx);
      if (e[2] === "falta"){
        var c = document.createElement("div"); c.className = "cta";
        var b1 = document.createElement("button"); b1.type = "button"; b1.className = "p"; b1.textContent = "+ Cargar"; b1.onclick = function(){ cargarAhora(m, b1); };
        var b2 = document.createElement("button"); b2.type = "button"; b2.textContent = "No es un movimiento"; b2.onclick = function(){ noEs(m, b2); };
        c.appendChild(b1); c.appendChild(b2); b.appendChild(c);
      }
      LISTA.appendChild(b);
    });
    if (abajo || forzar) alFondo();
  }
  var SW = null;
  function pintarSw(){ if (!SW) return; [].forEach.call(SW.children, function(b){ b.classList.toggle("on", b.dataset.m === modo()); }); }
  function acomodar(){
    var on = document.body.classList.contains("nvmov-on"), m = modo(), chico = innerWidth <= 900;
    document.body.classList.toggle("nvmc-on", on && m !== "lista");
    document.body.classList.toggle("nvmc-solo", on && chico && m === "chat");
    if (!on || !BOX) return;
    var sec = document.querySelector("section.nvmovp");
    if (!chico){
      var wrap = sec && sec.parentElement, r = wrap ? wrap.getBoundingClientRect() : { right: innerWidth - 20 };
      var w = Math.min(420, innerWidth * 0.34);
      BOX.style.width = w + "px"; BOX.style.left = "auto"; BOX.style.right = Math.max(12, innerWidth - r.right + 8) + "px";
      BOX.style.top = "84px"; BOX.style.bottom = "80px"; BOX.style.height = "auto";
      if (sec) sec.style.paddingBottom = "";
    } else {
      var nav = document.querySelector("nav.tabs"), bot = nav && nav.getBoundingClientRect().height ? innerHeight - nav.getBoundingClientRect().top : 0;
      var cab = document.querySelector(".nvmov-cab"), top = cab ? Math.max(60, cab.getBoundingClientRect().bottom + 8) : 120;
      BOX.style.width = "auto"; BOX.style.bottom = bot + "px";
      if (m === "chat"){ BOX.style.top = top + "px"; BOX.style.height = "auto"; }
      else { BOX.style.top = "auto"; BOX.style.height = Math.round((innerHeight - bot) * 0.5) + "px"; }
      if (sec) sec.style.paddingBottom = m === "dos" ? Math.round((innerHeight - bot) * 0.5 + 20) + "px" : "";
    }
  }
  function montar(){
    var on = document.body.classList.contains("nvmov-on");
    if (!on){ document.body.classList.remove("nvmc-on", "nvmc-solo"); return; }
    caja();
    var cab = document.querySelector("section.nvmovp .nvmov-cab");
    if (cab && !cab.querySelector(".nvmc-sw")){
      SW = document.createElement("div"); SW.className = "nvmc-sw";
      [["lista", "Lista"], ["chat", "Chat"], ["dos", innerWidth > 900 ? "💬 Chat al lado" : "Las dos"]].forEach(function(x){
        if (innerWidth > 900 && x[0] === "chat") return;
        var b = document.createElement("button"); b.type = "button"; b.dataset.m = x[0]; b.textContent = x[1]; b.onclick = function(){ setModo(x[0]); }; SW.appendChild(b);
      });
      cab.appendChild(SW); pintarSw(); setTimeout(alFondo, 100);
    }
    if (innerWidth > 900 && MODO === "chat") MODO = "dos";
    acomodar(); cargarRows(); pintar();
  }
  setInterval(montar, 700); window.__nvMovMontar = montar;
  window.addEventListener("resize", function(){ if (SW){ SW.remove(); SW = null; } montar(); });
})();

/* ---------- Movimientos: filas más fáciles de leer + chat enlazado con la lista ---------- */
(function(){
  if (window.__nvMovLink) return; window.__nvMovLink = 1;
  var st = document.createElement("style");
  st.textContent = [
    "section.nvmovp .nvmov-blqh em{white-space:nowrap!important;flex:none!important;display:inline-flex!important;align-items:center;line-height:1.2!important}",
    "html body section.nvmovp .nvmov-tb > .nvmov-it{border-top:2px solid #EBDDD2!important}",
    "html body section.nvmovp .nvmov-tb > .nvmov-it:nth-child(odd){background:#FAF4EE!important}",
    "html body section.nvmovp .nvmov-tb > .nvmov-it:nth-child(even){background:#FFFFFF!important}",
    "html body section.nvmovp .nvmov-tb > .nvmov-it[data-msg]:not([data-msg='']){cursor:pointer}",
    "html body section.nvmovp .nvmov-tb > .nvmov-it.nvlk{background:#FBE9E0!important;box-shadow:inset 4px 0 0 #B7704F!important}",
    "#nvmc .m[data-msg]{cursor:pointer;transition:box-shadow .2s}",
    "#nvmc .m.nvlk{box-shadow:0 0 0 2px #B7704F;background:#FFF6F1}",
    "#nvmc .m .nvlk-n{display:block;margin-top:5px;font-size:11.5px;color:#9A7B66}",
    "#nvmc .l{scrollbar-width:thin;scrollbar-color:#CDB8A8 transparent}",
    "#nvmc .l::-webkit-scrollbar{width:9px}",
    "#nvmc .l::-webkit-scrollbar-track{background:#F6F0EA;border-radius:9px}",
    "#nvmc .l::-webkit-scrollbar-thumb{background:#CDB8A8;border-radius:9px;border:2px solid #F6F0EA}",
    "#nvmc .l::-webkit-scrollbar-thumb:hover{background:#B39A88}",
    "@media(min-width:901px){",
    "html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on{padding-left:84px!important}",
    "html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on nav.tabs::before{font-size:0!important;color:transparent!important;margin:0 auto 14px!important;width:60px!important;background-position:center top!important;background-size:auto 36px!important;padding-top:42px!important}",
    "html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on nav.tabs{width:84px!important;padding-left:8px!important;padding-right:8px!important;overflow-x:hidden!important}",
    "html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on nav.tabs .lb,html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on nav.tabs .navsec{display:none!important}",
    "html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on nav.tabs .tab{justify-content:center!important;padding-left:0!important;padding-right:0!important;width:100%!important}",
    "html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on nav.tabs .tab .ic{margin:0!important;position:relative}",
    "html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on nav.tabs .tab .n{position:absolute!important;top:-7px;right:-11px;margin:0!important;transform:scale(.85)}",
    "html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on nav.tabs .nvyo{width:100%!important;padding:6px 0!important;justify-content:center!important}",
    "html:not(#nv1):not(#nv2) body.nvmov-on.nvmc-on nav.tabs .nvyo > :not(:first-child){display:none!important}",
    "}"
  ].join("\n");
  document.head.appendChild(st);
  function titulos(){ [].forEach.call(document.querySelectorAll("nav.tabs .tab"), function(t){ if (!t.title){ var l = t.querySelector(".lb"); t.title = (l || t).textContent.trim(); } }); }
  titulos(); setTimeout(titulos, 3000);
  var SEL = "";
  function esc(v){ return String(v).replace(/["\\]/g, "\\$&"); }
  function fila(id){ var p = document.querySelector("section.nvmovp"); return p && id ? p.querySelector('.nvmov-it[data-msg="' + esc(id) + '"]') : null; }
  function burbuja(id){ return id ? document.querySelector('#nvmc .m[data-msg="' + esc(id) + '"]') : null; }
  function visible(e){ return e && e.getClientRects().length; }
  function marcar(){
    [].forEach.call(document.querySelectorAll(".nvlk"), function(e){ if (e.dataset.msg !== SEL) e.classList.remove("nvlk"); });
    [].forEach.call(document.querySelectorAll(".nvlk-n"), function(e){ if (!e.parentNode || e.parentNode.dataset.msg !== SEL) e.remove(); });
    if (!SEL) return; var f = fila(SEL), b = burbuja(SEL);
    if (f) f.classList.add("nvlk"); if (b) b.classList.add("nvlk");
  }
  function verBurbuja(b){
    var l = document.querySelector("#nvmc .l"); if (!l || !b) return;
    var lr = l.getBoundingClientRect(), br = b.getBoundingClientRect();
    l.scrollTo({ top: l.scrollTop + (br.top - lr.top) - (l.clientHeight - br.height) / 2, behavior: "smooth" });
  }
  function nota(b, txt){ var n = b.querySelector(".nvlk-n"); if (!n){ n = document.createElement("span"); n.className = "nvlk-n"; b.appendChild(n); } n.textContent = txt; }
  document.addEventListener("click", function(ev){
    if (!document.body.classList.contains("nvmov-on")) return;
    var t = ev.target; if (t.closest("button,input,select,textarea,a,label,.nvmov-prods")) return;
    var b = t.closest("#nvmc .m[data-msg]");
    if (b){
      var id = b.dataset.msg; if (SEL === id){ SEL = ""; marcar(); return; } SEL = id; marcar();
      var f = fila(id);
      if (!f){ var cer = document.querySelectorAll("section.nvmovp .nvmov-blq.cerr .nvmov-blqh"); if (cer.length && !b.dataset.nvab){ b.dataset.nvab = "1"; [].forEach.call(cer, function(x){ x.click(); }); setTimeout(function(){ delete b.dataset.nvab; SEL = ""; b.click(); }, 250); return; } nota(b, "Esta ya está revisada: no queda nada pendiente en la lista."); return; }
      var blq = f.closest(".nvmov-blq");
      if (blq && blq.classList.contains("cerr")){ var hd = blq.querySelector(".nvmov-blqh"); if (hd) hd.click(); setTimeout(function(){ var g = fila(id); marcar(); if (visible(g)) g.scrollIntoView({ behavior: "smooth", block: "center" }); }, 120); return; }
      if (visible(f)) f.scrollIntoView({ behavior: "smooth", block: "center" });
      else nota(b, "Está en la lista · tocá «Lista» o «Las dos» para verlo.");
      return;
    }
    var r = t.closest("section.nvmovp .nvmov-it[data-msg]");
    if (r && r.dataset.msg){
      var id2 = r.dataset.msg; if (SEL === id2){ SEL = ""; marcar(); return; } SEL = id2; marcar();
      var bb = burbuja(id2); if (bb && visible(bb)) verBurbuja(bb);
    }
  }, true);
  var tm = 0;
  new MutationObserver(function(){ if (!SEL) return; clearTimeout(tm); tm = setTimeout(marcar, 60); }).observe(document.body, { childList: true, subtree: true });
})();

/* ---------- Movimientos: cada lista se desliza sola, sin "Nueva tarea", logo Tienda Nube en el chat de al lado y botón "Todo actualizado" ---------- */
(function(){
  if (window.__nvMovUx3) return; window.__nvMovUx3 = 1;
  var TN = "img/tiendanube.svg";
  var FIN = /^\s*✅\s*TODO ACTUALIZADO/i;
  var st = document.createElement("style");
  st.textContent = [
    "html body.nvmov-on .fab{display:none!important}",
    "@media(min-width:901px){html body.nvmov-on.nvmc-on #nvmc{bottom:16px!important}}",
    "@media(min-width:901px){",
    "  section.nvmovp .nvmov-blq:first-of-type .nvmov-vt .nvmov-tb{max-height:calc(100vh - 290px)!important;overflow:auto!important;overscroll-behavior:contain}",
    "  section.nvmovp .nvmov-blq:first-of-type .nvmov-vt .nvmov-tb > .nvmov-th{position:sticky!important;top:0;z-index:5;background:#FBF7F4!important}",
    "  section.nvmovp .nvmov-blq:not(:first-of-type) .nvmov-blqb{max-height:calc(100vh - 230px)!important;overflow-y:auto!important;overscroll-behavior:contain}",
    "}",
    "section.nvmovp .nvmov-tb,section.nvmovp .nvmov-blqb{scrollbar-width:auto;scrollbar-color:#C9B3A3 #F3ECE5}",
    "section.nvmovp .nvmov-tb::-webkit-scrollbar,section.nvmovp .nvmov-blqb::-webkit-scrollbar{width:12px;height:12px}",
    "section.nvmovp .nvmov-tb::-webkit-scrollbar-track,section.nvmovp .nvmov-blqb::-webkit-scrollbar-track{background:#F3ECE5;border-radius:12px}",
    "section.nvmovp .nvmov-tb::-webkit-scrollbar-thumb,section.nvmovp .nvmov-blqb::-webkit-scrollbar-thumb{background:#C9B3A3;border-radius:12px;border:3px solid #F3ECE5}",
    "section.nvmovp .nvmov-tb::-webkit-scrollbar-thumb:hover,section.nvmovp .nvmov-blqb::-webkit-scrollbar-thumb:hover{background:#A88C78}",
    "#nvmc .nvtn-av{display:inline-block;width:16px;height:16px;border-radius:50%;vertical-align:-3px;margin-right:6px;background:#fff url(" + TN + ") center/80% no-repeat;box-shadow:0 0 0 1px #DCE6F3}",
    "#nvmc .m .w span.nvtn{color:#2E5C9E}",
    ".chmsg.nvfin,#nvmc .m.nvfin{background:#E7F1E3!important;border:1px solid #BCD6B4!important;border-radius:14px!important;align-self:stretch!important;max-width:none!important}",
    ".chmsg.nvfin .chx,#nvmc .m.nvfin > div:nth-child(2){font-weight:600!important;color:#2F5A2A!important}",
    ".chmsg.nvfin .nvmovchip,#nvmc .m.nvfin .chip,#nvmc .m.nvfin .cta{display:none!important}",
    ".nvfin-btn{border:1px solid #BCD6B4;background:#E7F1E3;color:#2F5A2A;border-radius:999px;padding:7px 14px;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}",
    ".nvfin-btn:hover{background:#D9EAD3}",
    "html body section.nvmovp .nvmov-blq,html body section.nvmovp .nvmov-blqb,html body section.nvmovp .nvmov-dia,html body section.nvmovp .nvmov-tb,html body section.nvmovp .nvmov-vt,html body section.nvmovp .nvmov-it,html body section.nvmovp .nvmov-tr{border-radius:0!important}",
    "html body section.nvmovp .nvmov-tb{border:1px solid #D8C3B3!important}",
    "html body section.nvmovp .nvmov-tb > .nvmov-th{border-bottom:2px solid #C9AE9B!important}",
    "html body section.nvmovp .nvmov-tb > .nvmov-it{border-top:2px solid #D8C3B3!important}",
    "html body section.nvmovp .nvmov-tr > *{border-right:1px solid #EADCD0!important}",
    "html body section.nvmovp .nvmov-tr > *:last-child{border-right:0!important}"
  ].join("\n");
  document.head.appendChild(st);

  function quien(){
    var b = [].find.call(document.querySelectorAll("button"), function(x){ return /^\s*Sos\s/.test(x.textContent || ""); });
    var n = b ? b.textContent.replace(/^\s*Sos\s*/, "").trim() : "";
    return n || "Euge";
  }
  function terminar(btn){
    var n = quien(), d = new Date();
    var cuando = d.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit" }) + " " + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
    if (!confirm("¿Mandar al chat de movimientos “✅ TODO ACTUALIZADO”?\nAsí queda marcado que revisaste todo hasta acá.")) return;
    if (!window.__nvLocal || !window.__nvLocal.chatEnviar){ alert("Todavía está cargando, probá en un segundo"); return; }
    btn.disabled = true;
    window.__nvLocal.chatEnviar([{ canal: "mov", texto: "✅ TODO ACTUALIZADO — revisado hasta acá por " + n + " · " + cuando, por: n.toLowerCase() }])
      .then(function(){ btn.disabled = false; btn.textContent = "✅ Listo, quedó marcado"; setTimeout(function(){ btn.textContent = "✅ Todo actualizado"; }, 4000); },
            function(e){ btn.disabled = false; alert("No se pudo mandar: " + (e && e.message || e)); });
  }
  var POS = {};
  function clave(e){
    var blq = e.closest("section.nvmovp .nvmov-blq"); if (!blq) return null;
    var i = [].indexOf.call(blq.parentNode.querySelectorAll(".nvmov-blq"), blq);
    return i + (e.classList.contains("nvmov-blqb") ? "b" : "t");
  }
  document.addEventListener("scroll", function(ev){
    var e = ev.target; if (!e || !e.classList || !(e.classList.contains("nvmov-tb") || e.classList.contains("nvmov-blqb"))) return;
    var k = clave(e); if (k && (e.classList.contains("nvmov-blqb") || e.closest(".nvmov-vt"))) POS[k] = [e.scrollTop, e.scrollLeft];
  }, true);
  function restaurar(){
    [].forEach.call(document.querySelectorAll("section.nvmovp .nvmov-blqb, section.nvmovp .nvmov-vt .nvmov-tb"), function(e){
      if (e.dataset.nvpos) return; e.dataset.nvpos = "1";
      var k = clave(e), p = k && POS[k]; if (p){ e.scrollTop = p[0]; e.scrollLeft = p[1]; }
    });
  }
  function marcar(){
    var cab = document.querySelector("section.nvmovp .nvmov-cab");
    if (cab && !cab.querySelector(".nvfin-btn")){
      var b = document.createElement("button"); b.type = "button"; b.className = "nvfin-btn"; b.textContent = "✅ Todo actualizado";
      b.title = "Manda un mensaje al chat de movimientos marcando que revisaste todo hasta acá";
      b.onclick = function(){ terminar(b); };
      var sw = cab.querySelector(".nvmc-sw"); if (sw) cab.insertBefore(b, sw); else cab.appendChild(b);
    }
    [].forEach.call(document.querySelectorAll(".chmsg:not(.nvfin) .chx"), function(x){ if (FIN.test(x.textContent || "")) x.closest(".chmsg").classList.add("nvfin"); });
    [].forEach.call(document.querySelectorAll("#nvmc .m:not(.nvfin)"), function(m){ var t = m.children[1]; if (t && FIN.test(t.textContent || "")) m.classList.add("nvfin"); });
    [].forEach.call(document.querySelectorAll("#nvmc .m .w span:not(.nvtn)"), function(s){
      if (/^(🛒\s*)?(venta web|web|tienda nube)$/i.test((s.textContent || "").trim())){ s.classList.add("nvtn"); s.innerHTML = '<i class="nvtn-av"></i>Tienda Nube'; }
    });
    restaurar();
  }
  var t = 0;
  new MutationObserver(function(){ clearTimeout(t); t = setTimeout(marcar, 40); }).observe(document.body, { childList: true, subtree: true });
  setTimeout(marcar, 600); window.__nvMovMarcar = marcar;
})();

/* ---------- Chat de movimientos: tilde grande cuando el movimiento o la venta ya está aprobado ---------- */
(function(){
  if (window.__nvCheckOk) return; window.__nvCheckOk = 1;
  var st = document.createElement("style");
  st.textContent = "#nvmc .m{position:relative}" +
    "#nvmc .m:has(.chip.c-ok):not(.nvfin){background:#F2F8EF!important;border-color:#CFE3C8!important}" +
    "#nvmc .m:has(.chip.c-ok):not(.nvfin)::after{content:\"✓\";position:absolute;right:-8px;top:-8px;width:24px;height:24px;border-radius:50%;background:#4E8A45;color:#fff;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,0,.15)}" +
    ".chmsg:has(.nvmovchip.ok):not(.nvfin){position:relative}" +
    ".chmsg:has(.nvmovchip.ok):not(.nvfin) .chx::before{content:\"✓ \";color:#4E8A45;font-weight:800}" +
    ".nvmovchip.ok{background:#E3EEDF!important;color:#3E6B3A!important;font-weight:600}" +
    "html:not(#nv):not(#a) .chw .chlist .chmsg:has(.nvmovchip.ok):not(.nvfin)::after,html:not(#nv):not(#a) .chmsg:has(.nvmovchip.ok):not(.nvfin)::after{content:\"\u2713\"!important;display:flex!important;left:auto!important;right:-8px!important;top:-8px!important;bottom:auto!important;width:24px!important;height:24px!important}";
  document.head.appendChild(st);
})();

/* ---------- Celu: tilde verde adentro del mensaje y la cruz de las hojas no queda debajo de la hora del celu ---------- */
(function(){
  if (window.__nvCeluFix1) return; window.__nvCeluFix1 = 1;
  var st = document.createElement("style");
  st.textContent = "@media (max-width:820px){" +
    "html:not(#nv):not(#a) .chw .chlist .chmsg:has(.nvmovchip.ok):not(.nvfin)::after,html:not(#nv):not(#a) .chmsg:has(.nvmovchip.ok):not(.nvfin)::after,#nvmc .m:has(.chip.c-ok):not(.nvfin)::after{right:8px!important;left:auto!important;top:auto!important;bottom:8px!important}" +
    ".chmsg:has(.nvmovchip.ok):not(.nvfin),#nvmc .m:has(.chip.c-ok):not(.nvfin){padding-right:40px!important}" +
    "}" +
    "@media (max-width:760px){.scrim .sheet{max-height:calc(100dvh - 24px - env(safe-area-inset-top,0px))!important}}";
  document.head.appendChild(st);
})();
