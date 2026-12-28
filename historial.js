/* Nervo · Historial y resultados — solo lee, no cambia ni borra nada */
(function(){
  if (window.__nvHist) return;
  var MES = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
  var MESL = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var D = null, CARGANDO = false, ERR = "";
  var V = { y: null, m: 0, tab: "min", q: "", sort: null, lim: 120 };
  try { var g0 = JSON.parse(localStorage.getItem("nv-hist") || "{}"); if (g0.tab) V.tab = g0.tab; } catch(e){}

  /* ---------- ayudas ---------- */
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function sv(t, a){ var e = document.createElementNS("http://www.w3.org/2000/svg", t); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function n(v){ v = Number(String(v == null ? "" : v).replace(/[^\d.,-]/g, "").replace(/,(?=\d{1,2}$)/, ".").replace(/,/g, "")); return isFinite(v) ? v : 0; }
  function num(v){ return typeof v === "number" ? v : n(v); }
  function plata(v){ v = Math.round(Number(v) || 0); return (v < 0 ? "−$ " : "$ ") + Math.abs(v).toLocaleString("es-AR"); }
  function corta(v){ v = Number(v) || 0; var a = Math.abs(v), s = v < 0 ? "−" : ""; if (a >= 1e6) return s + "$" + (a / 1e6).toLocaleString("es-AR", { maximumFractionDigits: a >= 1e7 ? 0 : 1 }) + "M"; if (a >= 1e3) return s + "$" + Math.round(a / 1e3).toLocaleString("es-AR") + "k"; return s + "$" + Math.round(a); }
  function J(v){ if (Array.isArray(v)) return v; try { var x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : []; } catch(e){ return v ? [String(v)] : []; } }
  function md(s){ return String(s || "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "").trim(); }
  function linea1(s){ return md(s).split("\n")[0].trim(); }
  function fecha(v){ v = String(v || "").trim(); if (/^\d{8}$/.test(v)) return v.slice(0,4) + "-" + v.slice(4,6) + "-" + v.slice(6,8); var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(v); if (m) return m[3] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[1]).slice(-2); return v.slice(0, 10); }
  function fmtF(f){ if (!/^\d{4}-\d\d-\d\d/.test(f)) return f || "—"; return f.slice(8,10) + "/" + f.slice(5,7) + "/" + f.slice(2,4); }
  function norm(t){ return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function cap(s){ s = String(s || "").toLowerCase().trim(); return s.replace(/(^|\s)\S/g, function(x){ return x.toUpperCase(); }); }
  function hoyYM(){ var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2); }
  /* solo meses cerrados: el mes en curso entra cuando termina */
  var CONMES = false; /* el resumen del año sí cuenta el mes en curso (diciembre, hasta hoy) */
  function cerrado(f){ var k = String(f || "").slice(0, 7); return k < hoyYM() || (CONMES && k === hoyYM()); }

  /* ---------- datos (lectura directa de la base) ---------- */
  function SB(){ return window.__sb; }
  function leerUno(t, id){ return SB().from("registros").select("data").eq("tabla", t).eq("id", id).maybeSingle().then(function(q){ return q && q.data ? q.data.data : null; }, function(){ return null; }); }

  var TB = ["base_min","base_may","fin_euge","fin_pau","fin_usd","seguimiento","mayclientes","stock","proveedores","tejedoras","arca_emit","h_pack"];
  /* Los meses cerrados quedan guardados en este aparato: se bajan una sola vez.
     Después solo se pide lo que cambió (el mes en curso, o una corrección a un mes viejo) y se controla que la cantidad de registros coincida con la base. */
  var GK = "historial-v1";
  function leerF(t){
    var all = [], from = 0;
    function paso(){ return SB().from("registros").select("id,data,actualizado").eq("tabla", t).eq("borrado", false).order("id").range(from, from + 999).then(function(q){ if (q.error) throw q.error; all = all.concat(q.data || []); if ((q.data || []).length < 1000) return all; from += 1000; return paso(); }); }
    return paso();
  }
  function cuantos(){ return SB().from("registros").select("id", { count: "exact", head: true }).in("tabla", TB).eq("borrado", false).then(function(q){ return q.error ? null : q.count; }); }
  function largo(T){ return TB.reduce(function(a, t){ return a + (T[t] || []).length; }, 0); }
  async function deAparato(){
    if (!window.__nvGuarda || !window.__nvCambios) return null;
    var G = await window.__nvGuarda.leer(GK); if (!G || !G.t || !G.h || !largo(G.t)) return null;
    var N = await window.__nvCambios(TB, G.h); if (!N) return null;
    var toco = false;
    N.forEach(function(r){
      var A = G.t[r.tabla]; if (!A) return; var i = A.findIndex(function(x){ return x[0] === r.id; });
      if (r.borrado){ if (i >= 0){ A.splice(i, 1); toco = true; } }
      else if (i < 0){ A.push([r.id, r.data]); toco = true; }
      else if (JSON.stringify(A[i][1]) !== JSON.stringify(r.data)){ A[i] = [r.id, r.data]; toco = true; }
      if (r.actualizado > G.h){ G.h = r.actualizado; toco = true; }
    });
    var n = await cuantos(); if (n == null || n !== largo(G.t)) return null;
    if (toco) await window.__nvGuarda.poner(GK, G);
    return G.t;
  }
  async function traerTodo(){
    var T = null; try { T = await deAparato(); } catch(e){ T = null; }
    if (!T){
      var R = await Promise.all(TB.map(leerF)), h = ""; T = {};
      TB.forEach(function(t, i){ T[t] = R[i].map(function(x){ if (x.actualizado > h) h = x.actualizado; return [x.id, x.data]; }); });
      if (window.__nvGuarda && largo(T)) await window.__nvGuarda.poner(GK, { t: T, h: h, f: Date.now() });
    }
    var b = {}; TB.forEach(function(t){ b[t] = T[t].slice().sort(function(x, y){ return x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0; }).map(function(x){ return x[1] || {}; }); });
    /* la copia vieja de mayoristas solo hace falta si no está el archivo de años anteriores */
    b.hist = b.h_pack.some(function(p){ return p.tipo === "may" && (p.rows || []).length; }) ? null : await leerUno("at_copia", "mayHistAT");
    return b;
  }
  function cargar(){
    if (CARGANDO || !SB()) return; CARGANDO = true; ERR = ""; pintar();
    traerTodo().then(function(b){
      D = armar(b); CARGANDO = false;
      if (!V.y || D.anios.indexOf(V.y) < 0) V.y = D.anios[D.anios.length - 1] || new Date().getFullYear();
      pintar();
    }).catch(function(e){ CARGANDO = false; ERR = String(e && e.message || e); pintar(); });
  }

  function grupoGasto(k){
    var m = /^(\d+)\.(\d+)/.exec(String(k || "")); if (!m) return null; var g = m[1], s = +m[2];
    if (g === "1" || g === "7") return null;
    if (g === "2") return (s === 1 || s === 2) ? "Sueldos" : "Mano de obra";
    if (g === "3") return "Compras e insumos";
    if (g === "4") return "Envíos y embalaje";
    if (g === "5") return "Gastos fijos";
    if (g === "6") return s === 1 ? "Publicidad" : s === 6 ? "Devoluciones" : "Operativos";
    return "Otros";
  }
  function catLinda(k){ return cap(String(k || "").replace(/^\s*\d+\.\d+\s*/, "").replace(/^(SUELDO|MO|FIJO|MKT|OPERATIVO|INSUMO|LOGISTICA|EMBALAJE|FINANCIERO|MANTENIMIENTO)\s*-\s*/i, "")) || String(k || ""); }

  /* por dónde entró la venta: sale del número de venta (WEB 1638, WHATS 21, INSTAGRAM…) */
  function viaDe(r){ var t = (String(r.num || "") + " " + String(r.venta || "")).toLowerCase(); return /insta/.test(t) ? "Instagram" : /what|wsp|wpp|wasap/.test(t) ? "WhatsApp" : /web/.test(t) || String(r.web) === "1" ? "Tienda web" : "Sin identificar"; }
  /* de quién es cada compra y si ya había comprado antes: usa las mismas personas que la ficha de Clientes */
  function personas(b){
    var A = window.__nvCliFicha && window.__nvCliFicha._armar; if (!A) return null;
    try {
      var o = { min: b.min0, may: b.may0, hmin: b.hmin, hmay: b.hmay, mayclientes: b.mayclientes || [] }, Q = { de: {}, pri: {} };
      A(o).forEach(function(c, i){ c.C.forEach(function(v){ Q.de[v.tipo + v.id] = i; if (!v.fuera && v.f && (!Q.pri[i] || v.f < Q.pri[i])) Q.pri[i] = v.f; }); });
      return Q;
    } catch(e){ return null; }
  }
  function armar(b){
    b.min0 = b.base_min || []; b.may0 = b.base_may || [];
    /* años anteriores (traídos de Airtable, guardados en el tablero): se suman a las mismas tablas */
    var hp = { min: [], may: [], fe: [], fp: [] };
    (b.h_pack || []).forEach(function(p){ (p.rows || []).forEach(function(r){ if (p.tipo === "min") hp.min.push(r); else if (p.tipo === "may") hp.may.push(r); else if (p.tipo === "fin") (r.quien === "pau" ? hp.fp : hp.fe).push(r); }); });
    b.hmin = hp.min; b.hmay = hp.may;
    b.base_min = (b.base_min || []).concat(hp.min); b.base_may = (b.base_may || []).concat(hp.may);
    b.fin_euge = (b.fin_euge || []).concat(hp.fe); b.fin_pau = (b.fin_pau || []).concat(hp.fp);
    if (hp.may.length) b.hist = null;
    var segPor = {}; (b.seguimiento || []).forEach(function(s){ var k = norm(s.venta); if (k) segPor[k] = s; });
    /* minoristas */
    var min = (b.base_min || []).map(function(r){
      var QL = String(r.cant || "").split("\n").map(function(l){ var x = /^\s*\[[ xX]?\]\s*(\d+)\s*(.*)$/.exec(l); return x ? { q: Number(x[1]), v: md(x[2]).replace(/^[-–·:\s]+/, "").trim() } : null; }).filter(function(x){ return x; });
      var prods = J(r.prods).map(function(p, i){ var L = QL[i] || null; return { p: String(p).split(" · ")[0].trim(), q: L ? L.q : 1, v: L ? L.v : "" }; });
      var fac0 = num(r.facturar), cob = num(r.cobrado), fac = fac0 || cob;
      var num_ = String(r.venta || r.num || "").trim();
      var sg = segPor[norm(num_)] || segPor[norm(r.num)] || null;
      var datos = md(r.datos).split("\n").map(function(x){ return x.trim(); }).filter(Boolean);
      return { id: String(r.id || ""), via: viaDe(r), f: fecha(r.fecha), num: num_, cli: linea1(r.cliente) || "—", prods: prods, fac: fac, cob: cob, com: fac0 && cob && fac0 > cob ? fac0 - cob : 0,
        metodo: J(r.metodo).join(", ").trim(), cobro: cap(J(r.cobro).join(", ")), menv: String(r.menv || "").trim(), tipo: String(r.tipo || "").trim(), env: cap(String(r.env || "").trim()),
        suc: md(r.suc), obs: md(r.obs), mail: datos.filter(function(x){ return /@/.test(x); })[0] || "", tel: (datos.join(" ").match(/\+?\d[\d\s-]{7,}/) || [""])[0].trim(),
        guia: sg ? String(sg.guia || "") : "", enviado: sg ? fecha(sg.enviado) : "", empresa: sg ? String(sg.empresa || "") : "", canal: String(r.web) === "1" ? "Web" : "WhatsApp" };
    }).filter(function(r){ return /^\d{4}-\d\d/.test(r.f); });
    /* mayoristas: 2026 en adelante de la base; años anteriores del historial copiado */
    var may = (b.base_may || []).map(function(r){
      var t = num(r.sena) + num(r.saldo) || num(r.total);
      var est = J(r.estado)[0] || ""; var pg = J(r.pago).join(", ");
      return { id: String(r.id || ""), f: fecha(r.fecha), num: String(r.orden || "").trim(), cli: linea1(r.cliente) || "—", pedido: md(r.pedido).replace(/\[[ xX]?\]\s*/g, ""), sena: num(r.sena), saldo: num(r.saldo), t: t, estado: cap(est), pago: cap(pg), canal: String(r.canal || "").trim(), cobro: cap(J(r.cobrado).join(", ")), web: !!r.web, fuente: "base" };
    }).filter(function(r){ return /^\d{4}-\d\d/.test(r.f); });
    var anio1 = may.reduce(function(a, r){ return Math.min(a, +r.f.slice(0, 4)); }, 9999);
    var hist = b.hist && b.hist.r && b.hist.r.orders ? (Array.isArray(b.hist.r.orders) ? b.hist.r.orders : Object.keys(b.hist.r.orders).map(function(k){ return b.hist.r.orders[k]; })) : [];
    var visto = {};
    hist.forEach(function(r){
      var f = fecha(r.fecha); if (!/^\d{4}-\d\d/.test(f) || +f.slice(0, 4) >= anio1) return;
      var k = norm(r.cli) + "|" + f + "|" + num(r.total) + "|" + norm(r.pedido).slice(0, 60); if (visto[k]) return; visto[k] = 1;
      may.push({ f: f, num: "", cli: md(r.cli) || "—", pedido: md(r.pedido).replace(/\[[ xX]?\]\s*/g, ""), sena: 0, saldo: 0, t: num(r.total), estado: "", pago: "", canal: "", cobro: "", web: false, fuente: "hist" });
    });
    /* finanzas */
    var fin = [];
    [["fin_euge","Euge"],["fin_pau","Pau"]].forEach(function(x){ (b[x[0]] || []).forEach(function(r){ var f = fecha(r.fecha); if (!/^\d{4}-\d\d/.test(f)) return; var k = String(r.cat || "").trim(); fin.push({ f: f, cta: x[1], cat: k, catL: catLinda(k), g: grupoGasto(k), con: md(r.concepto), t: num(r.total), nota: md(r.notas), cuenta: cap(r.cuenta) }); }); });
    var usd = (b.fin_usd || []).map(function(r){ return { f: fecha(r.fecha), con: md(r.concepto), t: num(r.monto), nota: md(r.notas), ini: !!r.inicial }; }).filter(function(r){ return /^\d{4}-\d\d/.test(r.f); });
    /* proveedores */
    var prov = [], provPag = [];
    (b.proveedores || []).forEach(function(p){
      var nom = String(p.proveedor || p.alias || "").trim();
      J(p.pedidos).forEach(function(x){ if (!x || typeof x !== "object") return; var pg = J(x.pagos), pag = pg.reduce(function(a, q){ return a + num(q.monto); }, 0); prov.push({ f: fecha(x.fecha), prov: nom, det: md(x.detalle || x.nota || x.orden), t: num(x.total), pag: pag, falta: Math.max(0, num(x.total) - pag), estado: cap(x.estado) }); pg.forEach(function(q){ provPag.push({ f: fecha(q.fecha), prov: nom, t: num(q.monto), por: cap(q.por), nota: md(q.nota) }); }); });
      J(p.pagos).forEach(function(q){ if (q && typeof q === "object") provPag.push({ f: fecha(q.fecha), prov: nom, t: num(q.monto), por: cap(q.por), nota: md(q.nota) }); });
    });
    /* producción propia */
    var prod = [];
    /* cuentas archivadas al empezar un conteo nuevo: siguen en el historial */
    var tejs = []; (b.tejedoras || []).forEach(function(t){ tejs.push(t); J(t.antes).forEach(function(a){ if (a && typeof a === "object") tejs.push(Object.assign({ nombre: t.nombre, alias: t.alias }, a)); }); });
    tejs.forEach(function(t){
      var nom = String(t.nombre || t.alias || "").trim();
      J(t.encargos).forEach(function(e){ if (!e || typeof e !== "object") return; var ret = J(e.retiros).reduce(function(a, r){ return a + num(r.cant); }, 0); prod.push({ f: fecha(e.fecha), quien: nom, tipo: "Encargo", det: md(e.que) + (e.nota ? " · " + md(e.nota) : ""), cant: num(e.cant) || "", extra: ret ? ret + " retirado" + (ret > 1 ? "s" : "") : cap(e.estado), t: 0 }); });
      J(t.horas).forEach(function(e){ if (!e || typeof e !== "object") return; var tt = num(e.horas) * num(e.valor) + num(e.cole); prod.push({ f: fecha(e.fecha), quien: nom, tipo: "Horas", det: (e.nota ? md(e.nota) : "Jornada") , cant: num(e.horas) + " h", extra: Number(e.pagado) ? "Pagado" : "", t: tt }); });
      J(t.cargos).forEach(function(e){ if (!e || typeof e !== "object") return; prod.push({ f: fecha(e.fecha), quien: nom, tipo: "Cargo", det: md(e.nota || e.que || e.detalle), cant: "", extra: "", t: num(e.monto || e.total) }); });
      J(t.pagos).forEach(function(e){ if (!e || typeof e !== "object") return; prod.push({ f: fecha(e.fecha), quien: nom, tipo: "Pago", det: md(e.nota) || "Pago", cant: "", extra: cap(e.por), t: -num(e.monto) }); });
    });
    prod = prod.filter(function(r){ return /^\d{4}-\d\d/.test(r.f); });
    var fact = (b.arca_emit || []).map(function(r){ return { f: fecha(r.fecha), pv: String(r.pv || ""), nro: String(r.nro || ""), doc: String(r.doc_nro || ""), t: num(r.total), cae: String(r.cae || ""), obs: md(r.obs) }; }).filter(function(r){ return /^\d{4}-\d\d/.test(r.f); });
    var stock = (b.stock || []).map(function(r){ return { cat: cap(r.categoria), p: String(r.producto || "").trim(), q: num(r.cantidad), tipo: cap(r.tipo), nota: md(r.nota) }; }).filter(function(r){ return r.p; });

    var anios = {};
    [min, may, fin].forEach(function(L){ L.forEach(function(r){ if (cerrado(r.f)) anios[+r.f.slice(0, 4)] = 1; }); });
    return { memo: {}, per: personas(b), min: min, may: may, fin: fin, usd: usd, prov: prov, provPag: provPag, prod: prod, fact: fact, stock: stock, anios: Object.keys(anios).map(Number).sort(), at: Date.now() };
  }

  /* ---------- cálculo de un período ---------- */
  function enP(f, y, m){ f = String(f || ""); if (!cerrado(f)) return false; if (f.slice(0, 4) !== String(y)) return false; return !m || +f.slice(5, 7) === m; }
  var TIPOS = /^(colgantes?|apliques?|veladore?s?|lamparas?|lampara de pie|pantallas?)\s+/;
  function modelo(n){
    var base = String(n || "").replace(/~~/g, "").split(/ · | - | – |-\s|\s\(/)[0].replace(/\(.*?\)/g, " ").replace(/\b\d+([.,]\d+)?\s*(x\s*\d+([.,]\d+)?\s*)+(cm|mts?)?.*$/i, "");
    var nn = norm(base), tipo = TIPOS.test(nn), k = (" " + nn.replace(TIPOS, "") + " ").replace(/ (de|del|con) /g, " ").trim(), k0;
    do { k0 = k; k = k.replace(/\s+(negr[oa]s?|blanc[oa]s?|natural|tostad[oa]|crud[oa]|gris|beige|dorad[oa]|kraft|rafia|yute|hilo|papel|microtull|chico|grande|mediano|mini)$/, ""); } while (k !== k0 && k.indexOf(" ") > 0);
    var w = base.replace(/\s+/g, " ").trim().split(" "); while (w.length > 2 && /^(negr[oa]s?|blanc[oa]s?|natural|tostad[oa]|crud[oa]|gris|beige|dorad[oa]|kraft|rafia|yute|hilo|papel|microtull|chico|grande|mediano|mini|de)$/.test(norm(w[w.length - 1]))) w.pop();
    if (/^kit\b/.test(k)) return { k: "kit electrico", tipo: true, nom: "Kit eléctrico" };
    return { k: k, tipo: tipo, nom: cap(w.join(" ")) };
  }
  function resumen(y, m, hasta){ var k = y + "|" + (m || 0) + "|" + (hasta || 0) + "|" + hoyYM() + (CONMES ? "+" : ""); return D.memo[k] || (D.memo[k] = calcular(y, m, hasta)); }
  /* hasta: para comparar un año contra los mismos meses del anterior */
  function calcular(y, m, hasta){
    var va = function(r){ return enP(r.f, y, m) && (!hasta || +r.f.slice(5, 7) <= hasta); }, mi = D.min.filter(va), ma = D.may.filter(va), fi = D.fin.filter(va);
    var fac = mi.reduce(function(a, r){ return a + r.fac; }, 0), com = mi.reduce(function(a, r){ return a + r.com; }, 0), mayT = ma.reduce(function(a, r){ return a + r.t; }, 0);
    var grp = {}, gas = 0, cobros = {}, entra = 0;
    fi.forEach(function(r){ var mm = /^(\d+)\./.exec(r.cat); if (mm && mm[1] === "1"){ entra += r.t; return; } if (!r.g) return; grp[r.g] = (grp[r.g] || 0) - r.t; gas -= r.t; });
    mi.forEach(function(r){ var k = r.metodo || "Sin dato"; cobros[k] = (cobros[k] || 0) + r.fac; });
    var pu = {}; function suma(nombre, q, may){ var M = modelo(nombre); if (!M.k) return; if (!pu[M.k]) pu[M.k] = { p: M.nom, q: 0, qm: 0, qn: 0, n: 0 }; var x = pu[M.k]; x.n++; if (M.tipo && !/^(colgante|aplique|velador|lampara|kit)/.test(norm(x.p))) x.p = M.nom; x.q += q; if (may) x.qm += q; else x.qn += q; }
    mi.forEach(function(r){ r.prods.forEach(function(p){ suma(p.p, p.q, false); }); });
    ma.forEach(function(r){ String(r.pedido || "").split("\n").forEach(function(l){ var x = /^\s*\*?\s*(\d+)\s*(?:u\.?|unid\w*|x)?\s+(.+)$/i.exec(l); if (x && !/^total/i.test(x[2]) && !/\$|\busd\b|seña|saldo|env[ií]o|dolar/i.test(x[2])) suma(x[2], Number(x[1]), true); }); });
    var top = Object.keys(pu).map(function(k){ return pu[k]; }).sort(function(a, b){ return b.q - a.q; });
    var cl = {}; mi.forEach(function(r){ cl["m" + norm(r.cli)] = 1; }); ma.forEach(function(r){ cl["M" + norm(r.cli)] = 1; });
    var tot = fac + mayT, via = {}, nue = null, vol = null, ncl = Object.keys(cl).length;
    mi.forEach(function(r){ var x = via[r.via] = via[r.via] || { t: 0, n: 0 }; x.t += r.fac; x.n++; });
    if (D.per){
      var ini = y + "-" + ("0" + (m || 1)).slice(-2) + "-01", q = {}, sin = 0;
      [["min", mi], ["may", ma]].forEach(function(z){ z[1].forEach(function(r){ var i = D.per.de[z[0] + r.id]; if (i == null) sin++; else q[i] = 1; }); });
      vol = Object.keys(q).filter(function(i){ return D.per.pri[i] && D.per.pri[i] < ini; }).length; ncl = Object.keys(q).length + sin; nue = ncl - vol;
    }
    return { mi: mi, ma: ma, fi: fi, fac: fac, com: com, mayT: mayT, tot: tot, gas: gas, grp: grp, res: tot - com - gas, entra: entra, ventas: mi.length + ma.length, ticket: mi.length ? fac / mi.length : 0, clientes: ncl, nuevos: nue, vuelven: vol, via: via, top: top, unidades: top.reduce(function(a, x){ return a + x.q; }, 0), cobros: cobros };
  }

  /* ---------- estilos ---------- */
  var CSS = [
    "#nhist{--bg:#FDFCFB;--card:#FFFFFF;--soft:#FBF8F4;--line:#EAE4DB;--ink:#222222;--ink2:#55524D;--mut:#7D766D;--sand:#DED5C6;--moca:#5F4C47;--rosa:#D8708C;--rosaT:#F9E6EB;--cel:#2C6FA6;--celT:#E4EEF6;--lima:#F4F1C6;--ok:#2F5A3C;--okT:#E5EEE7;--bad:#A2453F;",
    "display:none;background:var(--bg);color:var(--ink);font-family:Outfit,system-ui,sans-serif;min-height:100vh;box-sizing:border-box;-webkit-font-smoothing:antialiased}",
    "[data-theme=dark] #nhist{--moca:#8A6F67;--bg:#1E1B19;--card:#2A2522;--soft:#302A27;--line:#3D3632;--ink:#F3EEE8;--ink2:#D2CAC2;--mut:#A0968D;--sand:#4A423C;--rosa:#DB6F8C;--rosaT:#43282F;--cel:#4A97DC;--celT:#20364A;--lima:#3D3A22;--ok:#9CCBA8;--okT:#23352A;--bad:#E58C85}",
    "body.nh-on #nhist{display:block}body.nh-on .wrap,body.nh-on #fab{display:none!important}",
    "#nhist *{box-sizing:border-box}#nhist .nh-w{max-width:1260px;margin:0 auto;padding:34px 36px 80px}",
    "#nhist .nh-top{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:22px}",
    "#nhist .nh-eb{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--mut);margin:0 0 6px;font-weight:500}",
    "#nhist h1{font-size:46px;line-height:1;font-weight:600;letter-spacing:-.045em;margin:0;text-transform:lowercase}#nhist h1 i{font-style:normal;color:var(--rosa)}",
    "#nhist .nh-pill{appearance:none;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:6px;padding:9px 16px;font:500 14px/1.2 Outfit,system-ui,sans-serif;min-height:44px;cursor:pointer;transition:background .15s,border-color .15s}",
    "#nhist .nh-pill:hover{border-color:var(--sand)}#nhist .nh-pill.on{background:var(--moca);color:#fff;border-color:var(--moca)}",
    "#nhist .nh-fil{display:flex;flex-direction:column;gap:12px;margin-bottom:22px}#nhist .nh-yrs{display:flex;gap:8px;flex-wrap:wrap;align-items:center}",
    "#nhist .nh-ms{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:6px}",
    "#nhist .nh-m{appearance:none;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:6px;padding:9px 4px 8px;cursor:pointer;font-family:inherit;text-align:center;transition:all .15s}",
    "#nhist .nh-m b{display:block;font-size:13.5px;font-weight:600}#nhist .nh-m small{display:block;font-size:12px;color:var(--mut);margin-top:3px;font-variant-numeric:tabular-nums}",
    "#nhist .nh-m:hover:not(:disabled){border-color:var(--sand)}#nhist .nh-m b{color:inherit}#nhist .nh-m.on{background:var(--moca);border-color:var(--moca);color:#fff}#nhist .nh-m.on b,#nhist .nh-m.on small{color:#fff}#nhist .nh-m:disabled{opacity:.38;cursor:default}",
    "#nhist .nh-sel{display:none;gap:8px}#nhist select{appearance:none;-webkit-appearance:none;border:1px solid var(--line);background:var(--card) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238E877E' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\") no-repeat right 12px center;color:var(--ink);border-radius:6px;padding:11px 34px 11px 14px;font:500 15px Outfit,system-ui,sans-serif;width:100%}",
    "#nhist .nh-k{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:14px}",
    "#nhist .nh-card{background:var(--card);border:1px solid var(--line);border-radius:6px;padding:20px 22px}",
    "#nhist .nh-kt{position:relative;overflow:hidden;padding:16px 18px 12px}#nhist .nh-kt.ro{background:var(--rosaT);border-color:transparent}#nhist .nh-kt.ce{background:var(--celT);border-color:transparent}",
    "#nhist .nh-kl{font-size:12.5px;color:var(--ink2);display:flex;justify-content:space-between;gap:6px}",
    "#nhist .nh-kv{font-size:clamp(18px,1.6vw,25px);font-weight:600;letter-spacing:-.03em;margin:8px 0 2px;font-variant-numeric:tabular-nums;white-space:nowrap}",
    "#nhist .nh-ks{font-size:11.5px;color:var(--mut);min-height:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#nhist .nh-ks .up{color:var(--ok)}#nhist .nh-ks .dn{color:var(--bad)}",
    "#nhist .nh-sp{display:block;width:100%;height:30px;margin-top:8px}",
    "#nhist .nh-g{display:grid;gap:14px;margin-bottom:14px}#nhist .nh-g.a{grid-template-columns:minmax(0,2fr) minmax(0,1fr)}#nhist .nh-g.b{grid-template-columns:repeat(2,minmax(0,1fr))}",
    "#nhist .nh-ct{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:14px}#nhist .nh-ct h3{font-size:17px;font-weight:600;letter-spacing:-.02em;margin:0;text-transform:lowercase}#nhist .nh-ct span{font-size:12px;color:var(--mut)}",
    "#nhist .nh-lg{display:flex;gap:14px;font-size:12px;color:var(--ink2);align-items:center}#nhist .nh-lg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}",
    "#nhist .nh-ch{position:relative}#nhist .nh-ch svg{display:block;width:100%;height:auto;overflow:visible}#nhist .nh-ch text{font-family:Outfit,system-ui,sans-serif;font-size:11px;fill:var(--mut);font-variant-numeric:tabular-nums}",
    "#nhist .nh-tip{position:absolute;pointer-events:none;background:var(--ink);color:var(--bg);border-radius:12px;padding:10px 12px;font-size:12px;line-height:1.5;min-width:150px;transform:translate(-50%,-100%);opacity:0;transition:opacity .12s;z-index:3;box-shadow:0 8px 24px rgba(0,0,0,.12)}",
    "#nhist .nh-tip b{display:block;font-size:12.5px;margin-bottom:2px}#nhist .nh-tip div{display:flex;justify-content:space-between;gap:14px;font-variant-numeric:tabular-nums}#nhist .nh-tip i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px}",
    "#nhist .nh-hb{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 124px 38px;gap:10px;align-items:center;padding:7px 0;font-size:13px}#nhist .nh-hb+.nh-hb{border-top:1px solid var(--line)}",
    "#nhist .nh-hb span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#nhist .nh-hb u{display:block;height:8px;border-radius:4px;background:var(--soft);text-decoration:none;overflow:hidden}#nhist .nh-hb u em{display:block;height:100%;border-radius:4px}",
    "#nhist .nh-hb b{font-weight:600;font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}#nhist .nh-hb small{font-size:11.5px;color:var(--mut);text-align:right;font-variant-numeric:tabular-nums}",
    "#nhist .nh-tp{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 0;font-size:13px}#nhist .nh-tp+.nh-tp{border-top:1px solid var(--line)}#nhist .nh-tp .r{color:var(--mut);font-size:11.5px;font-variant-numeric:tabular-nums}",
    "#nhist .nh-tp span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#nhist .nh-tp b{font-weight:600;font-variant-numeric:tabular-nums}",
    "#nhist .nh-vac{color:var(--mut);font-size:13px;padding:18px 0}",
    "#nhist .nh-tabs{display:flex;gap:4px;flex-wrap:wrap;background:var(--soft);border:1px solid var(--line);border-radius:6px;padding:4px;margin-bottom:14px;width:max-content;max-width:100%}",
    "#nhist .nh-tab{appearance:none;border:0;background:transparent;color:var(--ink2);border-radius:6px;padding:8px 14px;font:500 13px Outfit,system-ui,sans-serif;cursor:pointer}#nhist .nh-tab.on{background:var(--card);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.08)}",
    "#nhist .nh-tb{display:flex;gap:10px;align-items:center;margin-bottom:12px;flex-wrap:wrap}#nhist .nh-q{flex:1;min-width:180px;border:1px solid var(--line);background:var(--soft);color:var(--ink);border-radius:6px;padding:10px 16px;font:400 14px Outfit,system-ui,sans-serif;outline:none}#nhist .nh-q:focus{border-color:var(--sand);background:var(--card)}",
    "#nhist .nh-cnt{font-size:12.5px;color:var(--mut);font-variant-numeric:tabular-nums}",
    "#nhist .nh-t{border:1px solid var(--line);border-radius:6px;overflow:hidden}",
    "#nhist .nh-r{display:grid;align-items:center;gap:0;font-size:13px;border-top:1px solid var(--line);cursor:pointer}#nhist .nh-r:first-child{border-top:0}#nhist .nh-r:hover{background:var(--soft)}",
    "#nhist .nh-r>div{padding:11px 12px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#nhist .nh-r.op>div{white-space:pre-wrap;word-break:break-word}",
    "#nhist .nh-r .mo,#nhist .nh-r .nu{text-align:right;font-variant-numeric:tabular-nums}#nhist .nh-r .mo{font-weight:500}#nhist .nh-r .dt{font-variant-numeric:tabular-nums;color:var(--ink2)}#nhist .nh-r .ng{color:var(--bad)}",
    "#nhist .nh-r.hd{background:var(--soft);cursor:default;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);font-weight:500;position:sticky;top:0;z-index:1}#nhist .nh-r.hd>div{cursor:pointer;user-select:none}#nhist .nh-r.hd>div:hover{color:var(--ink)}",
    "#nhist .nh-r.ft{background:var(--soft);cursor:default;font-weight:600}",
    "#nhist .nh-r{align-items:start}#nhist .nh-r>div.li{white-space:normal;padding-top:9px;padding-bottom:9px}#nhist .nh-li{display:flex;gap:8px;align-items:baseline;line-height:1.35;padding:2px 0}#nhist .nh-li b{flex:none;min-width:22px;height:20px;padding:0 6px;border-radius:6px;background:var(--soft);border:1px solid var(--line);font-size:11.5px;font-weight:600;display:inline-grid;place-items:center;font-variant-numeric:tabular-nums}#nhist .nh-li span{min-width:0}",
    "#nhist .nh-st{display:inline-block;padding:3px 9px;border-radius:6px;font-size:11.5px;background:var(--soft);color:var(--ink2);border:1px solid var(--line)}#nhist .nh-st.ok{background:var(--okT);color:var(--ok);border-color:transparent}#nhist .nh-st.ro{background:var(--rosaT);color:var(--ink);border-color:transparent}#nhist .nh-st.ce{background:var(--celT);color:var(--ink);border-color:transparent}",
    "#nhist .nh-mas{display:block;margin:14px auto 0}",
    "#nhist .nh-nota{font-size:12px;color:var(--mut);margin:10px 2px 0}",
    "#nhist .nh-load{padding:80px 0;text-align:center;color:var(--mut);font-size:14px}#nhist .nh-load i{display:block;width:26px;height:26px;margin:0 auto 14px;border:2px solid var(--line);border-top-color:var(--rosa);border-radius:50%;animation:nhs 0.8s linear infinite}@keyframes nhs{to{transform:rotate(360deg)}}",
    "@media (max-width:1100px){#nhist .nh-k{grid-template-columns:repeat(3,minmax(0,1fr))}#nhist .nh-g.a{grid-template-columns:1fr}}",
    "@media (max-width:760px){#nhist .nh-w{padding:18px 14px 110px}#nhist h1{font-size:36px}#nhist .nh-top .nh-pill{padding:8px 12px}",
    "#nhist .nh-tabs{display:none}#nhist .nh-ms{display:flex;overflow-x:auto;padding-bottom:6px}#nhist .nh-m{flex:0 0 72px;min-height:48px}#nhist .nh-g.c{grid-template-columns:1fr}#nhist .nh-sel{display:flex}#nhist .nh-k{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#nhist .nh-g.b{grid-template-columns:1fr}",
    "#nhist .nh-card{padding:16px;border-radius:6px}#nhist .nh-kt{padding:14px 14px 10px}#nhist .nh-kv{font-size:21px}",
    "#nhist .nh-t{border:0;border-radius:0}#nhist .nh-r.hd{display:none!important}#nhist .nh-r{display:flex!important;flex-wrap:wrap;align-items:baseline;border:1px solid var(--line);border-radius:6px;margin-bottom:8px;padding:11px 13px;background:var(--card)}#nhist .nh-r:first-child{border-top:1px solid var(--line)}#nhist .nh-hb{grid-template-columns:minmax(0,1.4fr) minmax(0,.6fr) 108px 32px;gap:8px;font-size:12.5px}",
    "#nhist .nh-r>div{display:none;padding:0}#nhist .nh-r>.nhp1{display:block;order:1;flex:1 0 calc(100% - 130px);font-weight:500}#nhist .nh-r>.nhp3{display:block;order:2;flex:0 0 auto;max-width:130px;text-align:right;padding-left:10px}#nhist .nh-r>.nhp4{display:block;order:4;flex:1 0 100%;margin-top:6px;font-size:12.5px}#nhist .nh-r>.nhp2{display:block;order:3;flex:0 0 auto;color:var(--mut);font-size:12px;margin-top:4px;margin-right:10px}",
    "#nhist .nh-r.op>div{display:block;padding:2px 0;flex:1 0 100%;max-width:none;text-align:left;order:9}#nhist .nh-r.op>.nhp1{order:0}#nhist .nh-r.op{display:block!important}#nhist .nh-r.op>div::before{content:attr(data-l);display:block;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin-top:6px}",
    "#nhist .nh-r.ft{border-radius:6px}}"
      ,"#nhist .nh-kl{font-size:14px}#nhist .nh-kv{font-size:29px;margin:4px 0 8px}#nhist .nh-cmp{display:grid;gap:3px;font-size:13px;color:var(--mut)}#nhist .nh-cmp b{font-weight:600;color:var(--ink)}#nhist .nh-cmp .up{color:var(--ok)}#nhist .nh-cmp .dn{color:var(--bad)}",
    "#nhist .nh-g{gap:12px;margin-bottom:12px}#nhist .nh-g.a{grid-template-columns:minmax(0,1.7fr) minmax(0,1fr)}#nhist .nh-g.c{grid-template-columns:repeat(3,minmax(0,1fr))}#nhist .nh-ct h3{font-size:18px}#nhist .nh-ct span{font-size:13px}",
    "#nhist .nh-f{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid var(--line);font-size:14.5px}#nhist .nh-ct+.nh-f{border-top:0}#nhist .nh-f>span{min-width:0;overflow-wrap:anywhere}#nhist .nh-f small{display:block;color:var(--mut);font-size:13px}#nhist .nh-f>b{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}",
    "#nhist button:focus-visible,#nhist select:focus-visible,#nhist input:focus-visible{outline:2px solid var(--rosa);outline-offset:2px}",
    "#nhist .nh-do{margin:14px 0}#nhist .nh-dg{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:4px}#nhist .nh-dg div{padding:8px 4px;text-align:center;border-radius:var(--nh-dr,8px)}#nhist .nh-dg span{display:block;font-size:13px;color:var(--mut)}#nhist .nh-dg b{display:block;font-size:15px;font-weight:500;white-space:nowrap;font-variant-numeric:tabular-nums}#nhist .nh-dg .on{background:#F9DCE4}#nhist .nh-dg .on span,#nhist .nh-dg .on b{color:#8E2447}@media (max-width:1100px){#nhist .nh-dg{grid-template-columns:repeat(6,minmax(0,1fr))}}@media (max-width:760px){#nhist .nh-dg{grid-template-columns:repeat(4,minmax(0,1fr))}}",
    "@media (max-width:1100px){#nhist .nh-g.a{grid-template-columns:1fr}#nhist .nh-g.c{grid-template-columns:1fr 1fr}}@media (max-width:760px){#nhist .nh-g.c{grid-template-columns:1fr}#nhist .nh-k{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#nhist .nh-kv{font-size:20px}#nhist .nh-cmp{font-size:12.5px}#nhist .nh-kt{padding:14px}#nhist .nh-fil .nh-sel{display:none}#nhist .nh-yrs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px}#nhist .nh-yrs .nh-pill{padding:8px 2px}#nhist select,#nhist .nh-q{font-size:16px;min-height:44px}}"
  ].join("");
  function estilos(){ if (document.getElementById("nh-css")) return; var s = h("style"); s.id = "nh-css"; s.textContent = CSS; document.head.append(s); }

  /* ---------- tablas ---------- */
  function chip(t){ t = String(t || "").trim(); if (!t) return ""; var c = /enviad|entregad|finaliz|lista|pagad|abonad|complet|retirad/i.test(t) ? "ok" : /mayor/i.test(t) ? "ce" : /minor/i.test(t) ? "ro" : ""; var s = h("span", "nh-st" + (c ? " " + c : ""), t); return s; }
  function prodsTxt(r){ return r.prods.map(function(p){ return p.q + " " + p.p + (p.v ? " · " + cap(p.v) : ""); }); }
  function pedidoTxt(r){ return String(r.pedido || "").split("\n").map(function(l){ return l.replace(/^\s*\*\s*/, "").trim(); }).filter(function(l){ return l && !/^total\b/i.test(l); }); }
  function TABLAS(){ return {
    min: { nom: "Minoristas", rows: function(y, m){ return D.min.filter(function(r){ return enP(r.f, y, m); }); }, tot: "fac",
      cols: [["f","Fecha","d",.8,"nhp2"],["num","Venta","t",.8,"nhp2"],["cli","Cliente","t",1.5,"nhp1"],["_prods","Productos","l",2.6,"nhp4"],["metodo","Cobro","t",1.1],["cobro","Cobró","t",.7],["fac","Venta $","m",1,"nhp3"],["cob","Cobrado","m",1],["env","Envío","c",1]],
      get: function(r, k){ return k === "_prods" ? prodsTxt(r) : r[k]; } },
    may: { nom: "Mayoristas", rows: function(y, m){ return D.may.filter(function(r){ return enP(r.f, y, m); }); }, tot: "t",
      get: function(r, k){ return k === "_ped" ? pedidoTxt(r) : r[k]; },
      cols: [["f","Fecha","d",.8,"nhp2"],["num","Orden","t",.8],["cli","Cliente","t",1.5,"nhp1"],["_ped","Pedido","l",2.8,"nhp4"],["sena","Seña","m",.9],["saldo","Saldo","m",.9],["t","Total","m",1,"nhp3"],["estado","Estado","c",1],["canal","Canal","t",.8]] },
    env: { nom: "Envíos", rows: function(y, m){ return D.min.filter(function(r){ return enP(r.f, y, m) && (r.menv || r.guia); }); },
      cols: [["f","Compra","d",.8,"nhp2"],["num","Venta","t",.8],["cli","Cliente","t",1.4,"nhp1"],["menv","Empresa","t",.9],["tipo","Tipo","t",.8],["suc","Destino","t",1.8],["guia","Guía","t",1.1],["enviado","Enviado","d",.8],["env","Estado","c",1,"nhp3"]] },
    cli: { nom: "Clientes", rows: function(y, m){ var k = {}; D.min.filter(function(r){ return enP(r.f, y, m); }).forEach(function(r){ var id = "Minorista|" + norm(r.cli); if (!k[id]) k[id] = { cli: r.cli, tipo: "Minorista", n: 0, t: 0, pri: r.f, ult: r.f, mail: r.mail, tel: r.tel }; var c = k[id]; c.n++; c.t += r.fac; if (r.f < c.pri) c.pri = r.f; if (r.f > c.ult) c.ult = r.f; if (!c.mail) c.mail = r.mail; if (!c.tel) c.tel = r.tel; });
        D.may.filter(function(r){ return enP(r.f, y, m); }).forEach(function(r){ var id = "Mayorista|" + norm(r.cli); if (!k[id]) k[id] = { cli: r.cli, tipo: "Mayorista", n: 0, t: 0, pri: r.f, ult: r.f, mail: "", tel: "" }; var c = k[id]; c.n++; c.t += r.t; if (r.f < c.pri) c.pri = r.f; if (r.f > c.ult) c.ult = r.f; });
        return Object.keys(k).map(function(x){ return k[x]; }); }, tot: "t", orden: ["t", -1],
      cols: [["cli","Cliente","t",1.6,"nhp1"],["tipo","Tipo","c",.8,"nhp2"],["n","Compras","n",.6],["t","Total comprado","m",1,"nhp3"],["pri","Primera","d",.8],["ult","Última","d",.8],["mail","Mail","t",1.4],["tel","Teléfono","t",1]] },
    fin: { nom: "Finanzas", rows: function(y, m){ return D.fin.filter(function(r){ return enP(r.f, y, m); }); }, tot: "t",
      cols: [["f","Fecha","d",.8,"nhp2"],["cta","Cuenta","c",.6],["catL","Categoría","t",1.4],["con","Concepto","t",2.2,"nhp1"],["nota","Notas","t",1.2],["t","Monto","m",1,"nhp3"]] },
    usd: { nom: "Dólares", rows: function(y, m){ return D.usd.filter(function(r){ return enP(r.f, y, m); }); }, tot: "t", usd: 1,
      cols: [["f","Fecha","d",.8,"nhp2"],["con","Concepto","t",2.4,"nhp1"],["nota","Notas","t",1.4],["t","USD","u",.8,"nhp3"]] },
    prov: { nom: "Proveedores", rows: function(y, m){ return D.prov.filter(function(r){ return enP(r.f, y, m); }); }, tot: "t",
      cols: [["f","Fecha","d",.8,"nhp2"],["prov","Proveedor","t",1.1,"nhp1"],["det","Pedido","t",2.6],["t","Total","m",1,"nhp3"],["pag","Pagado","m",1],["falta","Falta","m",.9],["estado","Estado","c",.9]] },
    prod: { nom: "Producción", rows: function(y, m){ return D.prod.filter(function(r){ return enP(r.f, y, m); }); }, tot: "t",
      cols: [["f","Fecha","d",.8,"nhp2"],["quien","Quién","t",.9,"nhp1"],["tipo","Qué","c",.8],["det","Detalle","t",2.4],["cant","Cant.","t",.6],["extra","Estado","t",1],["t","Monto","m",1,"nhp3"]] },
    fact: { nom: "Facturación", rows: function(y, m){ return D.fact.filter(function(r){ return enP(r.f, y, m); }); }, tot: "t",
      cols: [["f","Fecha","d",.8,"nhp2"],["pv","Punto de venta","t",.8],["nro","N°","t",.7,"nhp1"],["doc","Cliente (doc.)","t",1.1],["cae","CAE","t",1.3],["obs","Obs.","t",1.4],["t","Total","m",1,"nhp3"]] },
    pro: { nom: "Productos", rows: function(y, m){ return resumen(y, m).top.map(function(x, i){ return { pos: i + 1, p: x.p, q: x.q, qn: x.qn, qm: x.qm, n: x.n }; }); }, orden: ["q", -1],
      cols: [["pos","#","n",.35,"nhp2"],["p","Producto","t",2.4,"nhp1"],["q","Unidades","n",.8,"nhp3"],["qn","Minorista","n",.8],["qm","Mayorista","n",.8],["n","Ventas","n",.7]] },
    stk: { nom: "Stock", foto: 1, rows: function(){ return D.stock.slice(); }, tot: null, orden: ["cat", 1],
      cols: [["cat","Categoría","t",1,"nhp2"],["p","Producto","t",2.6,"nhp1"],["tipo","Tipo","t",.8],["nota","Nota","t",1.4],["q","Cantidad","n",.6,"nhp3"]] }
  }; }
  var ORDEN_TABS = ["min","may","pro","env","cli","fin","usd","prov","prod","fact","stk"];

  function celda(c, v, T){
    var tp = c[2], d = h("div", tp === "m" || tp === "u" ? "mo" : tp === "n" ? "nu" : tp === "d" ? "dt" : null);
    d.setAttribute("data-l", c[1]); if (c[4]) d.classList.add(c[4]);
    if (tp === "m"){ d.textContent = v || v === 0 ? plata(v) : "—"; if (v < 0) d.classList.add("ng"); }
    else if (tp === "u"){ d.textContent = (v < 0 ? "−" : "") + "US$ " + Math.abs(v || 0).toLocaleString("es-AR"); if (v < 0) d.classList.add("ng"); }
    else if (tp === "d") d.textContent = fmtF(v);
    else if (tp === "c"){ var ch = chip(v); if (ch) d.append(ch); else d.textContent = "—"; }
    else if (tp === "l"){ d.classList.add("li"); var L = Array.isArray(v) ? v : [String(v || "")]; if (!L.length || !L.join("")) d.textContent = "—"; L.forEach(function(x){ var m = /^(\d+)\s+(.*)$/.exec(x), row = h("div", "nh-li"); if (m){ row.append(h("b", null, m[1]), h("span", null, m[2])); } else row.append(h("span", null, x)); d.append(row); }); }
    else { d.textContent = v === "" || v == null ? "—" : String(v); d.title = String(v || ""); }
    return d;
  }
  function csv(T, rows){
    var L = [T.cols.map(function(c){ return c[1]; })].concat(rows.map(function(r){ return T.cols.map(function(c){ var v = T.get ? T.get(r, c[0]) : r[c[0]]; return v == null ? "" : Array.isArray(v) ? v.join(" | ") : String(v); }); }));
    var txt = "﻿" + L.map(function(l){ return l.map(function(x){ return '"' + x.replace(/"/g, '""') + '"'; }).join(";"); }).join("\r\n");
    var a = h("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "text/csv;charset=utf-8" })); a.download = "nervo-" + norm(T.nom).replace(/ /g, "-") + "-" + V.y + (V.m ? "-" + ("0" + V.m).slice(-2) : "") + ".csv"; document.body.append(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function tabla(box){
    var TT = TABLAS(), T = TT[V.tab] || TT.min; if (!TT[V.tab]) V.tab = "min";
    var card = h("div", "nh-card"); box.append(card);
    var tabs = h("div", "nh-tabs"); ORDEN_TABS.forEach(function(k){ var b = h("button", "nh-tab" + (k === V.tab ? " on" : ""), TT[k].nom); b.type = "button"; b.onclick = function(){ V.tab = k; V.sort = null; V.q = ""; V.lim = 120; guardarV(); pintar(); }; tabs.append(b); });
    var sel = h("div", "nh-sel"); var st = h("select"); ORDEN_TABS.forEach(function(k){ var o = h("option", null, TT[k].nom); o.value = k; if (k === V.tab) o.selected = true; st.append(o); }); st.onchange = function(){ V.tab = st.value; V.sort = null; V.q = ""; V.lim = 120; guardarV(); pintar(); }; sel.append(st); sel.style.marginBottom = "12px";
    card.append(tabs, sel);
    var all = T.rows(V.y, V.m), get = T.get || function(r, k){ return r[k]; };
    var tb = h("div", "nh-tb"), q = h("input", "nh-q"); q.type = "search"; q.placeholder = "Buscar en " + T.nom.toLowerCase() + "…"; q.value = V.q;
    var cnt = h("span", "nh-cnt"), dl = h("button", "nh-pill", "Descargar"); dl.type = "button"; dl.title = "Bajar esta tabla (se abre en Excel)";
    tb.append(q, cnt, dl); card.append(tb);
    var wrap = h("div"); card.append(wrap);
    var tmpl = T.cols.map(function(c){ return c[2] === "d" ? "88px" : c[0] === "num" ? "92px" : "minmax(0," + c[3] + "fr)"; }).join(" ");
    function filas(){
      var qq = norm(V.q), rows = all;
      if (qq) rows = rows.filter(function(r){ return norm(T.cols.map(function(c){ return get(r, c[0]); }).join(" ")).indexOf(qq) >= 0; });
      var so = V.sort || T.orden || ["f", -1];
      rows = rows.slice().sort(function(a, b){ var x = get(a, so[0]), y = get(b, so[0]); if (typeof x === "number" || typeof y === "number"){ x = Number(x) || 0; y = Number(y) || 0; } else { x = String(x || ""); y = String(y || ""); } return x < y ? -so[1] : x > y ? so[1] : 0; });
      return rows;
    }
    function dibujar(){
      var rows = filas(); wrap.innerHTML = "";
      cnt.textContent = rows.length + (rows.length === 1 ? " fila" : " filas") + (T.tot ? " · " + (T.usd ? "US$ " + rows.reduce(function(a, r){ return a + (Number(get(r, T.tot)) || 0); }, 0).toLocaleString("es-AR") : plata(rows.reduce(function(a, r){ return a + (Number(get(r, T.tot)) || 0); }, 0))) : "");
      if (!rows.length){ wrap.append(h("div", "nh-vac", V.q ? "No encontré nada con esa búsqueda." : (T.nom === "Minoristas" && V.y < 2026 ? "Las ventas minoristas de " + V.y + " no están cargadas en el tablero." : "No hay nada cargado en este período."))); return; }
      var t = h("div", "nh-t"), hd = h("div", "nh-r hd"); hd.style.gridTemplateColumns = tmpl;
      var so = V.sort || T.orden || ["f", -1];
      T.cols.forEach(function(c){ var d = h("div", c[2] === "m" || c[2] === "u" || c[2] === "n" ? "mo" : null, c[1] + (so[0] === c[0] ? (so[1] < 0 ? " ↓" : " ↑") : "")); d.onclick = function(){ V.sort = [c[0], so[0] === c[0] ? -so[1] : (c[2] === "t" || c[2] === "c" ? 1 : -1)]; dibujar(); }; hd.append(d); });
      t.append(hd);
      rows.slice(0, V.lim).forEach(function(r){ var rr = h("div", "nh-r"); rr.style.gridTemplateColumns = tmpl; T.cols.forEach(function(c){ rr.append(celda(c, get(r, c[0]), T)); }); rr.onclick = function(){ rr.classList.toggle("op"); }; t.append(rr); });
      wrap.append(t);
      if (rows.length > V.lim){ var mb = h("button", "nh-pill nh-mas", "Ver " + Math.min(200, rows.length - V.lim) + " más"); mb.type = "button"; mb.onclick = function(){ V.lim += 200; dibujar(); }; wrap.append(mb); }
      if (T.foto) wrap.append(h("p", "nh-nota", "Stock: es la foto de hoy (el stock no guarda fechas)."));
      if (V.tab === "may" && rows.some(function(r){ return r.fuente === "hist"; })) wrap.append(h("p", "nh-nota", "Mayoristas de años anteriores: no tienen la seña y el saldo por separado."));
    }
    var tq = null; q.oninput = function(){ clearTimeout(tq); tq = setTimeout(function(){ V.q = q.value; V.lim = 120; dibujar(); }, 150); };
    dl.onclick = function(){ csv(T, filas()); };
    dibujar();
  }

  /* ---------- gráficos ---------- */
  function tema(){ var dk = document.documentElement.getAttribute("data-theme") === "dark" || document.body.getAttribute("data-theme") === "dark"; return dk ? { ro: "#DB6F8C", ant: "#6A5F57", ce: "#4A97DC", grid: "#3D3632", neu: "#8F857C", sel: "#342E2A" } : { ro: "#D8708C", ant: "#D3C7B4", ce: "#2C6FA6", grid: "#EDE7DF", neu: "#B9AEA2", sel: "#F3EEE7" }; }
  function topRedondo(x, y, w, hh, r){ r = Math.min(r, hh, w / 2); if (hh <= 0) return ""; return "M" + x + "," + (y + hh) + "V" + (y + r) + "Q" + x + "," + y + " " + (x + r) + "," + y + "H" + (x + w - r) + "Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + r) + "V" + (y + hh) + "Z"; }
  function paso(mx){ var raw = mx / 4, p = Math.pow(10, Math.floor(Math.log10(raw || 1))), f = raw / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
  function mesesDe(y){ var hasta = String(y) < hoyYM().slice(0, 4) ? 12 : +hoyYM().slice(5, 7) - 1; var L = []; for (var i = 1; i <= hasta; i++) L.push(i); return L; }
  /* cada mes al lado del mismo mes del año anterior */
  function barras(card, y){
    var C = tema(), hay = D.anios.indexOf(y - 1) >= 0, Ms = mesesDe(y), hoy = resumen(y, 0), L = [];
    for (var i = 1; i <= 12; i++) L.push({ m: i, a: Ms.indexOf(i) >= 0 ? resumen(y, i) : null, b: hay ? resumen(y - 1, i) : null });
    var chico = window.innerWidth < 760, W = chico ? 420 : 760, H = chico ? 240 : 270, pl = chico ? 44 : 52, pr = 6, pt = 14, pb = 28, iw = W - pl - pr, ih = H - pt - pb, base = pt + ih;
    var mx = Math.max.apply(null, L.map(function(x){ return Math.max(x.a ? x.a.tot : 0, x.b ? x.b.tot : 0); }).concat([1])), st = paso(mx), top = Math.ceil(mx / st) * st || 1;
    var box = h("div", "nh-ch"), s = sv("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Ventas por mes de " + y + (hay ? " comparadas con " + (y - 1) : "") }); box.append(s);
    for (var v = 0; v <= top + 1; v += st){ var yy = base - v / top * ih; s.append(sv("line", { x1: pl, x2: W - pr, y1: yy, y2: yy, stroke: C.grid, "stroke-width": 1 })); var tx = sv("text", { x: pl - 10, y: yy + 4, "text-anchor": "end" }); tx.textContent = v ? corta(v) : "0"; s.append(tx); }
    var sw = iw / 12, bw = Math.min(20, sw * 0.36), tip = h("div", "nh-tip"); box.append(tip);
    L.forEach(function(x, i){
      var cx = pl + i * sw + sw / 2, ha = x.a ? x.a.tot / top * ih : 0, hb = x.b ? x.b.tot / top * ih : 0;
      if (V.m === x.m) s.insertBefore(sv("rect", { x: pl + i * sw + 2, y: pt - 6, width: sw - 4, height: ih + 6, rx: 4, fill: C.sel }), s.firstChild);
      if (hb > 0) s.append(sv("path", { d: topRedondo(hay ? cx - bw - 1 : cx, base - hb, bw, hb, 2), fill: C.ant }));
      if (ha > 0) s.append(sv("path", { d: topRedondo(hay ? cx + 1 : cx - bw / 2, base - ha, bw, ha, 2), fill: C.ro }));
      var lb = sv("text", { x: cx, y: H - 8, "text-anchor": "middle" }); lb.textContent = MES[x.m - 1]; if (V.m === x.m) lb.setAttribute("style", "fill:var(--ink);font-weight:600"); s.append(lb);
      var ok = x.a && x.a.tot > 0, hit = sv("rect", { x: pl + i * sw, y: pt, width: sw, height: ih, fill: "transparent", style: ok ? "cursor:pointer" : "" }); s.append(hit);
      hit.addEventListener("mouseenter", function(){ var bb = s.getBoundingClientRect(), k = bb.width / W; tip.innerHTML = ""; tip.append(h("b", null, cap(MESL[x.m - 1])));
        [[String(y), x.a ? plata(x.a.tot) : "Todavía no cerró", C.ro]].concat(x.b ? [[String(y - 1), plata(x.b.tot), C.ant]] : []).concat(ok ? [["Minorista", plata(x.a.fac), null], ["Mayorista", plata(x.a.mayT), null]] : []).forEach(function(z){ var d = h("div"), a = h("span"); if (z[2]){ var ii = h("i"); ii.style.background = z[2]; a.append(ii); } a.append(document.createTextNode(z[0])); d.append(a, h("span", null, z[1])); tip.append(d); });
        tip.style.left = Math.min(Math.max(cx * k, 90), bb.width - 90) + "px"; tip.style.top = Math.max((base - Math.max(ha, hb)) * k - 8, 90) + "px"; tip.style.opacity = "1"; });
      hit.addEventListener("mouseleave", function(){ tip.style.opacity = "0"; });
      if (ok) hit.addEventListener("click", function(){ V.m = V.m === x.m ? 0 : x.m; V.lim = 120; guardarV(); pintar(); });
    });
    card.append(box);
  }
  function pct(a, t){ var p = a / t * 100; return p > 0 && p < 1 ? "menos de 1%" : Math.round(p) + "%"; }
  function fila(n, v, chico){ var r = h("div", "nh-f"), a = h("span", null, n); if (chico) a.append(h("small", null, chico)); r.append(a, h("b", null, v)); return r; }

  /* ---------- pantalla ---------- */
  function guardarV(){ try { localStorage.setItem("nv-hist", JSON.stringify({ tab: V.tab })); } catch(e){} }
  function panel(){ var p = document.getElementById("nhist"); if (!p){ p = h("div"); p.id = "nhist"; var w = document.querySelector("body > .wrap"); if (w && w.parentNode) w.parentNode.insertBefore(p, w.nextSibling); else document.body.append(p); } return p; }
  function lado(){ var p = panel(), nav = document.querySelector("nav.tabs"); if (!nav) return; p.style.marginLeft = "0"; var r = nav.getBoundingClientRect(); var vertical = r.height > r.width * 1.5 && r.left < 4; if (!vertical) return; var x = p.getBoundingClientRect().left; p.style.marginLeft = Math.max(0, Math.round(r.right - x)) + "px"; }
  function pintar(){
    if (!document.body.classList.contains("nh-on")) return;
    var p = panel(); lado(); p.innerHTML = ""; var W = h("div", "nh-w"); p.append(W);
    var top = h("div", "nh-top"), tl = h("div"); tl.append(h("p", "nh-eb", "Resultados · meses cerrados")); var t1 = h("h1"); t1.append(document.createTextNode("historial"), h("i", null, ".")); tl.append(t1);
    var rf = h("button", "nh-pill", "↻ Actualizar"); rf.type = "button"; rf.onclick = function(){ D = null; cargar(); };
    top.append(tl, rf); W.append(top);
    if (!D){ var ld = h("div", "nh-load"); if (ERR){ ld.textContent = "No pude traer los datos: " + ERR; var rt = h("button", "nh-pill", "Probar de nuevo"); rt.type = "button"; rt.style.marginTop = "14px"; rt.onclick = cargar; ld.append(h("br"), rt); } else { ld.append(h("i")); ld.append(document.createTextNode("Juntando todo el historial…")); } W.append(ld); if (!CARGANDO && !ERR) cargar(); return; }
    if (!D.anios.length){ W.append(h("div", "nh-load", "Todavía no hay meses cerrados para mostrar.")); return; }
    var y = V.y, Ms = mesesDe(y);
    if (V.m && Ms.indexOf(V.m) < 0) V.m = 0;
    /* filtros */
    var fil = h("div", "nh-fil"), yrs = h("div", "nh-yrs");
    D.anios.forEach(function(a){ var b = h("button", "nh-pill" + (a === y ? " on" : ""), String(a)); b.type = "button"; b.onclick = function(){ V.y = a; V.m = 0; V.lim = 120; pintar(); }; yrs.append(b); });
    var ms = h("div", "nh-ms"), RA = resumen(y, 0);
    var all = h("button", "nh-m" + (!V.m ? " on" : "")); all.type = "button"; all.append(h("b", null, "Año"), h("small", null, corta(RA.tot))); all.onclick = function(){ V.m = 0; V.lim = 120; pintar(); }; ms.append(all);
    var RM = {}; for (var i = 1; i <= 12; i++){ (function(m){ var ok = Ms.indexOf(m) >= 0, r = ok ? resumen(y, m) : null; RM[m] = r; var b = h("button", "nh-m" + (V.m === m ? " on" : "")); b.type = "button"; b.disabled = !ok || (!r.tot && !r.fi.length); b.append(h("b", null, MES[m - 1]), h("small", null, ok ? (r.tot ? corta(r.tot) : "—") : "")); b.onclick = function(){ V.m = m; V.lim = 120; pintar(); }; ms.append(b); })(i); }
    var sel = h("div", "nh-sel"), sy = h("select"), sm = h("select");
    D.anios.forEach(function(a){ var o = h("option", null, String(a)); o.value = a; if (a === y) o.selected = true; sy.append(o); });
    var o0 = h("option", null, "Todo el año · " + corta(RA.tot)); o0.value = 0; sm.append(o0);
    Ms.forEach(function(m){ var r = RM[m]; var o = h("option", null, cap(MESL[m - 1]) + (r && r.tot ? " · " + corta(r.tot) : "")); o.value = m; if (V.m === m) o.selected = true; sm.append(o); });
    sy.onchange = function(){ V.y = +sy.value; V.m = 0; pintar(); }; sm.onchange = function(){ V.m = +sm.value; pintar(); };
    sel.append(sy, sm); fil.append(yrs, ms, sel); W.append(fil);
    var DO = window.__nvDolar; if (DO) DO.traer(pintar);
    if (!V.m && window.__nvResumen){ var TJ = window.__nvResumen.tarjeta(y); if (TJ) W.append(TJ); }
    /* números */
    var R = V.m ? RM[V.m] : RA, CO = [];
    if (V.m){
      var ya = V.m === 1 ? y - 1 : y, ma = V.m === 1 ? 12 : V.m - 1;
      CO.push({ n: MESL[ma - 1] + (ya !== y ? " de " + ya : ""), r: resumen(ya, ma) });
      CO.push({ n: MESL[V.m - 1] + " de " + (y - 1), r: resumen(y - 1, V.m) });
    } else {
      /* un año se compara contra los mismos meses del anterior, y solo si el anterior está completo desde el principio */
      var ult = Ms[Ms.length - 1], entero = ult === 12; CO.push({ n: entero ? String(y - 1) : "enero a " + MESL[ult - 1] + " de " + (y - 1), r: resumen(y - 1, 1).ventas ? resumen(y - 1, 0, entero ? 0 : ult) : null });
    }
    CO = CO.filter(function(c){ return c.r; });
    /* lo mismo en dólares: cada mes con su dólar oficial promedio */
    var enD = function(k){ var u = DO && R[k] ? DO.usd(resumen, y, V.m, k, Ms[Ms.length - 1]) : null; return u == null ? [] : [h("b", null, DO.fmt(u))]; };
    /* k: qué se compara · malo: subir no es bueno */
    var comp = function(k, malo){ return CO.map(function(c){ var p = c.r[k], a = R[k]; if (!p || (k === "gas" ? !c.r.fi.length : !c.r.ventas)) return null; var d = Math.round((a - p) / Math.abs(p) * 100), x = h("span"); if (d > 300){ x.textContent = c.n.charAt(0).toUpperCase() + c.n.slice(1) + ": " + (p > 9999 ? plata(p) : p); return x; } x.append(h("b", d === 0 || malo ? null : d > 0 ? "up" : "dn", d === 0 ? "Igual" : (d > 0 ? "▲ " : "▼ ") + Math.abs(d) + "%"), document.createTextNode((d === 0 ? " que " : " contra ") + c.n)); return x; }).filter(Boolean); };
    var txt = function(t){ return h("span", null, t); };
    var masG = Object.keys(R.grp).sort(function(a, b){ return R.grp[b] - R.grp[a]; })[0];
    var K = [
      ["Vendido", plata(R.tot), enD("tot").concat(comp("tot")).concat(R.tot ? [txt("Minorista " + corta(R.fac) + " · mayorista " + corta(R.mayT))] : [])],
      ["Gastos", plata(R.gas), enD("gas").concat(comp("gas", 1)).concat(masG && R.gas > 0 ? [txt("Lo que más pesa: " + masG.toLowerCase() + ", " + Math.round(R.grp[masG] / R.gas * 100) + "%")] : [])],
      ["Resultado", plata(R.res), (R.fi.length ? enD("res") : []).concat(CO.filter(function(c){ return c.r.ventas && c.r.fi.length; }).map(function(c){ return txt(c.n.charAt(0).toUpperCase() + c.n.slice(1) + ": " + plata(c.r.res)); }).concat([txt("Con sueldos y comisiones ya restados")]))],
      ["Ventas", R.ventas.toLocaleString("es-AR"), comp("ventas").concat([txt(R.mi.length + " minoristas · " + R.ma.length + " mayoristas")])],
      ["Ticket minorista", R.ticket ? plata(R.ticket) : "—", comp("ticket").concat(R.unidades ? [txt(R.unidades.toLocaleString("es-AR") + " unidades vendidas")] : [])],
      ["Clientes", R.clientes.toLocaleString("es-AR"), comp("clientes").concat(R.nuevos == null ? [] : y === D.anios[0] ? [txt("El registro empieza este año")] : [txt(R.nuevos.toLocaleString("es-AR") + (R.nuevos === 1 ? " nuevo · " : " nuevos · ") + R.vuelven + (R.vuelven === 1 ? " ya había comprado" : " ya habían comprado"))])]
    ];
    var kp = h("div", "nh-k");
    K.forEach(function(k){ var c = h("div", "nh-card nh-kt"), cm = h("div", "nh-cmp"); k[2].forEach(function(x){ cm.append(x); }); c.append(h("div", "nh-kl", k[0]), h("div", "nh-kv", k[1]), cm); kp.append(c); });
    W.append(kp);
    if (DO && DO.mes(y, 1)){
      var cd = h("div", "nh-card nh-do"), c0 = h("div", "nh-ct"), gd = h("div", "nh-dg"); c0.append(h("h3", null, "dólar oficial promedio"), h("span", null, "Banco Central")); cd.append(c0, gd);
      for (var q = 1; q <= 12; q++){ var dv = DO.mes(y, q), dc = h("div", V.m === q ? "on" : ""); dc.append(h("span", null, MES[q - 1]), h("b", null, dv ? plata(dv) : "—")); gd.append(dc); }
      W.append(cd);
    }
    /* gráfico + lo más vendido */
    var g1 = h("div", "nh-g a"), cb = h("div", "nh-card"), ct = h("div", "nh-ct"), C = tema();
    var lg = h("div", "nh-lg"); (D.anios.indexOf(y - 1) >= 0 ? [[String(y), C.ro], [String(y - 1), C.ant]] : [[String(y), C.ro]]).forEach(function(z){ var s = h("span"), ii = h("i"); ii.style.background = z[1]; s.append(ii, document.createTextNode(z[0])); lg.append(s); });
    var tt = h("div"); tt.append(h("h3", null, D.anios.indexOf(y - 1) >= 0 ? y + " contra " + (y - 1) : "ventas por mes"), h("span", null, "Tocá un mes para ver su detalle")); ct.append(tt, lg); cb.append(ct); barras(cb, y); g1.append(cb);
    var ctop = h("div", "nh-card"), ct2 = h("div", "nh-ct"); ct2.append(h("h3", null, "lo más vendido"), h("span", null, "unidades")); ctop.append(ct2);
    if (!R.top.length) ctop.append(h("div", "nh-vac", "Sin productos cargados en este período."));
    R.top.slice(0, 7).forEach(function(x, i){ var r = h("div", "nh-tp"), nm = h("span", null, cap(x.p)); nm.title = x.p; nm.title = x.p + (x.qm ? " · " + (x.q - x.qm) + " minorista, " + x.qm + " mayorista" : ""); r.append(h("span", "r", String(i + 1).padStart(2, "0")), nm, h("b", null, x.q + " u.")); ctop.append(r); });
    if (R.top.length > 7){ var vt = h("button", "nh-pill", "Ver los " + R.top.length + " productos"); vt.type = "button"; vt.style.marginTop = "12px"; vt.onclick = function(){ V.tab = "pro"; V.sort = null; V.q = ""; V.lim = 120; guardarV(); pintar(); var t = document.querySelector("#nhist .nh-tabs") || document.querySelector("#nhist .nh-sel select"); var c = t && t.closest(".nh-card"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); }; ctop.append(vt); }
    g1.append(ctop); W.append(g1);
    /* gastos + cobros */
    var g2 = h("div", "nh-g c"), cg = h("div", "nh-card"), c3 = h("div", "nh-ct"); c3.append(h("h3", null, "en qué se fue la plata"), h("span", null, plata(R.gas))); cg.append(c3);
    var UL = CO.length ? CO[CO.length - 1] : null; if (UL && !UL.r.fi.length) UL = null;
    var GR = Object.keys(R.grp).filter(function(k){ return Math.round(R.grp[k]) > 0; }).sort(function(a, b){ return R.grp[b] - R.grp[a]; });
    GR.forEach(function(k){ var d = UL && UL.r.grp[k] > 0 ? Math.round((R.grp[k] - UL.r.grp[k]) / UL.r.grp[k] * 100) : null; cg.append(fila(k, plata(R.grp[k]), pct(R.grp[k], R.gas) + " del gasto" + (d == null ? "" : d > 300 ? " · " + (y - 1) + ": " + plata(UL.r.grp[k]) : " · " + (d === 0 ? "igual que " : (d > 0 ? "▲ " : "▼ ") + Math.abs(d) + "% contra ") + (y - 1)))); });
    if (UL && GR.length) cg.append(h("p", "nh-nota", "Comparado con " + UL.n + ".")); if (!GR.length) cg.append(h("div", "nh-vac", "Nada cargado en este período."));
    var cv = h("div", "nh-card"), c5 = h("div", "nh-ct"), VI = Object.keys(R.via).sort(function(a, b){ return R.via[b].t - R.via[a].t; }); c5.append(h("h3", null, "por dónde vendimos"), h("span", null, "minorista")); cv.append(c5);
    VI.forEach(function(k){ var x = R.via[k]; cv.append(fila(k, plata(x.t), x.n + (x.n === 1 ? " venta" : " ventas") + (R.fac ? " · " + pct(x.t, R.fac) : ""))); });
    if (!VI.length) cv.append(h("div", "nh-vac", "Sin ventas minoristas en este período."));
    var cc = h("div", "nh-card"), c4 = h("div", "nh-ct"), CB = Object.keys(R.cobros).filter(function(k){ return R.cobros[k] > 0; }).sort(function(a, b){ return R.cobros[b] - R.cobros[a]; }); c4.append(h("h3", null, "cómo pagaron"), h("span", null, "minorista")); cc.append(c4);
    CB.slice(0, 7).forEach(function(k){ cc.append(fila(cap(k), plata(R.cobros[k]), R.fac ? pct(R.cobros[k], R.fac) : "")); });
    if (!CB.length) cc.append(h("div", "nh-vac", "Sin ventas minoristas en este período."));
    g2.append(cg, cv, cc); W.append(g2);
    var on = ms.querySelector(".nh-m.on"); if (on && ms.scrollWidth > ms.clientWidth) ms.scrollLeft = Math.max(0, on.offsetLeft - ms.offsetLeft - (ms.clientWidth - on.offsetWidth) / 2);
    /* tablas completas */
    var tw = h("div"); tw.style.marginTop = "6px"; var tt2 = h("div", "nh-ct"); tt2.style.margin = "26px 4px 12px"; tt2.append(h("h3", null, "todo " + (V.m ? MESL[V.m - 1] + " " + y : "el " + y)), h("span", null, "Tocá una fila para verla completa")); W.append(tt2, tw);
    tabla(tw);
  }

  /* ---------- menú y abrir / cerrar ---------- */
  var ICO = '<svg viewBox="0 0 24 24"><path d="M3.5 20.5h17"/><path d="M6.5 17v-4M11 17V9.5M15.5 17v-6M20 17V7"/><path d="M5.5 9.5l5-4.5 4 3 5-4.5"/></svg>';
  var PREV = null;
  function marcar(on){
    var b = document.getElementById("tab-hist"); if (!b) return;
    if (on){ PREV = document.querySelector('nav.tabs .tab[aria-selected="true"]:not(#tab-hist)'); if (PREV) PREV.setAttribute("aria-selected", "false"); b.setAttribute("aria-selected", "true"); }
    else { b.setAttribute("aria-selected", "false"); if (PREV && !document.querySelector('nav.tabs .tab[aria-selected="true"]')) PREV.setAttribute("aria-selected", "true"); PREV = null; }
  }
  function fab(on){ var f = document.getElementById("fab"); if (!f) return; if (on) f.style.setProperty("display", "none", "important"); else f.style.removeProperty("display"); }
  function abrir(){ estilos(); panel(); document.body.classList.add("nh-on"); fab(true); marcar(true); pintar(); window.scrollTo(0, 0); }
  function cerrar(){ if (!document.body.classList.contains("nh-on")) return; document.body.classList.remove("nh-on"); fab(false); marcar(false); }
  function menu(){
    var nav = document.querySelector("nav.tabs"); if (!nav || document.getElementById("tab-hist")) return;
    var ref = document.getElementById("tab-fact") || document.getElementById("tab-mov"); if (!ref || ref.parentNode !== nav) return;
    var sec = h("div", "navsec", "Resultados"), b = h("button", "tab desk"); b.id = "tab-hist"; b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", "false"); b.title = "Historial y resultados";
    b.innerHTML = '<span class="ic" aria-hidden="true">' + ICO + '</span><span class="lb">Historial</span>';
    b.addEventListener("click", function(){ abrir(); });
    nav.insertBefore(sec, ref.nextSibling); nav.insertBefore(b, sec.nextSibling);
    if (!nav.__nhCap){ nav.__nhCap = 1; nav.addEventListener("click", function(e){ var t = e.target.closest && e.target.closest(".tab"); if (!t || t.id === "tab-hist" || t.id === "tab-mas") return; cerrar(); }, true); }
  }
  setInterval(menu, 1500); menu();
  window.addEventListener("resize", function(){ if (document.body.classList.contains("nh-on")) lado(); });
  try { new ResizeObserver(function(){ if (document.body.classList.contains("nh-on")) lado(); }).observe(document.querySelector("nav.tabs")); } catch(e){}
  window.__nvHist = { _conMes: function(y, m, h){ CONMES = true; try { return resumen(y, m, h); } finally { CONMES = false; } }, archivo: function(){ return traerTodo().then(function(b){ var o = { min: [], may: [] }; (b.h_pack || []).forEach(function(p){ if (o[p.tipo]) o[p.tipo] = o[p.tipo].concat(p.rows || []); }); return o; }); }, abrir: abrir, cerrar: cerrar, recargar: function(){ D = null; cargar(); }, _datos: function(){ return D; }, _resumen: function(y, m, h){ return D ? resumen(y, m, h) : null; } };
})();
