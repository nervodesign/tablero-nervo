/* ================= Ventas mayoristas: un solo circuito de punta a punta =================
   - Los pedidos de nervomayorista.com entran solos a Ventas mayoristas como "POR REVISAR" (una sola vez).
   - La plata nunca se carga acá: "Registrar seña / saldo" manda el pago a #movimientos;
     cuando Pau lo aprueba entra a Finanzas y el pedido se actualiza solo.
   - El estado es uno solo: si cambia acá, cambia también en Mayoristas → Web mayorista. */
(function(){
  if (window.__nvMay27) return;
  var ORD = [
    ["POR REVISAR", "entraron de la web · definí envío y mandá el pedido", "#FFF3C7", "#4A3807"],
    ["ESPERANDO SEÑA", "no cuentan en los números hasta que Pau aprueba la seña", "#F7DDE5", "#4A1F31"],
    ["PARA HACER", "seña aprobada ✓", "#F3EEE8", "#2B211C"],
    ["EN PROCESO", "tejiendo o esperando proveedor", "#DCE6F4", "#1D3050"],
    ["PARA EMBALAR", "martes y jueves", "#E7DDF0", "#3B2A52"],
    ["LISTA", "pedí el saldo antes de despachar", "#DCE9D6", "#22381E"],
    ["ENTREGADA", "despachadas o retiradas", "#2B211C", "#FBF8F4"],
    ["OTROS", "canceladas, reservas y otros", "#EFEAE5", "#6B5C53"]
  ];
  var CORTO = { "POR REVISAR": "entra solo", "ESPERANDO SEÑA": "pedido + 60%", "PARA HACER": "arranca", "EN PROCESO": "Luci y stock", "PARA EMBALAR": "mar y jue", "LISTA": "saldo 40%", "ENTREGADA": "guía y factura" };
  var ESTADOS = ["POR REVISAR", "ESPERANDO SEÑA", "PARA HACER", "EN PROCESO", "PARA EMBALAR", "LISTA", "ENTREGADA", "RETIRADO", "CANCELADA", "NUNCA PAGO", "RESERVA"];
  var VIAS = ["Vía Cargo", "Andreani", "Retira en depósito", "Otro transporte"];
  var NOM = { euge: "Euge", pau: "Pau" };
  var UI = { sel: null, cerr: { "ENTREGADA": true, "OTROS": true }, modal: null, ctx: null, sheet: false };
  try { var cz = JSON.parse(localStorage.getItem("nvMfCerr") || "null"); if (cz) UI.cerr = cz; } catch(e){}

  function sb(){ return window.__sb; }
  function NV(){ return window.__nv || {}; }
  function ST(){ return NV().S || {}; }
  function soy(){ return String(ST().soy || "").toLowerCase(); }
  function A(v){ if (Array.isArray(v)) return v; try { var x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : [String(x)]; } catch(e){ return v ? [String(v)] : []; } }
  function num(v){ if (typeof v === "number") return v; var s = String(v == null ? "" : v).replace(/[\s$]/g, ""); if (!s) return 0; if (s.indexOf(",") >= 0) s = s.replace(/\./g, "").replace(",", "."); else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ""); var n = Number(s); return isFinite(n) ? n : 0; }
  function plata(n){ return "$ " + Math.round(Number(n) || 0).toLocaleString("es-AR"); }
  function hoy(){ var d = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4); return d.toISOString().slice(0, 10); }
  function fCorta(f){ var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || "")); return m ? (+m[3]) + "/" + (+m[2]) : ""; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function limpio(s){ return String(s || "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").trim(); }
  function toast(m){ var t = document.createElement("div"); t.textContent = m; t.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#2B211C;color:#FBF8F4;padding:10px 16px;border-radius:12px;font:14px Outfit,system-ui,sans-serif;z-index:100005;max-width:90vw;box-shadow:0 8px 24px rgba(0,0,0,.2)"; document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 3200); }
  function waNum(t){ var d = String(t || "").replace(/\D/g, ""); if (!d) return ""; if (d.indexOf("54") === 0 && d.length > 11) d = d.slice(2); if (d.charAt(0) === "0") d = d.slice(1); if (d.charAt(0) === "9" && d.length === 11) d = d.slice(1);
    if (d.length === 12){ for (var a = 2; a <= 4; a++){ if (d.substr(a, 2) === "15"){ d = d.slice(0, a) + d.slice(a + 2); break; } } }
    return d.length >= 10 ? "549" + d.slice(-10) : ""; }

  /* ---------- cuentas del pedido ---------- */
  function est(r){ var e = String(A(r.estado)[0] || "").trim().toUpperCase(); return e || "PARA HACER"; }
  function grupo(r){ var e = est(r); if (e === "RETIRADO") return "ENTREGADA"; return ORD.some(function(o){ return o[0] === e; }) ? e : "OTROS"; }
  function envSuma(r){ return r.envTipo === "suma" ? num(r.envio) : 0; }
  function totalProd(r){ return num(r.total) || (num(r.sena) + num(r.saldo) - (num(r.sena) > 0 || /COMPLETO/i.test(A(r.pago).join(" ")) ? envSuma(r) : 0)); } /* sin seña todavía, el saldo cargado son solo los productos */
  function totalPed(r){ return totalProd(r) + envSuma(r); }
  function pagado(r){
    var P = A(r.pago).join(" ").toUpperCase();
    if (/COMPLETO/.test(P)) return totalPed(r);
    return num(r.sena);
  }
  function falta(r){ return Math.max(0, totalPed(r) - pagado(r)); }
  function J(v){ if (v && typeof v === "object") return v; try { return v ? JSON.parse(v) : null; } catch(e){ return null; } }
  function pend(r){ var p = J(r.pend); return p && p.t ? p : null; }
  function pagosDe(r){ var p = J(r.pagos); return Array.isArray(p) ? p : []; }
  function fact(r){ return /^s/i.test(String(r.facturas || "")) ; }
  function items(r){ return String(r.pedido || "").split("\n").map(function(l, i){ var m = /^\s*\[( |x|X)?\]\s*(.*)$/.exec(l), ck = !!(m && m[1] && m[1].trim()), tx = (m ? m[2] : l).replace(/^\s*\*\s*/, "").replace(/\*\*|~~|__|==/g, "").trim(); return { i: i, ck: ck, tx: tx, tot: /^total\b/i.test(tx) }; }).filter(function(x){ return x.tx; }); }
  function lineas(r){ return items(r).filter(function(x){ return !x.tot; }).map(function(x){ return x.tx; }); }
  function tildar(r, i){ var L = String(r.pedido || "").split("\n"), l = L[i] || "", m = /^(\s*)\[( |x|X)?\]\s*(.*)$/.exec(l); L[i] = m ? ((m[2] && m[2].trim()) ? "[ ] " : "[x] ") + m[3] : "[x] " + l.trim(); guardarParcial(r, { pedido: L.join("\n") }).then(repintar); }
  function checklist(r){ var w = h("div", "mf-ck"), its = items(r), prods = its.filter(function(x){ return !x.tot; }), hechos = prods.filter(function(x){ return x.ck; }).length;
    its.forEach(function(x){ if (x.tot){ w.append(h("div", "mf-ckn", x.tx)); return; } var b = h("button", "mf-cki" + (x.ck ? " on" : "")); b.type = "button"; b.title = x.ck ? "Desmarcar" : "Marcar como listo"; b.append(h("span", "bx", x.ck ? "✓" : ""), h("span", "tx", x.tx)); b.onclick = function(e){ e.stopPropagation(); tildar(r, x.i); }; w.append(b); });
    if (!prods.length) w.append(h("div", "mf-ckn", "Sin productos cargados")); else w.append(h("div", "mf-ckc", hechos + " de " + prods.length + " listos"));
    return w; }

  /* ---------- entregada = abonada ----------
     Si el pedido pasa a ENTREGADA o RETIRADO, queda con el pago COMPLETO. Solo cambia el pedido: no carga nada en Finanzas.
     Si se vuelve atrás enseguida (se movió sin querer), recupera el pago que tenía. */
  var ANTES = new WeakMap(), SALIO = /ENTREGADA|RETIRADO/;
  function abonarSiSale(r, antes){
    var ya = SALIO.test(A(r.estado).join(" ").toUpperCase()), era = SALIO.test(String(antes || "").toUpperCase()), K = ["pago", "total", "saldo"];
    if (ya === era) return [];
    if (!ya){ var a = ANTES.get(r); if (!a) return []; ANTES.delete(r); K.forEach(function(k){ r[k] = a[k]; }); return K; }
    if (/COMPLETO/i.test(A(r.pago).join(" "))) return [];
    var f = falta(r), tot = totalPed(r), prod = totalProd(r), cam = ["pago"];
    ANTES.set(r, { pago: A(r.pago), total: r.total == null ? "" : r.total, saldo: r.saldo });
    if (envSuma(r) > 0){ if (!num(r.total)) r.total = String(prod); r.saldo = Math.max(0, tot - num(r.sena)); cam.push("total", "saldo"); }
    r.pago = ["COMPLETO"];
    setTimeout(function(){ toast("✓ " + limpio(r.cliente) + " quedó abonada" + (f > 0 && !pend(r) ? ". Revisá que los " + plata(f) + " estén en Movimientos" : "")); }, 3300);
    return cam;
  }
  window.__nvMayAbona = abonarSiSale;

  /* ---------- guardar ---------- */
  function guardarParcial(r, campos){
    var S = ST(), eraEst = A(r.estado).join(" "); Object.keys(campos).forEach(function(k){ r[k] = campos[k]; });
    if (campos.estado) abonarSiSale(r, eraEst).forEach(function(k){ campos[k] = r[k]; });
    r.cambiado = Date.now(); r.por = soy(); if (window.__nvFoto) window.__nvFoto(r, Object.keys(campos).concat(["cambiado", "por"]));
    var env = { id: r.id, cambiado: r.cambiado, por: r.por };
    Object.keys(campos).forEach(function(k){ var v = campos[k]; env[k] = Array.isArray(v) ? JSON.stringify(v) : (v && typeof v === "object" ? v : v); });
    try { S.ven = null; S.envios = null; S.evF1 = true; } catch(e){}
    var L = window.__nvLocal;
    var p = L && L.baseGuardarVarios ? L.baseGuardarVarios(["base_may", [env]]) : new Promise(function(ok, mal){ google.script.run.withSuccessHandler(ok).withFailureHandler(mal).baseGuardarVarios("base_may", [env]); });
    return Promise.resolve(p).then(function(){ syncWeb(r); }, function(e){ if (window.__nvCola){ window.__nvCola.agregar("base_may", [env]); return; } toast("No se pudo guardar: " + (e && e.message || e)); throw e; });
  }
  function repintar(){ try { if (window.__nvBzRender) window.__nvBzRender(); } catch(e){} }

  /* estado del pedido web = espejo del estado del pedido en Ventas mayoristas */
  var MAP_WEB = { "POR REVISAR": "nuevo", "ESPERANDO SEÑA": "contactado", "PARA HACER": "confirmado", "EN PROCESO": "confirmado", "PARA EMBALAR": "confirmado", "LISTA": "confirmado", "ENTREGADA": "enviado", "RETIRADO": "enviado", "CANCELADA": "cancelado", "NUNCA PAGO": "cancelado" };
  function syncWeb(r){
    if (!r.webId || !sb()) return; var e = MAP_WEB[est(r)]; if (!e) return;
    sb().from("registros").select("id,data").eq("tabla", "may_pedidos").eq("id", r.webId).then(function(x){
      var d = x && x.data && x.data[0] && x.data[0].data; if (!d || d.estado === e || d.estado === "prueba") return;
      d.estado = e; d.estadoPor = soy(); d.estadoAt = Date.now(); d.baseId = r.id;
      sb().from("registros").upsert({ tabla: "may_pedidos", id: r.webId, data: d, borrado: false, actualizado: new Date().toISOString(), por: soy() || "nervo" }, { onConflict: "tabla,id" }).then(function(){}, function(){});
    }, function(){});
  }

  /* ---------- 1) pedidos de la web → Ventas mayoristas (una sola vez) ---------- */
  var WEB_BUSY = false;
  function traerWeb(){
    var S = ST(); if (WEB_BUSY || !sb() || !S.bzData || !Array.isArray(S.bzData.may)) return; WEB_BUSY = true;
    sb().from("registros").select("id,data,borrado").eq("tabla", "may_pedidos").order("actualizado", { ascending: false }).limit(300).then(function(x){
      WEB_BUSY = false; if (!x || x.error) return;
      var MAY = S.bzData.may, nuevos = [];
      (x.data || []).forEach(function(row){
        var p = row.data || {}; if (row.borrado) return; var id = "mw" + row.id;
        var base = MAY.find(function(r){ return r.id === id || r.webId === row.id; });
        if (base){
          /* lo que se cancela o se marca de prueba en la web, se cancela acá */
          if ((p.estado === "cancelado" || p.estado === "prueba") && /POR REVISAR|ESPERANDO SE/.test(est(base))) guardarParcial(base, { estado: ["CANCELADA"], obs: limpio(base.obs) + (p.estado === "prueba" ? (base.obs ? "\n" : "") + "🧪 Pedido de prueba" : "") }).then(repintar);
          return;
        }
        if (p.baseId || p.estado === "prueba" || p.estado === "cancelado") return;
        var its = Array.isArray(p.items) ? p.items : [];
        var total = Number(p.total) || its.reduce(function(a, it){ return a + (Number(it.p) || 0) * (Number(it.q) || 0); }, 0);
        var f = p.fecha ? new Date(Number(p.fecha) - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10) : hoy();
        var previo = MAY.filter(function(r){ return limpio(r.cliente).toLowerCase() === String(p.nombre || "").trim().toLowerCase() && r.facturas; }).sort(function(a, b){ return String(b.fecha).localeCompare(String(a.fecha)); })[0];
        var fila = { id: id, webId: row.id, orden: p.num ? "WEB " + p.num : "", fecha: f, cliente: String(p.nombre || "Sin nombre").trim(), tel: p.tel || "", mail: p.mail || "",
          pedido: its.map(function(it){ return "*" + (Number(it.q) || 1) + " " + it.n + (it.v && it.v !== "—" ? " · " + it.v : ""); }).join("\n"),
          total: String(Math.round(total)), sena: "", saldo: "", envio: "", envTipo: "", envVia: "", limite: "", canal: "WEB", facturas: previo ? previo.facturas : "",
          obs: p.nota ? String(p.nota) : "", estado: ["POR REVISAR"], pago: ["NO ABONADO"], cobrado: [], web: "1", creado: Date.now(), cambiado: Date.now(), por: "web" };
        nuevos.push(fila);
      });
      if (!nuevos.length) return;
      var env = nuevos.map(function(f){ var o = Object.assign({}, f); o.estado = JSON.stringify(f.estado); o.pago = JSON.stringify(f.pago); o.cobrado = JSON.stringify(f.cobrado); return o; });
      var L = window.__nvLocal;
      Promise.resolve(L && L.baseGuardarVarios ? L.baseGuardarVarios(["base_may", env]) : null).then(function(){
        nuevos.forEach(function(f){ if (!MAY.some(function(r){ return r.id === f.id; })) MAY.push(f);
          sb().from("registros").select("id,data").eq("tabla", "may_pedidos").eq("id", f.webId).then(function(x2){ var d = x2 && x2.data && x2.data[0] && x2.data[0].data; if (!d) return; d.baseId = f.id;
            sb().from("registros").upsert({ tabla: "may_pedidos", id: f.webId, data: d, borrado: false, actualizado: new Date().toISOString(), por: "web" }, { onConflict: "tabla,id" }).then(function(){}, function(){}); }); });
        repintar();
      }, function(){});
    }, function(){ WEB_BUSY = false; });
  }

  /* ---------- 2) seña / saldo → #movimientos (Pau aprueba → Finanzas → el pedido se actualiza) ---------- */
  function prepArchivo(file){ return new Promise(function(res, rej){ var rd = new FileReader();
    if (/^image\/(jpeg|png|webp|heic|heif)/i.test(file.type)){ var img = new Image(), u = URL.createObjectURL(file); img.onload = function(){ var M = 1600, w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, M / Math.max(w, h)); w = Math.round(w * k); h = Math.round(h * k); var c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(img, 0, 0, w, h); URL.revokeObjectURL(u); res({ n: (file.name || "comprobante").replace(/\.\w+$/, "") + ".jpg", t: "image/jpeg", b: c.toDataURL("image/jpeg", 0.85).split(",")[1] }); }; img.onerror = function(){ URL.revokeObjectURL(u); rd.onload = function(){ res({ n: file.name, t: file.type, b: String(rd.result).split(",")[1] }); }; rd.onerror = rej; rd.readAsDataURL(file); }; img.src = u; return; }
    if (file.size > 15 * 1048576){ rej(new Error("El archivo es muy grande (máx. 15 MB)")); return; }
    rd.onload = function(){ res({ n: file.name || "comprobante", t: file.type || "application/octet-stream", b: String(rd.result).split(",")[1] }); }; rd.onerror = rej; rd.readAsDataURL(file); }); }
  function registrarPago(r, t, monto, quien, nota, file){
    if (!sb()) return Promise.reject(new Error("Todavía está cargando"));
    if (!(monto > 0)) return Promise.reject(new Error("Falta el monto"));
    if (!NOM[quien]) return Promise.reject(new Error("Elegí quién cobró"));
    var cid = "c" + Date.now() + Math.random().toString(36).slice(2, 6), adj = [];
    var etq = (t === "sena" ? "Seña" : "Saldo") + " mayorista";
    var texto = "💰 " + etq + " · " + limpio(r.cliente) + (r.orden ? " · " + r.orden : "") + " · " + plata(monto) + " · cobró " + NOM[quien] + (nota ? "\n" + nota : "");
    var sube = file ? prepArchivo(file).then(function(p){ return window.__nvGRun ? window.__nvGRun("chatSubir", [p.n, p.t, p.b]) : null; }).then(function(x){ if (x) adj.push(x); }) : Promise.resolve();
    return sube.then(function(){
      return sb().from("movimientos").insert({ msg_id: cid, msg_at: new Date().toISOString(), autor: soy() || quien, texto: texto, adj: adj, tipo: "sena", signo: "ingreso", monto: Math.round(monto),
        fecha: hoy(), por: quien, cuenta: quien, contraparte: etq + " · " + limpio(r.cliente) + (r.orden ? " · " + r.orden : ""), concepto: nota || null,
        cat: fact(r) ? "1.7 VENTA MAY. FACTURADA" : "1.6 VENTA MAY. NO FACTURADA", falta: [], estado: "pendiente",
        cliente: { mayRef: { id: r.id, t: t, monto: Math.round(monto), quien: quien } } }).select();
    }).then(function(x){
      if (x && x.error) throw x.error;
      var L = window.__nvLocal; if (L && L.chatEnviar) L.chatEnviar([{ id: cid, canal: "mov", texto: texto, por: soy() || quien, adj: adj }]).catch(function(){});
      return guardarParcial(r, { pend: { t: t, monto: Math.round(monto), quien: quien, at: Date.now(), mov: x && x.data && x.data[0] && x.data[0].id } });
    });
  }
  var APL_BUSY = false;
  function aplicar(m, ref){
    var S = ST(), local = S.bzData.may.find(function(z){ return z.id === ref.id; });
    /* 1) lo "reservo" para que otra compu abierta no lo aplique dos veces */
    var c0 = Object.assign({}, m.cliente, { mayRef: Object.assign({}, ref, { hecho: true, por: soy(), at: Date.now() }) });
    return sb().from("movimientos").update({ cliente: c0 }).eq("id", m.id).is("cliente->mayRef->hecho", null).select("id").then(function(u){
      if (!u || u.error || !(u.data || []).length) return;
      /* si algo falla (por ej. se corta internet), se suelta la reserva para que el pago se vuelva a intentar */
      function soltar(e, n){ return sb().from("movimientos").update({ cliente: m.cliente }).eq("id", m.id).then(function(z){ if (z && z.error) throw z.error; }).catch(function(){ if ((n || 0) < 20) setTimeout(function(){ soltar(null, (n || 0) + 1); }, 15000); }).then(function(){ if (e) throw e; }); }
      /* 2) leo el pedido fresco del servidor y aplico el pago */
      return sb().from("registros").select("data").eq("tabla", "base_may").eq("id", ref.id).then(function(x){
        if (x && x.error) throw x.error;
        var r = x && x.data && x.data[0] && x.data[0].data; if (!r) return;
        var ya = pagosDe(r);
        var c = {};
        if (m.estado === "descartado"){ var pp = pend(r); if (pp && String(pp.mov) === String(m.id)) c.pend = ""; }
        else if (!ya.some(function(p){ return String(p.mov) === String(m.id); })){
          var monto = Number(m.monto) || Number(ref.monto) || 0, q = m.por || ref.quien, cob = A(r.cobrado).map(function(s){ return String(s).trim(); });
          if (q && cob.indexOf(q.toUpperCase()) < 0) cob.push(q.toUpperCase());
          c.pagos = JSON.stringify(ya.concat([{ t: ref.t, monto: monto, quien: q, mov: m.id, fecha: hoy() }])); c.cobrado = JSON.stringify(cob);
          var pp2 = pend(r); c.pend = pp2 && String(pp2.mov) !== String(m.id) ? JSON.stringify(pp2) : "";
          var tot = totalPed(r);
          if (!num(r.total)) c.total = String(totalProd(r));
          if (/COMPLETO/i.test(A(r.pago).join(" "))){ /* ya figuraba pagado: se anota el cobro, sin volver a sumar el importe al pedido */ delete c.total; }
          else if (ref.t === "sena"){
            var sena = num(r.sena) + monto;
            c.sena = String(sena); c.saldo = String(Math.max(0, tot - sena)); c.pago = JSON.stringify([sena >= tot ? "COMPLETO" : "SÓLO SEÑA"]);
            if (/POR REVISAR|ESPERANDO SE/.test(est(r))) c.estado = JSON.stringify(["PARA HACER"]);
          } else {
            var nuevo = pagado(r) + monto;
            if (nuevo >= tot - 1) c.saldo = String(Math.max(0, nuevo - num(r.sena))); else { c.sena = String(Math.round(nuevo * 100) / 100); c.saldo = String(Math.round((tot - nuevo) * 100) / 100); }
            c.pago = JSON.stringify([nuevo >= tot - 1 ? "COMPLETO" : "SÓLO SEÑA"]);
          }
        }
        if (!Object.keys(c).length) return;
        c.cambiado = Date.now(); c.por = soy() || "luci";
        var d = Object.assign({}, r, c);
        return sb().from("registros").upsert({ tabla: "base_may", id: ref.id, data: d, borrado: false, actualizado: new Date().toISOString(), por: c.por }, { onConflict: "tabla,id" }).then(function(w){
          if (w && w.error) throw w.error;
          if (local){ Object.keys(c).forEach(function(k){ var v = c[k]; local[k] = /^(estado|pago|cobrado)$/.test(k) ? A(v) : (k === "sena" || k === "saldo") ? num(v) : v; }); }
          try { S.ven = null; S.envios = null; S.evF1 = true; } catch(e){}
          syncWeb(local || d);
          if (m.estado === "aprobado") toast("✓ " + (ref.t === "sena" ? "Seña" : "Saldo") + " aprobada · " + limpio(r.cliente) + (ref.t === "sena" ? (c.estado ? " pasó a Para hacer" : "") : /COMPLETO/.test(c.pago || A(r.pago).join(" ")) ? " · pago completo" : " · falta " + plata(c.saldo)));
          setTimeout(repintar, 300);
        });
      }).then(null, soltar);
    });
  }
  function revisarAprobados(){
    var S = ST(); if (APL_BUSY || !sb() || !S.bzData || !Array.isArray(S.bzData.may)) return; APL_BUSY = true;
    var desde = new Date(Date.now() - 60 * 864e5).toISOString();
    sb().from("movimientos").select("id,estado,monto,por,cliente").eq("tipo", "sena").gte("msg_at", desde).limit(500).then(function(x){
      if (!x || x.error){ APL_BUSY = false; return; }
      var cola = (x.data || []).filter(function(m){ var ref = m.cliente && m.cliente.mayRef; return ref && !ref.hecho && (m.estado === "aprobado" || m.estado === "descartado"); });
      var p = Promise.resolve();
      cola.forEach(function(m){ p = p.then(function(){ return aplicar(m, m.cliente.mayRef); }).catch(function(e){ console.warn("mayflow:", e); }); });
      p.then(function(){ APL_BUSY = false; });
    }, function(){ APL_BUSY = false; });
  }

  /* ---------- 3) mensajes de WhatsApp al mayorista ---------- */
  function msgPedido(r){
    var tp = totalProd(r), env = envSuma(r), sena = Math.round(tp * 0.6);
    return "¡Hola " + limpio(r.cliente).split(" ")[0] + "! Te paso tu pedido de Nervo 🤎\n\n" + lineas(r).map(function(l){ return "• " + l; }).join("\n") +
      "\n\nTotal productos: " + plata(tp) + (r.envTipo === "suma" ? "\nEnvío (" + (r.envVia || "transporte") + "): " + plata(env) : r.envTipo === "destino" ? "\nEnvío: " + (r.envVia || "a cargo tuyo") + ", se paga en destino" : "") +
      "\nTotal: " + plata(tp + env) + "\n\nPara confirmarlo y empezar a fabricarlo te pedimos una seña del 60%: " + plata(sena) + ".\nEl resto (" + plata(tp + env - sena) + ") lo abonás antes del despacho. ¡Gracias!";
  }
  function msgSaldo(r){
    return "¡Hola " + limpio(r.cliente).split(" ")[0] + "! Tu pedido de Nervo ya está listo 🎉\nPara despacharlo falta el saldo: " + plata(falta(r)) + (envSuma(r) ? " (incluye envío " + plata(envSuma(r)) + ")" : "") + ".\nAvisanos cuando lo transfieras y lo mandamos. ¡Gracias!";
  }
  function abrirWA(r, texto){ var n = waNum(r.tel); var u = (n ? "https://wa.me/" + n : "https://wa.me/") + "?text=" + encodeURIComponent(texto); window.open(u, "_blank", "noopener"); }

  /* ---------- 4) la vista ---------- */
  var CSS = [
    ".mf{font-family:Outfit,system-ui,sans-serif;color:#2B211C;display:flex;flex-direction:column;gap:16px;padding-bottom:90px}",
    ".mf *{box-sizing:border-box}.mf button,.mf input,.mf select,.mf textarea{font-family:inherit}",
    ".mf-flow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;background:#FBF8F4;border:1px solid #EDE4DC;border-radius:18px;padding:12px 14px}",
    ".mf-flow .p{border-radius:12px;padding:6px 10px;font-size:12.5px;font-weight:600;line-height:1.2}.mf-flow .p small{display:block;font-weight:400;font-size:11px;opacity:.85}.mf-flow i{color:#B9A99C;font-style:normal}",
    ".mf-flow .nota{flex-basis:100%;font-size:12.5px;color:#6B5C53;margin-top:4px}",
    ".mf-kpi{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}",
    ".mf-kpi div{border-radius:18px;padding:14px 16px;min-width:0}.mf-kpi small{display:block;font-size:12.5px}.mf-kpi b{display:block;font-size:24px;font-weight:600;letter-spacing:-.01em;margin:2px 0}.mf-kpi em{font-style:normal;font-size:11.5px;opacity:.9}",
    ".mf-main{display:grid;grid-template-columns:minmax(0,1fr) 390px;gap:16px;align-items:start}",
    ".mf-list{background:#fff;border:1px solid #EDE4DC;border-radius:20px;overflow:hidden}",
    ".mf-gh{width:100%;display:flex;align-items:center;gap:10px;border:0;border-top:1px solid #E8DDD3;background:#FCFAF7;padding:12px 14px;cursor:pointer;text-align:left;font-size:14px;color:#2B211C;min-height:48px}",
    ".mf-gh:first-child{border-top:0}.mf-gh .ar{width:14px;font-size:11px}.mf-gh .ay{margin-left:auto;font-size:12px;color:#8A7A70;text-align:right}",
    ".mf-chip{display:inline-block;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:600;white-space:nowrap}",
    ".mf-r{display:grid;grid-template-columns:96px minmax(0,1fr) minmax(0,1.6fr) max-content 110px auto;gap:12px;align-items:start;padding:12px 14px;border-top:1px solid #F1EAE3;cursor:pointer;font-size:14px}",
    ".mf-r:hover{background:#FCFAF7}.mf-r.on{background:#FBF3F6}",
    ".mf-r small{display:block;font-size:12px;color:#8A7A70}.mf-r .pd{font-size:13px;color:#4A3D35;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}",
    ".mf-r .tt{font-weight:600;white-space:nowrap;text-align:right}",
    ".mf-ck{display:flex;flex-direction:column;gap:2px}.mf-cki{display:flex;gap:8px;align-items:flex-start;border:0;background:transparent;padding:4px 2px;text-align:left;cursor:pointer;font-size:13.5px;line-height:1.35;color:#2B211C;border-radius:8px;width:100%}",
    ".mf-cki:hover{background:#F6F0EA}.mf-cki .bx{flex:none;width:20px;height:20px;border:1.5px solid #CDBFB3;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;background:#fff;margin-top:-1px}",
    ".mf-cki.on .bx{background:#3F5E31;border-color:#3F5E31;color:#fff}.mf-cki.on .tx{color:#8A7A70}.mf-ckn{font-size:12.5px;color:#8A7A70;padding:4px 2px}.mf-ckc{font-size:12px;color:#6B5C53;padding:4px 2px 0;font-weight:600}",
    ".mf-b{border:0;border-radius:10px;padding:0 12px;min-height:36px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}",
    ".mf-b.rev{background:#FFF3C7;color:#4A3807}.mf-b.pl{background:#C2577A;color:#fff}.mf-b.os{background:#2B211C;color:#FBF8F4}.mf-b.cl{background:#F3EEE8;color:#2B211C}.mf-b.wa{background:#2F6A3A;color:#fff}",
    ".mf-vacio{padding:14px 16px 16px 40px;font-size:13px;color:#A99A90}",
    ".mf-d{background:#fff;border:1px solid #EDE4DC;border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:14px;position:sticky;top:12px}",
    ".mf-d h3{margin:0;font-size:20px;font-weight:600}.mf-d .sub{font-size:12.5px;color:#8A7A70}",
    ".mf-d .pr{background:#FBF8F4;border-radius:14px;padding:10px 12px;font-size:13.5px;line-height:1.55;color:#4A3D35;white-space:pre-line}",
    ".mf-d>*{flex-shrink:0}.mf-pl{border:1px solid #EFE7DF;border-radius:14px;overflow:hidden}.mf-pl div{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;font-size:13.5px;border-top:1px solid #EFE7DF}.mf-pl div:first-child{border-top:0}.mf-pl .ok{color:#33512D}.mf-pl .big{background:#FBF8F4;font-weight:600}",
    ".mf-f{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mf-f label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:#6B5C53}.mf-f label.w{grid-column:1/-1}",
    ".mf-f select,.mf-f input{border:1px solid #E2D7CD;border-radius:10px;padding:8px 10px;font-size:16px;background:#fff;color:#2B211C;min-height:40px;width:100%}",
    ".mf-seg{display:flex;gap:6px}.mf-seg button{flex:1;border:1px solid #E2D7CD;background:#fff;border-radius:10px;min-height:40px;font-size:13.5px;cursor:pointer;color:#2B211C}.mf-seg button.on{background:#2B211C;color:#FBF8F4;border-color:#2B211C}",
    ".mf-ln{display:flex;flex-direction:column;gap:7px}.mf-ln div{display:flex;gap:10px;align-items:flex-start;font-size:13.5px}.mf-ln span.d{flex:none;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700}",
    ".mf-ln small{display:block;font-size:12px;color:#9A8A82}",
    ".mf-acts{display:flex;flex-direction:column;gap:8px}.mf-acts .mf-b{min-height:46px;font-size:14.5px}",
    ".mf-esp{background:#FFF3C7;color:#4A3807;border-radius:12px;padding:10px 12px;font-size:13px}",
    ".mf-x{display:none}",
    ".mf-ov{position:fixed;inset:0;background:rgba(43,33,28,.35);z-index:100002;display:flex;align-items:center;justify-content:center;padding:16px}",
    ".mf-mo{background:#fff;border-radius:20px;padding:20px;width:420px;max-width:100%;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 50px rgba(0,0,0,.2);font-family:Outfit,system-ui,sans-serif;color:#2B211C;max-height:92vh;overflow:auto}",
    ".mf-mo h3{margin:0;font-size:20px}.mf-mo label{display:flex;flex-direction:column;gap:6px;font-size:13px;color:#6B5C53}",
    ".mf-mo input[type=text],.mf-mo textarea{border:1px solid #E2D7CD;border-radius:12px;padding:10px 12px;font-size:16px;color:#2B211C;font-family:inherit}.mf-mo .mt{font-size:20px;font-weight:600}",
    ".mf-mo .row{display:flex;gap:8px}",
    "@media (max-width:1100px){.mf-kpi{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    "@media (max-width:999px){.mf-main{grid-template-columns:1fr}.mf-d{display:none}.mf-d.sh{display:flex;position:fixed;inset:auto 0 0 0;top:8vh;border-radius:22px 22px 0 0;z-index:100001;overflow:auto;box-shadow:0 -10px 40px rgba(0,0,0,.18);padding-bottom:40px}.mf-x{display:block;position:absolute;right:14px;top:12px;border:0;background:#F3EEE8;border-radius:999px;width:34px;height:34px;font-size:16px;cursor:pointer}",
    ".mf-r{grid-template-columns:minmax(0,1fr) auto;gap:4px 10px}.mf-r .c-n,.mf-r .c-e{display:none}.mf-r .c-p{grid-column:1/-1;grid-row:3}.mf-r .c-pg{grid-column:1}.mf-r .c-a{grid-column:2;grid-row:1/3;align-self:center}.mf-kpi{grid-template-columns:repeat(2,minmax(0,1fr))}.mf-kpi div:first-child{grid-column:1/-1}.mf-flow{display:none}.mf-gh .ay{display:none}}"
  ].join("");

  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function chipEst(e){ var o = ORD.find(function(z){ return z[0] === e; }) || ORD[7]; var s = h("span", "mf-chip", e.charAt(0) + e.slice(1).toLowerCase()); s.style.background = o[2]; s.style.color = o[3]; return s; }
  function chipPago(r){
    var p = pend(r), P = A(r.pago).join(" ").toUpperCase(), s;
    if (p) s = ["⏳ " + (p.t === "sena" ? "Seña" : "Saldo") + " en #movimientos", "#FFF3C7", "#4A3807"];
    else if (/COMPLETO/.test(P)) s = ["Completo ✓", "#DCE9D6", "#22381E"];
    else if (/DEBE ENVIO/.test(P)) s = ["Debe envío", "#F7DDE5", "#4A1F31"];
    else if (num(r.sena) > 0) s = ["Seña ✓ " + plata(r.sena), "#EAF1E5", "#33512D"];
    else s = ["Sin seña", "#F3EEE8", "#6B5C53"];
    var c = h("span", "mf-chip", s[0]); c.style.background = s[1]; c.style.color = s[2]; return c;
  }
  function envTxt(r){ return !r.envTipo ? "Envío a definir" : r.envTipo === "suma" ? (r.envVia || "Envío") + " · se suma " + plata(r.envio) : (r.envVia || "Envío") + " · paga en destino"; }
  var SIG = { "PARA HACER": "EN PROCESO", "EN PROCESO": "PARA EMBALAR", "PARA EMBALAR": "LISTA" };
  function accion(r){
    var e = est(r), p = pend(r);
    if (e === "POR REVISAR") return ["Revisar", "rev", function(){ elegir(r); }];
    if (e === "ESPERANDO SEÑA") return p ? null : ["Registrar seña", "pl", function(){ abrirModal(r, "sena"); }];
    if (SIG[e]) return ["→ " + SIG[e].charAt(0) + SIG[e].slice(1).toLowerCase(), "cl", function(){ cambiarEstado(r, SIG[e]); }];
    if (e === "LISTA"){ if (p) return null; return falta(r) > 0 ? ["Registrar saldo", "pl", function(){ abrirModal(r, "saldo"); }] : ["Marcar entregada", "os", function(){ cambiarEstado(r, "ENTREGADA"); }]; }
    return null;
  }
  function cambiarEstado(r, e){ guardarParcial(r, { estado: [e] }).then(function(){ toast(limpio(r.cliente) + " → " + e.charAt(0) + e.slice(1).toLowerCase()); repintar(); }); }
  function elegir(r){ UI.sel = r.id; UI.sheet = true; repintar(); }

  function pintar(box, ctx){
    UI.ctx = ctx;
    var rows = (ctx.rows || []).slice(), q = String(ctx.q || "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
    if (q) rows = rows.filter(function(r){ return [r.orden, r.cliente, r.pedido, r.tel, r.obs].join(" ").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").indexOf(q) >= 0; });
    rows.sort(function(a, b){ return String(b.fecha || "").localeCompare(String(a.fecha || "")) || (Number(b.creado) || 0) - (Number(a.creado) || 0); });
    var w = h("div", "mf"); var st = h("style"); st.textContent = CSS; w.append(st);

    /* cómo viaja un pedido */
    var fl = h("div", "mf-flow");
    ORD.slice(0, 7).forEach(function(o, i){ var p = h("div", "p"); p.style.background = o[2]; p.style.color = o[3]; p.append(document.createTextNode(o[0].charAt(0) + o[0].slice(1).toLowerCase()), h("small", null, CORTO[o[0]])); fl.append(p); if (i < 6) fl.append(h("i", null, "→")); });
    fl.append(h("div", "nota", "💰 La plata nunca se carga acá: seña y saldo pasan por #movimientos y Pau los aprueba. Ahí entran a Finanzas y el pedido avanza solo."));
    w.append(fl);

    /* números */
    var mes = hoy().slice(0, 7), todos = ctx.rows || [];
    var conf = todos.filter(function(r){ return pagado(r) > 0 && String(r.fecha || "").slice(0, 7) === mes && !/CANCEL|NUNCA/.test(est(r)); });
    var rev = todos.filter(function(r){ return est(r) === "POR REVISAR"; }), esp = todos.filter(function(r){ return est(r) === "ESPERANDO SEÑA"; });
    var prod = todos.filter(function(r){ return /^(PARA HACER|EN PROCESO|PARA EMBALAR)$/.test(est(r)); });
    var sal = todos.filter(function(r){ return num(r.sena) > 0 && !/ENTREGADA|RETIRADO|CANCEL|NUNCA/.test(est(r)) && falta(r) > 0; });
    var K = [["Vendido este mes", plata(conf.reduce(function(a, r){ return a + totalPed(r); }, 0)), conf.length + (conf.length === 1 ? " pedido señado o abonado" : " pedidos señados o abonados"), "#2B211C", "#FBF8F4"],
      ["Por revisar", String(rev.length), "entraron de la web", "#FFF3C7", "#4A3807"],
      ["Señas por cobrar", plata(esp.reduce(function(a, r){ return a + Math.round(totalProd(r) * 0.6); }, 0)), esp.length + " esperando seña", "#F7DDE5", "#4A1F31"],
      ["En producción", String(prod.length), "para hacer · en proceso · embalar", "#DCE6F4", "#1D3050"],
      ["Saldos por cobrar", plata(sal.reduce(function(a, r){ return a + falta(r); }, 0)), "antes de despachar", "#DCE9D6", "#22381E"]];
    var kp = h("div", "mf-kpi"); K.forEach(function(k){ var d = h("div"); d.style.background = k[3]; d.style.color = k[4]; d.append(h("small", null, k[0]), h("b", null, k[1]), h("em", null, k[2])); kp.append(d); }); w.append(kp);

    /* lista por estado + detalle */
    var main = h("div", "mf-main"), list = h("div", "mf-list");
    ORD.forEach(function(o){
      var L = rows.filter(function(r){ return grupo(r) === o[0]; }); if (o[0] === "OTROS" && !L.length) return;
      var ab = !UI.cerr[o[0]], gh = h("button", "mf-gh"); gh.type = "button"; gh.setAttribute("aria-expanded", ab ? "true" : "false");
      gh.append(h("span", "ar", ab ? "▾" : "▸"), chipEst(o[0] === "OTROS" ? "OTROS" : o[0]), h("span", null, L.length + (L.length === 1 ? " pedido" : " pedidos") + (L.length ? " · " + plata(L.reduce(function(a, r){ return a + totalPed(r); }, 0)) : "")), h("span", "ay", o[1]));
      gh.onclick = function(){ UI.cerr[o[0]] = ab; try { localStorage.setItem("nvMfCerr", JSON.stringify(UI.cerr)); } catch(e){} repintar(); };
      list.append(gh); if (!ab) return;
      if (!L.length){ list.append(h("div", "mf-vacio", "Nada acá.")); return; }
      L.forEach(function(r){
        var f = h("div", "mf-r" + (UI.sel === r.id ? " on" : ""));
        var c1 = h("div", "c-o"); c1.append(h("b", null, r.orden || (r.canal === "WEB" ? "Web" : "Pedido")), h("small", null, fCorta(r.fecha) + (r.canal ? " · " + String(r.canal).toLowerCase() : ""))); var de = ctx.de && ctx.de(r); if (de) c1.append(de);
        var c2 = h("div", "c-c"); c2.append(h("b", null, limpio(r.cliente) || "Sin nombre")); var ls = lineas(r); c2.append(h("small", null, ls.length + (ls.length === 1 ? " producto" : " productos") + " · " + plata(totalPed(r))));
        var c3 = h("div", "c-p"); c3.append(checklist(r));
        var c4 = h("div", "c-pg"); c4.append(chipPago(r));
        var c5 = h("div", "c-e"); c5.append(h("small", null, envTxt(r)));
        var c6 = h("div", "c-a"); var a = accion(r); if (a){ var b = h("button", "mf-b " + a[1], a[0]); b.type = "button"; b.onclick = function(e){ e.stopPropagation(); a[2](); }; c6.append(b); }
        f.append(c1, c2, c3, c4, c5, c6); f.onclick = function(){ elegir(r); }; list.append(f);
      });
    });
    main.append(list);
    var sel = rows.find(function(r){ return r.id === UI.sel; }) || rows.find(function(r){ return grupo(r) !== "ENTREGADA" && grupo(r) !== "OTROS"; }) || rows[0];
    main.append(detalle(sel));
    w.append(main);
    box.append(w);
    if (UI.modal) pintarModal();
  }

  function detalle(r){
    setTimeout(function(){ if (window.__nvMiraForm) window.__nvMiraForm(); }, 0);
    var d = h("aside", "mf-d" + (UI.sheet ? " sh" : ""));
    if (!r){ d.append(h("div", "sub", "Todavía no hay pedidos mayoristas en este año.")); return d; }
    var x = h("button", "mf-x", "✕"); x.type = "button"; x.setAttribute("aria-label", "Cerrar"); x.onclick = function(){ UI.sheet = false; repintar(); }; d.append(x);
    var top = h("div"); top.append(h("div", "sub", (r.orden ? r.orden + " · " : "") + (r.canal === "WEB" ? "entró de la web el " : "") + fCorta(r.fecha)), h("h3", null, limpio(r.cliente) || "Sin nombre"));
    var e = est(r), sl = h("select"); ESTADOS.concat(ESTADOS.indexOf(e) < 0 ? [e] : []).forEach(function(v){ var o = h("option", null, v.charAt(0) + v.slice(1).toLowerCase()); o.value = v; if (v === e) o.selected = true; sl.append(o); });
    sl.onchange = function(){ cambiarEstado(r, sl.value); };
    var f0 = h("div", "mf-f"), lE = h("label", "w", "Estado"); lE.append(sl); f0.append(lE);
    d.append(top, f0);
    var pr = h("div", "pr"); pr.append(checklist(r)); d.append(pr);

    /* envío y factura */
    var f = h("div", "mf-f");
    var seg = h("div", "mf-seg"); [["", "A definir"], ["suma", "Se suma"], ["destino", "Paga en destino"]].forEach(function(o){ var b = h("button", r.envTipo === o[0] || (!r.envTipo && !o[0]) ? "on" : "", o[1]); b.type = "button"; b.onclick = function(){ cambiarEnvio(r, { envTipo: o[0] }); }; seg.append(b); });
    var lS = h("label", "w", "Envío"); lS.append(seg); f.append(lS);
    if (r.envTipo){
      var via = h("select"); [""].concat(VIAS).forEach(function(v){ var o = h("option", null, v || "Transporte…"); o.value = v; if (v === (r.envVia || "")) o.selected = true; via.append(o); }); via.onchange = function(){ cambiarEnvio(r, { envVia: via.value }); };
      var lV = h("label", r.envTipo === "suma" ? "" : "w", "Transporte"); lV.append(via); f.append(lV);
      if (r.envTipo === "suma"){ var mo = h("input"); mo.type = "text"; mo.inputMode = "numeric"; mo.value = num(r.envio) ? Math.round(num(r.envio)).toLocaleString("es-AR") : ""; mo.placeholder = "$ costo"; mo.onchange = function(){ cambiarEnvio(r, { envio: String(num(mo.value)) }); }; var lM = h("label", null, "Costo de envío"); lM.append(mo); f.append(lM); }
    }
    var sf = h("div", "mf-seg"); [["Sí", "Con factura"], ["No", "Sin factura"]].forEach(function(o){ var b = h("button", (fact(r) ? "Sí" : (r.facturas ? "No" : "")) === o[0] ? "on" : "", o[1]); b.type = "button"; b.onclick = function(){ guardarParcial(r, { facturas: o[0] }).then(repintar); }; sf.append(b); });
    var lF = h("label", "w", "Factura"); lF.append(sf); f.append(lF);
    d.append(f);

    /* la plata */
    var tp = totalProd(r), pl = h("div", "mf-pl"), p = pend(r), P = A(r.pago).join(" ").toUpperCase();
    var linea = function(k, v, cls){ var x = h("div", cls || ""); x.append(h("span", null, k), h("b", null, v)); pl.append(x); };
    linea("Productos", plata(tp));
    linea("Envío", !r.envTipo ? "a definir" : r.envTipo === "suma" ? "+ " + plata(envSuma(r)) : "paga en destino");
    linea("Seña 60%", num(r.sena) > 0 ? plata(r.sena) + " ✓" : p && p.t === "sena" ? plata(p.monto) + " en #movimientos ⏳" : plata(tp * 0.6) + " a cobrar", num(r.sena) > 0 ? "ok" : "");
    linea("Saldo" + (envSuma(r) ? " + envío" : ""), /COMPLETO/.test(P) ? "cobrado ✓" : p && p.t === "saldo" ? plata(p.monto) + " en #movimientos ⏳" : plata(num(r.sena) > 0 ? falta(r) : tp * 0.4 + envSuma(r)) + " a cobrar", /COMPLETO/.test(P) ? "ok" : "");
    linea("Total del pedido", plata(totalPed(r)), "big");
    d.append(pl);

    /* recorrido */
    var idx = ORD.findIndex(function(o){ return o[0] === grupo(r); }), ln = h("div", "mf-ln");
    [["Entró el pedido", fCorta(r.fecha) + (r.canal === "WEB" ? " · desde la web" : ""), 0, true],
     [r.envTipo || idx >= 5 || idx < 1 ? "Envío definido y pedido mandado" : "Falta definir el envío", r.envTipo ? envTxt(r) : "", 1, idx >= 1 && idx < 7 && (!!r.envTipo || idx >= 5)],
     ["Seña aprobada por Pau", num(r.sena) > 0 ? plata(r.sena) + " · en Finanzas" : "", 2, num(r.sena) > 0],
     ["En producción", "Luci revisa stock y crea las tareas", 3, idx >= 3 && idx < 7],
     ["Saldo cobrado", /COMPLETO/.test(P) ? "en Finanzas" : "", 5, /COMPLETO/.test(P)],
     ["Despachada", "etiqueta, guía y seguimiento" + (fact(r) ? " · va a Facturación" : ""), 6, idx === 6]
    ].forEach(function(s){
      var hecho = s[3], ahora = !hecho && idx === s[2] || (!hecho && s[2] === 2 && idx === 1) || (!hecho && s[2] === 5 && idx === 5);
      var row = h("div"), dot = h("span", "d", hecho ? "✓" : ahora ? "●" : ""); dot.style.background = hecho ? "#DCE9D6" : ahora ? "#F7DDE5" : "#F3EEE8"; dot.style.color = hecho ? "#22381E" : ahora ? "#8E2F52" : "#B9A99C";
      var tx = h("div"); var t = h("div", null, s[0]); t.style.color = hecho ? "#2B211C" : ahora ? "#8E2F52" : "#B9A99C"; t.style.fontWeight = "500"; tx.append(t); if ((hecho || ahora) && s[1]) tx.append(h("small", null, s[1]));
      row.append(dot, tx); ln.append(row);
    });
    var lt = h("div"); lt.append(h("div", "sub", "Recorrido"), ln); d.append(lt);

    /* acciones */
    var ac = h("div", "mf-acts"), btn = function(t, cls, fn){ var b = h("button", "mf-b " + cls, t); b.type = "button"; b.onclick = fn; ac.append(b); };
    if (p) ac.append(h("div", "mf-esp", "⏳ " + (p.t === "sena" ? "La seña" : "El saldo") + " de " + plata(p.monto) + " está en #movimientos esperando que Pau lo apruebe."));
    if (e === "POR REVISAR" || e === "ESPERANDO SEÑA") btn("💬 Mandar pedido y seña por WhatsApp", "wa", function(){ abrirWA(r, msgPedido(r)); if (e === "POR REVISAR") cambiarEstado(r, "ESPERANDO SEÑA"); });
    if (e === "POR REVISAR") btn("Pasar a Esperando seña", "cl", function(){ cambiarEstado(r, "ESPERANDO SEÑA"); });
    if (!p && (e === "POR REVISAR" || e === "ESPERANDO SEÑA")) btn("✓ Aprobar sin seña", "cl", function(){ cambiarEstado(r, "PARA HACER"); });
    if (!p && !(num(r.sena) > 0) && !/ENTREGADA|RETIRADO|CANCEL/.test(e)) btn("💰 Registrar seña", "pl", function(){ abrirModal(r, "sena"); });
    if (!p && num(r.sena) > 0 && falta(r) > 0 && !/CANCEL/.test(e)){ if (e === "LISTA") btn("💬 Pedir saldo por WhatsApp", "wa", function(){ abrirWA(r, msgSaldo(r)); }); btn("💰 Registrar saldo", "pl", function(){ abrirModal(r, "saldo"); }); }
    if (SIG[e]) btn("→ Pasar a " + SIG[e].charAt(0) + SIG[e].slice(1).toLowerCase(), "cl", function(){ cambiarEstado(r, SIG[e]); });
    if (e === "LISTA" && falta(r) <= 0) btn("Marcar entregada", "os", function(){ cambiarEstado(r, "ENTREGADA"); });
    btn("✏️ Editar todo", "cl", function(){ if (UI.ctx && UI.ctx.editar) UI.ctx.editar(r); });
    d.append(ac);
    return d;
  }
  function cambiarEnvio(r, c){
    var n = Object.assign({ envTipo: r.envTipo || "", envVia: r.envVia || "", envio: r.envio || "" }, c);
    if (n.envTipo !== "suma") n.envio = "";
    var tmp = Object.assign({}, r, n);
    if (num(r.sena) > 0 && !/COMPLETO/.test(A(r.pago).join(" ").toUpperCase())) n.saldo = String(Math.max(0, totalProd(r) + envSuma(tmp) - num(r.sena)));
    guardarParcial(r, n).then(repintar);
  }

  /* ---------- modal seña / saldo ---------- */
  function abrirModal(r, t){ UI.modal = { id: r.id, t: t, quien: NOM[soy()] ? soy() : "", monto: t === "sena" ? Math.round(totalProd(r) * 0.6) : Math.round(falta(r)), nota: "", file: null }; pintarModal(); }
  function pintarModal(){
    var M = UI.modal, r = ((ST().bzData || {}).may || []).find(function(z){ return z.id === (M && M.id); });
    var viejo = document.getElementById("mfModal"); if (viejo) viejo.remove(); if (!M || !r) return;
    var ov = h("div", "mf-ov"); ov.id = "mfModal"; var st = h("style"); st.textContent = CSS; ov.append(st);
    var mo = h("div", "mf-mo"); mo.setAttribute("role", "dialog");
    mo.append(h("div", null, (r.orden ? r.orden + " · " : "") + limpio(r.cliente)), h("h3", null, M.t === "sena" ? "Registrar seña" : "Registrar saldo"));
    var li = h("label", null, "Monto"), mi = h("input", "mt"); mi.type = "text"; mi.inputMode = "numeric"; mi.value = M.monto ? M.monto.toLocaleString("es-AR") : ""; mi.oninput = function(){ M.monto = num(mi.value); }; li.append(mi); mo.append(li);
    mo.append(h("div", null, M.t === "sena" ? "60% de " + plata(totalProd(r)) + " · podés cambiarlo" : "Lo que falta cobrar (40%" + (envSuma(r) ? " + envío" : "") + ") · podés cambiarlo"));
    var lq = h("label", null, "¿Quién cobró?"), sg = h("div", "mf-seg");
    ["euge", "pau"].forEach(function(q){ var b = h("button", M.quien === q ? "on" : "", NOM[q]); b.type = "button"; b.onclick = function(){ M.quien = q; pintarModal(); }; sg.append(b); }); lq.append(sg); mo.append(lq);
    var lf = h("label", null, "Comprobante (opcional)"), fi = h("input"); fi.type = "file"; fi.accept = "image/*,application/pdf"; fi.onchange = function(){ M.file = fi.files && fi.files[0] || null; }; lf.append(fi); mo.append(lf);
    var ln = h("label", null, "Nota (opcional)"), ta = h("textarea"); ta.rows = 2; ta.value = M.nota; ta.oninput = function(){ M.nota = ta.value; }; ln.append(ta); mo.append(ln);
    mo.append(h("div", null, "Va al chat de #movimientos para que Pau lo apruebe. Al aprobarlo entra a Finanzas de " + (NOM[M.quien] || "quien cobró") + (M.t === "sena" ? " y el pedido pasa a Para hacer." : " y el pedido queda con pago completo.")));
    var rw = h("div", "row"), no = h("button", "mf-b cl", "Cancelar"), ok = h("button", "mf-b pl", "Mandar a #movimientos"); no.type = ok.type = "button"; ok.style.flex = "1";
    no.onclick = function(){ UI.modal = null; ov.remove(); };
    ok.onclick = function(){
      if (!(M.monto > 0)){ toast("Falta el monto"); return; } if (!NOM[M.quien]){ toast("Elegí quién cobró"); return; }
      ok.disabled = true; ok.textContent = "Mandando…";
      registrarPago(r, M.t, M.monto, M.quien, String(M.nota || "").trim(), M.file).then(function(){ UI.modal = null; ov.remove(); toast("Listo: está en #movimientos para aprobar"); repintar(); },
        function(e){ ok.disabled = false; ok.textContent = "Mandar a #movimientos"; toast("No se pudo mandar: " + (e && e.message || e)); });
    };
    rw.append(no, ok); mo.append(rw); ov.append(mo);
    ov.onclick = function(e){ if (e.target === ov){ UI.modal = null; ov.remove(); } };
    document.body.appendChild(ov);
  }

  /* ---------- /saldo y /seña del chat: a qué pedido va ---------- */
  function palabras(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean); }
  var VACIAS = /^(saldo|sena|euge|eugenia|pau|paula|pali|de|del|la|las|el|los|y|a|al|por|en|con|para|sa|srl|sas|transf|transferencia|transfirio|efectivo|eftvo|tarjeta|mp|mercado|pago|pagos|pagaron|cobro|cobre|comprobante|mayorista|venta|cliente|clienta|pedido|whats|parte|resto|final|total|cuenta|nervo|usd|ars|pesos)$/;
  function casi(a, b){ /* igual, comienzo de la palabra, o una letra cambiada, de más o de menos */
    if (a === b) return 2; if (a.length >= 4 && b.indexOf(a) === 0) return 1.5; if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return 0;
    var i = 0; while (i < a.length && a[i] === b[i]) i++;
    if (a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)) return 1;
    return a.length === b.length && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2) ? 1 : 0; }
  function vivos(){ return (((ST().bzData || {}).may) || []).filter(function(r){ return !r.borrado && !/CANCEL|NUNCA|RESERVA/.test(est(r)) && falta(r) > 0; }); }
  function resumenP(r){ return { id: r.id, cliente: limpio(r.cliente), orden: r.orden || "", fecha: fCorta(r.fecha), total: totalPed(r), pagado: pagado(r), falta: falta(r), estado: est(r), esperando: !!pend(r), mov: (pend(r) || {}).mov }; }
  function buscarPago(texto, t){
    var l1 = String(texto || "").replace(/^\s*\/\s*\S+/, "").split("\n")[0].replace(/\$\s*[\d.,]+/g, " ");
    var nro = /\bweb\s*#?\s*(\d{2,6})\b/i.exec(l1), W = palabras(l1.replace(/\b(web|presupuesto)\s*#?\s*\d+/ig, " ")).filter(function(w){ return w.length > 1 && !/^\d+$/.test(w) && !VACIAS.test(w); }), V = vivos();
    if (nro){ var x = V.filter(function(r){ return String(r.orden || "").replace(/\D/g, "") === nro[1]; }); if (x.length) return x.map(resumenP); }
    if (!W.length) return [];
    var pts = V.map(function(r){ var C = palabras(limpio(r.cliente)); C = C.concat(C.join("")); /* "oacisa" = "OACI SA" */ var n = 0, p = 0; W.forEach(function(w){ var m = 0; C.forEach(function(c){ m = Math.max(m, casi(w, c)); }); if (m){ n++; p += m; } }); return { r: r, n: n, p: n * 10 + p }; }).filter(function(x){ return x.n > 0; });
    var mx = pts.reduce(function(a, x){ return Math.max(a, x.p); }, 0); pts = pts.filter(function(x){ return x.p === mx; });
    /* la seña es de un pedido que todavía no la tiene; el saldo, de uno que no se entregó */
    var pref = pts.filter(function(x){ return t === "sena" ? !(pagado(x.r) > 0) : grupo(x.r) !== "ENTREGADA"; }); if (pref.length) pts = pref;
    /* si no coincide todo lo escrito, se muestra para elegir y no se decide solo */
    return pts.map(function(x){ var o = resumenP(x.r); o.dudoso = x.n < W.length; return o; }).sort(function(a, b){ return b.falta - a.falta; });
  }
  function pedidoPago(id){ var r = (((ST().bzData || {}).may) || []).find(function(z){ return z.id === id; }); if (!r) return null; var o = resumenP(r), e = est(r); o.fact = fact(r); o.arranca = /POR REVISAR|ESPERANDO SE/.test(e); return o; }
  function marcarPago(id, mov, t, monto, quien){ var r = (((ST().bzData || {}).may) || []).find(function(z){ return z.id === id; }); if (!r) return Promise.resolve(); var p = pend(r);
    if (mov == null) return Promise.resolve(); if (t && p && String(p.mov) !== String(mov)) return Promise.resolve();
    if (!t && !(p && String(p.mov) === String(mov))) return Promise.resolve();
    return guardarParcial(r, { pend: t ? { t: t, monto: Math.round(monto) || 0, quien: quien || "", at: Date.now(), mov: mov } : "" }).then(repintar, function(){}); }
  window.__nvMayPago = { listo: function(){ return !!(ST().bzData && Array.isArray(ST().bzData.may)); }, buscar: buscarPago, todos: function(){ return vivos().filter(function(r){ return grupo(r) !== "ENTREGADA"; }).map(resumenP).sort(function(a, b){ return b.falta - a.falta; }); }, pedido: pedidoPago, marcar: marcarPago };
  window.__nvMay27 = { pintar: pintar, traerWeb: traerWeb, revisarAprobados: revisarAprobados, _t: { totalProd: totalProd, totalPed: totalPed, falta: falta, pagado: pagado, msgPedido: msgPedido, msgSaldo: msgSaldo } };
  setTimeout(function(){ traerWeb(); revisarAprobados(); repintar(); }, 3000);
  setInterval(function(){ if (document.hidden || !ST().bzData) return; var H = window.__nvHay;
    if (!H || H("may_pedidos", "ventas", 5 * 60e3)) traerWeb(); if (!H || H("movimientos", "senas", 5 * 60e3, "movimientos")) revisarAprobados(); }, 45000);
})();
