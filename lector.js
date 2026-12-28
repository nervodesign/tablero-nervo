/* Lector de #movimientos SIN IA: lee el texto con reglas, los comprobantes con OCR (en el navegador)
   y los PDF de presupuesto con pdf.js. La categoría la aprende del historial de Finanzas. */
(function(root){
  var CATS = null;
  function sinTildes(s){ return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function norm(s){ return sinTildes(s).toUpperCase().replace(/[^A-Z0-9 ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function numAR(s){
    s = String(s || "").replace(/\s/g, "");
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^\d+,\d{1,2}$/.test(s)) s = s.replace(",", ".");
    else if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
    var n = Number(s); return isFinite(n) ? n : 0;
  }
  function quien(s){
    s = norm(s);
    if (/\bEUGENIA\b|\bEUGE\b/.test(s)) return "euge";
    if (/\bPAULA\b|\bPAU\b|\bPALI\b/.test(s)) return "pau";
    return "";
  }

  /* ---------- 1. el texto del mensaje ---------- */
  var TIPOS_RE = [
    ["mayorista", /^\s*(venta\s+)?mayorista\b/i],
    ["sena", /^\s*se[ñn]a\b/i],
    ["venta", /^\s*(venta|vendi|vendimos)\b/i],
    ["sueldo", /^\s*sueldo\b/i],
    ["envio", /^\s*(env[ií]o|v[ií]a\s*cargo|andreani|correo|oca)\b/i],
    ["pago", /^\s*(pago|pagu[eé]|pagamos|pag[oó]|compra|compr[eé])(?![a-záéíóúñ])/i]
  ];
  function leerTexto(t, lista){
    var r = { falta: [] }, s = String(t || "").trim(); if (!s) return r;
    var np = numPre(s, lista); if (np){ r.presupuesto = np; s = s.replace(RX_PRE.test(s) ? RX_PRE : /\d{4,6}/, "presupuesto"); }
    /* "Euge pagó…", "Pau cobró…": quién va primero, la acción después */
    var pre = s.match(/^\s*(euge|eugenia|pau|paula|pali)\s+(?=(pag|cobr|compr|vend|transf|deposit|gast|abon|sueld))/i);
    if (pre){ r.por = quien(pre[1]); s = s.slice(pre[0].length); }
    for (var i = 0; i < TIPOS_RE.length; i++) if (TIPOS_RE[i][1].test(s)){ r.tipo = TIPOS_RE[i][0]; break; }
    if (!r.tipo && /v[ií]a\s*cargo|andreani|etiqueta/i.test(s)) r.tipo = "envio";
    var por = s.match(/\b(?:por|pag[oó]|cobr[oó]|entr[oó]\s+a|a\s+cuenta\s+de)\s+(euge|eugenia|pau|paula|pali)\b/i);
    if (por) r.por = quien(por[1]);
    if (np && !r.por){ por = s.match(/\btransf\w*\s+(?:a\s+)?(euge|eugenia|pau|paula|pali)\b/i); if (por) r.por = quien(por[1]); }
    var sn = s.replace(/#\s*\d{2,6}\b/g, " "); /* "#1611" es un número de venta, no plata */
    var m = sn.match(/\$\s*([\d.,]+)/) || (np ? sn = sn.split(/\n/)[0].replace(/\b(?:whats\w*|web)\s*\d+/i, " ") : sn).match(/\b(\d{1,3}(?:\.\d{3})+(?:,\d+)?)\b/) || sn.match(/\b(\d{4,9})\b/);
    if (m) r.monto = numAR(m[1]);
    if (/efectivo|eftvo/i.test(s)) r.medio = "efectivo"; else if (/tarjeta|cr[eé]dito|d[eé]bito/i.test(s)) r.medio = "tarjeta";
    else if (/transf/i.test(s)) r.medio = "transferencia"; else if (/mercado\s*pago|\bmp\b/i.test(s)) r.medio = "mercado pago";
    if (/no\s+factur/i.test(s)) r.factura = "no"; else if (/factur/i.test(s)) r.factura = "si";
    var pres = s.match(/presupuesto\s*(?:n[°º.]?|#)?\s*(\d+)|#\s*(\d{2,6})\b/i); if (pres && !r.presupuesto) r.presupuesto = pres[1] || pres[2];
    /* contraparte: lo que queda en la primera línea sin la palabra clave, el monto y el "por X" */
    /* "por lámparas" = el concepto (si no es "por Euge/Pau") */
    var porC = s.split(/\n/)[0].match(/\bpor\s+(?!(?:euge|eugenia|pau|paula|pali)\b)([a-záéíóúñü][a-záéíóúñü\s]*?)\s*(?=$|,|\.|\d|\$|\b(?:en\s+)?(?:efectivo|transf\w*|tarjeta|mercado\s*pago|mp)\b)/i);
    if (porC && porC[1].trim()) r.concepto = porC[1].trim().charAt(0).toUpperCase() + porC[1].trim().slice(1);
    var l1 = s.split(/\n/)[0]
      .replace(/^\s*(venta\s+mayorista|venta|mayorista|se[ñn]a|sueldo|pag[oó]|pagu[eé]|pagamos|compra|compr[eé]|env[ií]o)(?![a-záéíóúñ])/i, "")
      .replace(/\$\s*[\d.,]+/g, "").replace(/\b\d{4,9}\b/g, "").replace(/\bpor\s+(?!(?:euge|eugenia|pau|paula|pali)\b).*$/i, "").replace(/\b\d{1,3}(?:\.\d{3})+(?:,\d+)?\b/g, "")
      .replace(/\b(?:por|pag[oó]|cobr[oó])\s+(euge|eugenia|pau|paula|pali)\b/ig, "")
      .replace(/[()\-–:,.]+/g, " ")
      .split(/\s+/).filter(function(w){ return w && !/^(de|a|al|la|el|en|efectivo|transferencia|transf|tarjeta|no|facturado|facturada|facturar)$/i.test(w); }).join(" ").trim();
    if (r.tipo === "envio" && !l1) l1 = (s.match(/v[ií]a\s*cargo|andreani|correo|oca/i) || [""])[0];
    if (r.tipo !== "sueldo") l1 = l1.replace(/\b(euge|eugenia|pau|paula|pali)\b/ig, " ").replace(/\s+/g, " ").trim();
    if (l1) r.contraparte = l1.split(" ").map(function(w){ return w.charAt(0).toUpperCase() + w.slice(1); }).join(" ");
    r.datos = s.split(/\n/).slice(1).join("\n").trim();
    if (r.tipo === "mayorista" && !r.presupuesto) ponerMay(r, s);
    return r;
  }

  /* ---------- 1b. venta mayorista escrita de corrido: "venta mayorista MCJR 4 mini firenze invertidas total $480.000 seña $200.000 Pau" ---------- */
  function leerMay(t){
    var s = String(t || "").replace(/^\s*\/\s*mayorista\b/i, " ").replace(/^\s*(?:nueva\s+)?(?:venta\s+)?(?:a\s+|al\s+)?mayorista\b\s*[:\-–]?/i, " ").replace(/^\s*venta\b\s*[:\-–]?/i, " ");
    var o = { cliente: "", pedido: "", total: 0, sena: 0, cobra: "", facturas: "" };
    s = s.replace(/^\s*\/\s*(?:nueva\s+)?(?:venta\s+)?(?:mayorista\b)?/i, " ").replace(/^\s*nueva\s+venta\b/i, " ").replace(/\s+(?:a|para)\s+([^\n\d$]{2,60}?)\s+(?:cliente\s+)?mayorista\b[ .]*/i, function(z, n){ o.cliente = n.trim(); return "\n"; });
    var N = "\\$?\\s*(\\d[\\d.,]*)(\\s*mil\\b)?";
    function plata(a, b){ return (numAR(a) || 0) * (b ? 1000 : 1); }
    s = s.replace(/\b(?:no\s+(?:lleva\s+)?factura(?:da|do|r)?|sin\s+factura)(?![a-z])/ig, function(){ o.facturas = "no"; return "\n"; }).replace(/\b(?:con\s+|lleva\s+)?factura(?:da|do|r)?(?![a-z])/ig, function(){ if (!o.facturas) o.facturas = "si"; return "\n"; });
    s = s.replace(new RegExp("(?:^|\\b)(?:dej[oó]\\s+)?se[ñn]a(?:\\s+de)?\\s*:?\\s*(?:a\\s+)?(euge|eugenia|pau|paula|pali)?\\s*" + N + "(?:\\s*(?:a|por)?\\s*(euge|eugenia|pau|paula|pali)\\b)?", "ig"), function(z, q1, n, mil, q2){ o.sena = plata(n, mil); o.cobra = quien(q1 || q2); return "\n"; });
    s = s.replace(new RegExp("\\btotal(?:\\s+de)?\\s*:?\\s*" + N, "ig"), function(z, n, mil){ o.total = plata(n, mil); return "\n"; });
    s = s.replace(/\$\s*(\d[\d.,]*)(\s*mil\b)?/ig, function(z, n, mil){ if (!o.total) o.total = plata(n, mil); return "\n"; }).replace(/\b\d{1,3}(?:\.\d{3})+\b/g, function(n){ if (!o.total) o.total = plata(n); return "\n"; });
    /* cada producto arranca con su cantidad. "35 cm", "65x40" o "Liguria 02" son parte del nombre */
    var Q = /(^|[\s,;+])(?:y\s+|e\s+)?(?=[1-9]\d{0,2}\s*(?:x\s+|u\.?\s+|unid\w*\.?\s+)?(?!(?:cm|mm|mts?|metros?|w|watts?|luces|x|y|de|cuotas?|d[ií]as?)\b)[a-záéíóúñ]{3,})/ig;
    var L = s.replace(Q, "$1\n").split(/\n/).map(function(x){ return x.replace(/^\s*[•·\-*–,;+:]+\s*/, "").replace(/[\s,;+:.]+(?:y|e)?\s*$/i, "").replace(/\s+/g, " ").trim(); }).filter(Boolean), P = [];
    L.forEach(function(x){
      var c = x.match(/^(?:cliente|nombre|mayorista)\s*:\s*(.+)$/i); if (c){ o.cliente = c[1]; return; }
      x = x.replace(/^(?:pedido|productos?)\s*:?\s*/i, ""); if (!x) return;
      if (!o.cliente && !/^\d/.test(x)){ o.cliente = x; return; }
      P.push(x.replace(/^(\d{1,3})\s*(?:x|u\.?|unid\w*\.?)?\s+(.)/i, function(z, n, l){ return n + " " + l.toUpperCase(); }));
    });
    o.cliente = o.cliente.replace(/^(?:de|para|a)\s+/i, "").replace(/\s+mayorista$/i, "").trim();
    if (o.cliente && o.cliente === o.cliente.toLowerCase()) o.cliente = o.cliente.split(" ").map(function(w){ return !/[aeiouáéíóú]/.test(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1); }).join(" ");
    /* si ya es clienta, con el nombre que tiene en Mayoristas */
    try { var k = norm(o.cliente), S = root.__nv.S, ya = ((S.bzData || {}).may || []).concat(S.mayclientes || []).map(function(x){ return String(x.cliente || x.nombre || "").trim(); }).filter(function(x){ return x && norm(x) === k; })[0]; if (ya) o.cliente = ya; } catch(e){}
    o.pedido = P.join("\n"); return o;
  }

  /* ---------- 2. el texto de un comprobante (sale del OCR) ---------- */
  function lineaTras(lines, re){
    for (var i = 0; i < lines.length; i++){
      var m = lines[i].match(re); if (!m) continue;
      var resto = lines[i].slice(m.index + m[0].length).trim();
      if (resto.length > 2) return resto;
      for (var j = i + 1; j < Math.min(lines.length, i + 3); j++) if (lines[j].trim().length > 2) return lines[j].trim();
    }
    return "";
  }
  function leerComprobante(txt){
    var r = {}, T = String(txt || ""), lines = T.split(/\r?\n/).map(function(x){ return x.trim(); }).filter(Boolean);
    if (/transferencia\s+enviada|d[eé]bito|pagaste|enviaste|pago\s+realizado|compra/i.test(T)) r.signo = "egreso";
    else if (/transferencia\s+recibida|recibiste|cr[eé]dito|acreditad|te\s+(pag|transfiri)/i.test(T)) r.signo = "ingreso";
    var montos = []; (T.match(/[-−]?\s*\$\s*[\d.,]+/g) || []).forEach(function(x){ var n = numAR(x.replace(/[-−$\s]/g, "")); if (n >= 100) montos.push(n); });
    var imp = T.match(/(?:importe|monto|total)\s*:?\s*\n?\s*[-−]?\s*\$?\s*([\d.,]+)/i);
    r.monto = imp ? numAR(imp[1]) : (montos[0] || 0);
    var f = T.match(/\b(\d{1,2})[\/.-](\d{1,2})[\/.-](20\d{2})\b/); if (f) r.fecha = f[3] + "-" + ("0" + f[2]).slice(-2) + "-" + ("0" + f[1]).slice(-2);
    var de = lineaTras(lines, /^de\s*:?/i), para = lineaTras(lines, /^para\s*:?/i);
    var contra = lineaTras(lines, /nombre\s+contraparte|titular|destinatario|beneficiario/i);
    r.de = de; r.para = para;
    var origen = quien(de), destino = quien(para);
    if (r.signo === "egreso"){ r.cuenta = origen; r.contraparte = contra || (destino ? "" : para); }
    else if (r.signo === "ingreso"){ r.cuenta = destino; r.contraparte = contra || (origen ? "" : de); }
    else { r.cuenta = origen || destino; r.contraparte = contra || ""; }
    if (r.contraparte) r.contraparte = r.contraparte.replace(/\s+(cuit|cuil|cvu|cbu).*$/i, "").trim();
    return r;
  }

  /* ---------- 3. PDF de presupuesto ---------- */
  function leerPresupuestoTexto(txt, lista){
    var T = String(txt || ""), r = {};
    var n = T.match(/presupuesto\s*(?:n[°º.]?|#|nro\.?)?\s*(\d{1,6})/i) || T.match(/\bN[°º]\s*(\d{1,6})/);
    if (n) r.presupuesto = n[1];
    var p = (lista || []).find(function(x){ return r.presupuesto && String(x.num).replace(/\D/g, "") === r.presupuesto; });
    if (p){ r.contraparte = J(p.cliente, {}).nombre || (typeof p.cliente === "string" && !/^\s*\{/.test(p.cliente) ? p.cliente : ""); r.monto = Number(p.total) || 0; r.tipo = /may/i.test(p.tipo || "") ? "mayorista" : (r.tipo || "mayorista"); }
    else {
      var t = T.match(/total\s*:?\s*\$?\s*([\d.,]+)/i); if (t) r.monto = numAR(t[1]);
    }
    return r;
  }

  /* ---------- 3b. presupuestos por número: buscar el guardado y armar la venta para revisar ---------- */
  var RX_PRE = /\b(?:p(?:re|er)[a-z]{0,4}p[a-z]{0,3}sto|presu|ppto)s?\b\s*(?:(?:minorista|mayorista)\s*)?(?:n[°º.]?|nro\.?|n[uú]mero)?\s*[:#]?\s*(\d{3,6})(?![\d]|[.,]\d)/i, RX_SOLO = /^\s*#?\s*(\d{4,6})\s*(?:confirm\w*|aprob\w*|acept\w*)?\s*[.!]*\s*$/i;
  function J(v, d){ if (v && typeof v === "object") return v; try { return JSON.parse(v) || d; } catch(e){ return d; } }
  function listaPre(){ return (root.__nv && root.__nv.S && root.__nv.S.presupuestos) || []; }
  function mismoNum(x, n){ return String(x.num || "").replace(/\D/g, "") === String(n); }
  /* número de presupuesto en un texto. Un número suelto vale solo si ese presupuesto existe */
  function numPre(t, lista){
    var m = RX_PRE.exec(String(t || "")); if (m) return m[1];
    m = RX_SOLO.exec(String(t || "")); return m && (lista || listaPre()).some(function(x){ return mismoNum(x, m[1]); }) ? m[1] : "";
  }
  function pesos(n){ return "$ " + Math.round(Number(n) || 0).toLocaleString("es-AR"); }
  function normPre(x){ return Object.assign({}, x, { cliente: J(x.cliente, {}), items: J(x.items, []), conds: J(x.conds, {}) }); }
  /* siempre el último guardado (la otra pudo cambiarlo recién); si no hay conexión, el que ya está en pantalla */
  function traerPre(n){
    var loc = function(){ return listaPre().filter(function(x){ return mismoNum(x, n); }).map(normPre); };
    if (!root.__sb) return Promise.resolve(loc());
    return Promise.resolve(root.__sb.from("registros").select("data").eq("tabla", "presupuestos").eq("borrado", false).eq("data->>num", String(n))).then(function(r){ return r.error ? loc() : (r.data || []).map(function(x){ return normPre(x.data || {}); }); }, loc);
  }
  /* ¿ya se preparó o aprobó una venta con este presupuesto? */
  function usadoPre(p, menos){
    return Promise.resolve(root.__sb.from("movimientos").select("id,msg_id,estado,cliente").eq("cliente->presu->>id", String(p.id)).neq("estado", "descartado")).then(function(r){ if (r.error) throw r.error; return (r.data || []).filter(function(x){ return x.msg_id !== menos; })[0] || null; });
  }
  function cuentas(p){
    var c = p.conds || {}, sub = (p.items || []).reduce(function(a, i){ return a + (Number(i.p) || 0) * (Number(i.c) || 0) * (1 - (Number(i.d) || 0) / 100); }, 0);
    var tot = Math.round(sub * (1 - (Number(c.dg) || 0) / 100)), dt = p.tipo === "minorista" ? Number(c.dt) || 0 : 0;
    return { total: tot, dt: dt, transf: Math.round(sub * (1 - (Number(c.dg) || 0) / 100) * (1 - dt / 100)), sena: p.tipo === "minorista" ? 0 : Math.round(Number(c.senia) || 0), dg: Number(c.dg) || 0 };
  }
  /* o: { monto, medio, por, envio } = lo que se sabe del pago. Lo que no se sabe queda vacío para completar, nunca se inventa */
  function sinCargo(i){ return /^\s*env[ií]o/i.test(i.n || "") && !Number(i.p); } /* "Envío sin cargo" es una nota, no un producto */
  function solo(x){ return String(x || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9@]/g, ""); }
  function armarPre(p, o){
    o = o || {}; var c = p.cliente || {}, k = cuentas(p), its = (p.items || []).filter(function(i){ return String(i.n || "").trim() && Number(i.c) > 0 && !(sinCargo(i)); }), gratis = (p.items || []).filter(sinCargo).map(function(i){ return String(i.n).trim(); }), may = p.tipo !== "minorista";
    var tr = /transf/i.test(o.medio || ""), monto = Number(o.monto) || 0, cob = monto || (tr ? k.transf : /tarjeta|mercado/i.test(o.medio || "") || !k.dt ? k.total : 0);
    var nom = String(c.nombre || "").trim(), env = String(c.envio || "").trim(), ent = String((p.conds || {}).entrega || "").trim(), q = /^(euge|pau)$/.test(o.por || "") ? o.por : "";
    var datos = [nom, c.cuit && "DNI: " + c.cuit, c.email && "Mail: " + c.email, c.tel && "Celular: " + String(c.tel).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/\u2011/g, "-").trim(), c.dir && "Dirección: " + c.dir].filter(Boolean).join("\n");
    /* lo que agregaron en el mensaje y no está en el presupuesto (localidad, código postal…) */
    String(o.datos || "").split(/\n/).forEach(function(l){ l = l.trim(); if (l && solo(l) && solo(datos).indexOf(solo(l)) < 0) datos += "\n" + l; });
    var menv = /v[ií]a\s*cargo/i.test(env) ? "Vía Cargo" : /andreani/i.test(env) ? "Andreani" : /buspack/i.test(env) ? "BUSPACK" : /sendbox/i.test(env) ? "Sendbox" : /retir/i.test(env) ? "Retira en Nervo" : "";
    var ped = its.map(function(i){ return Number(i.c) + " " + String(i.n).trim(); }).join("\n"), obs = [gratis.join(" · "), env && "Envío: " + env, ent && "Entrega: " + ent].filter(Boolean).join("\n");
    var sena = Math.min(monto, k.total);
    return { tipo: "venta", signo: "ingreso", contraparte: nom, monto: may ? k.total : cob, presupuesto: String(p.num), cliente: { tipoV: may ? "may" : "min",
      presu: { id: String(p.id), num: String(p.num), fecha: p.fecha || "", por: p.por || "", may: may, total: k.total, transf: k.transf, dt: k.dt, dg: k.dg, sena: k.sena, items: its.map(function(i){ return [Number(i.c), String(i.n).trim(), Math.round((Number(i.p) || 0) * Number(i.c) * (1 - (Number(i.d) || 0) / 100))]; }) },
      may: { cliente: nom, pedido: ped, total: k.total, sena: may && sena ? sena : "", cobra: q },
      venta: { num: o.num || "", fecha: "", cliente: nom, datos: datos, prods: JSON.stringify(its.map(function(i){ return String(i.n).trim(); })), cant: its.map(function(i){ return "[ ] " + Number(i.c); }).join("\n"), obs: obs,
        cobrado: cob ? String(cob) : "", facturar: cob ? String(cob) : "", metodo: JSON.stringify(tr ? ["Transferencia / Depósito"] : /efect/i.test(o.medio || "") ? ["Efectivo"] : /mercado/i.test(o.medio || "") ? ["MERCADO PAGO"] : []),
        cobro: JSON.stringify(q === "pau" ? ["PAU"] : q ? ["EUGE "] : []), pago: monto ? "Finalizado" : "", menv: menv, tipo: /sucursal|entrega\s+(?:en\s+)?agencia/i.test(env) ? "Sucursal" : /domicilio/i.test(env) ? "Domicilio" : "", suc: "", fact: "" } } };
  }
  function resumenPre(p){
    var k = cuentas(p), a = armarPre(p).cliente.presu;
    return "🧾 Presupuesto " + p.num + " · " + (String((p.cliente || {}).nombre || "").trim() || "sin nombre") + "\n" + a.items.map(function(i){ return "• " + i[0] + " " + i[1] + " — " + pesos(i[2]); }).join("\n") + "\n" + (k.dg ? "Descuento general " + k.dg + "%\n" : "") + "Total " + pesos(k.total) + (k.dt ? "\nPor transferencia " + pesos(k.transf) + " (" + k.dt + "% menos)" : "") + (k.sena ? "\nSeña pedida " + pesos(k.sena) : "");
  }
  root.__nvPresu = { num: numPre, traer: traerPre, usado: usadoPre, armar: armarPre, cuentas: cuentas, resumen: resumenPre, pesos: pesos };

  /* ---------- 4. categoría aprendida del historial ---------- */
  var IDX = null, PALABRAS_VACIAS = /^(PAGO|PAGOS|POR|EUGE|PAU|PALI|VENTA|VENTAS|SENA|SUELDO|ENVIO|COMPRA|DESDE|MOVIMIENTOS|PARA|CON|DEL|LOS|LAS|UNA|UNO)$/;
  function armarIndice(filas, cats){
    CATS = cats; IDX = {};
    (filas || []).forEach(function(f){
      var c = String(f.cat || "").trim(); if (!c) return;
      norm((f.concepto || "") + " " + (f.notas || "")).split(" ").forEach(function(w){
        if (w.length < 4 || PALABRAS_VACIAS.test(w) || /^\d+$/.test(w)) return;
        var o = IDX[w] = IDX[w] || {}; o[c] = (o[c] || 0) + 1;
      });
    });
    (cats || []).forEach(function(c){ norm(c.replace(/^\d+\.\d+\s*/, "")).split(" ").forEach(function(w){
      if (w.length < 4 || /^(INSUMO|FIJO|OPERATIVO|LOGISTICA|EMBALAJE|VENTA|SUELDO|COMPRA|PRODUCTOS|PAG|TRANSP|FACTURADA|TARJETA|TRANSFERENCIA)$/.test(w)) return;
      var o = IDX[w] = IDX[w] || {}; o[c] = (o[c] || 0) + 25;
    }); });
  }
  function catDe(r){
    var cats = CATS || [];
    function cat(prefijo){ return cats.find(function(c){ return c.indexOf(prefijo + " ") === 0; }) || null; }
    /* tejedoras: 2.x MO - TEJEDORA <NOMBRE> */
    if (r.tipo !== "venta" && r.tipo !== "mayorista" && r.tipo !== "sena"){ var tj = norm((r.contraparte || "") + " " + String(r.texto || "").split(/\n/)[0]).match(/\b(LAURA|IRIS|RAQUEL)\b/); if (tj){ r.contraparte = tj[1]; var ct = cats.find(function(c){ return norm(c).indexOf("TEJEDORA " + tj[1]) >= 0; }); if (ct) return ct; } }
    /* etiquetas de Vía Cargo (u otro transporte): 4.2 LOGISTICA - ET. DE TRANSP. */
    if (r.tipo !== "venta" && r.tipo !== "mayorista" && r.tipo !== "sena" && /etiqueta/i.test(String(r.texto || "") + " " + (r.contraparte || ""))){ if (/v[ií]a\s*cargo/i.test(String(r.texto || "") + " " + (r.contraparte || ""))) r.contraparte = "ETIQUETAS VIA CARGO"; var c42 = cat("4.2"); if (c42) return c42; }
    /* proveedores de reventa: siempre 3.1 COMPRA PRODUCTOS - REVENTA */
    if (r.tipo !== "venta" && r.tipo !== "mayorista" && r.tipo !== "sena"){ var pv = norm((r.contraparte || "") + " " + String(r.texto || "").split(/\n/)[0]).match(/\b(AURORA|LICARI|GRASS|TIKKA|MEKK|ENTRANCE|HIKARI|MARIETAS?)\b/); if (pv){ r.contraparte = pv[1]; var c31 = cat("3.1"); if (c31) return c31; } }
    /* kits eléctricos: 3.4 INSUMO - KITS ELÉCTRICOS */
    if (r.tipo !== "venta" && r.tipo !== "mayorista" && r.tipo !== "sena"){ var ke = norm((r.contraparte || "") + " " + String(r.texto || "").split(/\n/)[0]).match(/\b(FERROLUX)\b/); if (ke){ r.contraparte = ke[1]; var c34 = cat("3.4"); if (c34) return c34; } }
    if (r.tipo === "sueldo"){
      var q = quien(r.contraparte || "");
      if (q === "euge") return cat("2.2"); if (q === "pau") return cat("2.1");
    }
    if (r.tipo === "venta"){
      var fac = r.factura === "si";
      if (r.medio === "efectivo") return cat("1.1");
      if (r.medio === "tarjeta") return cat(fac ? "1.2" : "1.3");
      return cat(fac ? "1.4" : "1.5");
    }
    if (r.tipo === "mayorista") return cat(r.factura === "si" ? "1.7" : "1.6");
    if (IDX){
      var puntos = {};
      norm((r.contraparte || "") + " " + (r.concepto || "") + " " + (r.texto || "").split(/\n/)[0]).split(" ").forEach(function(w){
        var o = IDX[w]; if (!o || w.length < 4) return;
        if (r.tipo !== "sueldo" && /^(EUGE|EUGENIA|PAULA|PALI)$/.test(w)) return;
        var tot = 0; for (var k in o) tot += o[k];
        for (var c in o) puntos[c] = (puntos[c] || 0) + o[c] / tot;
      });
      var mejor = null, mp = 0;
      for (var c2 in puntos) if (puntos[c2] > mp){ mp = puntos[c2]; mejor = c2; }
      if (mejor && mp >= 0.5){
        var limpia = cats.find(function(c){ return c.trim() === mejor.trim(); }) || cats.find(function(c){ return c.split(" ")[0] === mejor.trim().split(" ")[0]; });
        if (limpia) return limpia;
      }
    }
    if (r.tipo === "envio") return cat("4.1");
    return null;
  }

  /* ---------- 5. librerías del navegador (se bajan una sola vez, recién cuando hacen falta) ---------- */
  var cargas = {};
  function script(src){
    if (cargas[src]) return cargas[src];
    return cargas[src] = new Promise(function(ok, mal){ var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = function(){ delete cargas[src]; mal(new Error("No cargó " + src)); }; document.head.appendChild(s); });
  }
  function ocr(dataUrl){
    return script("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js").then(function(){
      return root.Tesseract.recognize(dataUrl, "spa");
    }).then(function(x){ return (x && x.data && x.data.text) || ""; });
  }
  function textoPdf(dataUrl){
    return script("https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js").then(function(){
      var lib = root.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
      var bin = atob(dataUrl.split(",")[1]), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      return lib.getDocument({ data: u }).promise;
    }).then(function(doc){
      var ps = []; for (var i = 1; i <= Math.min(doc.numPages, 3); i++) ps.push(doc.getPage(i).then(function(p){ return p.getTextContent(); }).then(function(tc){ return tc.items.map(function(x){ return x.str; }).join("\n"); }));
      return Promise.all(ps).then(function(a){ return a.join("\n"); });
    });
  }
  function archivo(id){
    return new Promise(function(ok, mal){ google.script.run.withSuccessHandler(ok).withFailureHandler(mal).fotoB64(id); });
  }

  /* ---------- todo junto ---------- */
  function leer(m, presupuestos){
    var r = leerTexto(m.texto, presupuestos), dicho = { tipo: r.tipo, monto: r.monto, por: r.por, medio: r.medio }, conPre = !!numPre(m.texto, presupuestos); r.texto = m.texto || ""; r.leido = ["texto"];
    var adj = (m.adj || []).filter(function(a){ return a && a.id && /image|pdf/i.test((a.t || "") + " " + (a.n || "")); }).slice(0, 2);
    var cadena = Promise.resolve();
    adj.forEach(function(a){
      cadena = cadena.then(function(){ return archivo(a.id); }).then(function(url){
        if (/pdf/i.test(a.t || a.n || "") || /^data:application\/pdf/.test(url)){
          return textoPdf(url).then(function(t){ var p = leerPresupuestoTexto(t, presupuestos); if (p.presupuesto && /nervo/i.test(t)) conPre = true; mezclar(r, p); r.leido.push("pdf"); });
        }
        return ocr(url).then(function(t){ var c = leerComprobante(t); r.comprobante = { de: c.de, para: c.para, monto: c.monto }; mezclar(r, c); r.leido.push("comprobante"); });
      }).catch(function(e){ r.errores = (r.errores || []).concat(String(e && e.message || e).slice(0, 120)); });
    });
    return cadena.then(function(){
      if (!r.por && r.cuenta) r.por = r.cuenta;
      if (!r.signo) r.signo = /^(venta|mayorista|sena)$/.test(r.tipo) ? "ingreso" : /^(pago|sueldo|envio)$/.test(r.tipo) ? "egreso" : "";
      if (!r.tipo) r.tipo = r.signo === "ingreso" ? "venta" : r.signo === "egreso" ? "pago" : "otro";
      r.cat = catDe(r);
      r.falta = [];
      if (!r.monto) r.falta.push("monto");
      if (!r.por) r.falta.push("a quién se carga");
      if (!r.cat) r.falta.push("categoría");
      if (r.may && !(conPre && r.presupuesto)) r.falta = r.may.cliente ? [] : ["el nombre del mayorista"];
      return conPre && r.presupuesto ? conPresupuesto(m, r, dicho) : r;
    });
  }
  /* el mensaje nombra un presupuesto nuestro: queda la venta armada (si ya se había armado, queda como un cobro más) */
  function conPresupuesto(m, r, dicho){
    if (/^(sueldo|envio)$/.test(dicho.tipo || "") || (dicho.tipo === "pago" && !/^\s*\/?\s*pag\S*\s+(?:(?:el|del)\s+)?presu/i.test(m.texto || ""))) return r;
    return traerPre(r.presupuesto).then(function(L){
      if (L.length !== 1){ r.falta.unshift(L.length ? "hay " + L.length + " presupuestos con el número " + r.presupuesto + ": preguntale a Luci" : "no encontré el presupuesto " + r.presupuesto); return r; }
      var p = L[0], cb = r.comprobante || {}, por = dicho.por || quien(cb.para);
      r.contraparte = p.cliente.nombre || r.contraparte; r.signo = "ingreso"; if (por){ r.por = por; r.cuenta = por; }
      if (dicho.tipo === "sena" && p.tipo === "minorista") return r;
      return usadoPre(p, m.id).then(function(u){
        if (u){ if (!/^(venta|mayorista|sena)$/.test(r.tipo)) r.tipo = p.tipo === "minorista" ? "venta" : "mayorista"; if (r.tipo === "venta") r.tipo = "otro"; r.concepto = "Presupuesto " + p.num + " (la venta ya estaba armada)"; return r; }
        var a = armarPre(p, { monto: dicho.monto || cb.monto, medio: r.medio || (cb.monto ? "transferencia" : ""), por: por, datos: r.datos, num: ((/\bwhats\w*\s*#?\s*(\d{1,5})\b/i.exec(m.texto || "") || [])[1] || "").replace(/^(.+)$/, "WHATS $1") });
        ["tipo", "contraparte", "monto", "cliente", "presupuesto"].forEach(function(k){ r[k] = a[k]; }); r.concepto = ""; r.falta = []; r.cat = catDe(r); return r;
      });
    }).catch(function(e){ r.falta.unshift("no pude leer el presupuesto " + r.presupuesto); return r; });
  }
  /* el texto manda sobre el comprobante, salvo campos vacíos */
  function mezclar(r, x){ for (var k in x) if (x[k] && !r[k]) r[k] = x[k]; if (x.cuenta) r.cuenta = x.cuenta; }

  function ponerMay(r, t){ var y = leerMay(t); if (y.cliente) r.contraparte = y.cliente; if (y.total) r.monto = y.total; else if (y.sena) delete r.monto; if (y.cobra) r.por = y.cobra; r.may = y; return r; }
  root.__nvLector = { leerMay: leerMay, ponerMay: ponerMay, leer: leer, armarIndice: armarIndice, leerTexto: leerTexto, leerComprobante: leerComprobante, leerPresupuestoTexto: leerPresupuestoTexto, catDe: catDe };
})(typeof window !== "undefined" ? window : globalThis);
