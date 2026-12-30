/* ================= Tareas → Plan y SOPs (etapas, pasos, tareas, comentarios, SOPs) ================= */
(function(){
  if (window.__nvPlan) return; window.__nvPlan = 1;
  var TABLA = "plan", LSV = "nvPlanVista";
  var PEOPLE = { euge: "Euge", pau: "Pau", dos: "Las dos" };

  /* ---------- datos iniciales (del doc de 13 pasos) ---------- */
  var SEED = {
    etapas: [["e1","Antes de la venta"],["e2","Durante la venta"],["e3","Después de la venta"]],
    pasos: [
      ["p01","e1","Proveedores y compras","Comprar a tiempo, al precio correcto y sin perseguir a nadie por WhatsApp.","Vigila Grass (precios, semáforo, pedidos) y avisa en el chat.",[
        "Una ficha por proveedor: contacto, web, cómo se paga, días de retiro (Licari, Aurora, Texkabel, Tikka y Entrance retiran en Bicentenario)",
        "Pedidos con estado claro: pedido → pagado → retirado → recibido",
        "Comprobante de pago enviado al proveedor desde el tablero, sin buscarlo en el chat",
        "Revisar precios y stock de los proveedores con web, no solo Grass"]],
      ["p02","e1","Recepción y control","Que lo que entra al depósito esté sano, contado y cargado el mismo día.","Descuenta stock cuando entra una venta y avisa cuando algo está en 0.",[
        "Al recibir: revisar cada pieza (roturas, color, medida) y anotar si falta algo",
        "Cargar el stock en el tablero en el momento, no después",
        "Producción propia: armazones y tejidos con su estado (para llevar, en curso, retirado)",
        "Lo que viene fallado: foto y reclamo al proveedor ese mismo día"]],
      ["p02b","e1","Depósito y stock","Saber siempre qué hay, qué viene en camino y qué ya está vendido, sin contar todo a mano.","Se puede sumar una solapa Stock con los 5 casilleros por producto.",[
        "Dividir por familia: colgantes, apliques, veladores, pantallas, repuestos, packaging",
        "Numerar estantes (A1, A2, B1…) y anotar en cada producto dónde vive",
        "Etiqueta visible en cada estante con nombre y foto chica del producto",
        "Un lugar fijo y separado para Reservado (lo vendido que espera despacho)",
        "Otro lugar para Revisar (fallado, devuelto, sin identificar)",
        "Lo que entra primero, sale primero",
        "Cada vez que llega algo: anotarlo el mismo día, antes de guardarlo",
        "Cada semana (10 min): contar 5–10 productos al azar y comparar con lo anotado",
        "Cada mes: conteo completo de lo que más se vende"],
        {pasos:"Cada producto está en un solo casillero: En camino, En producción, En depósito, Reservado o Salió\nLo que se puede vender es solo lo que está En depósito\nCada vez que algo se mueve, se anota una línea: qué, cuántos, de qué casillero a cuál y quién"}],
      ["p03","e1","Costos y precios","Saber cuánto se gana en cada producto, minorista y mayorista, y no vender a pérdida cuando un proveedor aumenta.","Calcula la ganancia de cada venta.",[
        "Costo al día de cada producto (producción propia y externa), con envío de Bicentenario y kit eléctrico",
        "Margen mínimo acordado por tipo de producto",
        "Cuando un proveedor aumenta: revisar qué precios de la web y del catálogo mayorista hay que mover",
        "Formas de cobro con su costo real (Pago Nube, cuotas, transferencia)"]],
      ["p04","e1","Fotos y ficha de producto","Que cada producto se vea igual de lindo y tenga la misma información, en la web y en el catálogo mayorista.","",[
        "Fotos reales con el mismo estilo: una de producto solo, una de ambiente y una con medida",
        "Descripción con la plantilla común (medidas, materiales, ubicación, cuidados)",
        "Guía de medidas y ubicación (estilo \"Aplique Pisa\") en los más vendidos",
        "Mismo nombre del producto en todos lados: web, catálogo, tablero y facturas"]],
      ["p05","e2","Web: optimización de la tienda","Que quien entra encuentre rápido lo que busca, confíe y compre sin escribirnos.","Carga cada venta web y detecta las canceladas.",[
        "Categorías por ambiente (living, dormitorio, cocina, baño) y por tipo (colgantes, apliques, veladores)",
        "Títulos y descripciones pensados para Google (SEO), con la plantilla común",
        "Envío gratis desde $200.000 bien visible, y cómo se retira en el depósito",
        "Cuotas y descuento por transferencia claros en cada producto",
        "Reseñas y fotos de clientes en la ficha",
        "Revisar la web en el celular y en la compu"]],
      ["p06","e2","Canales: Instagram, WhatsApp y mayoristas","Que cada canal lleve a una venta y que los mayoristas vuelvan a comprar.","",[
        "Instagram: misma estética que la web, con link directo al producto",
        "WhatsApp: respuestas guardadas para las preguntas de siempre (medidas, envío, cuotas, retiro)",
        "Mayoristas: catálogo al día en nervomayorista.com, con y sin marca",
        "Mail mensual a mayoristas (elegir una de las 4 versiones)",
        "Seguimiento de cada mayorista: cuándo compró por última vez y cuándo escribirle"]],
      ["p07","e2","Atención y cierre de la venta","Que nadie que preguntó o dejó un carrito se pierda por falta de respuesta.","Muestra los carritos abandonados.",[
        "Tiempo de respuesta acordado entre Pau y Euge (quién contesta y en qué horario)",
        "Carritos abandonados: mensaje firmado \"Soy Pau de Nervo Design\", cálido, sin ¡ ni ¿",
        "Ventas por WhatsApp cargadas con la plantilla de /nueva venta",
        "Presupuestos a mayoristas con un diseño prolijo y con vencimiento"]],
      ["p08","e2","Cobro y facturación","Que cada peso esté registrado en la cuenta correcta y que la facturación no se pase del tope.","Lee los movimientos del chat y de los mails, y avisa cuánto le queda a cada una para el tope.",[
        "Cada cobro con su comprobante en #movimientos, aprobado por Pau o Euge",
        "Facturar desde el tablero, siempre revisando antes de emitir",
        "Conectar a Pau con ARCA, como ya está Euge",
        "Mirar el tope de facturación de cada una a mitad de mes"]],
      ["p09","e2","Preparación del pedido","Que martes y jueves salga todo completo, bien protegido y sin olvidos.","Arma la lista de pedidos, las etiquetas y los datos para Vía Cargo.",[
        "Lista de pedidos \"Para embalar\" impresa o en el celu, con lo que lleva cada uno",
        "Control antes de cerrar la caja: producto, cantidad, color y medida correctos",
        "Protección según el producto (pantallas tejidas, vidrio, piezas largas)",
        "Etiqueta de envío y etiqueta de frágil puestas",
        "Foto del pedido armado, por si después hay un reclamo"]],
      ["p10","e3","Envío y seguimiento","Que el cliente sepa dónde está su pedido sin tener que preguntar.","Lee las guías de Vía Cargo del mail, las une a cada venta y arma el mensaje listo para copiar.",[
        "Avisar a Lucas (Vía Cargo) para el retiro cada martes y jueves",
        "Mandar el seguimiento el mismo día que llega la guía, con el mensaje de siempre",
        "Marcar el pedido como enviado",
        "Si un envío se demora: avisarle al cliente antes de que pregunte"]],
      ["p11","e3","Postventa: llegada, cambios y reseñas","Que la compra termine bien y deje una reseña o una foto.","",[
        "Cuando el pedido figura entregado: mensaje corto preguntando si llegó bien",
        "Tener escrita la respuesta para cambios y devoluciones (plazos, quién paga el envío, cómo se embala)",
        "Si algo llegó roto: pedir foto, resolver rápido y anotar qué falló en el embalaje",
        "Pasados los 10 días de la entrega: pedir reseña con un cupón de 5–10 % para la próxima compra",
        "Pedir que nos etiqueten si suben foto del producto en casa"]],
      ["p12","e3","Recompra y fidelización","Que el que compró una vez vuelva.","",[
        "Mail post-compra a los 30–60 días con productos que combinan con lo que compró",
        "Lista de clientes que compraron más de una vez, con un trato especial",
        "Mayoristas: mail mensual con el catálogo nuevo",
        "Mayoristas inactivos: si hace 2–3 meses no piden, escribirles a mano"]],
      ["p13","e3","Packaging y etiquetas","Que la caja llegue sana y que abrirla sea lindo. Es lo primero que el cliente toca de Nervo.","",[
        "Etiquetas propias con dibujito de línea: \"Frágil\", \"No aplastar\", \"Este lado arriba\"",
        "Una etiqueta en cada cara grande de la caja, no solo arriba",
        "Cinta o sticker con la \"n.\" para cerrar",
        "Pantallas y vidrios envueltos aparte, con relleno en las 6 caras",
        "Probar una caja armada: sacudirla y apoyarle peso arriba antes de cerrarla",
        "Papel de seda o kraft encima, todo prolijo y en el mismo orden siempre",
        "Tarjeta con \"Tu casa, tu refugio.\", un gracias de Pau y Euge y cómo cuidar el producto",
        "Un QR a Instagram o a la reseña",
        "Checklist pegado en la mesa de armado, para que todas las cajas salgan iguales"]]
    ]
  };

  /* ---------- estado ---------- */
  var DB = {}, LOADED = false, BUSY = false;
  var V = { vista: "", paso: null, tarea: null, sub: "plan", ordenar: false, sopEdit: false, menu: null };
  try { V.vista = localStorage.getItem(LSV) || ""; } catch(e){}

  function N(){ return window.__nv || {}; }
  function ST(){ return N().S || {}; }
  function soy(){ return (ST().soy || "").toLowerCase(); }
  function sb(){ return window.__sb; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function uid(p){ return p + Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
  function toast(m){ try { if (window.toast) return window.toast(m); } catch(e){} var t = document.createElement("div"); t.className = "npl-toast"; t.textContent = m; document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 2200); }
  function list(t){ return Object.keys(DB).map(function(k){ return DB[k]; }).filter(function(o){ return o.t === t && !o._b; }); }
  function byOrden(a, b){ return (a.orden || 0) - (b.orden || 0); }
  function etapas(){ return list("etapa").sort(byOrden); }
  function pasosDe(e){ return list("paso").filter(function(p){ return p.etapa === e; }).sort(byOrden); }
  function tareasDe(p){ return list("tarea").filter(function(t){ return t.paso === p; }).sort(byOrden); }

  /* ---------- guardar / leer ---------- */
  function guardar(o, quiet){
    o.mod = Date.now(); o.modPor = soy();
    DB[o.id] = o;
    var row = { tabla: TABLA, id: o.id, data: o, borrado: false, actualizado: new Date().toISOString(), por: soy() || "nervo" };
    return sb().from("registros").upsert(row, { onConflict: "tabla,id" }).then(function(r){
      if (r.error){ toast("No se pudo guardar: " + r.error.message); throw r.error; }
      if (!quiet) toast("Guardado");
    });
  }
  function guardarVarios(arr){
    var rows = arr.map(function(o){ o.mod = Date.now(); o.modPor = soy(); DB[o.id] = o; return { tabla: TABLA, id: o.id, data: o, borrado: false, actualizado: new Date().toISOString(), por: soy() || "nervo" }; });
    return sb().from("registros").upsert(rows, { onConflict: "tabla,id" }).then(function(r){ if (r.error){ toast("No se pudo guardar: " + r.error.message); throw r.error; } });
  }
  function borrar(o){
    o._b = 1;
    return sb().from("registros").update({ borrado: true, actualizado: new Date().toISOString(), por: soy() || "nervo" }).eq("tabla", TABLA).eq("id", o.id)
      .then(function(r){ if (r.error){ o._b = 0; toast("No se pudo borrar: " + r.error.message); } else toast("Eliminado"); pintar(); });
  }
  function leer(){
    if (!sb() || BUSY) return Promise.resolve();
    BUSY = true;
    return sb().from("registros").select("id,data,borrado").eq("tabla", TABLA).limit(5000).then(function(r){
      BUSY = false;
      if (r.error){ return; }
      var nuevo = {};
      (r.data || []).forEach(function(x){ var o = x.data || {}; o.id = x.id; if (x.borrado) o._b = 1; nuevo[x.id] = o; });
      DB = nuevo; var prim = !LOADED; LOADED = true;
      if (!(r.data || []).length) return sembrar();
      if (prim || !enfocado()) pintar();
    }, function(){ BUSY = false; });
  }
  function sembrar(){
    var arr = [];
    SEED.etapas.forEach(function(e, i){ arr.push({ t: "etapa", id: e[0], nombre: e[1], orden: i + 1 }); });
    SEED.pasos.forEach(function(p, i){
      var o = { t: "paso", id: p[0], etapa: p[1], nombre: p[2], obj: p[3], tablero: p[4], orden: i + 1, resp: "", sop: p[6] || {} };
      arr.push(o);
      p[5].forEach(function(tx, j){ arr.push({ t: "tarea", id: p[0] + "t" + (j + 1), paso: p[0], texto: tx, orden: j + 1, hecha: false, resp: "", fecha: "", coms: [], link: (p[0] === "p01" && j === 0) ? "fichas" : "" }); });
    });
    return guardarVarios(arr).then(function(){ pintar(); });
  }
  function enfocado(){ var a = document.activeElement; return a && ROOT && ROOT.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName); }

  /* ---------- avisos (asignación y @menciones) ---------- */
  function avisar(para, titulo, id){
    para = String(para || "").toLowerCase(); if (!/^(euge|pau)$/.test(para) || para === soy()) return;
    try { sb().functions.invoke("avisos", { body: { accion: "tarea", para: para, titulo: titulo, id: id } }).catch(function(){}); } catch(e){}
  }

  /* ---------- estilos ---------- */
  var CSS = [
    "body.npl-on #summary,body.npl-on #filters,body.npl-on #stockTools,body.npl-on #list,body.npl-on #status,body.npl-on .fab,body.npl-on #fab{display:none!important}",
    "#nplSeg{display:flex;gap:6px;margin:4px 0 12px;font-family:Outfit,system-ui,sans-serif}",
    "#nplSeg button{border:0;font:inherit;font-size:14px;padding:8px 15px;border-radius:999px;background:#F4F1EE;color:#7A6D64;cursor:pointer}",
    "#nplSeg button.on{background:#2B211B;color:#fff}",
    "#nplRoot{font-family:Outfit,system-ui,sans-serif;color:#2B211B;max-width:760px;padding-bottom:120px}",
    "#nplRoot *{box-sizing:border-box}",
    ".npl-card{background:#fff;border:1px solid #EFEBE7;border-radius:16px}",
    ".npl-prog{display:flex;align-items:center;gap:14px;padding:14px 16px;margin-bottom:6px}",
    ".npl-ring{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}",
    ".npl-ring i{width:42px;height:42px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:12.5px;font-weight:600}",
    ".npl-prog b{font-weight:500;font-size:15px;display:block}.npl-prog small{color:#7A6D64;font-size:12.5px}",
    ".npl-tools{margin-left:auto;display:flex;gap:6px}",
    ".npl-btn{border:1px solid #EFEBE7;background:#fff;color:#2B211B;font:inherit;font-size:13px;padding:7px 12px;border-radius:999px;cursor:pointer}",
    ".npl-btn.on{background:#2B211B;color:#fff;border-color:#2B211B}",
    ".npl-btn.dark{background:#5A4334;color:#fff;border-color:#5A4334}",
    ".npl-eh{display:flex;align-items:center;gap:8px;margin:20px 2px 8px}",
    ".npl-eh b{font-size:13px;font-weight:600;letter-spacing:.02em;flex:1}",
    ".npl-eh small{color:#A79B92;font-size:12px}",
    ".npl-ic{border:0;background:transparent;color:#A79B92;font:inherit;font-size:15px;padding:4px 6px;cursor:pointer;border-radius:8px;line-height:1}",
    ".npl-ic:hover{background:#F4F1EE;color:#2B211B}.npl-ic.del:hover{color:#B4533F}",
    ".npl-paso{display:flex;align-items:center;gap:10px;padding:12px 14px;margin-bottom:7px;cursor:pointer;transition:border-color .15s}",
    ".npl-paso:hover{border-color:#DCD4CC}",
    ".npl-paso .bd{flex:1;min-width:0}",
    ".npl-paso .n{font-size:15px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".npl-paso .m{font-size:12.5px;color:#7A6D64;margin-top:3px;display:flex;align-items:center;gap:6px}",
    ".npl-bar{height:4px;background:#F1ECE7;border-radius:3px;overflow:hidden;margin-top:7px}.npl-bar i{display:block;height:100%;background:#5A4334;border-radius:3px}",
    ".npl-dot{width:8px;height:8px;border-radius:50%;flex:none}.d-ok{background:#7FA36B}.d-arm{background:#D9957F}.d-no{background:#D8D1CB}",
    ".npl-av{width:24px;height:24px;border-radius:50%;font-size:10.5px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;flex:none}",
    ".av-euge{background:#EBF1E6;color:#4C6A3E}.av-pau{background:#FBEDE8;color:#9A5A47}.av-dos{background:#ECF1F8;color:#46618A}",
    ".npl-add{display:block;width:100%;border:1.5px dashed #E2DCD6;background:transparent;border-radius:14px;padding:11px;text-align:center;font:inherit;font-size:14px;color:#7A6D64;cursor:pointer;margin-top:4px}",
    ".npl-add:hover{border-color:#B9ADA3;color:#2B211B}",
    ".npl-back{border:0;background:transparent;font:inherit;font-size:14px;color:#7A6D64;padding:4px 0;cursor:pointer;margin-bottom:6px}",
    ".npl-title{font-size:22px;font-weight:600;letter-spacing:-.01em;margin:2px 0 6px;display:flex;align-items:flex-start;gap:6px}",
    ".npl-obj{font-size:14px;color:#7A6D64;line-height:1.5;margin:0 0 10px}",
    ".npl-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}",
    ".npl-sel{border:1px solid #EFEBE7;background:#fff;border-radius:999px;font:inherit;font-size:13px;padding:6px 10px;color:#2B211B}",
    ".npl-tabs{display:flex;border-bottom:1px solid #EFEBE7;margin:6px 0 4px}",
    ".npl-tabs button{border:0;background:transparent;font:inherit;padding:10px 2px;margin-right:20px;font-size:14.5px;color:#7A6D64;cursor:pointer;border-bottom:2px solid transparent}",
    ".npl-tabs button.on{color:#2B211B;font-weight:500;border-bottom-color:#2B211B}",
    ".npl-t{display:flex;gap:10px;align-items:flex-start;padding:12px 2px;border-bottom:1px solid #EFEBE7}",
    ".npl-ck{width:22px;height:22px;border:1.5px solid #CFC6BE;border-radius:50%;flex:none;margin-top:0;display:flex;align-items:center;justify-content:center;background:#fff;cursor:pointer;padding:0}",
    ".npl-ck.on{background:#5A4334;border-color:#5A4334}",
    ".npl-ck.on:after{content:'';width:9px;height:5px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translate(1px,-1px)}",
    ".npl-t .tx{flex:1;min-width:0;cursor:pointer}",
    ".npl-t .tx>span{font-size:14.5px;line-height:1.4}",
    ".npl-t.done .tx>span{color:#A79B92;text-decoration:line-through}",
    ".npl-tm{display:flex;gap:8px;margin-top:5px;align-items:center;font-size:12.5px;color:#7A6D64;flex-wrap:wrap}",
    ".npl-tm .late{color:#B4533F}",
    ".npl-quick{display:flex;gap:8px;margin-top:12px}",
    ".npl-in{flex:1;border:1px solid #EFEBE7;border-radius:12px;padding:11px 12px;font:inherit;font-size:15px;color:#2B211B;background:#fff;min-width:0}",
    ".npl-in:focus{outline:none;border-color:#B9ADA3}",
    ".npl-ta{width:100%;border:1px solid #EFEBE7;border-radius:12px;padding:10px 12px;font:inherit;font-size:15px;line-height:1.5;min-height:90px;resize:vertical;color:#2B211B}",
    ".npl-h4{font-size:12px;letter-spacing:.08em;color:#7A6D64;font-weight:500;margin:18px 0 8px;text-transform:uppercase}",
    ".npl-kv{display:grid;grid-template-columns:90px 1fr;gap:8px 12px;font-size:14.5px;background:#F7F5F3;border-radius:14px;padding:14px}",
    ".npl-kv span:nth-child(odd){color:#7A6D64;font-size:13px}",
    ".npl-ol{margin:0;padding-left:22px;font-size:14.5px;line-height:1.55}.npl-ol li{margin-bottom:6px}",
    ".npl-empty{color:#A79B92;font-size:14px;padding:10px 0}",
    ".npl-foot{display:flex;justify-content:space-between;align-items:center;margin-top:18px;padding-top:12px;border-top:1px solid #EFEBE7;font-size:12.5px;color:#7A6D64;gap:10px}",
    ".npl-note{font-size:13px;color:#46618A;background:#ECF1F8;border-radius:12px;padding:10px 12px;margin:14px 0 0;line-height:1.45}",
    ".npl-fld{display:grid;grid-template-columns:100px 1fr;gap:10px;align-items:center;font-size:14.5px;padding:10px 0;border-bottom:1px solid #EFEBE7}",
    ".npl-fld>span:first-child{color:#7A6D64;font-size:13px}",
    ".npl-c{display:flex;gap:10px;margin-top:14px}",
    ".npl-c .b{background:#F7F5F3;border-radius:14px;padding:9px 12px;font-size:14px;line-height:1.45;flex:1;white-space:pre-wrap;word-break:break-word}",
    ".npl-c .b small{display:block;color:#A79B92;font-size:11.5px;margin-bottom:2px}",
    ".npl-mn{color:#46618A;background:#ECF1F8;border-radius:6px;padding:0 4px;font-weight:500}",
    ".npl-sug{display:flex;gap:6px;margin-top:6px}",
    ".npl-sug button{border:1px solid #EFEBE7;background:#fff;border-radius:999px;padding:5px 10px 5px 5px;font:inherit;font-size:13px;display:inline-flex;align-items:center;gap:6px;cursor:pointer}",
    ".npl-shade{position:fixed;inset:0;background:rgba(30,22,18,.22);z-index:9600}",
    ".npl-sheet{position:fixed;left:0;right:0;bottom:0;z-index:9601;background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -10px 30px rgba(0,0,0,.12);padding:10px 18px calc(18px + env(safe-area-inset-bottom));max-width:520px;margin:0 auto;font-family:Outfit,system-ui,sans-serif;max-height:80vh;overflow:auto}",
    ".npl-sheet .hd{width:38px;height:4px;border-radius:3px;background:#E2DCD6;margin:0 auto 10px}",
    ".npl-sheet h5{margin:4px 0 8px;font-size:14px;color:#7A6D64;font-weight:500}",
    ".npl-sheet button.it{display:flex;width:100%;align-items:center;gap:12px;padding:13px 2px;font:inherit;font-size:15.5px;border:0;border-bottom:1px solid #EFEBE7;background:transparent;color:#2B211B;cursor:pointer;text-align:left}",
    ".npl-sheet button.it:last-child{border:none}.npl-sheet button.it.del{color:#B4533F}",
    ".npl-sheet button.it i{width:22px;text-align:center;font-style:normal;color:#7A6D64}",
    ".npl-toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#2B211B;color:#fff;padding:9px 16px;border-radius:999px;font:14px Outfit,sans-serif;z-index:9700}",
    ".npl-card{border-radius:8px}.npl-btn{border-radius:8px}#nplSeg button{border-radius:8px}#nplSeg button.on{background:#5A4334}.npl-add{border-radius:8px}",
    ".npl-ck.on{background:#7E9E6C;border-color:#7E9E6C}.npl-ck.pr{border-color:#C98AA0;background:linear-gradient(90deg,#C98AA0 50%,#fff 50%)}",
    ".npl-sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:12px}",
    ".npl-sum>div{background:#fff;border:1px solid #ECE7E2;border-radius:8px;padding:12px 14px}.npl-sum b{font-size:22px;font-weight:600;display:block;line-height:1.2}.npl-sum small{font-size:12px;color:#7A6D64}",
    ".npl-topbar{display:flex;justify-content:flex-end;margin:0 0 10px}",
    ".npl-week{background:#fff;border:1px solid #ECE7E2;border-radius:8px;padding:12px 14px;margin-bottom:16px}",
    ".npl-wh{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}.npl-wh b{font-size:15px;font-weight:600}.npl-wh small{color:#7A6D64;font-size:12.5px}",
    ".npl-wr{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #F3EFEB;font-size:14px}",
    ".npl-wr .tx{flex:1;min-width:0;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".npl-wr .f{font-size:12px;color:#7A6D64;white-space:nowrap}.npl-wr .f.late{color:#B4533F}",
    ".npl-ptag{font-size:11px;padding:2px 7px;border-radius:4px;white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis;display:inline-block}",
    ".npl-st{font-size:11px;padding:2px 7px;border-radius:4px;white-space:nowrap}.st-hacer{background:#F1EDE9;color:#7A6D64}.st-proceso{background:#F3E4EA;color:#8A4F65}.st-lista{background:#E2EBDB;color:#3F5E31}",
    ".npl-cols{display:grid;grid-template-columns:1fr;gap:18px}",
    ".npl-colh{display:flex;align-items:center;gap:6px;padding:7px 10px;border-radius:6px;margin-bottom:10px}.npl-colh b{flex:1;font-size:13.5px;font-weight:600}.npl-colh span{font-size:12.5px;font-weight:600}.npl-colh .npl-ic{color:inherit;opacity:.65}",
    ".npl-line{position:relative;padding-left:28px}.npl-line:before{content:'';position:absolute;left:10px;top:10px;bottom:10px;width:2px;background:#ECE7E2}",
    ".npl-node{position:relative;background:#fff;border:1px solid #ECE7E2;border-radius:8px;padding:10px 12px;margin-bottom:8px;cursor:pointer}.npl-node:hover{border-color:#D9D1C9}",
    ".npl-node .d{position:absolute;left:-27px;top:11px;width:20px;height:20px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.5px #ECE7E2;font-size:9.5px;font-weight:700;color:#fff;display:flex;align-items:center;justify-content:center}",
    ".npl-node b{font-size:14px;font-weight:500;display:block;margin-bottom:7px}",
    ".npl-node .m{display:flex;align-items:center;gap:8px;font-size:11.5px;color:#7A6D64}.npl-node .pg{flex:1;height:5px;border-radius:3px;background:#EEE9E4;overflow:hidden}.npl-node .pg i{display:block;height:100%}",
    ".npl-node .ord{display:flex;gap:2px;margin-top:6px}",
    "@media (min-width:900px){#nplRoot{max-width:1200px}.npl-cols{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    "@media (max-width:640px){.npl-sum{grid-template-columns:repeat(2,minmax(0,1fr))}.npl-wr .npl-ptag,.npl-wr .npl-st{display:none}}",
    "@media (max-width:640px){.npl-title{font-size:20px}.npl-kv{grid-template-columns:80px 1fr}}"
  ].join("");
  var st = document.createElement("style"); st.id = "npl-css"; st.textContent = CSS; document.head.appendChild(st);

  /* ---------- helpers de vista ---------- */
  function av(p){ p = p || ""; if (!PEOPLE[p]) return ""; return '<span class="npl-av av-' + p + '" title="' + PEOPLE[p] + '">' + (p === "dos" ? "P+E" : PEOPLE[p][0]) + '</span>'; }
  var ESTN = { hacer: "Para hacer", proceso: "En proceso", lista: "Completa" };
  function tEst(t){ return t.estado || (t.hecha ? "lista" : "hacer"); }
  var ECOL = [["#E2EBDB","#3F5E31","#7E9E6C"],["#F3E4EA","#8A4F65","#C98AA0"],["#ECE4DB","#5A4334","#9C8371"],["#E4ECF5","#46618A","#7F9CC4"],["#ECE7F3","#6A4E86","#A48CC4"]];
  function etCol(eid){ var i = etapas().findIndex(function(e){ return e.id === eid; }); return ECOL[(i < 0 ? 0 : i) % ECOL.length]; }
  function estado(p){
    var ts = tareasDe(p.id), h = ts.filter(function(t){ return tEst(t) === "lista"; }).length, pr = ts.filter(function(t){ return tEst(t) === "proceso"; }).length;
    if (ts.length && h === ts.length) return { c: "d-ok", t: "SOP listo", h: h, n: ts.length };
    if (h || pr || (p.sop && (p.sop.pasos || p.sop.quien))) return { c: "d-arm", t: "En armado", h: h, n: ts.length };
    return { c: "d-no", t: "Sin empezar", h: h, n: ts.length };
  }
  function fechaTxt(f){ if (!f) return ""; var p = f.split("-"); return p.length === 3 ? (+p[2]) + "/" + (+p[1]) : f; }
  function vencida(f){ if (!f) return false; var h = new Date(); h.setHours(0,0,0,0); return new Date(f + "T00:00:00") < h; }
  function personaSel(cls, val, attr){
    return '<select class="npl-sel ' + cls + '" ' + (attr || "") + '><option value="">Sin asignar</option>' +
      ["euge","pau","dos"].map(function(k){ return '<option value="' + k + '"' + (val === k ? " selected" : "") + '>' + PEOPLE[k] + '</option>'; }).join("") + '</select>';
  }
  function conMenciones(s){ return esc(s).replace(/@(Pau|Euge|todas)/gi, function(m){ return '<span class="npl-mn">' + m + '</span>'; }); }
  function cuando(ts){ if (!ts) return ""; var d = new Date(ts); var h = new Date(); var hoy = d.toDateString() === h.toDateString();
    return (hoy ? "hoy" : d.getDate() + "/" + (d.getMonth() + 1)) + " " + String(d.getHours()).padStart(2,"0") + ":" + String(d.getMinutes()).padStart(2,"0"); }

  /* ---------- pantallas ---------- */
  function vGeneral(){
    var todas = list("tarea").filter(function(t){ var p = DB[t.paso]; return p && !p._b; });
    var hechas = todas.filter(function(t){ return tEst(t) === "lista"; }).length, proc = todas.filter(function(t){ return tEst(t) === "proceso"; }).length;
    var pct = todas.length ? Math.round(hechas * 100 / todas.length) : 0;
    var sops = list("paso").filter(function(p){ return estado(p).c === "d-ok"; }).length;
    var h0 = new Date(); h0.setHours(0,0,0,0); var fin = new Date(h0.getFullYear(), 11, 31), dias = Math.max(0, Math.round((fin - h0) / 864e5));
    var h = '<div class="npl-sum"><div><b>' + pct + '%</b><small>' + hechas + ' de ' + todas.length + ' tareas listas</small></div><div><b>' + dias + ' días</b><small>para el 31/12</small></div><div><b>' + sops + '</b><small>SOPs terminados</small></div><div><b>' + proc + '</b><small>tareas en proceso</small></div></div>';
    var lim = new Date(h0.getTime() + 7 * 864e5);
    var sem = todas.filter(function(t){ var e = tEst(t); return e !== "lista" && ((t.fecha && new Date(t.fecha + "T00:00:00") <= lim) || e === "proceso"); })
      .sort(function(a, b){ return String(a.fecha || "9999").localeCompare(String(b.fecha || "9999")); });
    h += '<div class="npl-week"><div class="npl-wh"><b>Esta semana</b><small>' + (sem.length ? sem.length + (sem.length === 1 ? " tarea" : " tareas") : "") + '</small></div>';
    if (!sem.length) h += '<div class="npl-empty" style="padding:6px 0 2px">No hay tareas para esta semana. Poneles fecha o pasalas a "En proceso" y aparecen acá.</div>';
    sem.slice(0, 10).forEach(function(t){
      var e = tEst(t), p = DB[t.paso] || {}, c = etCol(p.etapa), late = t.fecha && vencida(t.fecha);
      h += '<div class="npl-wr"><button class="npl-ck' + (e === "proceso" ? " pr" : "") + '" data-a="t-ck" data-id="' + t.id + '"></button><span class="tx" data-a="t-abrir" data-id="' + t.id + '">' + esc(t.texto) + '</span>' +
        '<span class="npl-ptag" style="background:' + c[0] + ';color:' + c[1] + '">' + esc(p.nombre || "") + '</span><span class="npl-st st-' + e + '">' + ESTN[e] + '</span>' + av(t.resp) +
        '<span class="f' + (late ? " late" : "") + '">' + (t.fecha ? fechaTxt(t.fecha) : "") + '</span></div>';
    });
    h += '</div><div class="npl-topbar"><button class="npl-btn' + (V.ordenar ? " on" : "") + '" data-a="ordenar">' + (V.ordenar ? "Listo" : "Ordenar etapas y pasos") + '</button></div><div class="npl-cols">';
    var num = 0;
    etapas().forEach(function(e, i){
      var ps = pasosDe(e.id), c = etCol(e.id), ok = ps.filter(function(p){ return estado(p).c === "d-ok"; }).length;
      h += '<div><div class="npl-colh" style="background:' + c[0] + ';color:' + c[1] + '"><b>' + esc(e.nombre) + '</b><span>' + ok + '/' + ps.length + '</span>' +
        (V.ordenar ? '<button class="npl-ic" data-a="e-up" data-id="' + e.id + '">←</button><button class="npl-ic" data-a="e-down" data-id="' + e.id + '">→</button><button class="npl-ic del" data-a="e-del" data-id="' + e.id + '">🗑</button>' : "") +
        '<button class="npl-ic" data-a="e-ren" data-id="' + e.id + '" title="Cambiar nombre">✎</button></div><div class="npl-line">';
      ps.forEach(function(p){
        num++; var s = estado(p), pc = s.n ? Math.round(s.h * 100 / s.n) : 0;
        var dc = s.c === "d-no" ? "#D8D1CB" : c[2];
        h += '<div class="npl-node" data-a="' + (V.ordenar ? "" : "abrir") + '" data-id="' + p.id + '"><span class="d" style="background:' + dc + '">' + (s.c === "d-ok" ? "✓" : num) + '</span><b>' + esc(p.nombre) + '</b>' +
          '<div class="m"><div class="pg"><i style="width:' + pc + '%;background:' + c[2] + '"></i></div>' + s.h + '/' + s.n + av(p.resp) + '</div>' +
          (V.ordenar ? '<div class="ord"><button class="npl-ic" data-a="p-up" data-id="' + p.id + '">↑</button><button class="npl-ic" data-a="p-down" data-id="' + p.id + '">↓</button><button class="npl-ic" data-a="p-mover" data-id="' + p.id + '" title="Mover de etapa">⇄</button><button class="npl-ic del" data-a="p-del" data-id="' + p.id + '">🗑</button></div>' : "") + '</div>';
      });
      h += '</div><button class="npl-add" data-a="p-new" data-id="' + e.id + '">+ Paso</button></div>';
    });
    h += '</div><button class="npl-add" style="margin-top:22px" data-a="e-new">+ Nueva etapa</button>';
    return h;
  }

  function vPaso(){
    var p = DB[V.paso]; if (!p || p._b){ V.paso = null; return vGeneral(); }
    var ts = tareasDe(p.id), s = estado(p);
    var ec = etCol(p.etapa), et = DB[p.etapa] || {};
    var h = '<button class="npl-back" data-a="volver">‹ Plan</button>' + (et.nombre ? '<div><span class="npl-ptag" style="background:' + ec[0] + ';color:' + ec[1] + '">' + esc(et.nombre) + '</span></div>' : "") +
      '<div class="npl-title"><span style="flex:1">' + esc(p.nombre) + '</span><button class="npl-ic" data-a="p-ren" data-id="' + p.id + '">✎</button></div>' +
      '<p class="npl-obj" data-a="p-obj" data-id="' + p.id + '" style="cursor:pointer">' + (p.obj ? esc(p.obj) : '<span style="color:#A79B92">+ Agregar objetivo</span>') + '</p>' +
      '<div class="npl-row"><span class="npl-dot ' + s.c + '"></span><span style="font-size:13px;color:#7A6D64">' + s.t + '</span><span style="flex:1"></span>' +
      '<span style="font-size:13px;color:#7A6D64">Responsable</span>' + personaSel("npl-presp", p.resp || "", 'data-id="' + p.id + '"') + '</div>' +
      '<div class="npl-tabs"><button data-a="sub" data-v="plan" class="' + (V.sub === "plan" ? "on" : "") + '">Plan · ' + s.h + '/' + s.n + '</button><button data-a="sub" data-v="sop" class="' + (V.sub === "sop" ? "on" : "") + '">Cómo lo hacemos</button></div>';
    if (V.sub === "plan"){
      if (!ts.length) h += '<div class="npl-empty">Todavía no hay tareas. Escribí la primera abajo.</div>';
      ts.forEach(function(t){
        var nc = (t.coms || []).length;
        var te = tEst(t);
        h += '<div class="npl-t' + (te === "lista" ? " done" : "") + '"><button class="npl-ck' + (te === "lista" ? " on" : te === "proceso" ? " pr" : "") + '" data-a="t-ck" data-id="' + t.id + '" aria-label="Estado"></button>' +
          '<div class="tx" data-a="t-abrir" data-id="' + t.id + '"><span>' + esc(t.texto) + '</span>' +
          (t.link === "fichas" ? '<div class="npl-tm"><a href="#" data-a="ir-fichas" style="color:#46618A;text-decoration:none;font-weight:500">Abrir fichas de proveedores →</a></div>' : "") +
          ((t.resp || t.fecha || nc || te === "proceso") ? '<div class="npl-tm">' + (te === "proceso" ? '<span class="npl-st st-proceso">En proceso</span>' : "") + av(t.resp) + (t.fecha ? '<span class="' + (!t.hecha && vencida(t.fecha) ? "late" : "") + '">' + (t.hecha ? "" : "vence ") + fechaTxt(t.fecha) + '</span>' : "") + (nc ? '<span>💬 ' + nc + '</span>' : "") + '</div>' : "") +
          '</div><button class="npl-ic" data-a="t-menu" data-id="' + t.id + '">⋯</button></div>';
      });
      h += '<div class="npl-quick"><input class="npl-in" id="nplNew" placeholder="+ Escribí una tarea nueva…" enterkeyhint="done"><button class="npl-btn dark" data-a="t-new">Agregar</button></div>';
      if (p.tablero) h += '<div class="npl-note"><b>Lo que hace el tablero:</b> ' + esc(p.tablero) + '</div>';
    } else {
      var so = p.sop || {};
      if (V.sopEdit){
        h += '<div class="npl-h4">Quién</div><input class="npl-in" id="sopQuien" value="' + esc(so.quien || "") + '" placeholder="Ej: Pau (Euge de respaldo)">' +
          '<div class="npl-h4">Cuándo</div><input class="npl-in" id="sopCuando" value="' + esc(so.cuando || "") + '" placeholder="Ej: martes y jueves a la mañana">' +
          '<div class="npl-h4">Con qué</div><input class="npl-in" id="sopConque" value="' + esc(so.conque || "") + '" placeholder="Ej: Tablero → Envíos, etiquetas">' +
          '<div class="npl-h4">Paso a paso (uno por renglón)</div><textarea class="npl-ta" id="sopPasos" rows="6">' + esc(so.pasos || "") + '</textarea>' +
          '<div class="npl-h4">Checklist del día (uno por renglón)</div><textarea class="npl-ta" id="sopCheck" rows="4">' + esc(so.check || "") + '</textarea>' +
          '<div class="npl-h4">Notas</div><textarea class="npl-ta" id="sopNotas" rows="3">' + esc(so.notas || "") + '</textarea>' +
          '<div class="npl-foot"><button class="npl-btn" data-a="sop-cancel">Cancelar</button><button class="npl-btn dark" data-a="sop-save">Guardar</button></div>';
      } else {
        var vacio = !(so.quien || so.cuando || so.conque || so.pasos || so.check || so.notas);
        if (vacio) h += '<div class="npl-empty">Acá queda escrito cómo se hace este paso, para que cualquiera lo pueda seguir. Tocá Editar para escribirlo.</div>';
        else {
          if (so.quien || so.cuando || so.conque) h += '<div class="npl-kv"><span>Quién</span><span>' + esc(so.quien || "—") + '</span><span>Cuándo</span><span>' + esc(so.cuando || "—") + '</span><span>Con qué</span><span>' + esc(so.conque || "—") + '</span></div>';
          var lines = function(s){ return String(s || "").split("\n").map(function(x){ return x.trim(); }).filter(Boolean); };
          if (so.pasos) h += '<div class="npl-h4">Paso a paso</div><ol class="npl-ol">' + lines(so.pasos).map(function(x){ return "<li>" + esc(x) + "</li>"; }).join("") + '</ol>';
          if (so.check){
            var hoyK = "nvPlanChk:" + p.id + ":" + new Date().toDateString(), marc = {};
            try { marc = JSON.parse(localStorage.getItem(hoyK) || "{}"); } catch(e){}
            h += '<div class="npl-h4">Checklist del día</div>' + lines(so.check).map(function(x, i){ return '<div class="npl-t' + (marc[i] ? " done" : "") + '"><button class="npl-ck' + (marc[i] ? " on" : "") + '" data-a="chk" data-id="' + p.id + '" data-i="' + i + '"></button><div class="tx"><span>' + esc(x) + '</span></div></div>'; }).join("");
          }
          if (so.notas) h += '<div class="npl-h4">Notas</div><div style="font-size:14.5px;line-height:1.5;white-space:pre-wrap">' + esc(so.notas) + '</div>';
        }
        var hist = (p.hist || []).slice(-4).reverse().map(function(x){ return cuando(x.at) + " " + (PEOPLE[x.por] || x.por || ""); }).join(" · ");
        h += '<div class="npl-foot"><span>' + (p.sopAt ? "Editado por " + esc(PEOPLE[p.sopPor] || p.sopPor || "") + " · " + cuando(p.sopAt) : "Sin editar todavía") + (hist ? '<br>Historial: ' + hist : "") + '</span><button class="npl-btn dark" data-a="sop-edit">Editar</button></div>';
      }
    }
    return h;
  }

  function vTarea(){
    var t = DB[V.tarea]; if (!t || t._b){ V.tarea = null; return vPaso(); }
    var p = DB[t.paso] || {};
    var h = '<button class="npl-back" data-a="t-volver">‹ ' + esc(p.nombre || "Volver") + '</button>' +
      '<div class="npl-title"><span style="flex:1">' + esc(t.texto) + '</span><button class="npl-ic" data-a="t-ren" data-id="' + t.id + '">✎</button></div>' +
      (t.link === "fichas" ? '<div class="npl-note" style="margin:0 0 6px"><a href="#" data-a="ir-fichas" style="color:#46618A;font-weight:500">Abrir fichas de proveedores →</a></div>' : "") +
      '<div class="npl-fld"><span>Responsable</span><span>' + personaSel("npl-tresp", t.resp || "", 'data-id="' + t.id + '"') + '</span></div>' +
      '<div class="npl-fld"><span>Fecha</span><span><input type="date" class="npl-sel npl-tfecha" data-id="' + t.id + '" value="' + esc(t.fecha || "") + '"></span></div>' +
      '<div class="npl-fld"><span>Estado</span><span style="display:flex;gap:6px;flex-wrap:wrap">' + ["hacer","proceso","lista"].map(function(k){ return '<button class="npl-btn' + (tEst(t) === k ? " on" : "") + '" data-a="t-est" data-v="' + k + '" data-id="' + t.id + '">' + ESTN[k] + '</button>'; }).join("") + '</span></div>' +
      '<div class="npl-h4">Comentarios</div>';
    var cs = t.coms || [];
    if (!cs.length) h += '<div class="npl-empty">Sin comentarios. Escribí @ para mencionar a Pau o a Euge.</div>';
    cs.forEach(function(c, i){
      h += '<div class="npl-c">' + av(c.por) + '<div class="b"><small>' + esc(PEOPLE[c.por] || c.por || "") + ' · ' + cuando(c.at) +
        (c.por === soy() ? ' · <a href="#" data-a="c-del" data-id="' + t.id + '" data-i="' + i + '" style="color:#A79B92">borrar</a>' : "") + '</small>' + conMenciones(c.txt) + '</div></div>';
    });
    h += '<div class="npl-quick"><input class="npl-in" id="nplCom" placeholder="Escribí un comentario… (@ para mencionar)" enterkeyhint="send"><button class="npl-btn dark" data-a="c-new" data-id="' + t.id + '">↑</button></div>' +
      '<div class="npl-sug" id="nplSug" style="display:none"><button data-a="men" data-v="Euge">' + av("euge") + 'Euge</button><button data-a="men" data-v="Pau">' + av("pau") + 'Pau</button></div>' +
      '<div class="npl-foot"><span>' + (t.mod ? "Último cambio: " + esc(PEOPLE[t.modPor] || t.modPor || "") + " · " + cuando(t.mod) : "") + '</span><button class="npl-btn" style="color:#B4533F" data-a="t-del" data-id="' + t.id + '">Eliminar tarea</button></div>';
    return h;
  }

  /* ---------- montaje ---------- */
  var ROOT = null, SEG = null; (window.__nvDeco = window.__nvDeco || []).push(function(){ montar(); });
  function montar(){
    var nv = N(), s = ST(), list0 = document.getElementById("list"), filt = document.getElementById("filters");
    var enTareas = s.tab === "tareas" && list0 && filt;
    if (!enTareas){
      document.body.classList.remove("npl-on");
      if (SEG && SEG.parentNode) SEG.remove();
      if (ROOT && ROOT.parentNode) ROOT.remove();
      return;
    }
    if (!SEG || !SEG.isConnected){
      SEG = document.createElement("div"); SEG.id = "nplSeg";
      SEG.innerHTML = '<button data-v="">Pendientes</button><button data-v="plan">Plan y SOPs</button>';
      SEG.addEventListener("click", function(e){ var b = e.target.closest("button"); if (!b) return; V.vista = b.dataset.v; try { localStorage.setItem(LSV, V.vista); } catch(x){} montar(); if (V.vista) { pintar(); window.scrollTo(0,0); } });
      var sum = document.getElementById("summary");
      (sum || filt).parentNode.insertBefore(SEG, sum || filt);
    }
    [].forEach.call(SEG.children, function(b){ b.classList.toggle("on", (b.dataset.v || "") === (V.vista || "")); });
    if (V.vista === "plan"){
      document.body.classList.add("npl-on");
      if (!ROOT || !ROOT.isConnected){
        ROOT = document.createElement("div"); ROOT.id = "nplRoot";
        list0.parentNode.insertBefore(ROOT, list0.nextSibling);
        ROOT.addEventListener("click", onClick);
        ROOT.addEventListener("change", onChange);
        ROOT.addEventListener("keydown", onKey);
        ROOT.addEventListener("input", onInput);
        pintar();
      }
      if (!LOADED) leer();
    } else {
      document.body.classList.remove("npl-on");
      if (ROOT && ROOT.parentNode) ROOT.remove();
    }
  }
  function pintar(){
    if (!ROOT || !ROOT.isConnected) return;
    if (!LOADED){ ROOT.innerHTML = '<div class="npl-empty">Cargando el plan…</div>'; return; }
    ROOT.innerHTML = V.tarea ? vTarea() : V.paso ? vPaso() : vGeneral();
  }

  /* ---------- acciones ---------- */
  function pedir(msg, val){ var r = window.prompt(msg, val || ""); return r == null ? null : r.trim(); }
  function mover(arr, id, dir){
    var i = arr.findIndex(function(x){ return x.id === id; }), j = i + dir;
    if (i < 0 || j < 0 || j >= arr.length) return;
    var a = arr[i]; arr[i] = arr[j]; arr[j] = a;
    arr.forEach(function(x, k){ x.orden = k + 1; });
    guardarVarios(arr).then(pintar); pintar();
  }
  function hoja(titulo, items){
    cerrarHoja();
    var sh = document.createElement("div"); sh.className = "npl-shade"; sh.id = "nplShade";
    var hj = document.createElement("div"); hj.className = "npl-sheet"; hj.id = "nplSheet";
    hj.innerHTML = '<div class="hd"></div>' + (titulo ? "<h5>" + esc(titulo) + "</h5>" : "") + items.map(function(it, i){ return '<button class="it' + (it.del ? " del" : "") + '" data-i="' + i + '"><i>' + (it.ic || "") + "</i>" + esc(it.t) + "</button>"; }).join("");
    sh.onclick = cerrarHoja;
    hj.onclick = function(e){ var b = e.target.closest("button.it"); if (!b) return; var it = items[+b.dataset.i]; cerrarHoja(); it.fn(); };
    document.body.appendChild(sh); document.body.appendChild(hj);
  }
  function cerrarHoja(){ ["nplShade","nplSheet"].forEach(function(id){ var x = document.getElementById(id); if (x) x.remove(); }); }

  function nuevaTarea(){
    var inp = document.getElementById("nplNew"); var tx = inp && inp.value.trim(); if (!tx) { inp && inp.focus(); return; }
    var ts = tareasDe(V.paso);
    var t = { t: "tarea", id: uid("t"), paso: V.paso, texto: tx, orden: (ts.length ? ts[ts.length - 1].orden : 0) + 1, hecha: false, resp: "", fecha: "", coms: [] };
    guardar(t, true).then(function(){ pintar(); var n = document.getElementById("nplNew"); if (n) n.focus(); }); pintar();
    var n2 = document.getElementById("nplNew"); if (n2) n2.focus();
  }
  function nuevoCom(id){
    var inp = document.getElementById("nplCom"); var tx = inp && inp.value.trim(); if (!tx) return;
    var t = DB[id]; t.coms = (t.coms || []).concat([{ por: soy(), at: Date.now(), txt: tx }]);
    guardar(t, true).then(pintar); pintar();
    var men = tx.match(/@(pau|euge|todas)/gi) || [];
    men.forEach(function(m){ var k = m.slice(1).toLowerCase(); (k === "todas" ? ["pau","euge"] : [k]).forEach(function(pp){ avisar(pp, "💬 Te mencionaron en Plan: " + t.texto, t.id); }); });
  }

  function onClick(e){
    var el = e.target.closest("[data-a]"); if (!el || !ROOT.contains(el)) return;
    var a = el.dataset.a, id = el.dataset.id, o = id ? DB[id] : null;
    if (!a) return;
    if (el.tagName === "A") e.preventDefault();
    switch (a){
      case "ordenar": V.ordenar = !V.ordenar; pintar(); break;
      case "abrir": V.paso = id; V.sub = "plan"; V.sopEdit = false; pintar(); window.scrollTo(0,0); break;
      case "volver": V.paso = null; pintar(); window.scrollTo(0,0); break;
      case "t-volver": V.tarea = null; pintar(); break;
      case "sub": V.sub = el.dataset.v; V.sopEdit = false; pintar(); break;
      case "e-new": { var n = pedir("Nombre de la nueva etapa"); if (!n) return; var es = etapas(); guardar({ t: "etapa", id: uid("e"), nombre: n, orden: (es.length ? es[es.length - 1].orden : 0) + 1 }).then(pintar); pintar(); break; }
      case "e-ren": { var n2 = pedir("Nuevo nombre de la etapa", o.nombre); if (!n2) return; o.nombre = n2; guardar(o).then(pintar); pintar(); break; }
      case "e-up": mover(etapas(), id, -1); break;
      case "e-down": mover(etapas(), id, 1); break;
      case "e-del": if (pasosDe(id).length){ toast("Primero mové o eliminá los pasos de esta etapa"); return; } if (confirm("¿Eliminar la etapa “" + o.nombre + "”?")) borrar(o); break;
      case "p-new": { var n3 = pedir("Nombre del nuevo paso"); if (!n3) return; var ps = pasosDe(id); var np = { t: "paso", id: uid("p"), etapa: id, nombre: n3, obj: "", orden: (ps.length ? ps[ps.length - 1].orden : 0) + 1, resp: "", sop: {} }; guardar(np).then(pintar); V.paso = np.id; V.sub = "plan"; pintar(); break; }
      case "p-ren": { var n4 = pedir("Nuevo nombre del paso", o.nombre); if (!n4) return; o.nombre = n4; guardar(o).then(pintar); pintar(); break; }
      case "p-obj": { var n5 = pedir("Objetivo de este paso", o.obj); if (n5 == null) return; o.obj = n5; guardar(o).then(pintar); pintar(); break; }
      case "p-up": mover(pasosDe(o.etapa), id, -1); break;
      case "p-down": mover(pasosDe(o.etapa), id, 1); break;
      case "p-mover": hoja("Mover “" + o.nombre + "” a…", etapas().filter(function(x){ return x.id !== o.etapa; }).map(function(x){ return { ic: "→", t: x.nombre, fn: function(){ var ps = pasosDe(x.id); o.etapa = x.id; o.orden = (ps.length ? ps[ps.length - 1].orden : 0) + 1; guardar(o).then(pintar); pintar(); } }; })); break;
      case "p-del": if (confirm("¿Eliminar el paso “" + o.nombre + "” y sus tareas?")){ tareasDe(id).forEach(function(t){ borrar(t); }); borrar(o); } break;
      case "t-ck": { var te0 = tEst(o); setEst(o, te0 === "hacer" ? "proceso" : te0 === "proceso" ? "lista" : "hacer"); break; }
      case "t-est": setEst(o, el.dataset.v); break;
      case "t-abrir": V.tarea = id; pintar(); window.scrollTo(0,0); break;
      case "t-new": nuevaTarea(); break;
      case "t-ren": { var n6 = pedir("Cambiar texto de la tarea", o.texto); if (!n6) return; o.texto = n6; guardar(o).then(pintar); pintar(); break; }
      case "t-del": if (confirm("¿Eliminar la tarea “" + o.texto + "”?")){ V.tarea = null; borrar(o); } break;
      case "t-menu": {
        var t = o, ts = tareasDe(t.paso);
        hoja(t.texto, [
          { ic: "👤", t: "Asignar a…", fn: function(){ hoja("Asignar a", ["euge","pau","dos",""].map(function(k){ return { ic: k ? "" : "–", t: k ? PEOPLE[k] : "Sin asignar", fn: function(){ t.resp = k; guardar(t).then(pintar); pintar(); if (k === "dos") { avisar("pau", "📋 Plan: " + t.texto, t.id); avisar("euge", "📋 Plan: " + t.texto, t.id); } else avisar(k, "📋 Plan: " + t.texto, t.id); } }; })); } },
          { ic: "📅", t: "Poner fecha / comentar", fn: function(){ V.tarea = t.id; pintar(); } },
          { ic: "↑", t: "Subir", fn: function(){ mover(ts, t.id, -1); } },
          { ic: "↓", t: "Bajar", fn: function(){ mover(ts, t.id, 1); } },
          { ic: "⇄", t: "Mover a otro paso", fn: function(){ hoja("Mover a…", list("paso").sort(function(a,b){ var ea = (DB[a.etapa]||{}).orden||0, eb = (DB[b.etapa]||{}).orden||0; return ea - eb || a.orden - b.orden; }).filter(function(x){ return x.id !== t.paso; }).map(function(x){ return { ic: "→", t: x.nombre, fn: function(){ var d = tareasDe(x.id); t.paso = x.id; t.orden = (d.length ? d[d.length - 1].orden : 0) + 1; guardar(t).then(pintar); pintar(); } }; })); } },
          { ic: "✎", t: "Cambiar texto", fn: function(){ var n7 = pedir("Cambiar texto de la tarea", t.texto); if (!n7) return; t.texto = n7; guardar(t).then(pintar); pintar(); } },
          { ic: "🗑", t: "Eliminar tarea", del: true, fn: function(){ if (confirm("¿Eliminar la tarea “" + t.texto + "”?")) borrar(t); } }
        ]); break;
      }
      case "ir-fichas": if (window.__nvFichasAbrir) window.__nvFichasAbrir(); break;
      case "c-new": nuevoCom(id); break;
      case "c-del": { var i = +el.dataset.i; if (!confirm("¿Borrar este comentario?")) return; o.coms.splice(i, 1); guardar(o, true).then(pintar); pintar(); break; }
      case "men": { var inp = document.getElementById("nplCom"); if (!inp) return; inp.value = inp.value.replace(/@\w*$/, "") + "@" + el.dataset.v + " "; inp.focus(); document.getElementById("nplSug").style.display = "none"; break; }
      case "sop-edit": V.sopEdit = true; pintar(); break;
      case "sop-cancel": V.sopEdit = false; pintar(); break;
      case "sop-save": {
        var p = DB[V.paso], g = function(x){ var n = document.getElementById(x); return n ? n.value.trim() : ""; };
        p.sop = { quien: g("sopQuien"), cuando: g("sopCuando"), conque: g("sopConque"), pasos: g("sopPasos"), check: g("sopCheck"), notas: g("sopNotas") };
        if (p.sopAt) p.hist = (p.hist || []).concat([{ at: p.sopAt, por: p.sopPor }]).slice(-10);
        p.sopAt = Date.now(); p.sopPor = soy(); V.sopEdit = false;
        guardar(p).then(pintar); pintar(); break;
      }
      case "chk": {
        var k = "nvPlanChk:" + id + ":" + new Date().toDateString(), m = {};
        try { m = JSON.parse(localStorage.getItem(k) || "{}"); } catch(x){}
        m[el.dataset.i] = !m[el.dataset.i]; try { localStorage.setItem(k, JSON.stringify(m)); } catch(x){}
        pintar(); break;
      }
    }
  }
  function setEst(o, e){ o.estado = e; o.hecha = e === "lista"; o.hechaAt = o.hecha ? Date.now() : 0; o.hechaPor = o.hecha ? soy() : ""; guardar(o, true).then(pintar); pintar(); }
  function onChange(e){
    var el = e.target, id = el.dataset.id, o = id && DB[id]; if (!o) return;
    if (el.classList.contains("npl-presp")){ o.resp = el.value; guardar(o).then(pintar); }
    if (el.classList.contains("npl-tresp")){ o.resp = el.value; guardar(o).then(pintar); if (o.resp === "dos"){ avisar("pau", "📋 Plan: " + o.texto, o.id); avisar("euge", "📋 Plan: " + o.texto, o.id); } else avisar(o.resp, "📋 Plan: " + o.texto, o.id); }
    if (el.classList.contains("npl-tfecha")){ o.fecha = el.value; guardar(o).then(pintar); }
  }
  function onKey(e){
    if (e.key !== "Enter" || e.shiftKey || e.isComposing) return;
    if (e.target.id === "nplNew"){ e.preventDefault(); nuevaTarea(); }
    if (e.target.id === "nplCom"){ e.preventDefault(); nuevoCom(V.tarea); }
  }
  function onInput(e){
    if (e.target.id !== "nplCom") return;
    var sg = document.getElementById("nplSug"); if (sg) sg.style.display = /@\w*$/.test(e.target.value) ? "flex" : "none";
  }

  /* ---------- ciclo ---------- */
  setInterval(montar, 600); setTimeout(montar, 200);
  setInterval(function(){ if (V.vista === "plan" && ROOT && ROOT.isConnected && !document.hidden && !document.getElementById("nplSheet")) leer(); }, 20000);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden && V.vista === "plan" && ROOT && ROOT.isConnected) leer(); });
})();

/* ================= Proveedores → Fichas de proveedores (diseño Agenda) ================= */
(function(){
  if (window.__nvFichas) return; window.__nvFichas = 1;
  var TABLA = "fichas", LSV = "nvProvVista";
  var DB = {}, LOADED = false, BUSY = false, ROOT = null, SEG = null;
  var V = { vista: "fichas", id: null, q: "" };
  try { var lv = localStorage.getItem(LSV); if (lv !== null) V.vista = lv; } catch(e){}
  var CAMPOS = [
    ["contacto","Contacto","user"],["tel","Teléfono","tel"],["direccion","Dirección","map"],["ciudad","Ciudad / zona","pin"],["horario","Horario","clock"],
    ["transporte","Transporte para el retiro","truck"],["web","Web","globe"],["pago","Forma de pago","card"]
  ];
  var IC = {
    wa: '<path d="M4 20l1.3-3.8A8 8 0 1 1 8 19.2z"/><path d="M9 9.5c.3 1.8 1.7 3.6 3.6 4.3l1.2-1 1.7.8"/>',
    tel: '<path d="M5 4h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    map: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    pin: '<path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3z"/><path d="M9 4v13M15 7v13"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6 8.5-6"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 2.5 14.5 0 17M12 3.5c-2.5 2.5-2.5 14.5 0 17"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    box: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
    note: '<path d="M5 4h10l4 4v12H5z"/><path d="M14 4v5h5M8 13h8M8 17h5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
    send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>'
  };
  function ic(n, cls){ return '<svg class="nfi-ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24">' + (IC[n] || IC.tag) + '</svg>'; }
  var PAL = [["#F3E4EA","#8A4F65"],["#E2EBDB","#3F5E31"],["#E4ECF5","#46618A"],["#ECE4DB","#5A4334"],["#ECE7F3","#6A4E86"],["#E0EEEB","#3C6E66"]];
  function col(n){ var h = 0; String(n || "").split("").forEach(function(c){ h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return PAL[h % PAL.length]; }

  function N(){ return window.__nv || {}; }
  function ST(){ return N().S || {}; }
  function soy(){ return (ST().soy || "").toLowerCase(); }
  function sb(){ return window.__sb; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function uid(p){ return p + Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
  function toast(m){ var t = document.createElement("div"); t.className = "npl-toast"; t.textContent = m; document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 2000); }
  function fichas(){ return Object.keys(DB).map(function(k){ return DB[k]; }).filter(function(o){ return !o._b; }).sort(function(a,b){ return String(a.nombre).localeCompare(String(b.nombre)); }); }
  function pedir(msg, val){ var r = window.prompt(msg, val || ""); return r == null ? null : r.trim(); }

  function guardar(o, quiet){
    o.mod = Date.now(); o.modPor = soy(); DB[o.id] = o;
    return sb().from("registros").upsert({ tabla: TABLA, id: o.id, data: o, borrado: false, actualizado: new Date().toISOString(), por: soy() || "nervo" }, { onConflict: "tabla,id" })
      .then(function(r){ if (r.error){ toast("No se pudo guardar: " + r.error.message); throw r.error; } if (!quiet) toast("Guardado"); });
  }
  function leer(){
    if (!sb() || BUSY) return Promise.resolve(); BUSY = true;
    return sb().from("registros").select("id,data,borrado").eq("tabla", TABLA).limit(2000).then(function(r){
      BUSY = false; if (r.error) return;
      var n = {}; (r.data || []).forEach(function(x){ var o = x.data || {}; o.id = x.id; if (x.borrado) o._b = 1; n[x.id] = o; });
      DB = n; var prim = !LOADED; LOADED = true;
      var a = document.activeElement; if (prim || !(a && ROOT && ROOT.contains(a) && /INPUT|TEXTAREA/.test(a.tagName))) pintar();
    }, function(){ BUSY = false; });
  }

  /* ---------- abierto / cerrado según el horario ---------- */
  var DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  function diaIdx(w){ w = w.toLowerCase().replace("miercoles","miércoles").replace("sabado","sábado"); for (var i = 0; i < 7; i++) if (w.indexOf(DIAS[i].slice(0,3)) === 0) return i; return -1; }
  function horario(h){
    h = String(h || "").toLowerCase(); if (!h) return null;
    var m = h.match(/(\d{1,2})(?:[:.](\d{2}))?\s*(?:hs|h)?\s*(?:a|-|–|al)\s*(\d{1,2})(?:[:.](\d{2}))?/); if (!m) return null;
    var ab = +m[1] + (+m[2] || 0) / 60, ci = +m[3] + (+m[4] || 0) / 60; if (ci <= ab) return null;
    var dias = [1,2,3,4,5];
    var r = h.match(/(lun|mar|mi[eé]|jue|vie|s[aá]b|dom)[a-záé]*\s*(?:a|-|–|al)\s*(lun|mar|mi[eé]|jue|vie|s[aá]b|dom)[a-záé]*/);
    if (r){ var a = diaIdx(r[1]), b = diaIdx(r[2]); if (a >= 0 && b >= 0){ dias = []; for (var i = a; ; i = (i + 1) % 7){ dias.push(i); if (i === b) break; } } }
    return { dias: dias, ab: ab, ci: ci };
  }
  function hh(x){ var H = Math.floor(x), M = Math.round((x - H) * 60); return H + (M ? ":" + String(M).padStart(2,"0") : "") + " h"; }
  function estadoAbierto(f){
    var H = horario(f.horario); if (!H) return null;
    var now = new Date(), d = now.getDay(), t = now.getHours() + now.getMinutes() / 60;
    if (H.dias.indexOf(d) >= 0 && t >= H.ab && t < H.ci) return { on: true, t: "Abierto · cierra " + hh(H.ci) };
    for (var k = 0; k < 8; k++){
      var dd = (d + k) % 7; if (H.dias.indexOf(dd) < 0) continue;
      if (k === 0 && t >= H.ab) continue;
      return { on: false, t: "Abre " + (k === 0 ? "hoy" : k === 1 ? "mañana" : "el " + DIAS[dd]) + " " + hh(H.ab) };
    }
    return null;
  }
  function badge(f){ var e = estadoAbierto(f); return e ? '<span class="nfi-open ' + (e.on ? "on" : "") + '"><i></i>' + e.t + '</span>' : ""; }

  /* ---------- helpers ---------- */
  function telLimpio(t){ return String(t || "").replace(/\D/g, ""); }
  function extraDe(f, re){ var x = (f.extras || []).find(function(e){ return re.test(e.k || ""); }); return x ? x.v : ""; }
  function aliasDe(f){
    var a = extraDe(f, /alias/i); if (a) return a;
    var pv = ST().proveedores || [], n = String(f.nombre || "").toLowerCase().split(/\s+/)[0];
    var m = pv.find(function(p){ return n && String(p.proveedor || "").toLowerCase().indexOf(n) === 0; });
    return m && m.alias ? m.alias : "";
  }
  function copiar(t, msg){
    function viejo(){ var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch(e){} ta.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(viejo); else viejo();
    toast(msg || "Copiado ✓");
  }
  function hoja(html, onReady, modal){
    var sh = document.createElement("div"); sh.className = "npl-shade";
    var hj = document.createElement("div"); hj.className = "npl-sheet nfi-modal"; hj.innerHTML = html;
    function cerrar(){ sh.remove(); hj.remove(); }
    sh.onclick = cerrar; document.body.appendChild(sh); document.body.appendChild(hj);
    if (onReady) onReady(hj, cerrar);
  }

  /* ---------- pedir retiro ---------- */
  var DEST = ["Datos del destinatario:", "Nervo Design", "Dirección: La Pampa 1895, Córdoba Capital, CP 5000.", "Teléfono: 3512124025", "Email: nervodesigncba@gmail.com"];
  function punto(s){ s = String(s || "").trim(); return s && !/[.!?]$/.test(s) ? s + "." : s; }
  function diaTxt(v){ if (!v) return ""; var d = new Date(v + "T12:00:00"); return DIAS[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1); }
  function textoRetiro(f, dia, bultos){
    var cu = extraDe(f, /cuit/i), ml = extraDe(f, /^mail/i), L = [];
    L.push("Solicito el retiro el día " + diaTxt(dia) + " en:", "");
    L.push(f.nombre + (cu ? " / CUIT/CUIL: " + cu : ""));
    if (f.direccion) L.push("Dirección: " + punto(f.direccion));
    if (f.horario) L.push("Horario: " + punto(f.horario));
    var ct = [f.contacto, f.tel].filter(Boolean).join(" · "); if (ct) L.push("Contacto: " + ct);
    if (ml) L.push("Email: " + ml);
    L.push("Cantidad de bultos: " + (bultos || ""), "");
    return L.concat(DEST).join("\n");
  }
  function retiro(f){
    var d = new Date(); d.setDate(d.getDate() + 1); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
    var dia = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    hoja('<h5 class="nfi-sh-t">Pedir retiro · ' + esc(f.nombre) + '</h5>' +
      '<div class="nfi-sh-row"><label>Día del retiro<input type="date" id="nfiDia" class="npl-in" value="' + dia + '"></label>' +
      '<label style="width:110px;flex:none">Bultos<input type="number" min="1" inputmode="numeric" id="nfiBul" class="npl-in" placeholder="—"></label></div>' +
      '<pre id="nfiTxt" class="nfi-pre"></pre>' +
      '<div class="nfi-sh-btns"><button class="npl-btn dark" id="nfiCop">Copiar</button><button class="npl-btn" id="nfiWa">Mandar por WhatsApp</button></div>',
      function(hj, cerrar){
        function txt(){ return textoRetiro(f, hj.querySelector("#nfiDia").value, hj.querySelector("#nfiBul").value.trim()); }
        function upd(){ hj.querySelector("#nfiTxt").textContent = txt(); }
        hj.addEventListener("input", upd); upd();
        hj.querySelector("#nfiCop").onclick = function(){ copiar(txt()); cerrar(); };
        hj.querySelector("#nfiWa").onclick = function(){ window.open("https://wa.me/?text=" + encodeURIComponent(txt()), "_blank"); cerrar(); };
      });
  }

  /* ---------- estilos ---------- */
  var CSS = [
    "body.nfi-on #list{display:none!important}",
    "#nfiSeg{display:flex;gap:6px;margin:4px 0 14px;font-family:Outfit,system-ui,sans-serif}",
    "#nfiSeg button{border:0;font:inherit;font-size:14px;padding:8px 15px;border-radius:999px;background:#F4F1EE;color:#7A6D64;cursor:pointer}",
    "#nfiSeg button.on{background:#2B211B;color:#fff}",
    "#nfiSeg{flex-wrap:wrap}",
    ".nlu-hero{display:flex;gap:14px;align-items:center;padding:18px 20px;background:#F3E4EA;border:1px solid #EAD6DE;border-radius:10px;margin-bottom:18px}",
    ".nlu-av{width:50px;height:50px;border-radius:12px;background:#fff;display:grid;place-items:center;font-weight:700;font-size:22px;color:#8A4F65;border:1px solid #EAD6DE;flex:none}",
    ".nlu-h{font-size:21px;font-weight:700}.nlu-hero p{margin:2px 0 0;color:#6E5560;font-size:14px}",
    ".nlu-sec{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#7A6D64;font-weight:600;margin:6px 0 10px}.nlu-sec span{text-transform:none;letter-spacing:0;font-weight:400;color:#ABA097;margin-left:6px}",
    ".nlu-empty{padding:14px;border:1px dashed #E3DCD5;border-radius:9px;color:#7A6D64;font-size:14px;margin-bottom:20px}",
    ".nlu-msgs{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin-bottom:22px}.nlu-msg{min-width:0}",
    ".nlu-msg{display:flex;gap:12px;align-items:center;padding:11px 13px;border:1px solid #EFEBE7;border-radius:9px;background:#fff}",
    ".nlu-dot{width:34px;height:34px;border-radius:8px;display:grid;place-items:center;font-size:16px;flex:none}",
    ".nlu-msg .t{flex:1;min-width:0;font-size:14.5px;line-height:1.35}.nlu-msg .t small{display:block;color:#7A6D64;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".nlu-msg .bt{display:flex;gap:6px;flex:none}",
    ".nlu-btn{padding:8px 12px;border-radius:7px;font:inherit;font-size:13.5px;font-weight:500;border:1px solid #E3DCD5;background:#fff;color:#2A211C;white-space:nowrap;cursor:pointer}",
    ".nlu-btn.dk{background:#5A4334;color:#fff;border-color:#5A4334}.nlu-btn.pk{background:#8A4F65;color:#fff;border-color:#8A4F65}.nlu-btn.ghost{padding:8px 10px;color:#7A6D64}",
    ".nlu-cols{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}",
    ".nlu-col{border-radius:9px;padding:10px;min-width:0}.nlu-col.vac{opacity:.75}",
    ".nlu-ch{font-size:14px;font-weight:600;display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.nlu-ch em{font-style:normal;font-weight:500;font-size:12px;background:#fff;border-radius:20px;padding:1px 8px;color:#7A6D64}",
    ".nlu-card{background:#fff;border-radius:7px;padding:8px 10px;margin-bottom:6px;font-size:13px;cursor:pointer;min-width:0}.nlu-card.mas{color:#7A6D64;cursor:default}",
    ".nlu-card b{display:block;font-size:13.5px;font-weight:600}.nlu-card span,.nlu-card small{display:block;color:#7A6D64;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nlu-card small{font-size:11.5px;color:#8A4F65}",
    ".nlu-det{font-size:14.5px;line-height:1.5;background:#FAF8F6;border-radius:8px;padding:10px 12px;max-height:180px;overflow:auto}",
    ".nlu-mini{font-size:13px;color:#7A6D64;margin-top:8px}",
    ".nlu-steps{display:flex;flex-wrap:wrap;gap:6px}",
    ".nlu-step{display:flex;align-items:center;gap:6px;border:1px solid #E3DCD5;background:#fff;border-radius:8px;padding:9px 12px;font:inherit;font-size:14px;cursor:pointer;color:#2A211C}",
    ".nlu-step i{font-style:normal;font-size:11px;width:18px;height:18px;border-radius:50%;background:rgba(0,0,0,.06);display:grid;place-items:center}",
    ".nlu-tipo{margin-top:12px;font-size:12.5px;color:#7A6D64;display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
    ".nlu-tipo button{border:1px solid #E3DCD5;background:#fff;border-radius:7px;padding:6px 10px;font:inherit;font-size:12.5px;color:#7A6D64;cursor:pointer}.nlu-tipo button.on{background:#F3E4EA;border-color:#EAD6DE;color:#8A4F65}",
    "@media (max-width:640px){.nlu-msg{flex-wrap:wrap}.nlu-msg .t{flex:1 1 calc(100% - 50px)}.nlu-msg .bt{width:100%;padding-left:0;box-sizing:border-box;flex-wrap:wrap}.nlu-msg .bt .nlu-btn:not(.ghost){flex:1}}",
    "@media (min-width:700px){.nlu-cols{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    "@media (min-width:1150px){.nlu-cols{grid-template-columns:repeat(6,minmax(0,1fr))}}",
    ".nlu-av{overflow:hidden;border-radius:50%!important;border:3px solid #fff!important;box-shadow:0 4px 14px rgba(138,79,101,.18);width:58px!important;height:58px!important}",
    ".nlu-av img{width:100%;height:100%;object-fit:cover;display:block;animation:nluResp 4s ease-in-out infinite;transform-origin:50% 90%}",
    "@keyframes nluResp{0%,100%{transform:translateY(0) rotate(0) scale(1.04)}30%{transform:translateY(-3%) rotate(-2deg) scale(1.06)}60%{transform:translateY(1%) rotate(1.5deg) scale(1.04)}}",
    "@media (prefers-reduced-motion:reduce){.nlu-av img{animation:none}}",
    ".nlu-rut{border:1px solid #EFEBE7;border-radius:10px;background:#fff;padding:14px 16px;margin-bottom:22px}",
    ".nlu-sal{font-size:16px;font-weight:600;margin-bottom:6px}",
    ".nlu-rut ul{margin:0 0 4px;padding-left:20px;font-size:14.5px;line-height:1.55;color:#3A2E27}",
    ".nlu-tar{margin-top:10px;padding-top:10px;border-top:1px solid #F4F0EC}.nlu-tar b{display:block;font-size:13.5px;font-weight:600;color:#8A4F65;margin-bottom:6px}",
    ".nlu-tr{display:flex;align-items:center;gap:8px;font-size:14px;padding:5px 0;cursor:pointer;min-width:0}.nlu-tr em{font-style:normal;font-size:11.5px;color:#ABA097;white-space:nowrap}",
    ".nlu-tr .p{width:8px;height:8px;border-radius:50%;background:#DCD3CB;flex:none}.nlu-tr .p-alta{background:#8A4F65}.nlu-tr .p-media{background:#C98AA0}",
    "#nfiRoot{font-family:Outfit,system-ui,sans-serif;color:#241C17;max-width:980px;padding-bottom:120px}",
    "#nfiRoot *{box-sizing:border-box}",
    ".nfi-ic{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}",
    ".nfi-top{display:flex;gap:10px;align-items:center;margin-bottom:14px;max-width:640px}",
    ".nfi-q{flex:1;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #EFEBE7;border-radius:14px;padding:0 12px;color:#ABA097}",
    ".nfi-q input{flex:1;border:0;background:transparent;font:inherit;font-size:15px;padding:12px 0;color:#241C17;outline:none;min-width:0}",
    ".nfi-plus{width:46px;height:46px;border-radius:14px;background:#241C17;color:#fff;border:0;font-size:22px;cursor:pointer;flex:none}",
    ".nfi-list{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;max-width:100%}.nfi-list>*{min-width:0;max-width:100%;box-sizing:border-box}",
    ".nfi-it{display:flex;gap:13px;padding:14px;border:1px solid #EFEBE7;border-radius:10px;background:#fff;align-items:center;cursor:pointer;transition:transform .15s,box-shadow .15s}",
    ".nfi-it:hover{box-shadow:0 8px 22px rgba(36,28,23,.07);transform:translateY(-1px)}",
    ".nfi-av{width:50px;height:50px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:19px;flex:none}",
    ".nfi-it .bd{flex:1;min-width:0}",
    "@media (min-width:760px){.nfi-list.nfi-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (min-width:1180px){.nfi-list.nfi-cards{grid-template-columns:repeat(3,minmax(0,1fr))}}",
    ".nfc{background:#fff;border:1px solid #EFE8E3;border-radius:18px;overflow:hidden;cursor:pointer;transition:box-shadow .18s,transform .18s;display:flex;flex-direction:column}.nfc:hover{box-shadow:0 12px 30px rgba(60,40,30,.09);transform:translateY(-2px)}",
    ".nfc-cv{height:118px;display:grid;grid-template-columns:repeat(3,1fr);gap:2px}.nfc-cv div{display:flex;align-items:flex-end;justify-content:flex-end;padding:6px 8px}.nfc-cv div:not(:first-child){justify-content:flex-start}.nfc-cv span{font-size:11px;color:#fff;font-weight:500;text-shadow:0 1px 3px rgba(0,0,0,.35);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:100%}",
    ".nfc-bd{padding:0 16px 16px;margin-top:-22px;display:flex;flex-direction:column}.nfc-av{width:46px;height:46px;border-radius:13px;border:3px solid #fff;display:grid;place-items:center;font-weight:600;font-size:18px;box-sizing:border-box}",
    ".nfc-t{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}.nfc-t b{font-size:17px;color:#2F2624}.nfc-t .nfi-open{margin:0}.nfc-s{color:#8C7F79;font-size:12.5px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".nfc-st{display:flex;gap:4px;margin:12px 0 4px}.nfc-st i{flex:1;height:5px;border-radius:4px;background:#EFE8E3}.nfc-st i.d{background:#924767}.nfc-stl{font-size:11.5px;color:#8C7F79}",
    ".nfc-mn{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:12px}.nfc-mn div{background:#F7F2EE;border-radius:10px;padding:7px 8px;font-size:11px;color:#8C7F79;min-width:0}.nfc-mn b{display:block;font-size:14px;color:#2F2624;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nfc-mn b.r{color:#A3473B}",
    ".nfc-ac{display:flex;gap:6px;margin-top:12px}.nfc-ac>*{flex:1;text-align:center;font-size:12px;background:#F7F2EE;border-radius:9px;padding:8px 0;color:#2F2624;text-decoration:none;white-space:nowrap}.nfc-ac>*:hover{background:#EFE6E0}.nfc-ac .off{opacity:.4}",
    ".nfi-pv{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.nfi-pv .nfi-open{margin:0}",
    ".nfi-pv .ch{display:inline-flex;align-items:center;font-size:12px;font-weight:500;padding:3px 9px;border-radius:6px;white-space:nowrap}",
    ".nfi-it b{font-weight:600;font-size:16px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".nfi-it small{display:block;color:#7A6D64;font-size:13px;margin:2px 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".nfi-open{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:500;padding:3px 9px;border-radius:20px;background:#F3EFEB;color:#7A6D64}",
    ".nfi-open{white-space:nowrap}",
    ".nfi-open i{width:6px;height:6px;border-radius:50%;background:currentColor}",
    ".nfi-open.on{background:#E3F0DF;color:#3F7A4A}",
    ".nfi-wa{width:42px;height:42px;border-radius:50%;background:#E3F0DF;color:#3F7A4A;display:flex;align-items:center;justify-content:center;flex:none;text-decoration:none}",
    ".nfi-back{border:0;background:transparent;font:inherit;font-size:14px;color:#7A6D64;padding:2px 0 10px;cursor:pointer}",
    ".nfi-ficha{background:#fff;border-radius:14px;box-shadow:0 14px 40px rgba(36,28,23,.08);border:1px solid #F0EBE6;overflow:hidden}",
    ".nfi-hero{padding:22px 22px 18px}",
    ".nfi-hr{display:flex;gap:16px;align-items:center}",
    ".nfi-hr .av{width:68px;height:68px;border-radius:12px;background:rgba(255,255,255,.75);display:flex;align-items:center;justify-content:center;font-size:27px;font-weight:700;flex:none}",
    ".nfi-hr .nm{flex:1;min-width:0}",
    ".nfi-name{font-size:25px;font-weight:700;letter-spacing:-.02em;line-height:1.1;margin:0 0 3px}",
    ".nfi-hr p{margin:0 0 8px;font-size:14px;opacity:.8}",
    ".nfi-hr .nfi-open{background:rgba(255,255,255,.7);color:inherit}.nfi-hr .nfi-open.on{background:#fff;color:#3F7A4A}",
    ".nfi-edit{align-self:flex-start;border:0;background:rgba(255,255,255,.6);color:inherit;font:inherit;font-size:13px;padding:7px 12px;border-radius:8px;cursor:pointer}",
    ".nfi-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}",
    ".nfi-act{display:inline-flex;align-items:center;gap:8px;background:#fff;border-radius:8px;padding:9px 15px 9px 12px;font-size:14px;font-weight:500;text-decoration:none;color:#241C17;box-shadow:0 2px 8px rgba(36,28,23,.06);cursor:pointer}",
    ".nfi-act.wa{background:#2F6A3A;color:#fff}",
    ".nfi-act.off{background:transparent;box-shadow:none;border:1.5px dashed rgba(36,28,23,.18);color:rgba(36,28,23,.4);pointer-events:none}",
    ".nfi-body{display:grid;grid-template-columns:1fr;gap:18px;padding:18px}",
    ".nfi-col{min-width:0;display:flex;flex-direction:column;gap:16px}",
    ".nfi-lbl{margin:0 2px 8px;font-size:12px;letter-spacing:.08em;font-weight:600;text-transform:uppercase}",
    ".nfi-sec{border:1px solid #EFEBE7;border-radius:10px;padding:4px 14px;background:#fff}",
    ".nfi-f{display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #F4F0EC;font-size:14.5px;cursor:pointer}",
    ".nfi-f:last-child{border-bottom:0}",
    ".nfi-f .ib{width:34px;height:34px;border-radius:11px;display:flex;align-items:center;justify-content:center;flex:none}",
    ".nfi-f .ib .nfi-ic{width:17px;height:17px}",
    ".nfi-f .bd{flex:1;min-width:0;word-break:break-word;line-height:1.35}",
    ".nfi-f small{display:block;color:#ABA097;font-size:11.5px;margin-bottom:1px}",
    ".nfi-f .vacio{color:#C9BFB6}",
    ".nfi-f .cp{border:1px solid #EFEBE7;background:#fff;border-radius:9px;font:inherit;font-size:12px;padding:5px 10px;color:#5A4334;cursor:pointer;flex:none}",
    ".nfi-retiro{display:flex;align-items:center;gap:12px;padding:16px;border-radius:10px;background:#F3E4EA;color:#8A4F65;cursor:pointer}",
    ".nfi-retiro .ib{width:42px;height:42px;border-radius:8px;background:rgba(255,255,255,.65);display:flex;align-items:center;justify-content:center;flex:none}",
    ".nfi-retiro b{font-size:15.5px;font-weight:600;display:block}.nfi-retiro small{font-size:12.5px;opacity:.85}",
    ".nfi-retiro .go{margin-left:auto;background:#8A4F65;color:#fff;border-radius:8px;padding:9px 15px;font-size:13.5px;font-weight:500;flex:none}",
    ".nfi-box{border-radius:10px;padding:14px}",
    ".nfi-prod{background:#EEF3E9;color:#3F5E31}",
    ".nfi-ped{background:#fff;border:1px solid #EFEBE7;color:#5A4334}",
    ".nfi-ped .hd{display:flex;align-items:baseline;gap:8px;margin-bottom:8px}.nfi-ped .hd .nfi-lbl{margin:0;flex:1}",
    ".nfi-ped .debe{font-size:13px;font-weight:600;color:#8A4F65;background:#F3E4EA;padding:3px 9px;border-radius:6px}.nfi-ped .debe.ok{color:#3F5E31;background:#E2EBDB}",
    ".nfi-pd{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 0;border-top:1px solid #F2EEEA;cursor:pointer}",
    ".nfi-pd b{font-size:14px;font-weight:500;color:#241C17;line-height:1.4}",
    ".nfi-det{white-space:pre-wrap;background:#F7F5F3;border-radius:8px;padding:12px 14px;font-size:14.5px;line-height:1.55;margin:0 0 12px;max-height:45vh;overflow:auto;color:#241C17}",
    ".nfi-pd .mt{font-size:14px;font-weight:600;color:#241C17;text-align:right}",
    ".nfi-pd small{font-size:12px;color:#7A6D64}.nfi-pd small.r{text-align:right}",
    ".nfi-est{display:inline-block;font-size:11px;padding:1px 7px;border-radius:4px;margin-right:6px}",
    ".e-espera{background:#F1EDE9;color:#7A6D64}.e-curso{background:#F3E4EA;color:#8A4F65}.e-entregado{background:#E2EBDB;color:#3F5E31}",
    ".nfi-ped .acc{display:flex;gap:8px;margin-top:10px}.nfi-ped .acc button{flex:1;border:1px solid #EFEBE7;background:#fff;border-radius:8px;font:inherit;font-size:13.5px;padding:9px;cursor:pointer;color:#241C17}.nfi-ped .acc button.dk{background:#5A4334;border-color:#5A4334;color:#fff}",
    ".nfi-tags{display:flex;flex-wrap:wrap;gap:7px}",
    ".nfi-tag{border:0;background:#fff;border-radius:6px;font:inherit;font-size:13.5px;padding:8px 13px;color:#241C17;cursor:pointer;text-align:left;box-shadow:0 1px 3px rgba(0,0,0,.04)}",
    ".nfi-tag small{color:#7A6D64;font-size:11.5px;margin-left:4px}",
    ".nfi-tag.add{background:transparent;border:1.5px dashed #A9BE9B;border-radius:6px;color:#3F5E31;box-shadow:none}",
    ".nfi-notas{background:#F4EFEA;color:#5A4334}",
    ".nfi-notas textarea{width:100%;border:0;background:rgba(255,255,255,.75);border-radius:8px;padding:11px 12px;font:inherit;font-size:14.5px;line-height:1.5;min-height:96px;resize:vertical;color:#241C17;outline:none}",
    ".nfi-foot{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:#ABA097;gap:10px;padding:0 4px}",
    ".nfi-foot button{border:0;background:transparent;font:inherit;font-size:13px;color:#B4533F;cursor:pointer;padding:6px 0}",
    ".nfi-sh-t{font-size:17px!important;color:#241C17!important;font-weight:600!important;margin:4px 0 12px!important}",
    ".nfi-sh-row{display:flex;gap:10px;margin:0 0 12px}.nfi-sh-row label{flex:1;font-size:12.5px;color:#7A6D64}.nfi-sh-row .npl-in{width:100%;margin-top:4px}",
    ".nfi-pre{white-space:pre-wrap;background:#F7F5F3;border-radius:14px;padding:12px 14px;font:13.5px/1.5 Outfit,system-ui,sans-serif;margin:0 0 12px;color:#241C17}",
    ".nfi-fl{display:block;font-size:12.5px;color:#7A6D64;margin:0 0 12px}.nfi-fl .npl-ta{display:block;margin-top:4px;min-height:200px;font-size:15px}",
    ".npl-sheet.nfi-modal{top:50%;bottom:auto;left:50%;right:auto;transform:translate(-50%,-50%);width:min(680px,94vw);max-width:none;max-height:90vh;overflow:auto;border-radius:12px;padding:18px 20px calc(18px + env(safe-area-inset-bottom));margin:0}",
    ".nfi-modal *{box-sizing:border-box}.nfi-modal .npl-ta,.nfi-modal .npl-in{width:100%;max-width:100%}",
    ".nfi-mh{display:flex;align-items:center;gap:8px;margin-bottom:14px}",
    ".nfi-sh-row select.npl-in{width:100%;margin-top:4px;padding:10px}",
    ".nfi-pgs{border:1px solid #EFEBE7;border-radius:8px;padding:4px 12px;margin-bottom:10px}",
    ".nfi-pgr{display:grid;grid-template-columns:60px 1fr 60px 30px;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid #F4F0EC;font-size:14px}",
    ".nfi-pgt{font-size:13px;color:#7A6D64;padding:8px 0 4px}",
    ".nfi-pgadd label{min-width:0}",
    "@media (max-width:560px){.nfi-sh-row{flex-wrap:wrap}.nfi-sh-row label{flex:1 1 40%}}",
    ".nfi-sh-btns{display:flex;gap:8px}.nfi-sh-btns .npl-btn{flex:1;padding:12px;font-size:15px}",
    "@media (min-width:760px){.nfi-list{grid-template-columns:repeat(2,minmax(0,1fr))}.nfi-body{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);padding:22px;gap:22px}.nfi-hero{padding:26px 26px 22px}}",
    "@media (min-width:1300px){#nfiRoot{max-width:1060px}}"
  ].join("");
  var st = document.createElement("style"); st.id = "nfi-css"; st.textContent = CSS; document.head.appendChild(st);

  /* ---------- pantallas ---------- */
  function vLista(){
    var fs = fichas(), q = V.q.toLowerCase();
    if (q) fs = fs.filter(function(f){ return JSON.stringify(f).toLowerCase().indexOf(q) >= 0; });
    var h = '<div class="nfi-top"><label class="nfi-q">' + ic("search") + '<input id="nfiQ" placeholder="Buscar proveedor o producto…" value="' + esc(V.q) + '"></label><button class="nfi-plus" data-a="nuevo" title="Nuevo proveedor">+</button></div>';
    if (!LOADED) return h + '<div class="npl-empty">Cargando…</div>';
    if (!fs.length) h += '<div class="npl-empty">' + (q ? "No hay resultados." : "Todavía no hay fichas.") + '</div>';
    h += '<div class="nfi-list">';
    h = h.replace('<div class="nfi-list">', '<div class="nfi-list nfi-cards">');
    if (!q || "grass kronos".indexOf(q) >= 0) h += grassCard();
    fs.forEach(function(f){
      if (/herrer/i.test(f.nombre || "")) return;
      var c = col(f.nombre), tel = telLimpio(f.tel), pv = provDe(f), ds = pv ? pedidosDe(pv) : [], ab = ds.filter(function(d){ return etapaDe(pv, d) !== "deposito"; });
      var debe = ds.reduce(function(t, d){ return t + Math.max(0, (+d.total || 0) - pagado(d)); }, 0), e = ab.length ? etapaDe(pv, ab[0]) : "", paso = PASO4[e] || 0;
      var ven = ab.filter(function(d){ return d.vence && Math.max(0, (+d.total || 0) - pagado(d)); }).map(function(d){ return d.vence; }).sort()[0];
      var pr = (f.productos || []).map(function(p){ return p.n; }), fo = fotosDe(f);
      var sub = [f.contacto, f.ciudad].filter(Boolean).join(" · ") || pr.slice(0, 3).join(", ");
      h += '<div class="nfc" data-a="abrir" data-id="' + f.id + '">' + portada(fo, pr, c) +
        '<div class="nfc-bd"><div class="nfc-av" style="background:' + c[0] + ';color:' + c[1] + '">' + esc(String(f.nombre || "?").charAt(0).toUpperCase()) + '</div>' +
        '<div class="nfc-t"><b>' + esc(f.nombre) + '</b>' + badge(f) + '</div><small class="nfc-s">' + esc(sub) + '</small>' +
        '<div class="nfc-st">' + [1, 2, 3, 4].map(function(k){ return '<i' + (k <= paso ? ' class="d"' : "") + '></i>'; }).join("") + '</div>' +
        '<div class="nfc-stl">' + (ab.length ? esc(ETQ[e]) + (ab.length > 1 ? " · " + ab.length + " pedidos abiertos" : ab[0].fecha ? " · pedido del " + fcorta(ab[0].fecha) : "") : ds.length ? "Sin pedidos abiertos" : "Todavía sin pedidos") + '</div>' +
        '<div class="nfc-mn"><div>' + (debe ? "Falta pagar" : "Debemos") + '<b' + (debe ? ' class="r"' : "") + '>' + (debe ? plata(debe) : "$ 0 ✓") + '</b></div><div>Vence<b>' + (ven ? fcorta(ven) : "—") + '</b></div><div>Pedidos<b>' + ds.length + '</b></div></div>' +
        '<div class="nfc-ac">' + (tel ? '<a href="https://wa.me/' + tel + '" target="_blank" rel="noopener" data-a="ext">💬 WhatsApp</a>' : '<span class="off">💬 WhatsApp</span>') +
        (f.web ? '<a href="' + esc(/^https?:/.test(f.web) ? f.web : "https://" + f.web) + '" target="_blank" rel="noopener" data-a="ext">🌐 Web</a>' : '<span class="off">🌐 Web</span>') +
        '<span data-a="c-fotos" data-id="' + f.id + '">📷 Fotos</span></div></div></div>';
    });
    h += '</div>';
    return h;
  }
  function prevPed(f){
    var pv = provDe(f); if (!pv) return "";
    var ds = pedidosDe(pv), ab = ds.filter(function(d){ return etapaDe(pv, d) !== "deposito"; }), debe = ds.reduce(function(a, d){ return a + Math.max(0, (+d.total || 0) - pagado(d)); }, 0);
    if (!ds.length) return "";
    var h = "";
    if (ab.length){ var e = etapaDe(pv, ab[0]), c = ECO[e] || ECO.pedido; h += '<span class="ch" style="background:' + c[0] + ';color:' + c[1] + '">📦 ' + (ab.length === 1 ? "1 pedido · " + ETQ[e] : ab.length + " pedidos en curso") + '</span>'; }
    h += debe ? '<span class="ch" style="background:#F3E4EA;color:#8A4F65">Se debe ' + plata(debe) + '</span>' : '<span class="ch" style="background:#E2EBDB;color:#3F5E31">Al día ✓</span>';
    var v = ab.filter(function(d){ return d.vence && Math.max(0, (+d.total || 0) - pagado(d)); }).map(function(d){ return d.vence; }).sort()[0];
    if (v) h += '<span class="ch" style="background:#ECE4DB;color:#5A4334">Vence ' + fcorta(v) + '</span>';
    return h;
  }
  var TINT = { user:["#E3EDDC","#3F5E31"], tel:["#E3EDDC","#3F5E31"], map:["#F3E4EA","#8A4F65"], pin:["#F3E4EA","#8A4F65"], clock:["#ECE4DB","#5A4334"], truck:["#ECE4DB","#5A4334"], globe:["#E4ECF5","#46618A"], card:["#E4ECF5","#46618A"], mail:["#EEE7F4","#6A4E86"], tag:["#F3EFEB","#7A6D64"] };
  function ib(n){ var t = TINT[n] || TINT.tag; return '<span class="ib" style="background:' + t[0] + ';color:' + t[1] + '">' + ic(n) + '</span>'; }
  var PASO4 = { cotizado: 1, pedido: 1, sena: 2, pagado: 2, listo: 2, retiro: 3, traslado: 3, deposito: 4 };
  var TNI = "https://acdn-us.mitiendanube.com/stores/005/150/534/products/";
  var FOTOS0 = {
    aurora: ["col_ravenna-463be7f08f9233e3f817884447433888", "colgante-arezzo-1-f597c5e33455ead41117881196965758", "telas-arp-2-08e109f6c53e0dc8e217909779192147"],
    licari: ["vat-3-fe07e0eb178108228517792942757924", "colgante-roma-3-5d3927216dba6803d017249546736108", "aplique-pisa-2d2f6e243f79b1284d17782461114672"],
    entrance: ["caja-ca9b1541f3d9bb6e6717853371750999", "caja-olivia-cabed574c19222a11217885481692533"],
    texkabel: ["2-cd1fb3ed0933c6808017422181733946"],
    afortunada: ["colgante-gaeta-50x60-2-85a5105a219a1d6ed817921639875313"],
    grass: ["colgante-puglia-bamboo-2-fdbcea2e8659f3c02917249577957688", "colgante-cinque-terre-bamboo-646043c179c841740817249516123712", "liguria20x30x50xcm-f7e9267d12d5431c4817828545739632"]
  };
  function fotosDe(f){
    var a = (f.fotos || []).filter(Boolean); if (a.length) return a.slice(0, 3);
    var k = String(f.nombre || "").toLowerCase();
    for (var n in FOTOS0) if (k.indexOf(n) >= 0) return FOTOS0[n].map(function(s){ return TNI + s + "-480-0.webp"; });
    return [];
  }
  function portada(fo, pr, c){
    var n = fo.length ? Math.min(3, fo.length) : 3, h = '<div class="nfc-cv" style="grid-template-columns:repeat(' + n + ',1fr)">';
    for (var i = 0; i < n; i++){ var u = fo[i] || fo[0]; h += '<div style="background:' + c[0] + (u ? " url('" + esc(u) + "') center/cover" : "") + '"><span>' + esc(catNom(u) || pr[i] || "") + '</span></div>'; }
    return h + '</div>';
  }
  function grassCard(){
    var S0 = ST(), r = (S0.config || []).find(function(x){ return x.id === "cc_grass"; }), d = (r && r.datos) || {}, fs = (d.facturas || []).slice().sort(function(a, b){ return String(a.fecha || "").localeCompare(String(b.fecha || "")); });
    var m = (d.pagos || []).reduce(function(t, p){ return t + (+p.monto || 0); }, 0), saldo = 0, venc = 0, abiertas = 0, hoy = hoyISO();
    fs.forEach(function(f){ var t = +f.monto || 0, x = Math.min(t, m); m -= x; var s = t - x; if (s > 0.5){ saldo += s; abiertas++; var v = f.fecha ? String(new Date(+f.fecha.slice(0, 4), +f.fecha.slice(5, 7), +f.fecha.slice(8, 10)).toISOString()).slice(0, 10) : ""; if (v && v < hoy) venc++; } });
    var it = ((S0.pcat || {}).items || []), fo = it.filter(function(x){ return x.i && x.s === "verde"; }).slice(0, 3).map(function(x){ return x.i; }), pr = it.filter(function(x){ return x.i && x.s === "verde"; }).slice(0, 3).map(function(x){ return String(x.n).replace(/^(Pantalla|Aplique) de (Pared de )?/, ""); });
    var c = ["#E2EBDB", "#3F5E31"];
    fo = [FOTOS0.grass[1], FOTOS0.grass[0]].map(function(x){ return TNI + x + "-480-0.webp"; }); pr = ["Cinque Terre", "Puglia"];
    return '<div class="nfc" data-a="grass">' + portada(fo, pr, c) + '<div class="nfc-bd"><div class="nfc-av" style="background:' + c[0] + ';color:' + c[1] + '">G</div>' +
      '<div class="nfc-t"><b>Grass 🌿</b></div><small class="nfc-s">Compra por web · paga a mes vencido · Grass y Kronos</small>' +
      '<div class="nfc-st"><i class="d"></i><i class="d"></i><i class="d"></i><i class="d"></i></div><div class="nfc-stl">' + abiertas + (abiertas === 1 ? " factura abierta" : " facturas abiertas") + (venc ? " · " + venc + (venc === 1 ? " vencida" : " vencidas") : "") + '</div>' +
      '<div class="nfc-mn"><div>Debemos<b class="r">' + plata(saldo) + '</b></div><div>Productos<b>' + (it.length || "—") + '</b></div><div>Sin stock<b>' + it.filter(function(x){ return x.s === "agotado"; }).length + '</b></div></div>' +
      '<div class="nfc-ac"><a href="https://grass.com.ar/tienda/" target="_blank" rel="noopener" data-a="ext">🌐 Web</a><span data-a="grass">💳 Pagos</span><span data-a="grass-web">📦 Stock web</span></div></div></div>';
  }
  function vFicha(){
    var f = DB[V.id]; if (!f || f._b){ V.id = null; return vLista(); }
    var tel = telLimpio(f.tel), al = aliasDe(f), c = col(f.nombre);
    var sub = [f.contacto, f.ciudad].filter(Boolean).join(" · ");
    var h = '<button class="nfi-back" data-a="volver">‹ Todos los proveedores</button><div class="nfi-ficha">' +
      '<div class="nfi-hero" style="background:' + c[0] + ';color:' + c[1] + '"><div class="nfi-hr">' +
      '<div class="av">' + esc(String(f.nombre || "?").charAt(0).toUpperCase()) + '</div>' +
      '<div class="nm"><div class="nfi-name">' + esc(f.nombre) + '</div>' + (sub ? '<p>' + esc(sub) + '</p>' : "") + badge(f) + '</div>' +
      '<button class="nfi-edit" data-a="ren" title="Cambiar nombre">✎</button></div>' +
      '<div class="nfi-acts">' +
      '<a class="nfi-act wa' + (tel ? "" : " off") + '" href="' + (tel ? "https://wa.me/" + tel : "#") + '" target="_blank" rel="noopener" data-a="ext">' + ic("wa") + 'WhatsApp</a>' +
      '<a class="nfi-act' + (tel ? "" : " off") + '" href="' + (tel ? "tel:+" + tel : "#") + '" data-a="ext">' + ic("tel") + 'Llamar</a>' +
      '<a class="nfi-act' + (f.direccion ? "" : " off") + '" href="' + (f.direccion ? "https://www.google.com/maps/search/" + encodeURIComponent(f.direccion) : "#") + '" target="_blank" rel="noopener" data-a="ext">' + ic("map") + 'Mapa</a>' +
      '<a class="nfi-act' + (al ? "" : " off") + '" href="#" data-a="alias">' + ic("copy") + (al ? "Copiar alias" : "Sin alias") + '</a></div></div>';
    h += '<div class="nfi-body"><div class="nfi-col"><div><div class="nfi-lbl" style="color:#7A6D64">Datos</div><div class="nfi-sec">';
    CAMPOS.forEach(function(k){
      var v = f[k[0]] || "";
      h += '<div class="nfi-f" data-a="campo" data-k="' + k[0] + '">' + ib(k[2]) + '<div class="bd"><small>' + k[1] + '</small>' + (v ? esc(v) : '<span class="vacio">Agregar</span>') + '</div></div>';
    });
    (f.extras || []).forEach(function(x, i){
      var n = /mail/i.test(x.k) ? "mail" : /alias|cuenta|cbu|mp/i.test(x.k) ? "card" : /tel/i.test(x.k) ? "tel" : "tag";
      h += '<div class="nfi-f" data-a="extra" data-i="' + i + '">' + ib(n) + '<div class="bd"><small>' + esc(x.k) + '</small>' + esc(x.v) + '</div><button class="cp" data-a="cp" data-i="' + i + '">Copiar</button></div>';
    });
    h += '<div class="nfi-f" data-a="extra-new">' + ib("tag") + '<div class="bd vacio">+ Agregar otro dato (CUIT, mail, mínimo…)</div></div></div></div></div>';
    h += '<div class="nfi-col"><div class="nfi-retiro" data-a="retiro"><span class="ib">' + ic("truck") + '</span><div><b>Pedir retiro</b><small>' + esc(f.transporte ? "Mensaje listo para " + f.transporte : "Mensaje listo para el transporte") + '</small></div><span class="go">Armar</span></div>';
    h += vPedidos(f);
    var ps = f.productos || [];
    h += '<div class="nfi-box nfi-prod"><div class="nfi-lbl">Productos que le compramos · ' + ps.length + '</div><div class="nfi-tags">' +
      ps.map(function(p, i){ return '<button class="nfi-tag" data-a="prod" data-i="' + i + '">' + esc(p.n) + (p.nota ? '<small>' + esc(p.nota.length > 28 ? p.nota.slice(0, 28) + "…" : p.nota) + '</small>' : "") + '</button>'; }).join("") +
      '<button class="nfi-tag add" data-a="prod-new">+ Producto</button></div></div>';
    h += '<div class="nfi-box nfi-notas"><div class="nfi-lbl">Notas</div><textarea id="nfiNotas" placeholder="Lo que haya que recordar de este proveedor…">' + esc(f.notas || "") + '</textarea></div>' +
      '<div class="nfi-foot"><span>' + (f.mod ? "Último cambio: " + esc(f.modPor === "pau" ? "Pau" : f.modPor === "euge" ? "Euge" : (f.modPor || "")) : "") + '</span><button data-a="del">Eliminar ficha</button></div></div></div></div>';
    return h;
  }
  /* ---------- pedidos y pagos (los mismos de A pagar) ---------- */
  var EST = { espera: "En espera", curso: "En curso", entregado: "Entregado" };
  function provDe(f){
    var pv = ST().proveedores || [];
    if (f.pagarId){ var x = pv.find(function(p){ return p.id === f.pagarId; }); if (x) return x; }
    var n = String(f.nombre || "").toLowerCase().split(/[\s·]+/)[0];
    return pv.find(function(p){ return n && String(p.proveedor || "").toLowerCase().split(/\s+/)[0] === n; }) || null;
  }
  function pagado(d){ return (d.pagos || []).reduce(function(a, p){ return a + (Number(p.monto) || 0); }, 0); }
  function plata(n){ return "$ " + Math.round(Number(n) || 0).toLocaleString("es-AR"); }
  function hoyISO(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function fcorta(v){ if (!v) return ""; var p = String(v).split("-"); return p.length === 3 ? (+p[2]) + "/" + (+p[1]) : v; }
  function vPedidos(f){
    var pv = provDe(f), ds = pv ? (pv.pedidos || []).slice().sort(function(a, b){ return String(b.fecha || "").localeCompare(String(a.fecha || "")); }) : [];
    var debe = ds.reduce(function(a, d){ return a + Math.max(0, (Number(d.total) || 0) - pagado(d)); }, 0);
    var h = '<div class="nfi-box nfi-ped"><div class="hd"><div class="nfi-lbl">Pedidos y pagos</div>' + (ds.length ? '<span class="debe' + (debe ? "" : " ok") + '">' + (debe ? "Debemos " + plata(debe) : "Todo pago ✓") + '</span>' : "") + '</div>';
    if (!ds.length) h += '<div class="npl-empty" style="padding:4px 0">Todavía no hay pedidos cargados.</div>';
    ds.slice(0, V.todos ? 99 : 4).forEach(function(d){
      var pg = pagado(d), sal = Math.max(0, (Number(d.total) || 0) - pg), lns = String(d.detalle || d.nota || "Pedido").split("\n").map(function(l){ return l.replace(/^\s*(\[[ xX]\]|#)\s*/, "").replace(/^[-•*\s]+/, "").trim(); }).filter(Boolean), det = lns.slice(0, 2).join(" · ") + (lns.length > 2 ? " · +" + (lns.length - 2) + " más" : "");
      h += '<div class="nfi-pd" data-a="ped" data-pid="' + d.id + '"><b><span class="nfi-est" style="background:' + (ECO[etapaDe(pv, d)] || ECO.pedido)[0] + ';color:' + (ECO[etapaDe(pv, d)] || ECO.pedido)[1] + '">' + ETQ[etapaDe(pv, d)] + '</span>' + esc(det) + '</b><span class="mt">' + (Number(d.total) ? plata(d.total) : "A confirmar") + '</span>' +
        '<small>' + (d.fecha ? "Pedido " + fcorta(d.fecha) : "") + (d.vence ? " · vence " + fcorta(d.vence) : "") + '</small><small class="r">' + (Number(d.total) ? (sal ? "Falta " + plata(sal) : "Pagado ✓") : (pg ? "Pagado " + plata(pg) : "")) + '</small></div>';
    });
    if (ds.length > 4) h += '<div class="nfi-pd" data-a="todos" style="display:block;text-align:center;color:#7A6D64;font-size:13px">' + (V.todos ? "Ver menos" : "Ver los " + ds.length + " pedidos") + '</div>';
    h += '<div class="acc"><button class="dk" data-a="ped-new">+ Pedido</button>' + (pv ? '<button data-a="ir-pagar">Abrir en A pagar</button>' : "") + '</div></div>';
    return h;
  }
  function guardarProv(pv){
    pv.cambiado = Date.now(); pv.por = soy();
    var L = window.__nvLocal;
    var fila = {}; Object.keys(pv).forEach(function(k){ var v = pv[k]; fila[k] = (v && typeof v === "object") ? JSON.stringify(v) : v; });
    var p = L && L.guardar ? L.guardar(["proveedores", fila]) : Promise.reject(new Error("sin conexión"));
    return Promise.resolve(p).then(function(){ toast("Guardado"); try { N().render && N().render(); } catch(e){} pintar(); }, function(e){ toast("No se pudo guardar: " + (e && e.message || e)); });
  }
  function pedidoNuevo(f){ formPedido(f, null); }
  function pedidoMenu(f, pid){
    var pv = provDe(f); if (!pv) return; var d = (pv.pedidos || []).find(function(x){ return x.id === pid; }); if (d) formPedido(f, d);
  }
  function formPedido(f, d){
    var nuevo = !d, pagos = d ? (d.pagos || []).map(function(p){ return Object.assign({}, p); }) : [];
    function nom(p){ return p === "pau" ? "Pau" : p === "euge" ? "Euge" : (p || ""); }
    function listaPagos(){
      var tot = Number(String((document.getElementById("pdTot") || {}).value || (d && d.total) || "").replace(/[^\d]/g, "")) || 0;
      var pg = pagos.reduce(function(a, p){ return a + (Number(p.monto) || 0); }, 0);
      return (pagos.length ? pagos.map(function(p, i){ return '<div class="nfi-pgr"><span>' + fcorta(p.fecha) + '</span><span>' + plata(p.monto) + '</span><span>' + esc(nom(p.por)) + '</span><button class="npl-ic del" data-pq="' + i + '" title="Sacar">🗑</button></div>'; }).join("") : '<div class="npl-empty" style="padding:4px 0">Sin pagos todavía.</div>') +
        '<div class="nfi-pgt">Pagado ' + plata(pg) + (tot ? ' · falta ' + plata(Math.max(0, tot - pg)) : "") + '</div>';
    }
    hoja('<div class="nfi-mh"><h5 class="nfi-sh-t" style="margin:0!important;flex:1">' + (nuevo ? "Pedido nuevo · " + esc(f.nombre) : "Pedido" + (d.fecha ? " del " + fcorta(d.fecha) : "") + " · " + esc(f.nombre)) + '</h5><button class="npl-ic" id="pdX" title="Cerrar">✕</button></div>' +
      '<label class="nfi-fl">Detalle del pedido<textarea id="pdDet" class="npl-ta" rows="10" placeholder="Un renglón por producto. Ej:&#10;- 8 Arezzo tostadas&#10;- 6 Poli arpillera natural">' + esc(d ? d.detalle || "" : "") + '</textarea></label>' +
      '<div class="nfi-sh-row"><label>Total a pagar<input id="pdTot" class="npl-in" inputmode="numeric" placeholder="Vacío si no lo sabés" value="' + (d && d.total ? d.total : "") + '"></label>' +
      '<label>Vence<input id="pdVen" type="date" class="npl-in" value="' + esc(d ? d.vence || "" : "") + '"></label>' +
      '<label>Estado<select id="pdEst" class="npl-in">' + (function(){ var pv0 = provDe(f), tt = tipoDe(pv0 ? pv0.proveedor : f.nombre, d), ee = d ? etapaDe(pv0, d) : FLU[tt][0][0]; return FLU[tt].map(function(x){ return '<option value="' + x[0] + '"' + (x[0] === ee ? " selected" : "") + '>' + x[1] + '</option>'; }).join(""); })() + '</select></label></div>' +
      '<div class="nfi-fl" style="margin-bottom:6px">Pagos</div><div id="pdPagos" class="nfi-pgs">' + listaPagos() + '</div>' +
      '<div class="nfi-sh-row nfi-pgadd"><label>Monto<input id="pgM" class="npl-in" inputmode="numeric" placeholder="$"></label><label>Quién pagó<select id="pgP" class="npl-in"><option value="euge"' + (soy() === "euge" ? " selected" : "") + '>Euge</option><option value="pau"' + (soy() === "pau" ? " selected" : "") + '>Pau</option></select></label><label>Fecha<input id="pgF" type="date" class="npl-in" value="' + hoyISO() + '"></label><button class="npl-btn" id="pgAdd" style="align-self:flex-end;padding:11px 14px">+ Pago</button></div>' +
      '<div class="nfi-sh-btns" style="margin-top:14px"><button class="npl-btn" id="pdNo">Cancelar</button><button class="npl-btn dark" id="pdOk">Guardar</button></div>',
      function(hj, cerrar){
        if (nuevo) setTimeout(function(){ var t = hj.querySelector("#pdDet"); if (t) t.focus(); }, 60);
        function rep(){ hj.querySelector("#pdPagos").innerHTML = listaPagos(); }
        hj.querySelector("#pdNo").onclick = cerrar; hj.querySelector("#pdX").onclick = cerrar;
        hj.querySelector("#pdTot").oninput = rep;
        hj.querySelector("#pdPagos").onclick = function(ev){ var b = ev.target.closest("[data-pq]"); if (!b) return; if (!confirm("¿Sacar este pago?")) return; pagos.splice(+b.dataset.pq, 1); rep(); };
        hj.querySelector("#pgAdd").onclick = function(){
          var m = Number(String(hj.querySelector("#pgM").value).replace(/[^\d]/g, "")) || 0; if (!m){ hj.querySelector("#pgM").focus(); return; }
          pagos.push({ monto: m, fecha: hj.querySelector("#pgF").value || hoyISO(), nota: "", por: hj.querySelector("#pgP").value }); hj.querySelector("#pgM").value = ""; rep();
        };
        hj.querySelector("#pdOk").onclick = function(){
          var det = hj.querySelector("#pdDet").value.trim(); if (!det){ hj.querySelector("#pdDet").focus(); return; }
          var pm = Number(String(hj.querySelector("#pgM").value).replace(/[^\d]/g, "")) || 0;
          if (pm) pagos.push({ monto: pm, fecha: hj.querySelector("#pgF").value || hoyISO(), nota: "", por: hj.querySelector("#pgP").value });
          var tot = Number(String(hj.querySelector("#pdTot").value).replace(/[^\d]/g, "")) || 0, ven = hj.querySelector("#pdVen").value, est = hj.querySelector("#pdEst").value;
          var pv = provDe(f);
          if (!pv){ pv = { id: uid("pv"), proveedor: String(f.nombre || "").split(/\s+[·|-]\s+/)[0], alias: aliasDe(f), moneda: "ARS", nota: "", pedidos: [], creado: Date.now() }; (ST().proveedores = ST().proveedores || []).push(pv); f.pagarId = pv.id; guardar(f, true); }
          pv.pedidos = pv.pedidos || [];
          if (nuevo){ var nd = { id: uid("pd"), orden: "", total: tot, vence: ven, nota: "", pagos: pagos, estado: "espera", detalle: det, fecha: hoyISO(), retiro: "", retiroOk: false }; aplicarEtapa(nd, est); pv.pedidos.push(nd); }
          else { d.detalle = det; d.total = tot; d.vence = ven; d.pagos = pagos; aplicarEtapa(d, est); }
          cerrar(); guardarProv(pv);
        };
      }, true);
  }

  var LUCI_IMG = window.__nvLuciImg = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjAwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImMxMCI+PGNpcmNsZSBjeD0iMTAwIiBjeT0iMTAwIiByPSIxMDAiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBjbGlwLXBhdGg9InVybCgjYzEwKSI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IiM1RjRDNDciLz48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImcxMCI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjRkZEMjdBIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRkZEMjdBIiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz4KPGNpcmNsZSBjeD0iMTAwIiBjeT0iMTUwIiByPSI1MiIgZmlsbD0idXJsKCNnMTApIi8+CjxlbGxpcHNlIGN4PSI1NSIgY3k9IjExMiIgcng9IjM0IiByeT0iMTciIHRyYW5zZm9ybT0icm90YXRlKDI0IDU1IDExMikiIGZpbGw9IiNmZmYiIG9wYWNpdHk9Ii45Ii8+PGVsbGlwc2UgY3g9IjE0NSIgY3k9IjExMiIgcng9IjM0IiByeT0iMTciIHRyYW5zZm9ybT0icm90YXRlKC0yNCAxNDUgMTEyKSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iLjkiLz4KPHBhdGggZD0iTTc2IDExNlE3NiAxNjggMTAwIDE2OFExMjQgMTY4IDEyNCAxMTZaIiBmaWxsPSIjRkZEMjdBIi8+PHBhdGggZD0iTTc2IDExNlE3NiAxMzAgNzggMTM4SDEyMlExMjQgMTMwIDEyNCAxMTZaIiBmaWxsPSIjRTA4REEwIi8+CjxwYXRoIGQ9Ik04NCA1MFE3OCAzMCA2NCAzME0xMTYgNTBRMTIyIDMwIDEzNiAzMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRkNFN0VDIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxjaXJjbGUgY3g9IjYzIiBjeT0iMzAiIHI9IjUiIGZpbGw9IiNDRjZBODQiLz48Y2lyY2xlIGN4PSIxMzciIGN5PSIzMCIgcj0iNSIgZmlsbD0iI0NGNkE4NCIvPgo8Y2lyY2xlIGN4PSIxMDAiIGN5PSI4MiIgcj0iNDAiIGZpbGw9IiNFMDhEQTAiLz48ZWxsaXBzZSBjeD0iMTAwIiBjeT0iODgiIHJ4PSIzMiIgcnk9IjI3IiBmaWxsPSIjRjZEM0I0Ii8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAwIDg1KSBzY2FsZSgwLjk1KSI+PGVsbGlwc2UgY3g9Ii0xNSIgY3k9IjAiIHJ4PSI0IiByeT0iNS40IiBmaWxsPSIjMzUyNjFFIi8+PGVsbGlwc2UgY3g9IjE1IiBjeT0iMCIgcng9IjQiIHJ5PSI1LjQiIGZpbGw9IiMzNTI2MUUiLz48Y2lyY2xlIGN4PSItMTMuNiIgY3k9Ii0yIiByPSIxLjQiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSIxNi40IiBjeT0iLTIiIHI9IjEuNCIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0tOSA5UTAgMTggOSA5IiBmaWxsPSJub25lIiBzdHJva2U9IiMzNTI2MUUiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGNpcmNsZSBjeD0iLTI1IiBjeT0iOSIgcj0iNS41IiBmaWxsPSIjRTA4REEwIiBvcGFjaXR5PSIuNiIvPjxjaXJjbGUgY3g9IjI1IiBjeT0iOSIgcj0iNS41IiBmaWxsPSIjRTA4REEwIiBvcGFjaXR5PSIuNiIvPjwvZz48cGF0aCBkPSJNMTYwIDU4djE2TTE1MiA2NmgxNiIgc3Ryb2tlPSIjRkZEMjdBIiBzdHJva2Utd2lkdGg9IjQuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9nPjwvc3ZnPg==";
  /* ================= LUCI · compras, pagos y recepción ================= */
  var FLU = {
    encargo: [["cotizado","Cotizado"],["sena","Seña pagada"],["listo","Listo"],["retiro","Retiro pedido"],["traslado","En traslado"],["deposito","En depósito"]],
    directa: [["pedido","Pedido"],["pagado","Pagado"],["traslado","En traslado"],["deposito","En depósito"]]
  };
  var ETQ = { cotizado:"Cotizado", pedido:"Pedido", sena:"Seña pagada", pagado:"Pagado", listo:"Listo", retiro:"Retiro pedido", traslado:"En traslado", deposito:"En depósito" };
  var ECO = { cotizado:["#ECE4DB","#5A4334"], pedido:["#ECE4DB","#5A4334"], sena:["#F3E4EA","#8A4F65"], pagado:["#F3E4EA","#8A4F65"], listo:["#ECE7F3","#6A4E86"], retiro:["#E0EEEB","#3C6E66"], traslado:["#E4ECF5","#46618A"], deposito:["#E2EBDB","#3F5E31"] };
  var COLS = [["Pedido",["cotizado","pedido"]],["Seña",["sena"]],["Listo / Pagado",["listo","pagado"]],["Retiro pedido",["retiro"]],["En traslado",["traslado"]],["En depósito",["deposito"]]];
  function tipoDe(nom, d){ if (d) letHid(d); return (d && d.tipo) || (/aurora|licari|afortunada|herrer|gabriel|marieta/i.test(String(nom || "")) ? "encargo" : "directa"); }
  function etapaDe(pv, d){
    letHid(d);
    var t = tipoDe(pv && pv.proveedor, d), ok = FLU[t].map(function(x){ return x[0]; });
    if (d.etapa && ok.indexOf(d.etapa) >= 0) return d.etapa;
    if (d.etapa === "deposito" || d.estado === "entregado") return "deposito";
    if (d.etapa === "traslado" || d.etapa === "retiro" && t === "directa") return "traslado";
    var pg = pagado(d), tot = Number(d.total) || 0;
    if (t === "encargo"){ if (d.etapa === "pagado") return "listo"; if (d.etapa === "pedido") return "cotizado"; return tot && pg >= tot ? "listo" : pg ? "sena" : "cotizado"; }
    if (d.etapa === "sena" || d.etapa === "listo") return "pagado"; if (d.etapa === "cotizado") return "pedido";
    return pg ? "pagado" : "pedido";
  }
  function estadoDeEtapa(e){ return e === "deposito" ? "entregado" : (e === "cotizado" || e === "pedido") ? "espera" : "curso"; }
  function aplicarEtapa(d, e){
    if (d.etapa === e) return;
    d.etapa = e; d.estado = estadoDeEtapa(e); d.etapaAt = Date.now(); try { letGuardar(d); } catch(x){}
    d.hist = (d.hist || []).concat([{ e: e, t: Date.now(), por: soy() }]).slice(-20);
    delete d.luciZz;
  }
  function setEtapa(pv, d, e){ aplicarEtapa(d, e); toast("Luci: " + pv.proveedor + " → " + ETQ[e]); return guardarProv(pv); }
  function diasEn(d){ letHid(d); var t = d.etapaAt || (d.fecha ? new Date(d.fecha + "T12:00:00").getTime() : Date.now()); return Math.floor((Date.now() - t) / 864e5); }
  function provs(){ return (ST().proveedores || []).filter(function(p){ return p && !p.borrado && p.proveedor; }); }
  function pedidosDe(pv){ var x = pv.pedidos; if (typeof x === "string"){ try { x = JSON.parse(x); } catch(e){ x = []; } pv.pedidos = x; } return Array.isArray(x) ? x : []; }
  function fichaDe(pv){ return fichas().find(function(f){ return provDe(f) === pv; }) || { nombre: pv.proveedor, pagarId: pv.id, _ps: 1 }; }
  function lineas(d){ return String(d.detalle || d.nota || "Pedido").split("\n").map(function(l){ return l.replace(/^\s*(\[[ xX]\]|#)\s*/, "").replace(/^[-•*\s]+/, "").trim(); }).filter(Boolean); }
  function resumen(d, n){ var l = lineas(d); return l.slice(0, n || 2).join(" · ") + (l.length > (n || 2) ? " · +" + (l.length - (n || 2)) + " más" : ""); }
  function todos(){ var r = []; provs().forEach(function(pv){ pedidosDe(pv).forEach(function(d){ if (d && !d.borrado) r.push({ pv: pv, d: d, e: etapaDe(pv, d) }); }); }); return r; }

  /* "Ya lo sabemos": Luci no vuelve a avisar de ese pedido mientras no cambie (estado, vencimiento o saldo) */
  function sabeK(e, d, sal){ return [e, d.vence || "", Math.round(sal || 0)].join("|"); }
  /* "Ya lo sabemos" y "Recordame mañana" se guardan aparte (el tablero no guarda campos extra dentro de los pedidos y se borraban) */
  var LSB = {}, LZZ = {}, LET = {};
  function letHid(d){ if (!d || !d.id || !LET) return; var x = LET[d.id]; if (x && x.e && (!d.etapa || (+x.at || 0) > (+d.etapaAt || 0))){ d.etapa = x.e; d.etapaAt = +x.at || d.etapaAt; d.estado = estadoDeEtapa(x.e); if (x.tipo) d.tipo = x.tipo; } }
  function letGuardar(d){ if (!d || !d.id || !d.etapa || !sb()) return; var data = { id: "et-" + d.id, e: d.etapa, at: d.etapaAt || Date.now(), tipo: d.tipo || "", por: soy(), fecha: hoyISO() }; LET[d.id] = data;
    sb().from("registros").upsert({ tabla: "luci_ok", id: data.id, data: data, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){ if (r && r.error) toast("No se guardó, revisá la conexión"); }, function(){}); }
  function lsbLeer(){
    if (!sb()) return;
    if (!ST0.f) try { stkDia0().then(function(f){ if (f) try { luRepintar(); } catch(e){} }); } catch(e){}
    sb().from("registros").select("id,data").eq("tabla", "luci_ok").or("id.like.sabe-%,id.like.zz-%,id.like.et-%").order("actualizado", { ascending: false }).limit(6000).then(function(r){
      if (r.error) return; var a = {}, z = {}, et = {};
      (r.data || []).forEach(function(x){ var dd = x.data || {}; if (/^sabe-/.test(x.id)) a[x.id.slice(5)] = dd.k; else if (/^zz-/.test(x.id)) z[x.id.slice(3)] = dd.hasta; else if (/^et-/.test(x.id)) et[x.id.slice(3)] = dd; });
      var cambio = JSON.stringify(a) !== JSON.stringify(LSB) || JSON.stringify(z) !== JSON.stringify(LZZ) || JSON.stringify(et) !== JSON.stringify(LET); LSB = a; LZZ = z; LET = et; if (cambio) try { luRepintar(); } catch(e){}
    }, function(){});
  }
  setTimeout(lsbLeer, 1500); setInterval(function(){ if (!ST0.f || !window.__nvHay || window.__nvHay("luci_ok", "lsb", 10 * 60e3)) lsbLeer(); }, 60000);
  function lsbGuardar(pref, d, data){
    var id = pref + d.id; if (pref === "sabe-") LSB[d.id] = data.k; else LZZ[d.id] = data.hasta;
    data.id = id; data.por = soy(); data.fecha = hoyISO();
    return sb().from("registros").upsert({ tabla: "luci_ok", id: id, data: data, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){ if (r && r.error) toast("No se guardó, revisá la conexión"); try { luRepintar(); } catch(e){} }, function(){ toast("No se guardó, revisá la conexión"); });
  }
  function sabeMarcar(pv, d){ var sal = Math.max(0, (Number(d.total) || 0) - pagado(d)); var k = sabeK(etapaDe(pv, d), d, sal); d.luciSabe = k; return lsbGuardar("sabe-", d, { k: k }); }
  /* ---------- __luEmp1: Luci deja el trabajo listo y ustedes aprueban ---------- */
  function traeEl(pv){ return /herrer|gabriel/i.test(String(pv && pv.proveedor || "")); }
  function faltaTraer(d){ return String(d.detalle || "").split("\n").filter(function(l){ return l.trim(); }).map(pkLin).filter(function(L){ return !L.nb && !L.on; }).map(function(L){ return pkTx(L.tx).trim(); }); }
  /* un solo signo, al final: así escriben las chicas */
  function luSaludo(h){ return h + ", " + (new Date().getHours() < 13 ? "buen dia" : "buenas tardes") + "! como estas? "; }
  var LUTX = {};
  function luMsg(a){ return LUTX[a.d.id] || a.msg; }
  function luTel(pv){ var x = String(fichaDe(pv).tel || "").replace(/\D/g, "").replace(/^54/, "").replace(/^9(?=\d{10}$)/, "").replace(/^0/, ""); return x.length === 10 ? "549" + x : ""; }
  function luWaHtml(a){ return a.wa ? '<div class="nlu-tx">' + esc(luMsg(a)) + '</div>' + (luTel(a.pv) ? "" : '<div class="nlu-st">Sin teléfono guardado: en WhatsApp elegís el contacto.</div>') : ""; }
  function luWaAbrir(a){
    window.open("https://wa.me/" + luTel(a.pv) + "?text=" + encodeURIComponent(luMsg(a)), "_blank", "noopener");
    hoja('<h5 class="nfi-sh-t">¿Se lo mandaste?</h5><p class="nlu-hp">Si no contesta, te lo recuerdo en dos días.</p><div class="nfi-sh-btns"><button class="npl-btn" id="lwN">No</button><button class="nlu-btn dk" id="lwS">Sí, ya le escribí</button></div>', function(hj, cerrar){
      hj.querySelector("#lwN").onclick = cerrar;
      hj.querySelector("#lwS").onclick = function(){ cerrar(); var h = luISO(new Date(Date.now() + 864e5)); a.d.luciZz = h; lsbGuardar("zz-", a.d, { hasta: h, escrito: hoyISO() }); toast("Listo ✓ Te lo recuerdo en dos días"); };
    }, true);
  }
  function luTexto(a){
    hoja('<h5 class="nfi-sh-t">Mensaje para ' + (traeEl(a.pv) ? "Gabriel" : esc(a.pv.proveedor)) + '</h5><textarea id="lwT" class="nlu-ta" rows="4" aria-label="Mensaje"></textarea><div class="nfi-sh-btns"><button class="npl-btn" id="lwG">Guardar</button><button class="nlu-btn wa" id="lwA">Abrir en WhatsApp</button></div>', function(hj, cerrar){
      var t = hj.querySelector("#lwT"); t.value = luMsg(a); function g(){ LUTX[a.d.id] = t.value.trim() || a.msg; cerrar(); luRepintar(); }
      hj.querySelector("#lwG").onclick = g; hj.querySelector("#lwA").onclick = function(){ g(); luWaAbrir(a); };
    }, true);
  }
  /* "Llegó algo": cuántos vinieron de cada renglón. Si vino una parte, el renglón se divide y el resto queda pendiente */
  function luLlego(pv, d){
    var ls = String(d.detalle || "").split("\n"), P = [];
    ls.forEach(function(l, i){ if (!l.trim()) return; var L = pkLin(l); if (L.nb || L.on) return; var x = pkTx(L.tx).trim(), m = x.match(/^(\d+)\s+(.+)$/); P.push({ i: i, l: l, q: m ? +m[1] : 0, n: m ? m[2] : x }); });
    hoja('<h5 class="nfi-sh-t">¿Qué trajo ' + (traeEl(pv) ? "Gabriel" : esc(pv.proveedor)) + '?</h5><p class="nlu-hp">Poné cuántos llegaron. Lo que falte sigue pendiente.</p>' +
      P.map(function(x, k){ return '<div class="nlu-ll"><span>' + esc(x.n) + '</span>' + (x.q ? '<label><input type="number" inputmode="numeric" min="0" max="' + x.q + '" value="0" data-k="' + k + '" aria-label="Llegaron de ' + esc(x.n) + '"> de ' + x.q + '</label>' : '<label><input type="checkbox" data-k="' + k + '" aria-label="Llegó ' + esc(x.n) + '"> llegó</label>') + '</div>'; }).join("") +
      '<div class="nfi-sh-btns"><button class="npl-btn" id="llT">Llegó todo</button><button class="nlu-btn dk" id="llG">Guardar</button></div>', function(hj, cerrar){
        hj.querySelector("#llT").onclick = function(){ [].forEach.call(hj.querySelectorAll("[data-k]"), function(z){ if (z.type === "checkbox") z.checked = true; else z.value = z.max; }); };
        hj.querySelector("#llG").onclick = function(){
          var b = buscar(pv.id, d.id); if (!b){ cerrar(); toast("No encontré el pedido, probá de nuevo"); return; }
          var L2 = String(b.d.detalle || "").split("\n"), hubo = 0, mal = false;
          [].forEach.call(hj.querySelectorAll("[data-k]"), function(z){
            var x = P[+z.dataset.k], v = z.type === "checkbox" ? (z.checked ? 1 : 0) : Math.max(0, Math.min(x.q, parseInt(z.value, 10) || 0)); if (!v) return;
            if (L2[x.i] !== x.l){ mal = true; return; }
            var tx = pkLin(x.l).tx; hubo++;
            L2[x.i] = !x.q || v === x.q ? "[x] " + tx : "[x] " + tx.replace(/\d+/, v) + "\n" + tx.replace(/\d+/, x.q - v);
          });
          if (mal){ cerrar(); toast("El pedido cambió mientras lo mirabas. Abrilo de nuevo"); return; }
          if (!hubo){ toast("Poné cuántos llegaron"); return; }
          b.d.detalle = L2.join("\n"); var c = pkCuenta(b.d.detalle);
          if (c.k === c.n) aplicarEtapa(b.d, "deposito");
          cerrar(); guardarProv(b.pv); toast(c.k === c.n ? "Llegó todo ✓" : "Anotado ✓ Sigue pendiente lo que falta");
        };
      }, true);
  }
  /* pagos de la semana: proveedores con fecha + Grass + equipo; aparte, lo que no tiene fecha */
  var FERI = { "01-01": 1, "03-24": 1, "04-02": 1, "05-01": 1, "05-25": 1, "06-20": 1, "07-09": 1, "12-08": 1, "12-25": 1 };
  function luHabil(f){ var d = new Date(f + "T12:00:00"), w = d.getDay(); return w && w !== 6 && !FERI[f.slice(5)]; }
  function luPagos(){
    var h0 = hoyISO(), h7 = luISO(new Date(Date.now() + 6 * 864e5)), I = [], G = {}, sin = [];
    todos().forEach(function(x){
      var sal = Math.max(0, (+x.d.total || 0) - pagado(x.d)); if (!sal) return; var nom = traeEl(x.pv) ? "Gabriel (herrero)" : x.pv.proveedor;
      if (x.d.vence){ if (x.d.vence <= h7) I.push({ f: x.d.vence, n: nom, s: "pedido del " + fcorta(x.d.fecha), m: sal, pv: x.pv.id, pid: x.d.id }); }
      else if (x.e !== "deposito" && x.e !== "cotizado") sin.push({ n: nom, s: "saldo del pedido del " + fcorta(x.d.fecha), m: sal, pv: x.pv.id, pid: x.d.id });
    });
    luSemana().items.forEach(function(o){ if (!o.g) return; var k = o.g + "|" + o.v; if (!G[k]){ G[k] = { f: o.v, n: o.g, m: 0, k: 0 }; I.push(G[k]); } G[k].m += o.m; G[k].k++; G[k].s = G[k].k === 1 ? "1 factura" : G[k].k + " facturas"; });
    (ST().tejedoras || []).forEach(function(t){ if (t.borrado) return; var c = tjCuenta(t); if (c > 0) I.push({ f: "", n: t.nombre, s: "equipo · se le debe", m: c }); });
    I.forEach(function(o){ if (!o.f || o.f < h0 || luHabil(o.f)) return; var d = new Date(o.f + "T12:00:00"), a; do { d.setDate(d.getDate() - 1); a = luISO(d); } while (!luHabil(a)); o.s += (FERI[o.f.slice(5)] ? " · es feriado" : " · cae fin de semana") + (a >= h0 ? ", conviene el " + fcorta(a) : ""); });
    I.sort(function(a, b){ return (a.f || h0).localeCompare(b.f || h0); });
    return { I: I, sin: sin, tot: I.reduce(function(a, o){ return a + o.m; }, 0), h0: h0, h7: h7 };
  }
  function luPagosHtml(W){
    function fila(o, d, c){ return '<div class="ld-r' + (c || "") + '"' + (o.pid ? ' data-a="lu-card" data-pv="' + esc(o.pv) + '" data-pid="' + esc(o.pid) + '" style="cursor:pointer"' : "") + '><div class="lp-d">' + d + '</div><div class="ld-x">' + esc(o.n) + '<small>' + esc(o.s) + '</small></div><b class="lp-m">' + plata(o.m) + '</b></div>'; }
    return '<div class="ld-c"><h3>💸 Pagos de la semana<small class="lp-r">' + fcorta(W.h0) + " al " + fcorta(W.h7) + '</small></h3>' +
      (W.I.length ? W.I.map(function(o){ var v = o.f && o.f < W.h0, d = o.f ? new Date(o.f + "T12:00:00") : null; return fila(o, v ? "Vencido" : !d ? "Semana" : o.f === W.h0 ? "Hoy" : DIAC[d.getDay()] + " " + d.getDate(), v ? " rr" : ""); }).join("") + '<div class="lp-t"><span>Total</span><b>' + plata(W.tot) + '</b></div>' : '<div class="ld-z">No hay pagos para esta semana ✓</div>') +
      (W.sin.length ? '<div class="ld-k">Sin fecha acordada</div>' + W.sin.map(function(o){ return fila(o, "—"); }).join("") : "") + '</div>';
  }
  function alertas(){
    var hoy = hoyISO(), en2 = new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), A = [];
    todos().forEach(function(x){
      var pv = x.pv, d = x.d, e = x.e, n = esc(pv.proveedor), tot = Number(d.total) || 0, sal = Math.max(0, tot - pagado(d)), dd = diasEn(d), q = { pv: pv, d: d };
      if (e === "deposito" || (d.luciZz && d.luciZz >= hoy) || (LZZ[d.id] && LZZ[d.id] >= hoy)) return;
      var skk = sabeK(e, d, sal); if ((d.luciSabe && d.luciSabe === skk) || LSB[d.id] === skk) return;
      function add(o){ o.pv = pv; o.d = d; o.sub = o.sub || resumen(d); A.push(o); }
      /* Gabriel (herrero): trae él y por partes. Se cuenta lo que falta, no se pide retiro */
      if (traeEl(pv)){
        n = "Gabriel"; var ck = pkCuenta(d.detalle), fl = faltaTraer(d), par = ck.k > 0 && ck.k < ck.n;
        if (fl.length && (par || (e !== "cotizado" && dd >= 7)) ){
          add({ p: 3, ic: "🔨", c: "traslado", t: "Gabriel: falta que traiga <b>" + (par ? fl.length + " de " + ck.n + " modelos" : "el pedido del " + fcorta(d.fecha)) + "</b>", sub: fl.slice(0, 4).join(" · ") + (fl.length > 4 ? " · +" + (fl.length - 4) + " más" : "") + (sal ? " — falta pagarle " + plata(sal) : ""), wa: 1, msg: luSaludo("Hola Gabi") + "Cuando nos traerias lo que falta?", b: [["llego", "Llegó algo", "dk"]].concat(sal ? [["pagar", "Cargar pago", ""]] : []) });
          if (!(d.vence && d.vence <= en2 && sal)) return;
        }
        else if (e === "listo" && !sal){ add({ p: 3, ic: "🔨", c: "traslado", t: "¿Gabriel ya trajo todo?", b: [["et:deposito", "Sí, llegó todo", "dk"]] }); return; }
      }
      if (d.vence && d.vence <= en2 && sal){ add({ p: 1, ic: "💸", c: "sena", t: n + ": " + (d.vence < hoy ? "venció el " + fcorta(d.vence) : d.vence === hoy ? "vence hoy" : "vence el " + fcorta(d.vence)) + " y falta pagar <b>" + plata(sal) + "</b>", b: [["pagar", "Cargar pago", "pk"]] }); return; }
      if (e === "cotizado" && dd >= 2) add({ p: 4, ic: "🧾", c: "cotizado", t: "¿Pagamos la seña de " + n + "?", b: [["et:sena", "Sí, pagamos la seña", "dk"], ["pagar", "Cargar pago", ""]] });
      if (e === "sena" && dd >= 10) add({ p: 5, ic: "⏳", c: "sena", t: "¿" + n + " avisó que está listo?", sub: resumen(d) + " — hace " + dd + " días que pagamos la seña", wa: 1, msg: luSaludo("Hola") + "Como viene el pedido del " + fcorta(d.fecha) + ", ya tienen fecha?", b: [["et:listo", "Sí, está listo", "dk"]] });
      if (e === "listo"){
        if (sal) add({ p: 2, ic: "💸", c: "listo", t: n + " está listo: falta pagar el resto, <b>" + plata(sal) + "</b>", b: [["pagar", "Cargar pago", "pk"]] });
        else add({ p: 2, ic: "🚚", c: "retiro", t: n + " está pago y listo: falta pedir el retiro", sub: "El mensaje para el transporte ya está armado", b: [["retiro", "Armar mensaje", ""], ["et:retiro", "Ya lo pedí", "dk"]] });
      }
      if (e === "pedido" && dd >= 1) add({ p: 4, ic: "🧾", c: "pedido", t: "¿Ya pagamos el pedido de " + n + "?", b: [["et:pagado", "Sí, está pago", "dk"], ["pagar", "Cargar pago", ""]] });
      if (e === "pagado" && dd >= 3) add({ p: 4, ic: "📦", c: "pagado", t: "¿Ya despacharon lo de " + n + "?", sub: resumen(d) + " — pagado hace " + dd + " días", wa: 1, msg: luSaludo("Hola") + "Ya pudieron despachar el pedido del " + fcorta(d.fecha) + "?", b: [["et:traslado", "Sí, viene en camino", "dk"]] });
      if (e === "retiro" && dd >= 1) add({ p: 3, ic: "🚚", c: "retiro", t: "¿El transporte ya retiró lo de " + n + "?", b: [["et:traslado", "Sí, viene en camino", "dk"]] });
      if (e === "traslado") add({ p: 3, ic: "📦", c: "traslado", t: "¿Llegó lo de " + n + "?", sub: resumen(d) + (dd ? " · viajando hace " + dd + (dd === 1 ? " día" : " días") : ""), b: [["et:deposito", "Llegó ✓", "dk"]] });
    });
    return A.sort(function(a, b){ return a.p - b.p; });
  }
  var LA = [];
  function luTxt(h){ return String(h || "").replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"); }
  function vLuciViejo(){
    if (!provs().length) return '<div class="nlu-hero"><div class="nlu-av"><img src="' + LUCI_IMG + '" alt="Luci"></div><div><div class="nlu-h">Hola, soy Luci</div><p>Estoy cargando los pedidos…</p></div></div>';
    LA = alertas();
    var T = todos(), h = '<div class="nlu-hero"><div class="nlu-av"><img src="' + LUCI_IMG + '" alt="Luci"></div><div><div class="nlu-h">Hola, soy Luci</div><p>Te ayudo con el día a día, las compras y la recepción. ' +
      (LA.length ? "Hoy tengo " + LA.length + (LA.length === 1 ? " cosa" : " cosas") + " para ustedes." : "Hoy no hay nada trabado ✓") + '</p></div></div>';
    h += vRutina() + '<div class="nlu-sec">Lo que necesito de ustedes</div>';
    if (!LA.length) h += '<div class="nlu-empty">Todo en orden. Cuando algo se trabe, te aviso acá y en el chat.</div>';
    /* una sola pregunta por proveedor: si tiene varios pedidos iguales, van adentro de la misma tarjeta */
    function luBts(a, i){
      return (a.wa ? '<button class="nlu-btn wa" data-a="lu-do" data-i="' + i + '" data-x="wa">Abrir en WhatsApp</button><button class="nlu-btn" data-a="lu-do" data-i="' + i + '" data-x="texto">Cambiar texto</button>' : "") + a.b.map(function(b){ return '<button class="nlu-btn ' + b[2] + '" data-a="lu-do" data-i="' + i + '" data-x="' + b[0] + '">' + b[1] + '</button>'; }).join("") +
        '<button class="nlu-btn ghost" data-a="lu-do" data-i="' + i + '" data-x="todavia" title="Te vuelvo a preguntar el próximo martes o jueves">Todavía no</button>' +
        (traeEl(a.pv) ? "" : '<button class="nlu-btn ghost" data-a="lu-do" data-i="' + i + '" data-x="mas" title="Elegir en qué estado está">Cambiar estado</button>');
    }
    var LG = [], LGi = {};
    LA.forEach(function(a, i){ var k = (a.pv && a.pv.id) + "|" + a.c + "|" + a.t; if (LGi[k] == null){ LGi[k] = LG.length; LG.push({ a: a, is: [] }); } LG[LGi[k]].is.push(i); });
    h += '<div class="nlu-msgs">' + LG.map(function(g){
      var a = g.a, c = ECO[a.c] || ECO.pedido, dot = '<div class="nlu-dot" style="background:' + c[0] + '">' + a.ic + '</div>';
      if (g.is.length === 1) return '<div class="nlu-msg' + (a.wa ? " nlu-wa" : "") + '">' + dot + '<div class="t">' + a.t + '<small>' + esc(a.sub) + '</small></div>' + luWaHtml(a) + '<div class="bt">' + luBts(a, g.is[0]) + '</div></div>';
      return '<div class="nlu-msg nlu-grp">' + dot + '<div class="t">' + a.t + ' <span class="nlu-gn">' + g.is.length + ' pedidos</span>' +
        g.is.map(function(i){ var x = LA[i]; return '<div class="nlu-gr' + (x.wa ? " nlu-wa" : "") + '"><small>' + esc(x.sub) + '</small>' + luWaHtml(x) + '<div class="bt">' + luBts(x, i) + '</div></div>'; }).join("") + '</div></div>';
    }).join("") + '</div>';
    h += '<div class="nlu-sec">Cómo vienen los pedidos <span>Tocá uno para cambiar su estado</span></div><div class="nlu-cols">';
    var mes = Date.now() - 30 * 864e5;
    COLS.forEach(function(cl, ci){
      var its = T.filter(function(x){ return cl[1].indexOf(x.e) >= 0 && (x.e !== "deposito" || (x.d.etapaAt || new Date((x.d.fecha || "2000-01-01") + "T12:00:00").getTime()) > mes); });
      its.sort(function(a, b){ return String(b.d.fecha || "").localeCompare(String(a.d.fecha || "")); });
      var c = ECO[cl[1][0]], ver = cl[1][0] === "deposito" ? 4 : 99;
      h += '<div class="nlu-col' + (its.length ? "" : " vac") + '" style="background:' + c[0] + '"><div class="nlu-ch" style="color:' + c[1] + '">' + cl[0] + '<em>' + its.length + '</em></div>' +
        its.slice(0, ver).map(function(x){ var sal = Math.max(0, (Number(x.d.total) || 0) - pagado(x.d)); return '<div class="nlu-card" data-a="lu-card" data-pv="' + esc(x.pv.id) + '" data-pid="' + esc(x.d.id) + '"><b>' + esc(x.pv.proveedor) + '</b><span>' + esc(resumen(x.d, 1)) + '</span><small>' + (sal && x.e !== "deposito" ? "Falta " + plata(sal) : x.d.fecha ? "Pedido " + fcorta(x.d.fecha) : "") + '</small></div>'; }).join("") +
        (its.length > ver ? '<div class="nlu-card mas">+' + (its.length - ver) + ' más</div>' : "") + '</div>';
    });
    h += '</div>';
    return h;
  }
  function buscar(pvId, pid){ var pv = provs().find(function(p){ return p.id === pvId; }); if (!pv) return null; var d = pedidosDe(pv).find(function(x){ return x.id === pid; }); return d ? { pv: pv, d: d } : null; }
  function sheetEtapa(pv, d){
    var t = tipoDe(pv.proveedor, d), e = etapaDe(pv, d), f = fichaDe(pv), sal = Math.max(0, (Number(d.total) || 0) - pagado(d));
    function chips(){ var tt = tipoDe(pv.proveedor, d), ee = etapaDe(pv, d); return FLU[tt].map(function(x, i){ var on = x[0] === ee, c = ECO[x[0]]; return '<button class="nlu-step' + (on ? " on" : "") + '" data-e="' + x[0] + '" style="' + (on ? "background:" + c[1] + ";color:#fff;border-color:" + c[1] : "") + '"><i>' + (i + 1) + '</i>' + x[1] + '</button>'; }).join(""); }
    hoja('<div class="nfi-mh"><h5 class="nfi-sh-t" style="margin:0!important;flex:1">' + esc(pv.proveedor) + (d.fecha ? " · pedido del " + fcorta(d.fecha) : "") + '</h5><button class="npl-ic" id="luX" title="Cerrar">✕</button></div>' +
      '<div class="nlu-det">' + lineas(d).map(esc).join("<br>") + '</div>' +
      '<div class="nlu-mini">' + (Number(d.total) ? "Total " + plata(d.total) + " · " + (sal ? "falta " + plata(sal) : "pagado ✓") : "Total a confirmar") + '</div>' +
      '<div class="nfi-fl" style="margin:12px 0 6px">¿En qué está? <span style="color:#ABA097">· tocá el estado y se cambia</span></div><div class="nlu-steps" id="luSt">' + chips() + '</div>' +
      '<div class="nlu-tipo">Cómo es este pedido: <button data-t="encargo" class="' + (t === "encargo" ? "on" : "") + '">A pedido (cotizan, seña, listo)</button><button data-t="directa" class="' + (t === "directa" ? "on" : "") + '">Compra directa (web)</button></div>' +
      '<div class="nfi-sh-btns" style="margin-top:14px;flex-wrap:wrap"><button class="npl-btn" id="luPed">Ver / editar pedido completo</button>' + (f._ps ? "" : '<button class="npl-btn" id="luRet">Armar mensaje de retiro</button>') + '<button class="npl-btn" id="luZz">Recordame mañana</button></div>',
      function(hj, cerrar){
        hj.querySelector("#luX").onclick = cerrar;
        hj.querySelector("#luSt").onclick = function(ev){ var b = ev.target.closest("[data-e]"); if (!b) return; cerrar(); setEtapa(pv, d, b.dataset.e); };
        hj.querySelector(".nlu-tipo").onclick = function(ev){ var b = ev.target.closest("[data-t]"); if (!b) return; d.tipo = b.dataset.t; var ok = FLU[d.tipo].map(function(x){ return x[0]; }); if (d.etapa && ok.indexOf(d.etapa) < 0) d.etapa = etapaDe(pv, d); try { letGuardar(d); } catch(x){} [].forEach.call(hj.querySelectorAll("[data-t]"), function(x){ x.classList.toggle("on", x === b); }); hj.querySelector("#luSt").innerHTML = chips(); guardarProv(pv); };
        hj.querySelector("#luPed").onclick = function(){ cerrar(); formPedido(f, d); };
        var r = hj.querySelector("#luRet"); if (r) r.onclick = function(){ cerrar(); retiro(f); };
        hj.querySelector("#luZz").onclick = function(){ cerrar(); d.luciZz = hoyISO(); toast("Dale, te lo vuelvo a recordar mañana"); lsbGuardar("zz-", d, { hasta: hoyISO() }); };
      }, true);
  }
  function luClick(el){
    var a = el.dataset.a;
    if (a === "lu-c0"){ c0Abrir(); return true; }
    if (a === "lu-ped"){ lpClick(el); return true; }
    if (a === "lu-mm"){ var mm = window.__nvMailMes, cn = el.dataset.c, mx = el.dataset.x; if (!mm) return true;
      if (mx === "tema"){ mm.elegir(+el.dataset.i); luRepintar(); }
      else if (mx === "zz"){ toast("Dale, te lo recuerdo mañana"); lsbGuardar("zz-", { id: "mail-" + cn + "-" + mm.clave() }, { hasta: hoyISO() }); }
      else mm.preparar(cn);
      return true; }
    if (a === "lu-tarea"){ try { N().setTab("tareas"); window.scrollTo(0,0); } catch(e){} return true; }
    if (a === "lu-card"){ var x = buscar(el.dataset.pv, el.dataset.pid); if (x) sheetEtapa(x.pv, x.d); return true; }
    if (a === "lu-do"){
      var al = LA[+el.dataset.i]; if (!al) return true; var k = el.dataset.x, pv = al.pv, d = al.d;
      if (k.indexOf("et:") === 0) setEtapa(pv, d, k.slice(3));
      else if (k === "pagar") formPedido(fichaDe(pv), d);
      else if (k === "wa") luWaAbrir(al);
      else if (k === "texto") luTexto(al);
      else if (k === "llego") luLlego(pv, d);
      else if (k === "retiro"){ var f = fichaDe(pv); if (f._ps) toast("Falta la ficha de " + pv.proveedor + " para armar el retiro"); else retiro(f); }
      else if (k === "mas") sheetEtapa(pv, d);
      else if (k === "sabe"){ sabeMarcar(pv, d); toast("Listo, Luci no lo avisa más. Si cambia algo, te vuelve a avisar"); }
      else if (k === "todavia"){ var nx = new Date(); nx.setHours(12, 0, 0, 0); do { nx.setDate(nx.getDate() + 1); } while (nx.getDay() !== 2 && nx.getDay() !== 4); var hs = new Date(nx.getTime() - 864e5).toISOString().slice(0, 10); d.luciZz = hs; lsbGuardar("zz-", d, { hasta: hs }); toast("Dale, te vuelvo a preguntar el " + ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"][nx.getDay()] + " " + nx.getDate() + "/" + (nx.getMonth() + 1)); }
      return true;
    }
    return false;
  }
  /* Luci avisa en el chat una vez por día (etiqueta a las dos) */
  var LUCHAT = false;
  function luciChat(){
    var hh = new Date(); if (LUCHAT || !sb() || !provs().length || !(LOADED || ST().loaded) || hh.getHours() * 60 + hh.getMinutes() < 510 || hh.getDay() === 0 || hh.getDay() === 6) return;
    var id = "luci-" + hoyISO(); LUCHAT = true;
    var txt = textoChat(); if (!txt) return;
    luciDecir(id, txt, "¡Buen día, chicas! Les dejé el resumen de hoy 🌷");
  }
  setInterval(function(){ try { luciChat(); } catch(e){} }, 30000);
  window.__nvLuciAbrir = function(){ V.vista = "luci"; V.id = null; try { localStorage.setItem(LSV, "luci"); } catch(x){} if (N().setTab) N().setTab("provcat"); setTimeout(montar, 50); window.scrollTo(0,0); };
  /* "Luci" en el menú, debajo de Proveedores */
  function menuLuci(){
    try {
      if (document.getElementById("nluNav")) return;
      var leaf = [].slice.call(document.querySelectorAll("nav *, aside *")).find(function(e){ return e.children.length === 0 && e.textContent.trim() === "Proveedores"; });
      if (!leaf) return; var row = leaf; while (row.parentElement && row.parentElement.children.length < 3 && row.parentElement.tagName !== "NAV") row = row.parentElement;
      var cl = row.cloneNode(true); cl.id = "nluNav"; cl.removeAttribute("onclick"); [].forEach.call(cl.querySelectorAll("[onclick]"), function(x){ x.removeAttribute("onclick"); });
      cl.className = String(row.className).replace(/\b(on|active|sel|act|cur)\b/g, "");
      var lf = [].slice.call(cl.querySelectorAll("*")).concat([cl]).find(function(e){ return e.children.length === 0 && e.textContent.trim() === "Proveedores"; }); if (lf) lf.textContent = "Luci";
      var sv = cl.querySelector("svg"); if (sv) sv.outerHTML = '<img src="' + LUCI_IMG + '" alt="" style="width:22px;height:22px;border-radius:50%;object-fit:cover;flex:none">';
      cl.addEventListener("click", function(ev){ ev.preventDefault(); ev.stopPropagation(); window.__nvLuciAbrir(); }, true);
      row.parentNode.insertBefore(cl, row.nextSibling);
    } catch(e){}
  }
  setInterval(menuLuci, 1500);

  /* ---------- Luci project manager: rutina del día + tareas de cada una ---------- */
  var DSEM = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  function tareasAbiertas(){
    var vis = {};
    return (ST().tareas || []).filter(function(t){ if (!t || t.borrado || t.estado === "hecha" || vis[t.id]) return false; vis[t.id] = 1; return true; })
      .sort(function(a, b){ var pa = a.prio === "alta" ? 0 : a.prio === "media" ? 1 : 2, pb = b.prio === "alta" ? 0 : b.prio === "media" ? 1 : 2; return pa - pb || String(a.fecha || "9").localeCompare(String(b.fecha || "9")); });
  }
  function tareasDe(q){ return tareasAbiertas().filter(function(t){ return (t.resp || "") === q; }); }
  function corto(s, n){ s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > (n || 60) ? s.slice(0, (n || 60) - 1) + "…" : s; }
  function rutinaHoy(){
    var d = new Date().getDay(), R = { dia: DSEM[d], saludo: "", items: [], finde: d === 0 || d === 6 };
    var enc = todos().filter(function(x){ return tipoDe(x.pv.proveedor, x.d) === "encargo" && (x.e === "sena" || x.e === "cotizado"); }).map(function(x){ return x.pv.proveedor; });
    enc = enc.filter(function(n, i){ return enc.indexOf(n) === i; });
    if (d === 1){ R.saludo = "¡Buen día, chicas! Arrancamos la semana 💪"; R.items = ["Es buen momento para escribirle a los mayoristas."]; }
    else if (d === 2 || d === 4){ R.saludo = "¡Buen día, chicas! Hoy es " + DSEM[d] + ", toca empaquetar 📦"; R.items = ["Antes de arrancar: ¿llegó algo nuevo? ¿Laura o Iris entregaron lámparas? Contame y lo sumo."]; if (d === 2) R.items.push("Acuérdense de mandarle las etiquetas a Andrés de Vía Cargo."); }
    else if (d === 3){ R.saludo = "¡Buen día! Mitad de semana 🌿"; R.items = ["Revisemos si entraron pedidos nuevos."]; if (enc.length) R.items.push("¿" + enc.join(" o ") + " avisaron si ya hay algo listo para retirar?"); R.items.push("¿Ya mandaron los seguimientos?"); }
    else if (d === 5){ R.saludo = "¡Buen día! Viernes, día más tranqui ☀️"; R.items = ["Fijémonos que todos los seguimientos estén enviados.", "¿Quedó algo de esta semana sin entregar?", "¿Laura, Iris y Damián ya están pagos?"]; }
    else { R.saludo = "Es finde, ¡a descansar! 🌴"; }
    return R;
  }
  function textoChat(){
    var R = rutinaHoy(); if (R.finde) return "";
    var L = ["@Pau @Euge " + R.saludo];
    if (R.items.length){ L.push(""); R.items.forEach(function(t){ L.push("• " + t); }); }
    var A = alertas();
    if (A.length){ L.push("", "De compras y pedidos:"); A.slice(0, 4).forEach(function(a){ L.push("• " + luTxt(a.t)); }); if (A.length > 4) L.push("• y " + (A.length - 4) + " cosas más"); }
    var PG = []; try { PG = lpGrupos().filter(function(g){ return g.pv.proveedor; }); } catch(e){} if (PG.length) L.push("", "🛍️ Dejé armado el pedido para " + PG.map(lpNombre).join(", ").replace(/, ([^,]*)$/, " y $1") + ". Está en Luci, listo para mandar.");
    var tp = tareasDe("pau").slice(0, 3), te = tareasDe("euge").slice(0, 3), ta = tareasDe("ambas").slice(0, 2);
    if (tp.length || te.length || ta.length) L.push("");
    if (tp.length) L.push("Pau, después podés seguir por: " + tp.map(function(t){ return corto(t.titulo, 45); }).join(" · "));
    if (te.length) L.push("Euge, vos por: " + te.map(function(t){ return corto(t.titulo, 45); }).join(" · "));
    if (ta.length) L.push("Y de las dos: " + ta.map(function(t){ return corto(t.titulo, 45); }).join(" · "));
    L.push("", "Cualquier cosa estoy en Proveedores → Luci 😊");
    return L.join("\n");
  }
  function vRutina(){
    var R = rutinaHoy(), me = soy(), mias = me === "pau" || me === "euge" ? tareasDe(me).slice(0, 4) : [], amb = tareasDe("ambas").slice(0, 3);
    var h = '<div class="nlu-sec">Hoy, ' + R.dia + '</div><div class="nlu-rut"><div class="nlu-sal">' + esc(R.saludo) + '</div>';
    if (R.items.length) h += '<ul>' + R.items.map(function(t){ return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
    if (mias.length || amb.length){
      h += '<div class="nlu-tar"><b>' + (me ? (me === "pau" ? "Pau" : "Euge") + ", podés seguir por estas:" : "Tareas para seguir:") + '</b>' +
        mias.concat(amb).map(function(t){ return '<div class="nlu-tr" data-a="lu-tarea"><span class="p p-' + esc(t.prio || "n") + '"></span>' + esc(corto(t.titulo, 80)) + (t.resp === "ambas" ? ' <em>de las dos</em>' : "") + '</div>'; }).join("") + '</div>';
    }
    return h + '</div>';
  }
  /* ---------- Luci: mensajes en el chat + aviso al celu ---------- */
  var LUCI_CANAL = "dm";
  function luciPush(texto, tag){ try { if (sb() && sb().functions) sb().functions.invoke("avisos", { body: { accion: "luci", texto: texto, tag: tag || "" } }).then(function(){}, function(){}); } catch(e){} }
  /* publica un mensaje de Luci una sola vez por id (si ya existe, no hace nada) */
  /* sábados y domingos Luci no avisa ni pregunta nada (lo deja para el lunes) */
  function finde(){ var d = new Date().getDay(); return d === 0 || d === 6; }
  function luciDecir(id, texto, aviso, acc){
    if (!sb() || finde()) return Promise.resolve(false);
    return sb().from("registros").select("id").eq("tabla", "chat").eq("id", id).then(function(r){
      if (r.error || (r.data && r.data.length)) return false;
      var now = Date.now();
      return sb().from("registros").upsert({ tabla: "chat", id: id, data: { id: id, adj: [], por: "luci", reac: {}, canal: LUCI_CANAL, texto: texto, creado: now, borrado: false, cambiado: now, acc: acc || undefined }, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).select("id")
        .then(function(w){ if (w.error || (w.data && !w.data.length)) return false; if (acc) try { lcLeer(); } catch(e){} luciPush(aviso || texto.replace(/@Pau @Euge\s*/g, "").split("\n")[0], id); return true; });
    });
  }
  /* avisos urgentes en el momento (vence hoy / venció, algo listo para retirar) — una vez por día cada uno */
  var LUURG = 0;
  function luciUrgentes(){
    if (!provs().length || !(LOADED || ST().loaded) || Date.now() - LUURG < 25 * 60e3) return; LUURG = Date.now();
    var hh = new Date(); if (hh.getHours() < 8 || hh.getHours() >= 21) return;
    alertas().filter(function(a){ return a.p <= 2; }).slice(0, 3).forEach(function(a){
      var t = luTxt(a.t);
      /* uno antes, uno el día y después cada 3 días: no el mismo aviso todos los días */
      var f0 = a.p === 1 && a.d.vence ? Date.parse(a.d.vence + "T00:00:00") : (+a.d.etapaAt || Date.parse((a.d.fecha || hoyISO()) + "T00:00:00")), dv = Math.floor((Date.parse(hoyISO() + "T00:00:00") - f0) / 864e5);
      luciDecir("luci-u-" + a.d.id + "-" + a.c + "-" + (a.d.vence || "") + (dv < 0 ? "-antes" : dv === 0 ? "-hoy" : "-d" + Math.floor((dv - 1) / 3)), "@Pau @Euge Chicas, ojo con esto: " + t + " 🙏\nLo pueden resolver desde Proveedores → Luci.", t);
    });
  }
  setInterval(function(){ try { luciUrgentes(); } catch(e){} }, 60000);

  /* ---------- Dólares publicidad · Euge (desde #movimientos) ---------- */
  function numAR(s){ s = String(s || "").trim(); if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, "").replace(",", "."); else s = s.replace(",", "."); return Number(s) || 0; }
  function usdDe(t){
    var m = t.match(/(?:u\$s|us\$|usd|d[oó]lares?)\s*([\d.,]+)/i) || t.match(/([\d.,]+)\s*(?:u\$s|us\$|usd|d[oó]lares?)/i);
    return m ? numAR(m[1]) : 0;
  }
  var LUUSD = 0;
  function luciUsd(){
    if (!sb() || Date.now() - LUUSD < 90e3) return; LUUSD = Date.now();
    var desde = new Date(Math.max(Date.now() - 3 * 864e5, Date.parse("2026-11-27T20:30:00Z"))).toISOString();
    if (window.__nvHay && !window.__nvHay("movimientos", "usd", 5 * 60e3, "movimientos")) return;
    sb().from("movimientos").select("id,msg_id,texto,autor,monto,creado,adj,cat,por,cuenta,contraparte,estado,signo,cliente").gte("creado", desde).order("id", { ascending: false }).limit(60).then(function(r){
      (r.data || []).forEach(function(mv){
        var t = String(mv.texto || ""), low = t.toLowerCase();
        if (window.__nvEsInfo && (window.__nvEsInfo(t, mv.msg_id) || (mv.cliente && mv.cliente.info))) return; /* es información, no plata */
        if (!/(u\$s|us\$|usd|d[oó]lar)/i.test(t)) return;
        var usd = usdDe(t);
        if (!usd){ if (/facebook|meta|publicidad|\bads?\b/i.test(t)) usdFotoMov(mv, t); return; }
        var compra = /compr[eéoó]|compra/i.test(low), publi = /publicidad|facebook|meta|instagram|\bfb\b|\bads?\b/i.test(low);
        var otroU = !compra && !publi, descU = String(mv.contraparte || t.replace(/^\/?\s*pag[oó]?\s*(euge|pau)?\s*/i, "")).replace(/\b\d+([.,]\d+)?\s*(usd|u\$s|us\$)/ig, " ").replace(/\b(usd|u\$s|us\$|d[oó]lares?)\b/ig, " ").replace(/\s+/g, " ").trim().toUpperCase() || "OTROS";
        if (otroU && !/^\/?\s*pag/i.test(t)) return;
        var id = "usdm-" + mv.id, monto = compra ? -usd : usd;
        /* compra de USD escrita en #movimientos: el movimiento en pesos queda completo (sale de la cuenta de quien escribió) */
        if (compra && (!mv.estado || mv.estado === "pendiente") && (Number(mv.monto) > 0) && (!mv.cat || !mv.por || !/USD/.test(String(mv.contraparte || "")))){
          var qq = /^(euge|pau)$/.test(mv.por || "") ? mv.por : (/^(euge|pau)$/.test(String(mv.autor || "").toLowerCase()) ? String(mv.autor).toLowerCase() : "");
          var upd = { contraparte: "COMPRA USD " + usd, cat: mv.cat || "6.1 MKT - PUBLICIDAD DIGITAL", signo: "egreso", concepto: "Cotización " + plata(Math.round(Number(mv.monto) / usd)) + " por dólar", falta: qq ? [] : ["a quién se carga"] };
          if (qq){ upd.por = qq; upd.cuenta = mv.cuenta || qq; }
          sb().from("movimientos").update(upd).eq("id", mv.id).then(function(){}, function(){});
        }
        /* pago solo en dólares (sin pesos): va a Movimientos USD y sale de la lista de pesos */
        if (!compra) if (!(Number(mv.monto) > 0) && !/\$\s*[\d.]{4,}/.test(String(mv.texto || "")) && (!mv.estado || mv.estado === "pendiente")) sb().from("movimientos").update({ estado: "descartado", cambiado: new Date().toISOString(), cambiado_por: "luci" }).eq("id", mv.id).then(function(){}, function(){});
        sb().from("registros").select("id").eq("tabla", "fin_usd").eq("id", id).then(function(x0){
          if (x0.error || (x0.data && x0.data.length)) return;
          sb().from("registros").select("id").eq("tabla", "usd_pend").eq("id", id).then(function(x){
            if (x.error || (x.data && x.data.length)) return;
            usdPendNuevo({ id: id, fecha: String(mv.creado || "").slice(0, 10) || hoyISO(), concepto: compra ? "COMPRA " + usd + " USD PARA RECUPERAR PUBLICIDAD" : otroU ? "PAGO " + usd + " USD " + descU : "PAGO " + usd + " USD PUBLICIDAD", monto: monto, notas: "", origen: "desde #movimientos · " + (mv.autor || "") + ": " + t.slice(0, 100), por: mv.autor || "" }).then(function(ok){
              if (!ok) return;
              var sinPesos = compra && !(Number(mv.monto) > 0) && !/\$\s*[\d.]{4,}/.test(t);
              luciDecir("luci-usd-" + mv.id, (compra ? "Vi la compra de " + usd + " USD" : otroU ? "Vi un pago de " + usd + " USD (" + descU.toLowerCase() + ")" : "Vi " + usd + " USD de publicidad") + " en #movimientos 💵\nLa dejé para aprobar en Movimientos → 🇺🇸 Movimientos USD." + (sinPesos ? "\n¿Cuántos pesos salieron? Escribilo en #movimientos (ej: compré 100 usd $180.000)." : ""), compra ? "Compra de " + usd + " USD para aprobar" : usd + " USD de publicidad para aprobar");
            });
          });
        });
      });
    }, function(){});
  }
  setInterval(function(){ try { luciUsd(); } catch(e){} }, 30000);
  /* captura de Facebook subida en #movimientos: leerla y dejar en Movimientos USD lo que falte */
  function usdFotoMov(mv, t){
    var adj = arr(mv.adj).filter(function(a){ return a && a.id && /image/i.test((a.t || "") + " " + (a.n || "")); })[0]; if (!adj) return;
    var run = window.google && google.script && google.script.run; if (!run) return;
    var id = "luci-usdf-" + mv.id;
    sb().from("registros").select("id,data").eq("tabla", "chat").eq("id", id).then(function(x){
      if (x.error) return; var prev = x.data && x.data[0] && x.data[0].data;
      if (prev && !(/^(👀 Estoy leyendo|⚠️ No pude leer)/.test(String(prev.texto || "")) && Date.now() - (+prev.cambiado || +prev.creado || 0) > 10 * 60e3)) return;
      var marca = { tabla: "chat", id: id, data: { id: id, adj: [], por: "luci", reac: {}, canal: "luci", texto: "👀 Estoy leyendo la captura de Facebook que subiste en #movimientos…", creado: (prev && prev.creado) || Date.now(), borrado: false, cambiado: Date.now() }, borrado: false, actualizado: new Date().toISOString(), por: "luci" };
      var falla = function(){ marca.data.texto = "⚠️ No pude leer la captura de Facebook de #movimientos. Lo vuelvo a intentar en un rato."; marca.data.cambiado = Date.now(); sb().from("registros").upsert(marca, { onConflict: "tabla,id" }).then(function(){ lcLeer(); }, function(){}); };
      sb().from("registros").upsert(marca, { onConflict: "tabla,id" }).then(function(w){
        if (w.error) return;
        run.withSuccessHandler(function(du){
          var b64 = String(du || "").split(",").pop(); if (!b64) return;
          var q = "Mirá esta captura de movimientos de una billetera o banco. Devolvé SOLO un JSON (sin texto extra) con los pagos a Facebook o Meta (publicidad), así: [{\"fecha\":\"YYYY-MM-DD\",\"usd\":156.45,\"estado\":\"hecho o en proceso\"}]. Usá el monto en USD/USDs/USDc, nunca el de ARS. Si no dice el año, es " + new Date().getFullYear() + ". Si no hay pagos de Facebook devolvé [].";
          run.withSuccessHandler(function(r){
            var m = String(r && r.t || "").match(/\[[\s\S]*\]/), L = []; try { L = JSON.parse(m ? m[0] : "[]"); } catch(e){ L = []; }
            L = L.filter(function(z){ return z && z.fecha && +z.usd > 0; });
            Promise.all([usdCargados(), sb().from("registros").select("data,borrado").eq("tabla", "usd_pend").limit(1000).then(function(p){ return (p.data || []).filter(function(z){ return !z.borrado && z.data && z.data.estado !== "descartado"; }).map(function(z){ return { id: z.data.id, monto: z.data.monto, fecha: z.data.fecha }; }); })]).then(function(R){
              var C = R[0].concat(R[1]), usados = {}, falta = [];
              L.forEach(function(z){ var hit = C.filter(function(c){ return !usados[c.id] && Math.abs((+c.monto || 0) - (+z.usd)) < 0.02 && dDias(c.fecha, z.fecha) <= 3; })[0]; if (hit) usados[hit.id] = 1; else falta.push(z); });
              return Promise.all(falta.map(function(z){ return usdPendNuevo({ fecha: z.fecha, concepto: "PAGO " + (+z.usd) + " USD PUBLICIDAD", monto: +z.usd, notas: /proceso/i.test(z.estado || "") ? "figuraba en proceso" : "", origen: "Facebook · captura en #movimientos (" + (mv.autor || "") + ")", por: mv.autor || "" }); })).then(function(){
                marca.data.texto = "✓ Leí la captura de Facebook de #movimientos."; marca.data.cambiado = Date.now(); if (L.length) if (!(Number(mv.monto) > 0) && !/\$\s*[\d.]{4,}/.test(String(mv.texto || "")) && (!mv.estado || mv.estado === "pendiente")) sb().from("movimientos").update({ estado: "descartado", cambiado: new Date().toISOString(), cambiado_por: "luci" }).eq("id", mv.id).then(function(){}, function(){}); sb().from("registros").upsert(marca, { onConflict: "tabla,id" }).then(function(){}, function(){});
                luci(!L.length ? "Leí la captura de #movimientos pero no vi pagos de Facebook 🤔" : !falta.length ? "Leí la captura de #movimientos: los " + L.length + " pagos de Facebook ya estaban cargados ✓" : "Leí la captura de #movimientos 👀 Faltaban " + falta.length + ":\n" + falta.map(function(z){ return "• " + fcorta(z.fecha) + " · " + String((+z.usd).toFixed(2)).replace(".", ",") + " USD"; }).join("\n") + "\nLos dejé para aprobar en Movimientos → 🇺🇸 Movimientos USD 💵\n(El movimiento en pesos lo pueden descartar: esto va solo en dólares.)");
              });
            });
          }).withFailureHandler(falla).luciIA(q, "{}", [], { mime: "image/jpeg", data: b64 });
        }).withFailureHandler(falla).fotoB64(adj.id);
      });
    });
  }
  window.__nvLuci = { alertas: function(){ return alertas(); }, texto: function(){ return textoChat(); }, usd: function(){ LUUSD = 0; luciUsd(); }, push: luciPush };
  /* ================= Canal "Luci" en el chat: comandos, aprobaciones y respuestas ================= */
  LUCI_CANAL = "luci";
  var LUCI_INICIO = Date.parse("2026-11-27T20:30:00Z"); /* Luci solo mira lo que pasa desde que empezó a trabajar */
  var LC = { open: false, msgs: [], busy: false, last: 0, pane: null, visto: 0 };
  try { LC.visto = +localStorage.getItem("nvLuciVisto") || 0; } catch(e){}
  function nrm(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function guardarFila(tabla, o){
    o.cambiado = Date.now(); o.por = soy();
    var fila = {}; Object.keys(o).forEach(function(k){ var v = o[k]; fila[k] = (v && typeof v === "object") ? JSON.stringify(v) : v; });
    var L = window.__nvLocal;
    return Promise.resolve(L && L.guardar ? L.guardar([tabla, fila]) : Promise.reject(new Error("sin conexión"))).then(function(){ try { N().render && N().render(); } catch(e){} });
  }
  /* las tareas nuevas de Luci van al objetivo "Tareas diarias" (sin repetirse). Si no lo encuentra, la tarea se crea igual */
  function luTareaNueva(o){
    function dia(L){ return (L || []).filter(function(x){ return x && !x.borrado && x.arch !== "1" && x.arch !== true && (x.tipo === "diario" || nrm(x.nombre) === "tareas diarias"); }).sort(function(a, b){ return (nrm(b.nombre) === "tareas diarias") - (nrm(a.nombre) === "tareas diarias"); })[0]; }
    var d = dia(ST().objetivos);
    return (d ? Promise.resolve(d) : Promise.resolve(sb().from("registros").select("data").eq("tabla", "objetivos").eq("borrado", false)).then(function(r){ return dia((r.data || []).map(function(x){ return x.data; })); }).then(null, function(){ return null; }))
      .then(function(d){ if (d) o.obj = d.id; return guardarFila("tareas", o); });
  }
  /* tarea que sale del resumen del año (solo cuando tocan "Pasar a tareas") */
  window.__nvTareaNueva = function(x){ var a = Date.now(); return luTareaNueva({ id: "ra-" + a.toString(36), titulo: x.titulo, fecha: hoyISO(), resp: "ambas", nota: x.desc || "", estado: "pendiente", creado: a, cambiado: a }); };
  function arr(x){ if (typeof x === "string"){ try { x = JSON.parse(x); } catch(e){ x = []; } } return Array.isArray(x) ? x : []; }
  function plataN(t){ var m = String(t).match(/\$\s*([\d.,]+)/) || String(t).match(/\b(\d{1,3}(?:\.\d{3})+|\d{4,})\b/); return m ? numAR(m[1]) : 0; }
  function cantDe(t){ var m = String(t).match(/(?:^|\s)(\d{1,3})(?:\s*[x×]|\s+(?=[a-záéíóú]))/i); return m ? +m[1] : 0; }
  function sinCant(t){ return String(t).replace(/(?:^|\s)\d{1,3}\s*[x×]?\s+(?=[a-záéíóú])/i, " ").trim(); }

  /* ---- búsquedas ---- */
  var ALIAS = { gabriel: "herrero", herreria: "herrero", tica: "tikka", tika: "tikka", afortunada: "afortunada", dehierro: "hierro", grass: "grass" };
  function provPor(q){ q = nrm(q).split(" ")[0]; if (!q || q.length < 3) return null; q = ALIAS[q] || q; return provs().find(function(p){ var n = nrm(p.proveedor); return n.split(" ").some(function(w){ return w.indexOf(q) === 0; }); }) || null; }
  var CONECT = { a: 1, al: 1, de: 1, del: 1, la: 1, el: 1, para: 1, por: 1, le: 1 };
  function quien(r){ var ws = String(r).replace(/\$\s*[\d.,]+/g, " ").replace(/\b\d[\d.,]*\b/g, " ").split(/\s+/).filter(function(w){ return w && !CONECT[nrm(w)]; }); for (var i = 0; i < ws.length; i++){ var p = provPor(ws[i]); if (p) return { pv: p, w: ws[i] }; var t = tejPor(ws[i]); if (t) return { tj: t, w: ws[i] }; } return { w: ws[0] || "" }; }
  function tejPor(q){ q = nrm(q).split(" ")[0]; if (!q) return null; var ts = (ST().tejedoras || []).filter(function(t){ return !t.borrado && nrm(t.nombre).split(" ")[0] === q; });
    ts.sort(function(a, b){ function n(t){ return arr(t.encargos).length + arr(t.cargos).length + arr(t.pagos).length; } return n(b) - n(a) || (+b.cambiado || 0) - (+a.cambiado || 0); }); return ts[0] || null; }
  function stockPor(q, tipo){
    var w = nrm(q).split(" ").filter(function(x){ return x && x.length > 1 || /\d/.test(x); });
    if (!w.length) return [];
    return (ST().stock || []).filter(function(s){ if (s.borrado) return false; if (tipo && (s.tipo || "terminado") !== tipo) return false; var n = nrm(s.producto); return w.every(function(x){ return n.indexOf(x) >= 0; }); }).slice(0, 12);
  }
  function pedAbierto(pv){ var ds = pedidosDe(pv).filter(function(d){ return !d.borrado && etapaDe(pv, d) !== "deposito"; }); ds.sort(function(a, b){ return String(b.fecha || "").localeCompare(String(a.fecha || "")); }); return ds[0] || null; }
  function pedsPago(pv){
    var ds = pedidosDe(pv).filter(function(d){ if (d.borrado) return false; var tot = +d.total || 0; return tot ? tot - pagado(d) > 0 : !/^(deposito|pagado)$/.test(etapaDe(pv, d)); });
    ds.sort(function(a, b){ return String(a.fecha || "").localeCompare(String(b.fecha || "")); }); return ds;
  }
  /* para preguntar: solo los que se deben (los que ya figuran pagados no se ofrecen) */
  function pedsPreg(pv){ return pedsPago(pv); }
  /* una pregunta que quedó sin contestar: se sacan los pedidos que se pagaron mientras tanto */
  function pedSigue(a, o){ var pv = provs().find(function(p){ return p.id === (a.b || {}).pv; }); if (!pv) return true; var d = pedidosDe(pv).find(function(x){ return x.id === o[0]; }); return !d || pedsPago(pv).indexOf(d) >= 0; }
  function pedOps(pv, ds){ return ds.slice(-6).map(function(d){ var tot = +d.total || 0, deb = Math.max(0, tot - pagado(d)); return [d.id, "Pedido del " + fcorta(d.fecha) + " · " + resumen(d, 1) + (tot ? (deb ? " · debe " + plata(deb) : " · ya figura pagado") : " · sin total")]; }); }
  /* herrero: los pagos van del pedido más viejo al más nuevo (montos sueltos hasta completar) */
  function esFifo(pv){ return /herrer|gabriel/i.test(String(pv && pv.proveedor || "")); }
  function pagoFifo(pv, monto){
    var ds = pedsPago(pv), out = [], r = +monto || 0;
    ds.filter(function(d){ return +d.total; }).forEach(function(d){ if (r <= 0) return; var deb = Math.max(0, (+d.total || 0) - pagado(d)), x = Math.min(deb, r); if (x > 0){ out.push({ d: d.id, f: d.fecha, m: x, salda: x >= deb }); r -= x; } });
    if (r > 0){ var sin = ds.filter(function(d){ return !(+d.total); })[0] || null; if (sin) out.push({ d: sin.id, f: sin.fecha, m: r, salda: false }); else if (out.length) out[out.length - 1].m += r; }
    return out;
  }
  function fifoTxt(rp){ return rp.map(function(x){ return "• " + plata(x.m) + " al pedido del " + fcorta(x.f) + (x.salda ? " (queda saldado ✓)" : ""); }).join("\n"); }
  function pedConDeuda(pv){ var ds = pedidosDe(pv).filter(function(d){ return !d.borrado && Math.max(0, (+d.total || 0) - pagado(d)) > 0; }); ds.sort(function(a, b){ return String(a.fecha || "").localeCompare(String(b.fecha || "")); }); return ds[0] || pedsPago(pv)[0] || null; }
  function plataN2(t){ var v = plataN(t); if (v) return v; var m = String(t).match(/\b(\d{2,3})\s*(?:mil|k)\b/i); if (m) return +m[1] * 1000; m = String(t).match(/\b(\d{1,3}(?:[.,]\d{3})+|\d{4,})\b/); return m ? numAR(m[1]) : 0; }

  /* ---- mensajes ---- */
  function lcEnviar(texto, por, acc){
    var now = Date.now(), id = (por === "luci" ? "lu" : "lc") + now + Math.random().toString(36).slice(2, 5);
    var data = { id: id, adj: [], por: por, reac: {}, canal: "luci", texto: texto, creado: now, borrado: false, cambiado: now };
    if (acc) data.acc = acc;
    LC.msgs.push(data); lcPintar();
    return sb().from("registros").upsert({ tabla: "chat", id: id, data: data, borrado: false, actualizado: new Date().toISOString(), por: por }, { onConflict: "tabla,id" }).then(function(r){ if (r.error) toast("No se pudo enviar"); return data; });
  }
  function lcMarcar(m, est){ m.est = est; m.porResp = soy() || ""; m.resAt = Date.now(); m.cambiado = Date.now(); try { luRepintar(); } catch(e){} lcPintar(); return sb().from("registros").upsert({ tabla: "chat", id: m.id, data: m, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(){}); }
  var LCMED = 120e3; /* si quedó "guardando" más de 2 minutos, se cortó en el medio */
  function lcSuma(m){ var a = m.acc || {}, it = a.cmd === "stkmov" ? arr((a.b || {}).items) : []; return a.cmd === "stkmov" && !(a.b || {}).asig && it.every(function(x){ return +x.n > 0; }) && (it.length > 0 || lcDuda(m).length > 0); }
  /* renglones que Luci no reconoció: "3 mini fireenzes 15x30" → cuántos, qué escribieron y a qué se parece */
  function lcDuda(m){
    var x = (String(m.texto || "").match(/No encontré en stock: ([^\n]+?)(?: \(cargalo|\.?\n|\.?$)/) || [])[1]; if (!x) return [];
    var tipo = /armazon|Gabriel/i.test(m.texto) ? "armazon" : "terminado";
    return x.split(" · ").map(function(l){ var q = l.match(/^(\d+)\s*(?:x|u|un|unid\w*)?\.?\s+(.+)$/i), t = q ? q[2] : l, u = skSabido(t, tipo) || skBuscar(skCorr(t, tipo), tipo), S = skSugerir(t, tipo); if (u && S.indexOf(u) < 0) S.unshift(u); return { n: q ? +q[1] : 1, t: t, tipo: tipo, u: u, ops: S }; });
  }
  /* llegó mercadería: cada producto con su cuadradito, porque una parte puede estar usada. Se suma lo que quede escrito */
  function lcCuantos(m){
    var DU = lcDuda(m).map(function(d, k){
      var v = skRv(m, "s" + k, d.u ? d.u.id : ""), resto = skDeTipo(d.tipo).filter(function(s){ return d.ops.indexOf(s) < 0; }).sort(function(a, b){ return String(a.producto).localeCompare(String(b.producto)); });
      function op(s){ return '<option value="' + esc(s.id) + '"' + (s.id === v ? " selected" : "") + '>' + esc(s.producto) + '</option>'; }
      return '<div class="cq cq-d"><span>Escribieron «' + esc(d.t) + '»<small>' + (d.ops.length ? "¿Es " + esc((d.u || d.ops[0]).producto) + "?" : "No lo reconozco, ¿cuál es?") + '</small><select data-rv="' + m.id + '" data-ri="s' + k + '" aria-label="Qué producto es ' + esc(d.t) + '"><option value="">Elegí cuál es…</option>' + (d.ops.length ? '<optgroup label="Se parece a">' + d.ops.map(op).join("") + '</optgroup>' : "") + '<option value="no"' + (v === "no" ? " selected" : "") + '>No sumarlo al stock</option><optgroup label="Todos">' + resto.map(op).join("") + '</optgroup></select></span><span class="cq-n"><input type="number" inputmode="numeric" min="0" max="' + d.n + '" data-rv="' + m.id + '" data-ri="d' + k + '" aria-label="Quedan de ' + esc(d.t) + '" value="' + esc(skRv(m, "d" + k, d.n)) + '"> de ' + d.n + '</span></div>';
    }).join("");
    return '<div class="rp"><div class="cq-h">¿Cuántos quedan de cada uno? Si ya usaron alguno, corregilo.</div>' + DU + arr(m.acc.b.items).map(function(x, k){ var s = stockId(x.sid), n = s ? s.producto : "?"; return '<label class="cq"><span>' + esc(n) + '<small>En stock hay ' + (+(s || {}).cantidad || 0) + '</small></span><span class="cq-n"><input type="number" inputmode="numeric" min="0" max="' + x.n + '" data-rv="' + m.id + '" data-ri="' + k + '" value="' + esc(skRv(m, k, x.n)) + '"> de ' + x.n + '</span></label>'; }).join("") +
      '</div><div class="bt"><button class="dk" data-lc="' + m.id + '" data-x="ok">Sumar al stock</button><button data-lc="' + m.id + '" data-x="no">No sumar nada</button></div>';
  }
  function lcTexto(m){ return lcSuma(m) && !m.est ? String(m.texto || "").replace(/\nSumo al stock:(\n• .*)*/, "").replace(/\nNo encontré en stock: [^\n]*/, "").replace(/\n¿Lo sumo\?$/, "") : m.texto; }
  function lcUsados(m){
    var it = arr(m.acc.b.items), q = it.map(function(x, k){ var v = parseInt(skRv(m, k, x.n), 10); return { sid: x.sid, n: isNaN(v) || v < 0 ? -1 : Math.min(+x.n, v) }; });
    var DU = lcDuda(m), falta = "", apr = [];
    DU.forEach(function(d, k){ var sid = skRv(m, "s" + k, d.u ? d.u.id : ""), v = parseInt(skRv(m, "d" + k, d.n), 10); if (!sid){ falta = falta || d.t; return; } if (sid === "no") return; apr.push([d.t, d.tipo, sid]); q.push({ sid: sid, n: isNaN(v) || v < 0 ? -1 : Math.min(d.n, v) }); });
    if (falta){ toast("Decime cuál es «" + falta + "», o elegí «No sumarlo al stock»"); return; }
    if (q.some(function(x){ return x.n < 0; })){ toast("Completá todos. Si no queda ninguno, poné 0"); return; }
    q = q.filter(function(x){ return x.n > 0; });
    apr.forEach(function(x){ skAprende(x[0], x[1], x[2]); });
    if (!q.length){ lcMarcar(m, "no"); luci("Dale, ya se usó todo. No sumé nada al stock 👍"); return; }
    lcHacer(m, "ok", function(){ return ejecutar({ cmd: "stkmov", b: Object.assign({}, m.acc.b, { items: q }) }); });
  }
  function lcHacer(m, est, fn){
    if (!m || m.busy) return Promise.resolve(); m.busy = true;
    var id = m.id, viejo = m.medias ? m.resAtV : null;
    function vivos(f){ [m].concat(LC.msgs.filter(function(z){ return z.id === id && z !== m; })).forEach(f); }
    function limpio(){ var d = Object.assign({}, m); delete d.busy; delete d.chk; delete d.medias; delete d.resAtV; return d; }
    function guardar(){ return sb().from("registros").upsert({ tabla: "chat", id: id, data: limpio(), borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }); }
    function pinta(){ try { luRepintar(); } catch(e){} lcPintar(); }
    function soltar(){ vivos(function(z){ delete z.est; delete z.porResp; delete z.resAt; delete z.medias; z.busy = false; z.cambiado = Date.now(); }); }
    m.est = "haciendo"; m.porResp = soy() || ""; m.resAt = Date.now(); m.cambiado = Date.now(); pinta();
    var q = sb().from("registros").update({ data: limpio(), actualizado: new Date().toISOString(), por: soy() || "luci" }).eq("tabla", "chat").eq("id", id);
    q = viejo ? q.eq("data->>resAt", String(viejo)) : q.is("data->>est", null);
    return q.select("id").then(function(r){
      if (r.error) throw new Error("sin conexión");
      if (!(r.data || []).length){ soltar(); LC.crudo = null; LC.sig = ""; pinta(); lcLeer(); toast("Esto ya lo respondió la otra ✓"); return; }
      return Promise.resolve().then(fn).then(function(t){
        if (/🙈/.test(String(t || ""))){ soltar(); pinta(); guardar().then(function(){}, function(){}); luci(t); return; }
        vivos(function(z){ z.est = est; z.res = m.res; z.elegido = m.elegido; z.busy = false; delete z.medias; z.cambiado = Date.now(); }); pinta();
        return guardar().then(function(){}, function(){}).then(function(){ if (t) luci(t); });
      }, function(e){ soltar(); pinta(); guardar().then(function(){}, function(){}); luci("No pude guardarlo 🙈 Quedó sin responder, probá de nuevo. (" + (e && e.message || e) + ")"); });
    }).then(null, function(){ soltar(); pinta(); toast("No hay conexión: no cargué nada. Probá de nuevo"); });
  }
  function luci(t, acc){ return lcEnviar(t, "luci", acc); }
  function lcLeer(){
    if (!sb() || (LC.busy && Date.now() - LC.busy < 25e3)) return; LC.busy = Date.now();
    /* la primera vez baja los últimos 400; después solo lo nuevo o cambiado (y todo de nuevo cada 30 min, por las dudas) */
    var ent = !LC.crudo || Date.now() - LC.crudoF > 30 * 60e3, t0 = Date.now();
    var q = sb().from("registros").select("data,actualizado").eq("tabla", "chat");
    if (!ent) q = q.gt("actualizado", new Date(new Date(LC.crudo[0].actualizado).getTime() - 2 * 60e3).toISOString());
    q.order("actualizado", { ascending: false }).limit(400).then(function(r){
      LC.busy = false; if (r.error) return;
      if (ent){ LC.crudo = (r.data || []).length ? r.data : null; LC.crudoF = t0; }
      else if ((r.data || []).length){ var nue = {}; r.data.forEach(function(x){ nue[(x.data || {}).id] = 1; }); LC.crudo = r.data.concat(LC.crudo.filter(function(x){ return !nue[(x.data || {}).id]; })).slice(0, 400); }
      var ms = (LC.crudo || []).map(function(x){ return x.data; }).filter(function(d){ return d && d.canal === "luci" && !d.borrado; });
      ms.sort(function(a, b){ return (a.creado || 0) - (b.creado || 0); });
      ms.forEach(function(m){ if (m.est === "haciendo" && !m.busy && Date.now() - (m.resAt || 0) > LCMED){ m.medias = true; m.resAtV = m.resAt; delete m.est; } });
      var sig = ms.map(function(m){ return m.id + (m.est || "") + (m.cambiado || ""); }).join("|");
      if (sig !== LC.sig){ LC.sig = sig; LC.msgs = ms.slice(-120); lcPintar(); }
      lcBadge();
    }, function(){ LC.busy = false; });
  }

  /* ---- comandos ---- */
  var AYUDA = "Esto es lo que entiendo 👇\n" +
    "• presupuesto 2912 → lo leo y te dejo la venta preparada para aprobar\n" +
    "• /ver aurora · /ver iris · /ver toscana 65 → te cuento todo\n" +
    "• /pedido aurora 8 arezzo, 6 poli → pedido nuevo\n" +
    "• /pedido Hikari Studio: 3 Ensui D70 $344.700 → si el proveedor no existe, lo creo\n" +
    "• /proveedor Hikari Studio → proveedor nuevo\n" +
    "• «cargame este proveedor» o «creame este pedido» + 📎 el remito (foto o PDF) o los datos pegados → lo leo y cargo todo\n" +
    "• /seña licari $200.000 · /pagué aurora $608.000 → cargo el pago\n" +
    "• /retiro licari → ya se pidió el retiro\n" +
    "• /llegó aurora → llegó al depósito\n" +
    "• /entra 5 toscana 65 · /sale 2 toscana 65 → stock\n" +
    "• /gabriel 6 carmina 40 → Gabriel entregó armazones\n" +
    "• /llevé iris 4 toscana 50 → le llevamos armazones\n" +
    "• /iris 2 toscana 65 · /laura 3 toscana 50 → entregaron lámparas\n" +
    "• /pagué laura $30.000 → pago a una tejedora (o a Damián)\n" +
    "• cargar horas de 9:00 a 15:00 martes 1 de diciembre → horas de Damián (calculo y anoto)\n" +
    "Antes de cambiar algo te muestro qué voy a hacer y vos confirmás 😊";
  function elegir(cmd, base, ops){
    if (!ops.length){ luci("No encontré ese producto en el stock 🙈 Probá con otras palabras (ej: toscana 65 negro)."); return; }
    if (ops.length === 1){ base.sid = ops[0].id; luciPropone(cmd, base); return; }
    luci("Encontré varios, ¿cuál es?", { tipo: "elegir", cmd: cmd, base: base, ops: ops.map(function(s){ return [s.id, s.producto]; }) });
  }
  /* mueve stock sumando o restando sobre lo último guardado (nunca manda la cantidad vieja) */
  function skMover(st, delta, mot){
    var L = window.__nvLocal; if (!L || !L.ajustarStock) return Promise.reject(new Error("sin conexión"));
    return L.ajustarStock([st.id, delta, soy(), Date.now(), mot || "cargado con Luci"]).then(function(d){
      var r = ((d && d.stock) || []).find(function(x){ return String(x.id) === String(st.id); }), viva = stockId(st.id);
      [st, viva].forEach(function(z){ if (z && r) z.cantidad = +r.cantidad || 0; }); try { N().render && N().render(); } catch(e){}
    });
  }
  function stockId(id){ return (ST().stock || []).find(function(s){ return s.id === id; }); }
  /* ---------- presupuesto confirmado: con el número, Luci lo lee y deja la venta preparada en Movimientos ---------- */
  function luPresu(n, t){
    LC.tip = true; lcPintar();
    return window.__nvPresu.traer(n).then(function(L){
      LC.tip = false;
      if (!L.length) return luci("No encontré el presupuesto " + n + " 🙈 Fijate el número en Presupuestos → Historial.");
      if (L.length > 1) return luci("Hay " + L.length + " presupuestos con el número " + n + ". ¿Cuál es?", { tipo: "elegir", cmd: "presu", base: { n: n, t: t }, ops: L.map(function(p){ return [String(p.id), (p.cliente.nombre || "Sin nombre") + " · " + plata(window.__nvPresu.cuentas(p).total)]; }) });
      return luPresuUno(L[0], t);
    }).then(null, function(){ LC.tip = false; luci("No pude leer el presupuesto 🙈 Fijate la conexión y probá de nuevo."); });
  }
  function luPresuYa(u, p){ return "El presupuesto " + p.num + " de " + (p.cliente.nombre || "sin nombre") + (u.estado === "aprobado" ? " ya es una venta aprobada ✓" : " ya está preparado en Movimientos → Ventas, falta revisarlo y aprobarlo 👍"); }
  function luPresuUno(p, t){
    var A = window.__nvPresu, k = A.cuentas(p), d = window.__nvLector.leerTexto(t || ""), may = p.tipo !== "minorista";
    if (!p.items.length) return luci("El presupuesto " + p.num + " no tiene productos cargados 🙈");
    return A.usado(p).then(function(u){
      if (u) return luci(luPresuYa(u, p));
      var ops = may || !k.dt || d.monto || d.medio && d.medio !== "efectivo" ? [["Sí, preparala", d.medio || ""]] : [["Transferencia " + plata(k.transf), "transferencia"], ["Lista o tarjeta " + plata(k.total), "tarjeta"], ["Todavía no sé", ""]];
      return luci(A.resumen(p) + (d.monto ? "\n" + (may ? "Seña o pago" : "Cobrado") + ": " + plata(d.monto) + (d.por ? " (" + (d.por === "pau" ? "Pau" : "Euge") + ")" : "") : "") + "\n¿Preparo la venta" + (ops.length > 1 ? "? Decime cómo paga:" : "?"), { tipo: "presu", pid: String(p.id), n: String(p.num), monto: d.monto || 0, por: d.por || "", ops: ops });
    });
  }
  function luPresuHacer(m, i){
    var A = window.__nvPresu, a = m.acc, op = a.ops[+i || 0];
    return A.traer(a.n).then(function(L){
      var p = L.filter(function(x){ return String(x.id) === a.pid; })[0]; if (!p) return "Ese presupuesto ya no está 🙈";
      return A.usado(p).then(function(u){
        if (u) return luPresuYa(u, p);
        var r = A.armar(p, { monto: a.monto, medio: op[1], por: a.por });
        return sb().from("movimientos").insert({ msg_id: "presu:" + p.id + ":" + m.id, msg_at: new Date().toISOString(), autor: soy() || "luci", texto: "Presupuesto " + p.num + " confirmado (lo preparó Luci)", adj: [], tipo: r.tipo, signo: r.signo, monto: r.monto || null, fecha: hoyISO(), por: a.por || null, cuenta: a.por || null, contraparte: r.contraparte || null, presupuesto: r.presupuesto, cliente: r.cliente, falta: [], estado: "pendiente" }).then(function(x){
          if (x.error && !/duplicate|23505/i.test(x.error.message + x.error.code)) throw x.error;
          try { if (window.__nvMovs) window.__nvMovs.leer(true); } catch(e){}
          return "Listo ✓ Dejé preparada la venta de " + (r.contraparte || "ese presupuesto") + " en Movimientos → Ventas.\nTodavía no cargué nada: revisala, completá lo que falte y aprobala 😉";
        });
      });
    });
  }
  function luciPropone(cmd, b){
    if (cmd === "presu"){ window.__nvPresu.traer(b.n).then(function(L){ var p = L.filter(function(x){ return String(x.id) === b.sid; })[0]; if (p) return luPresuUno(p, b.t); luci("Ese presupuesto ya no está 🙈"); }).then(null, function(){ luci("No pude leer el presupuesto 🙈 Probá de nuevo."); }); return; }
    var s = b.sid ? stockId(b.sid) : null, n = b.n, txt = "";
    if (cmd === "entra") txt = "Voy a sumar " + n + " a «" + s.producto + "» (hay " + (+s.cantidad || 0) + " → quedan " + ((+s.cantidad || 0) + n) + ").";
    if (cmd === "sale") txt = "Voy a restar " + n + " de «" + s.producto + "» (hay " + (+s.cantidad || 0) + " → quedan " + Math.max(0, (+s.cantidad || 0) - n) + ").";
    if (cmd === "gabriel") txt = "Gabriel entregó " + n + " armazones de «" + s.producto + "»: los sumo (hay " + (+s.cantidad || 0) + " → " + ((+s.cantidad || 0) + n) + ").";
    if (cmd === "lleve") txt = "Le llevamos a " + b.tej + " " + n + " armazones «" + s.producto + "»: los resto de armazones y le anoto el encargo.";
    if (cmd === "tej") txt = b.tej + " entregó " + n + " «" + s.producto + "»: lo sumo al stock (hay " + (+s.cantidad || 0) + " → " + ((+s.cantidad || 0) + n) + ")" + (b.precio ? " y le cargo " + plata(b.precio * n) + " a su cuenta." : ". No encontré su precio por pieza, el pago cargalo en Equipo.");
    luci(txt + "\n¿Lo cargo?", { tipo: "cmd", cmd: cmd, b: b });
  }
  function grassCfg(){
    var S0 = ST(), cf = S0.config || (S0.config = []), r = cf.find(function(x){ return x.id === "cc_grass"; });
    if (!r){ r = { id: "cc_grass", datos: {} }; cf.push(r); }
    var d = r.datos; if (typeof d === "string"){ try { d = JSON.parse(d); } catch(e){ d = {}; } }
    d = Object.assign({ facturas: [], pagos: [], alias: {} }, d || {}); r.datos = d; return d;
  }
  function ejecutar(acc){
    var b = acc.b || {}, s = b.sid ? stockId(b.sid) : null;
    if (acc.cmd === "pagograss"){
      var gd = grassCfg(), quien = b.linea === "kronos" ? "Kronos" : "Grass";
      if ((gd.pagos || []).some(function(p){ return Math.round(+p.monto) === Math.round(+b.monto) && p.fecha === b.fecha; })) return Promise.resolve("Ese pago a " + quien + " ya estaba cargado ✓");
      gd.pagos = (gd.pagos || []).concat([{ id: uid("gp"), monto: +b.monto, fecha: b.fecha || hoyISO(), linea: b.linea || "", nota: b.nota || "desde #movimientos", por: b.por || soy() }]);
      return guardarFila("config", { id: "cc_grass", datos: gd }).then(function(){ return "Listo ✓ Registré el pago de " + plata(b.monto) + " a " + quien + " en Proveedores → Grass."; });
    }
    function stk(delta){ return skMover(s, delta, acc.cmd === "gabriel" ? "Gabriel" : acc.cmd === "lleve" ? "se lo llevó " + b.tej : acc.cmd === "tej" ? "entregó " + b.tej : ""); }
    if (acc.cmd === "entra" || acc.cmd === "gabriel") return stk(b.n).then(function(){ return "Listo ✓ «" + s.producto + "» ahora tiene " + s.cantidad + "."; });
    if (acc.cmd === "sale") return stk(-b.n).then(function(){ return "Listo ✓ «" + s.producto + "» ahora tiene " + s.cantidad + "."; });
    if (acc.cmd === "lleve"){
      var t = tejPor(b.tej); if (!t) return Promise.resolve("No encontré a " + b.tej + " en Equipo 🙈");
      var enc = arr(t.encargos); enc.push({ id: uid("enc"), que: b.que, cant: b.n, fecha: hoyISO(), estado: "curso", nota: "", retiros: [], cambiado: Date.now() }); t.encargos = enc;
      return guardarFila("tejedoras", t).then(function(){ return stk(-b.n); }).then(function(){ return "Listo ✓ Le anoté a " + t.nombre + " " + b.n + " " + b.que + " y quedan " + s.cantidad + " armazones."; });
    }
    if (acc.cmd === "tej"){
      var tj = tejPor(b.tej); if (!tj) return Promise.resolve("No encontré a " + b.tej + " en Equipo 🙈");
      var en = arr(tj.encargos), q = nrm(b.que).split(" "), e = en.filter(function(x){ return x.estado !== "listo" && q.every(function(w){ return nrm(x.que).indexOf(w) >= 0 || /^\d+$/.test(w) && nrm(x.que).indexOf(w) >= 0; }); })[0];
      if (e){ e.retiros = arr(e.retiros).concat([{ cant: b.n, fecha: hoyISO() }]); var tot = e.retiros.reduce(function(a, r){ return a + (+r.cant || 0); }, 0); if (tot >= (+e.cant || 0)) e.estado = "listo"; e.cambiado = Date.now(); }
      tj.encargos = en;
      if (b.precio){ tj.cargos = arr(tj.cargos).concat([{ monto: b.precio * b.n, fecha: hoyISO(), concepto: b.n + " × " + b.que + " retiradas", por: soy() }]); }
      return guardarFila("tejedoras", tj).then(function(){ return stk(b.n); }).then(function(){ return "Listo ✓ Sumé " + b.n + " al stock (" + s.cantidad + " en total)" + (e ? " y lo marqué en el encargo de " + tj.nombre : "") + "."; });
    }
    if (acc.cmd === "stkmov"){
      var it = arr(b.items), hechos = [], va = b.asig && b.asig.v, dv = null, corta = "";
      return (va ? skaCargar(true).then(function(){
        dv = SKA[va] || { v: va, por: {} }; dv.por = dv.por || {}; dv.it = dv.it || {};
        if (b.sep){ var x0 = it[0], ne = skLibre().filter(function(o){ return o.v === va && o.sid === x0.sid; })[0]; if (!ne || ne.hay < -x0.n) corta = "Eso ya estaba separado o cambió el stock. No toqué nada 👍"; return; }
        if (dv.resto){ corta = "El stock de la venta " + va + " ya estaba restado. No lo resté de nuevo 👍"; return; }
        var B = ST().bzData; if (B && !B.min.concat(B.may || []).some(function(x){ return (x.venta || x.num || x.cliente || "") === va; })) corta = "La venta " + va + " ya no está en el tablero, así que no resté nada 👍";
      }) : Promise.resolve()).then(function(){
        if (corta) return corta;
        return it.reduce(function(p, x){ return p.then(function(){ var s2 = stockId(x.sid); if (!s2 || (dv && !b.sep && dv.it[x.sid])) return;
          return skMover(s2, +x.n || 0, b.sep ? "separado para " + va : b.motivo || "").then(function(){ hechos.push(s2.producto + " → " + s2.cantidad); if (!dv) return; dv.it[x.sid] = 1; var k = +((b.asig.por || {})[x.sid]) || 0; if (k) dv.por[x.sid] = (+dv.por[x.sid] || 0) + k; return skaGuardar(dv); }); }); }, Promise.resolve())
          .then(function(){ if (dv && !b.sep){ dv.resto = Date.now(); return skaGuardar(dv); } })
          .then(function(){ return "Listo ✓ Actualicé el stock:\n" + hechos.map(function(h){ return "• " + h; }).join("\n"); });
      });
    }
    if (acc.cmd === "usdfb"){
      var its = arr(b.items);
      return Promise.all(its.map(function(x){ return usdPendNuevo({ fecha: x.fecha, concepto: "PAGO " + (+x.usd) + " USD PUBLICIDAD", monto: +x.usd, notas: /proceso/i.test(x.estado || "") ? "figuraba en proceso" : "", origen: "Facebook · desde captura (Luci)" }); }))
        .then(function(){ return "Listo ✓ Dejé " + its.length + (its.length === 1 ? " pago" : " pagos") + " para aprobar en Movimientos → 🇺🇸 Movimientos USD 💵"; });
    }
    if (acc.cmd === "horas"){
      var th = (ST().tejedoras || []).find(function(t){ return t.id === b.tej; }); if (!th) return Promise.resolve("No encontré a esa persona en Equipo 🙈");
      if (arr(th.horas).some(function(x){ return x.fecha === b.fecha; })) return Promise.resolve("Ese día ya estaba cargado, no lo dupliqué 👍");
      th.horas = arr(th.horas).concat([{ fecha: b.fecha, nota: b.nota || "", id: uid("h"), horas: b.horas, valor: b.valor, cole: b.cole, por: soy() || "luci", pagado: 0 }]);
      return guardarFila("tejedoras", th).then(tjFresca(th)).then(function(){ var dh = tjCuenta(th); return "Listo ✓ Le cargué a " + th.nombre + " " + String(b.horas).replace(".", ",") + " h del " + fcorta(b.fecha) + ". " + (dh > 0 ? "Le falta cobrar " + plata(dh) + "." : dh < 0 ? "Queda un saldo a favor de " + plata(-dh) + " 💚" : "Quedó al día ✓"); });
    }
    if (acc.cmd === "pagotej"){
      var tp = (ST().tejedoras || []).find(function(t){ return t.id === b.tej; }); if (!tp) return Promise.resolve("No encontré a esa persona en Equipo 🙈");
      tp.pagos = arr(tp.pagos).concat([{ monto: b.monto, fecha: hoyISO(), nota: b.nota || "desde Luci", por: soy() }]);
      return guardarFila("tejedoras", tp).then(tjFresca(tp)).then(function(){ var dq = tjCuenta(tp), cgs = Math.max(dq, 0), pgs = Math.max(-dq, 0); return "Listo ✓ Cargué " + plata(b.monto) + " a " + tp.nombre + ". " + (cgs - pgs > 0 ? "Te faltó pagar " + plata(cgs - pgs) + "." : cgs - pgs < 0 ? "Tenés un saldo a favor de " + plata(pgs - cgs) + " 💚" : "Quedó al día ✓"); });
    }
    if (acc.cmd === "pagofifo"){
      var pvf = provs().find(function(p){ return p.id === b.pv; }); if (!pvf) return Promise.resolve("No encontré ese proveedor 🙈");
      var hechos = [];
      arr(b.rep).forEach(function(x){ var df = pedidosDe(pvf).find(function(z){ return z.id === x.d; }); if (!df || !(+x.m)) return;
        df.pagos = (df.pagos || []).concat([{ monto: +x.m, fecha: hoyISO(), nota: b.nota || "desde Luci", por: soy() }]);
        var sf = Math.max(0, (+df.total || 0) - pagado(df)), tf = tipoDe(pvf.proveedor, df), ef = etapaDe(pvf, df);
        if ((+df.total || 0) && !sf) aplicarEtapa(df, tf === "encargo" ? (["cotizado","sena"].indexOf(ef) >= 0 ? "listo" : ef) : (ef === "pedido" ? "pagado" : ef));
        hechos.push("• " + plata(+x.m) + " al pedido del " + fcorta(df.fecha) + ((+df.total || 0) ? (sf ? " (falta " + plata(sf) + ")" : " (saldado ✓)") : ""));
      });
      if (!hechos.length) return Promise.resolve("No encontré esos pedidos 🙈");
      return guardarProv(pvf).then(function(){ return "Listo ✓ Cargué el pago a " + pvf.proveedor + ":\n" + hechos.join("\n"); });
    }
    if (acc.cmd === "pago"){
      var pv = provs().find(function(p){ return p.id === b.pv; }), d = pv && pedidosDe(pv).find(function(x){ return x.id === b.d; });
      if (!d) return Promise.resolve("No encontré ese pedido 🙈");
      d.pagos = (d.pagos || []).concat([{ monto: b.monto, fecha: hoyISO(), nota: b.nota || "desde Luci", por: soy() }]);
      var sal = Math.max(0, (+d.total || 0) - pagado(d)), tt = tipoDe(pv.proveedor, d), e2 = etapaDe(pv, d);
      if (b.sena && tt === "encargo" && e2 === "cotizado") aplicarEtapa(d, "sena");
      else if ((+d.total || 0) && !sal) aplicarEtapa(d, tt === "encargo" ? (["cotizado","sena"].indexOf(e2) >= 0 ? "listo" : e2) : (e2 === "pedido" ? "pagado" : e2));
      return guardarProv(pv).then(function(){ return "Listo ✓ Cargué " + plata(b.monto) + " a " + pv.proveedor + ". " + ((+d.total || 0) ? (sal ? "Te faltó pagar " + plata(sal) + "." : pagado(d) > (+d.total || 0) ? "Tenés un saldo a favor de " + plata(pagado(d) - (+d.total || 0)) + " 💚" : "Quedó al día ✓") : ""); });
    }
    if (acc.cmd === "etapa"){
      var pv2 = provs().find(function(p){ return p.id === b.pv; }), d2 = pv2 && pedidosDe(pv2).find(function(x){ return x.id === b.d; });
      if (!d2) return Promise.resolve("No encontré ese pedido 🙈");
      aplicarEtapa(d2, b.e); return guardarProv(pv2).then(function(){ return "Listo ✓ " + pv2.proveedor + " → " + ETQ[b.e] + "."; });
    }
    if (acc.cmd === "docprov"){
      var Pd = b.p || {}, its2 = b.items || [], pvD = b.ex ? provs().find(function(p){ return p.id === b.ex; }) : null, creoD = false, pedD = false;
      if (!pvD) pvD = provs().find(function(p){ return nrm(p.proveedor) === nrm(Pd.nombre); }) || null;
      if (!pvD){ pvD = { id: uid("pv"), proveedor: String(Pd.nombre).trim(), alias: Pd.alias || "", moneda: "ARS", nota: docDatos(Pd).join(" · "), pedidos: [], creado: Date.now() }; (ST().proveedores = ST().proveedores || []).push(pvD); creoD = true; }
      var dupD = its2.length && pedidosDe(pvD).some(function(d){ return !d.borrado && ((b.nro && d.orden === b.nro) || (+d.total === +b.total && d.fecha === b.fecha)); });
      if (its2.length && !dupD){
        var ndD = { id: uid("pd"), orden: b.nro || "", total: b.total || 0, vence: "", nota: [b.nro ? "Remito " + b.nro : "", b.nota].filter(Boolean).join(" · "), pagos: [], estado: "espera", detalle: its2.map(function(x){ return "- " + docLinea(x); }).join("\n"), fecha: b.fecha || hoyISO(), retiro: "", retiroOk: false };
        aplicarEtapa(ndD, FLU[tipoDe(pvD.proveedor)][0][0]); pvD.pedidos = pedidosDe(pvD).concat([ndD]); pedD = true;
      }
      var fi = fichas().find(function(f){ return f.pagarId === pvD.id; }) || fichas().find(function(f){ return provDe(f) === pvD; }), creoF = !fi;
      fi = fi || { id: uid("f"), nombre: pvD.proveedor, productos: [], extras: [], notas: "" };
      fi.pagarId = pvD.id; fi.extras = fi.extras || []; fi.productos = fi.productos || [];
      [["contacto", Pd.contacto], ["tel", Pd.tel], ["direccion", Pd.direccion], ["ciudad", Pd.ciudad], ["web", Pd.web], ["pago", Pd.pago]].forEach(function(kv){ if (kv[1] && !fi[kv[0]]) fi[kv[0]] = String(kv[1]); });
      [["Mail", Pd.mail], ["CUIT", Pd.cuit], ["Alias", Pd.alias]].forEach(function(kv){ if (kv[1] && !fi.extras.some(function(x){ return nrm(x.k) === nrm(kv[0]); })) fi.extras.push({ k: kv[0], v: String(kv[1]) }); });
      its2.forEach(function(x){ if (!fi.productos.some(function(p){ return nrm(p.n) === nrm(x.producto); })) fi.productos.push({ n: x.producto }); });
      return Promise.all([guardarProv(pvD), guardar(fi, true)]).then(function(){
        LCMOV = 0;
        return "Listo ✓ " + (creoD ? "Creé a " + pvD.proveedor + " en Proveedores" : "Actualicé a " + pvD.proveedor) + (pedD ? " y le cargué el pedido" + (b.total ? " de " + plata(b.total) : "") + " en A pagar" : "") + "." + (dupD ? " Ese pedido ya estaba cargado, no lo dupliqué." : "") + (pedD ? "\nCuando lo pagues, cargalo en #movimientos y te pregunto en qué pedido va 😉" : "");
      });
    }
    if (acc.cmd === "provnuevo"){
      var exP = provs().find(function(p){ return nrm(p.proveedor) === nrm(b.nombre); });
      var pvN = exP || { id: uid("pv"), proveedor: b.nombre, alias: "", moneda: "ARS", nota: "", pedidos: [], creado: Date.now() };
      if (!exP) (ST().proveedores = ST().proveedores || []).push(pvN);
      if (b.det){ var ndN = { id: uid("pd"), orden: "", total: b.total || 0, vence: "", nota: "", pagos: [], estado: "espera", detalle: b.det, fecha: hoyISO(), retiro: "", retiroOk: false }; aplicarEtapa(ndN, FLU[tipoDe(pvN.proveedor)][0][0]); pvN.pedidos = pedidosDe(pvN).concat([ndN]); }
      return guardarProv(pvN).then(function(){ LCMOV = 0; return "Listo ✓ " + (exP ? "" : "Creé a " + pvN.proveedor + " en proveedores") + (b.det ? (exP ? "Le anoté el pedido a " + pvN.proveedor : " y le anoté el pedido") + (b.total ? " (" + plata(b.total) + ")" : "") : "") + ". Cuando cargues el pago en #movimientos, te pregunto en qué pedido va 😉"; });
    }
    if (acc.cmd === "pedido"){
      var pv3 = provs().find(function(p){ return p.id === b.pv; }); if (!pv3) return Promise.resolve("No encontré ese proveedor 🙈");
      var nd = { id: uid("pd"), orden: "", total: b.total || 0, vence: "", nota: "", pagos: b.pagado ? [{ monto: b.pagado, fecha: hoyISO(), nota: "desde Luci", por: soy() }] : [], estado: "espera", detalle: b.det, fecha: hoyISO(), retiro: "", retiroOk: false };
      aplicarEtapa(nd, b.pagado ? "deposito" : FLU[tipoDe(pv3.proveedor)][0][0]); pv3.pedidos = pedidosDe(pv3).concat([nd]);
      return guardarProv(pv3).then(function(){ return "Listo ✓ Anoté el pedido a " + pv3.proveedor + ". Te aviso cuando haya que pagar o retirar 😉"; });
    }
    return Promise.resolve("No sé hacer eso todavía 🙈");
  }
  /* ---------- tejedoras: cuenta clara ---------- */
  function tjIco(t){ return t && t.tipo === "empleado" ? "📦" : "🧶"; }
  function tjHrs(h){ return (+h.horas || 0) * (+h.valor || 0) + (+h.cole || 0); }
  /* después de guardar, trae la cuenta como quedó en el servidor (con lo que se haya cargado desde otro dispositivo) */
  function tjFresca(t){ return function(){ try { return window.__sb.from("registros").select("data").eq("tabla", "tejedoras").eq("id", String(t.id)).maybeSingle().then(function(r){ var f = r && r.data && r.data.data; if (f){ ["cargos", "pagos", "horas", "encargos"].forEach(function(k){ if (f[k] != null) t[k] = f[k]; }); } }, function(){}); } catch(e){ return null; } }; }
  function tjCuenta(t){
    var hs = arr(t.horas);
    var cg = arr(t.cargos).reduce(function(a, c){ return a + (+c.monto || 0); }, 0) + hs.reduce(function(a, h){ return a + tjHrs(h); }, 0);
    var pg = arr(t.pagos).reduce(function(a, c){ return a + (+c.monto || 0); }, 0) + hs.reduce(function(a, h){ return a + Math.min(tjHrs(h), +h.pagado || 0); }, 0);
    return Math.round(cg - pg);
  }
  /* horas de quien empaqueta (Damián): "cargar horas de 9:00 a 15:00 martes 1 de diciembre" */
  var MESES = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
  var DSEMN = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
  function isoDe(d){ return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function horasFecha(t){
    var n = nrm(t), hoy = new Date(); hoy.setHours(12, 0, 0, 0);
    if (/\bayer\b/.test(n)){ var a = new Date(hoy); a.setDate(a.getDate() - 1); return isoDe(a); }
    if (/\bhoy\b/.test(n)) return isoDe(hoy);
    var m = n.match(/\b(\d{1,2})\s+de\s+([a-z]+)\b/), dia = 0, mes = 0;
    if (m && MESES[m[2]]){ dia = +m[1]; mes = MESES[m[2]]; }
    if (!dia){ m = String(t).match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/); if (m){ dia = +m[1]; mes = +m[2]; } }
    if (dia && mes){ var y = hoy.getFullYear(), f = new Date(y, mes - 1, dia, 12); if (f - hoy > 7 * 864e5) f = new Date(y - 1, mes - 1, dia, 12); return isoDe(f); }
    for (var k = 0; k < 7; k++){ if (new RegExp("\\b" + DSEMN[k] + "\\b").test(n)){ var d = new Date(hoy), back = (d.getDay() - k + 7) % 7; d.setDate(d.getDate() - back); return isoDe(d); } }
    return "";
  }
  function horasRango(t){
    var x = String(t).toLowerCase().replace(/hs?\b/g, " "), m = x.match(/\b(\d{1,2})(?:[:.](\d{2}))?\s*(?:a|-|–|hasta)\s*(?:las\s*)?(\d{1,2})(?:[:.](\d{2}))?\b/);
    if (m){ var a = +m[1] + (+m[2] || 0) / 60, b = +m[3] + (+m[4] || 0) / 60; if (b <= a) b += 12; var h = Math.round((b - a) * 100) / 100; var f2 = function(H, M){ return H + ":" + (M || "00"); };
      if (h > 0 && h <= 14) return { h: h, txt: f2(m[1], m[2]) + " a " + f2(m[3], m[4]) }; }
    m = String(t).toLowerCase().match(/(\d+(?:[.,]\d+)?)\s*(?:horas?|hs?)\b/);
    if (m){ var h2 = parseFloat(m[1].replace(",", ".")); if (h2 > 0 && h2 <= 14) return { h: h2, txt: "" }; }
    return null;
  }
  function horasCmd(r){
    var emps = (ST().tejedoras || []).filter(function(x){ return !x.borrado && x.tipo === "empleado"; }), n = nrm(r);
    var t = emps.filter(function(x){ var k = nrm(x.nombre).split(" ")[0]; return k && n.split(" ").indexOf(k) >= 0; })[0] || (emps.length === 1 ? emps[0] : null);
    if (!t) return luci(emps.length ? "¿De quién son las horas? (" + emps.map(function(x){ return x.nombre; }).join(", ") + ")" : "No encontré a nadie que cobre por hora en Equipo 🙈");
    var rg = horasRango(r); if (!rg) return luci("¿De qué hora a qué hora? Ej: cargar horas de 9:00 a 15:00 martes 1 de diciembre");
    var f = horasFecha(r) || hoyISO();
    var hs = arr(t.horas), ult = hs.slice().sort(function(a, b){ return String(a.fecha || "").localeCompare(String(b.fecha || "")); }).pop() || {};
    var valor = +ult.valor || 0, cole = +ult.cole || 0;
    if (!valor) return luci("No sé cuánto cobra " + t.nombre + " la hora 🙈 Cargá un día a mano en Equipo y después ya lo hago yo.");
    var ya = hs.filter(function(x){ return x.fecha === f; })[0];
    if (ya) return luci("Ese día (" + fcorta(f) + ") ya tiene cargadas " + (+ya.horas || 0) + " h. Si hay que cambiarlo, hacelo en Equipo → " + t.nombre + ".");
    var tot = Math.round(rg.h * valor + cole), dd = new Date(f + "T12:00:00"), dn = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"][dd.getDay()];
    var nuevo = { fecha: f, horas: rg.h, valor: valor, cole: cole }, desp = tjCuenta(Object.assign({}, t, { horas: hs.concat([nuevo]) }));
    return luci("Voy a cargarle a " + t.nombre + " el " + dn + " " + fcorta(f) + (rg.txt ? " de " + rg.txt : "") + ":\n" + String(rg.h).replace(".", ",") + " h × " + plata(valor) + " = " + plata(Math.round(rg.h * valor)) + (cole ? " + cole " + plata(cole) : "") + " = " + plata(tot) + "\n" + (desp > 0 ? "Con esto le faltaría pagar " + plata(desp) + "." : desp < 0 ? "Con esto queda un saldo a favor de " + plata(-desp) + "." : "Con esto queda al día ✓") + "\n¿Lo cargo?",
      { tipo: "cmd", cmd: "horas", b: { tej: t.id, fecha: f, horas: rg.h, valor: valor, cole: cole, nota: rg.txt } });
  }
  function tjSaldo(d){ return d > 0 ? "Te falta pagarle " + plata(d) + "." : d < 0 ? "Te queda un saldo a favor de " + plata(-d) + " 💚" : "Estás al día ✓"; }
  function tjLimpio(x){ return nrm(x).replace(/^\s+/, ""); }
  function tjPrecio(t, que){
    var q = tjLimpio(que), rows = [];
    try { var pn = (ST().notas || {}).precios; rows = JSON.parse((pn && pn.texto) || "[]"); } catch(e){ rows = []; }
    var r = (Array.isArray(rows) ? rows : []).filter(function(x){ return x && x.p !== "" && tjLimpio(x.n) === q; })[0];
    if (r && +r.p) return +r.p;
    var cs = arr(t.cargos).filter(function(c){ var m = String(c.concepto || "").match(/^(\d+)\s*×\s*(.*?)\s+retiradas$/); return m && tjLimpio(m[2]) === q && +m[1]; });
    if (cs.length){ var c = cs[cs.length - 1], n = +String(c.concepto).match(/^(\d+)/)[1]; return (+c.monto || 0) / n; }
    return 0;
  }
  function tjPendientes(t){
    return arr(t.encargos).filter(function(e){ return e.estado !== "listo"; }).map(function(e){
      var r = arr(e.retiros).reduce(function(a, x){ return a + (+x.cant || 0); }, 0), q = Math.max(0, (+e.cant || 0) - r), p = tjPrecio(t, e.que);
      return { que: String(e.que || "").replace(/^[•·\s]+/, ""), q: q, p: p, nota: e.nota || "" };
    }).filter(function(x){ return x.q > 0; });
  }
  function fichaTej(t){
    var L = [tjIco(t) + " " + t.nombre], ult = "", items = [];
    arr(t.encargos).forEach(function(e){ arr(e.retiros).forEach(function(r){ if ((r.fecha || "") > ult){ ult = r.fecha || ""; items = []; } if ((r.fecha || "") === ult) items.push((+r.cant || 0) + " × " + String(e.que || "").replace(/^[•·\s]+/, "")); }); });
    if (items.length){
      var mt = arr(t.cargos).filter(function(c){ return (c.fecha || "") === ult; }).reduce(function(a, c){ return a + (+c.monto || 0); }, 0);
      L.push("Lo último que retiraste (" + fcorta(ult) + "): " + items.join(", ") + (mt ? " · " + plata(mt) : ""));
    }
    var ps = arr(t.pagos), up = ps.reduce(function(a, p){ return (p.fecha || "") > a ? (p.fecha || "") : a; }, "");
    if (ps.length){ var tp = ps.filter(function(p){ return (p.fecha || "") === up; }).reduce(function(a, p){ return a + (+p.monto || 0); }, 0); L.push("Pagaste " + plata(tp) + (up ? " (" + fcorta(up) + ")" : "")); }
    L.push(tjSaldo(tjCuenta(t)));
    var pe = tjPendientes(t);
    if (pe.length){ var n = pe.reduce(function(a, x){ return a + x.q; }, 0), m = pe.reduce(function(a, x){ return a + x.q * x.p; }, 0); L.push("📌 Falta retirar " + n + (n === 1 ? " pieza" : " piezas") + (m ? " · " + plata(m) : "") + ". Preguntame «¿qué tengo que retirar de " + t.nombre + "?» y te detallo."); }
    return L.join("\n");
  }
  function retirarTej(t){
    var pe = tjPendientes(t);
    if (!pe.length) return tjIco(t) + " " + t.nombre + "\nNo tenés nada para retirar ✓\n" + tjSaldo(tjCuenta(t));
    var m = pe.reduce(function(a, x){ return a + x.q * x.p; }, 0), sp = pe.some(function(x){ return !x.p; }), d = tjCuenta(t);
    var L = ["🧶 Para retirar de " + t.nombre + ":"].concat(pe.map(function(x){ return "• " + x.q + " × " + x.que + (x.nota ? " (" + x.nota.toLowerCase() + ")" : "") + (x.p ? " — " + plata(x.q * x.p) : " — sin precio"); }));
    if (m) L.push("Total: " + plata(m) + (sp ? " (sin contar lo que no tiene precio)" : ""));
    if (m && d < 0) L.push("Tenés " + plata(-d) + " a favor, así que al retirar pagarías " + plata(Math.max(0, m + d)) + ".");
    else if (m && d > 0) L.push("Ojo: además le debés " + plata(d) + " de antes → total " + plata(m + d) + ".");
    return L.join("\n");
  }
  function retirarTodas(){
    var ts = (ST().tejedoras || []).filter(function(t){ return !t.borrado && tjPendientes(t).length; });
    if (!ts.length) return "No hay nada pendiente para retirar ✓";
    return ts.map(retirarTej).join("\n\n");
  }
  function ver(q){
    var pv = provPor(q);
    if (pv){
      var ds = pedidosDe(pv).filter(function(d){ return etapaDe(pv, d) !== "deposito"; });
      var debe = pedidosDe(pv).reduce(function(a, d){ return a + Math.max(0, (+d.total || 0) - pagado(d)); }, 0);
      return luci("📦 " + pv.proveedor + "\n" + (debe ? "Te falta pagarle " + plata(debe) + "." : "Estás al día ✓") + "\n" +
        (ds.length ? ds.map(function(d){ return "• " + resumen(d) + " — " + ETQ[etapaDe(pv, d)] + (d.vence ? " · vence " + fcorta(d.vence) : ""); }).join("\n") : "No hay pedidos abiertos."));
    }
    var t = tejPor(q);
    if (t) return luci(fichaTej(t));
    var ss = stockPor(q);
    if (ss.length) return luci("🔎 " + q + "\n" + ss.map(function(s){ return "• " + s.producto + ": " + (+s.cantidad || 0) + ((s.tipo || "") === "armazon" ? " (armazón)" : ""); }).join("\n"));
    return luci("No encontré nada con «" + q + "» 🙈");
  }
  function procesar(t){
    var m = String(t).trim().match(/^\/(\S+)\s*([\s\S]*)$/); if (!m){ return; }
    var c = nrm(m[1]), r = m[2].trim(), n = cantDe(r) || 1;
    if (/^(agreg|carg|anot|sum|registr)/.test(c) && /^(un |el )?pagos?\b/i.test(r)){ c = "pague"; r = r.replace(/^(un |el )?pagos?\s*/i, ""); }
    if (c === "pagamos" || c === "pagaste" || c === "pague" || c === "pagar") c = "pague";
    if (c === "horas" || c === "hora" || (/^(agreg|carg|anot|sum|registr)/.test(c) && /^(las |unas )?horas?\b/i.test(r))) return horasCmd(c === "horas" || c === "hora" ? r : r.replace(/^(las |unas )?horas?\s*:?\s*/i, ""));
    if ((c === "nuevo" || c === "nueva") && /^(pedido|proveedora?)\b/i.test(r)){ c = nrm(r.split(/\s+/)[0]); r = r.replace(/^\S+\s*/, ""); }
    if (c === "proveedor" || c === "proveedora"){
      var nmP = r.replace(/^(nuevo|nueva)\b\s*/i, "").replace(/^[:\-–]\s*/, "").trim();
      if (!nmP) return luci("¿Cómo se llama? Ej: /proveedor Hikari Studio");
      var yaP = provs().find(function(p){ return nrm(p.proveedor) === nrm(nmP); }) || provPor(nmP.split(/\s+/)[0]);
      if (yaP) return luci("Ya tengo a " + yaP.proveedor + " en proveedores 👍 Para anotarle un pedido: /pedido " + nmP.split(/\s+/)[0].toLowerCase() + " 3 Ensui D70 $344.700");
      return luci("Voy a crear el proveedor «" + nmP + "».\n¿Lo creo?", { tipo: "cmd", cmd: "provnuevo", b: { nombre: nmP } });
    }
    if (c === "ayuda" || c === "comandos") return luci(AYUDA);
    if (c === "ver" || c === "info") return ver(r);
    if (c === "entra" || c === "sale") return elegir(c, { n: n }, stockPor(sinCant(r)));
    if (c === "gabriel" || c === "herrero") return elegir("gabriel", { n: n }, stockPor(sinCant(r), "armazon"));
    if (c === "lleve" || c === "llevamos"){ var p = r.split(/\s+/), tj = p.shift(), rest = p.join(" "); return elegir("lleve", { n: cantDe(rest) || 1, tej: tj.charAt(0).toUpperCase() + tj.slice(1), que: sinCant(rest) }, stockPor(sinCant(rest), "armazon")); }
    var tej = tejPor(c);
    if (tej){
      var que = sinCant(r), precio = 0, w = nrm(que).split(" ");
      arr(tej.cargos).slice().reverse().some(function(cg){ var cc = nrm(cg.concepto), k = String(cg.concepto || "").match(/^(\d+)\s*[x×]/); if (w.every(function(x){ return cc.indexOf(x) >= 0; }) && k){ precio = Math.round((+cg.monto || 0) / (+k[1] || 1)); return true; } return false; });
      return elegir("tej", { n: n, tej: tej.nombre, que: que, precio: precio }, stockPor(que, "terminado"));
    }
    var prov = c === "pedido" || c === "sena" || c === "pague" || c === "pago" || c === "retiro" || c === "llego" ? c : "";
    if (prov){
      var qn = quien(r), pv = qn.pv || null, pp = [qn.w || ""], resto = r.replace(new RegExp("\\b(a|al|de|del)?\\s*" + (qn.w || "§").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i"), " ").trim();
      var tq = !pv && (prov === "pague" || prov === "pago") ? (qn.tj || tejPor(pp[0] || "")) : null;
      if (tq){
        var mt = plataN2(resto); if (!mt) return luci("¿De cuánto fue? Ej: /" + m[1] + " " + pp[0] + " $30.000");
        var nt = resto.replace(/\$?\s*\d[\d.,]*\s*(mil|k)?/gi, " ").replace(/\b(a|al|de|pesos|porfa|por favor|carg[aá]lo|cargalo)\b/gi, " ").replace(/c[aá]rgalo/gi, " ").replace(/\s+/g, " ").trim();
        return luci("Voy a cargar un pago de " + plata(mt) + " a " + tq.nombre + " en Equipo" + (nt ? " (" + nt + ")" : "") + ".\n¿Lo cargo?", { tipo: "cmd", cmd: "pagotej", b: { tej: tq.id, monto: mt, nota: nt } });
      }
      if (!pv && prov === "pedido"){
        var rr = r.replace(/^(nuevo|nueva)\b\s*/i, "").replace(/^(a|al|de|del|para)\s+/i, "").trim(), ci = rr.indexOf(":"), nmN, detN;
        if (ci > 0){ nmN = rr.slice(0, ci).trim(); detN = rr.slice(ci + 1).trim(); }
        else { var mm = rr.match(/^(.*?)(?=\s+(?:\d|\$|x\s*\d))/i); nmN = (mm ? mm[1] : rr).trim(); detN = rr.slice(nmN.length).trim(); }
        nmN = nmN.split(/\s+/).slice(0, 4).join(" ").replace(/^\w/, function(x){ return x.toUpperCase(); });
        if (!nmN) return luci("¿A qué proveedor? Ej: /pedido Hikari Studio: 3 Ensui D70 $344.700");
        var totN = plataN(detN), detL = detN.replace(/\$\s*[\d.,]+/g, "").replace(/\s+/g, " ").trim() || "Pedido";
        return luci("No tengo a «" + nmN + "» en proveedores.\n¿Lo creo y le anoto este pedido?\n" + detL + (totN ? "\nTotal " + plata(totN) : ""), { tipo: "cmd", cmd: "provnuevo", b: { nombre: nmN, det: detL, total: totN } });
      }
      if (!pv) return luci("¿De qué proveedor? No encontré «" + (pp[0] || "") + "» 🙈");
      if (prov === "pedido") return luci("Voy a anotar un pedido nuevo a " + pv.proveedor + ":\n" + (resto || "(sin detalle)") + (plataN(resto) ? "\nTotal " + plata(plataN(resto)) : "") + "\n¿Lo cargo?", { tipo: "cmd", cmd: "pedido", b: { pv: pv.id, det: resto.replace(/\$\s*[\d.,]+/, "").trim() || "Pedido", total: plataN(resto) } });
      var d = (prov === "pague" || prov === "pago" || prov === "sena") ? pedConDeuda(pv) : pedAbierto(pv);
      if (!d && (prov === "pague" || prov === "pago")){ var mo = plataN2(resto); if (!mo) return luci("¿De cuánto fue? Ej: /pagué " + pp[0] + " $200.000"); return luci(pv.proveedor + " no tiene pedidos con deuda. ¿Anoto un pedido nuevo ya pagado de " + plata(mo) + "?", { tipo: "cmd", cmd: "pedido", b: { pv: pv.id, det: "Pago a " + pv.proveedor, total: mo, pagado: mo } }); }
      if (!d) return luci(pv.proveedor + (prov === "sena" ? " no tiene pedidos por pagar." : " no tiene pedidos abiertos.") + " Si es nuevo, usá /pedido " + pp[0] + " …");
      if (prov === "sena" || prov === "pague" || prov === "pago"){
        var monto = plataN2(resto); if (!monto) return luci("¿De cuánto fue? Ej: /" + m[1] + " " + pp[0] + " $200.000");
        if (esFifo(pv) && prov !== "sena"){ var rpf = pagoFifo(pv, monto); if (rpf.length) return luci("Voy a cargar " + plata(monto) + " a " + pv.proveedor + ", del pedido más viejo al más nuevo:\n" + fifoTxt(rpf) + "\n¿Lo cargo?", { tipo: "cmd", cmd: "pagofifo", b: { pv: pv.id, rep: rpf.map(function(x){ return { d: x.d, m: x.m }; }) } }); }
        var cps = pedsPreg(pv); if (cps.length > 1) return luci(pv.proveedor + " tiene " + cps.length + " pedidos. ¿En cuál cargo el pago de " + plata(monto) + "?", { tipo: "pedsel", cmd: "pago", b: { pv: pv.id, monto: monto, sena: prov === "sena" }, ops: pedOps(pv, cps) });
        return luci("Voy a cargar un pago de " + plata(monto) + " a " + pv.proveedor + " (pedido " + fcorta(d.fecha) + ": " + resumen(d, 1) + ").\n¿Lo cargo?", { tipo: "cmd", cmd: "pago", b: { pv: pv.id, d: d.id, monto: monto, sena: prov === "sena" } });
      }
      var e = prov === "retiro" ? (tipoDe(pv.proveedor, d) === "encargo" ? "retiro" : "traslado") : "deposito";
      return luci("Voy a pasar el pedido de " + pv.proveedor + " (" + resumen(d, 1) + ") a «" + ETQ[e] + "».\n¿Lo cargo?", { tipo: "cmd", cmd: "etapa", b: { pv: pv.id, d: d.id, e: e } });
    }
    return luciPiensa(t.replace(/^\/\s*/, ""), function(){ luci("Se me cortó la conexión justo cuando te iba a contestar 🙈 Mandámelo de nuevo en un ratito."); });
  }
  /* ---------- Luci con IA: arma un resumen del tablero y pregunta ---------- */
  function luContexto(preg){
    var S = ST(), o = {};
    o.proveedores = provs().map(function(pv){ return { nombre: pv.proveedor, pedidos: pedidosDe(pv).filter(function(d){ return etapaDe(pv, d) !== "deposito" || (+d.total || 0) > pagado(d) || (d.fecha || "") >= hoyMenos(60); }).map(function(d){ return { fecha: d.fecha, detalle: String(d.detalle || "").slice(0, 300), total: +d.total || 0, pagado: pagado(d), etapa: ETQ[etapaDe(pv, d)] || "", vence: d.vence || "", pagos: arr(d.pagos).map(function(p){ return [p.fecha || "", +p.monto || 0]; }) }; }) }; });
    o.equipo = (S.tejedoras || []).filter(function(t){ return !t.borrado; }).map(function(t){ var d = tjCuenta(t); return { nombre: t.nombre, tipo: t.tipo || "tejedora", saldo: d, saldo_txt: d > 0 ? "le deben " + d : d < 0 ? "saldo a favor de Nervo " + (-d) : "al dia", falta_retirar: tjPendientes(t).map(function(x){ return [x.q, x.que, x.q * x.p]; }), ultimos_retiros: arr(t.cargos).slice(-6).map(function(c){ return [c.fecha, c.concepto, +c.monto || 0]; }), ultimos_pagos: arr(t.pagos).slice(-6).map(function(p){ return [p.fecha, +p.monto || 0]; }) }; });
    o.reglas = "NO podés cargar, anotar, registrar ni cambiar nada: solo respondés. Nunca digas que cargaste o anotaste algo. Si piden hacer algo, escribí UN comando exacto y completo entre comillas invertidas (con monto y nombre) y el tablero les muestra un botón para confirmarlo. Si faltan datos, preguntalos.";
    try { o.esperando_mercaderia = luEsperando().map(function(x){ return [x.v, x.n, x.p]; }); } catch(e){}
    o.sin_stock = (S.stock || []).filter(function(s){ return !s.borrado && s.tipo !== "armazon" && !(+s.cantidad > 0); }).map(function(s){ return s.producto; }).join(" | ");
    o.stock = (S.stock || []).filter(function(s){ return !s.borrado && (s.tipo === "armazon" || +s.cantidad > 0); }).map(function(s){ return [s.producto, (s.tipo || "terminado") === "armazon" ? "armazon" : "terminado", +s.cantidad || 0]; });
    o.tareas_abiertas = (S.tareas || []).filter(function(t){ return !t.borrado && t.estado !== "hecha" && t.estado !== "lista" && !t.hecha; }).slice(0, 80).map(function(t){ return [t.titulo || t.texto || "", t.resp || "", t.fecha || "", t.prio || ""]; });
    var B = S.bzData || {}; o.pedidos_clientes_abiertos = [].concat(B.min || [], B.may || []).filter(function(x){ return !/ENVIAD|ENTREGAD|CANCEL/.test(luEnvC(x)) && (x.fecha || "") >= hoyMenos(45); }).map(function(x){ return { venta: x.venta || "", cliente: x.cliente || "", estado: luEnvC(x), motivo_demora: (V12OK["v12-" + String(x.venta || x.num || x.cliente || "").replace(/[^\w-]/g, "")] || {}).motivo || "", productos: arr(x.prods), cant: x.cant || "", fecha: x.fecha || "" }; });
    var V = S.ven; if (V && V.ord){ var mes = hoyISO().slice(0, 7), om = V.ord.filter(function(x){ return String(x.f || "").slice(0, 7) === mes; }); o.ventas_mes = { cantidad: om.length, facturado: om.reduce(function(a, x){ return a + (+x.t || 0); }, 0), ultimas: om.slice(-15).map(function(x){ return [x.f, x.v, x.c, +x.t || 0]; }) }; o.productos_vendidos_mes = (V.items || []).filter(function(x){ return x.m === mes; }).map(function(x){ return [x.p, x.q]; }); }
    try { o.rutina_hoy = textoChat(); } catch(e){}
    o.lo_que_nos_contaron_las_chicas = LSAB.l;
    o.como_responder = "Sos Luci, una más del equipo de Nervo: despierta, cálida y con criterio. Hablá natural, de vos, sin sonar a robot ni repetir siempre la misma fórmula. Contestá SIEMPRE algo que sirva. No te limites a los datos de acá: si preguntan de deco, iluminación, redes, ventas, organización, cuentas, o piden un mensaje, una idea o tu opinión, respondé con lo que sabés y jugate por una recomendación. No contestes «no sé», «no tengo esa información» ni «no puedo ayudarte». Lo que sí: los números, pagos, stock, ventas y medidas de Nervo salen solo de estos datos. No inventes cuentas, nombres, ni prometas duración o garantías de los productos. Si justo ese dato no está, decí en una frase cuál falta y dónde mirarlo o preguntáselo, y seguí con lo que sí podés aportar. Si escribís un mensaje para un cliente o un proveedor, dejalo listo para copiar. Si no se entiende la pregunta, interpretá lo más probable y contestá eso. Corto: 2 a 6 renglones, salvo que pidan más.";
    try { var CE = window.__nvCerebro; if (CE){ o.cerebro_de_nervo = CE.texto(); var FI = CE.fichas(preg || "", 3); if (FI.length) o.fichas_de_productos = FI.map(function(f){ return [f.n, f.d.slice(0, 700)]; }); } } catch(e){}
    o.quien_pregunta = soy() === "pau" ? "Pau" : soy() === "euge" ? "Euge" : "no se sabe (no la llames por nombre)";
    return JSON.stringify(o);
  }
  var LSAB = { l: [], at: 0 };
  function luSaber(){
    if (!sb() || Date.now() - LSAB.at < 5 * 60e3) return; LSAB.at = Date.now();
    sb().from("registros").select("data").eq("tabla", "luci_saber").eq("borrado", false).then(function(r){ if (!r.error) LSAB.l = (r.data || []).map(function(x){ return x.data && x.data.texto; }).filter(Boolean); }, function(){});
  }
  setTimeout(function(){ try { luSaber(); } catch(e){} }, 3000); setInterval(function(){ try { luSaber(); } catch(e){} }, 5 * 60e3);
  function luAprender(t){
    var id = "sab-" + Date.now().toString(36), q = t.replace(/^(luci[,:]?\s*)?(aprend[eé]|acordate|record[aá]|anot[aá] que|sab[eé] que)\s*(que\s*)?[:,]?\s*/i, "").trim();
    if (q.length < 4){ luci("¿Qué querés que aprenda? Escribime por ejemplo: aprendé que Gabriel tarda hasta 1 semana."); return; }
    sb().from("registros").upsert({ tabla: "luci_saber", id: id, data: { id: id, texto: q, por: soy(), fecha: hoyISO() }, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){
      if (r.error){ luci("No pude guardarlo 🙈 Probá de nuevo."); return; } LSAB.l.push(q); luci("Anotado ✓ Ya lo sé: «" + q + "» 📝");
    });
  }
  function luEnvC(x){ var e = x.env || x.estado || ""; if (Array.isArray(e)) e = e.join(" "); return String(e).toUpperCase().trim(); }
  function hoyMenos(n){ var d = new Date(Date.now() - n * 864e5); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  var LUSTOP = { que: 1, cual: 1, cuanto: 1, cuanta: 1, cuantos: 1, cuantas: 1, hay: 1, tenemos: 1, queda: 1, quedan: 1, stock: 1, en: 1, de: 1, del: 1, la: 1, el: 1, los: 1, las: 1, un: 1, una: 1, luci: 1, hola: 1, nos: 1, me: 1, por: 1, favor: 1, algun: 1, alguna: 1, y: 1, a: 1, con: 1, tengo: 1, ver: 1, decime: 1, mostrame: 1, todavia: 1, ahora: 1, colgantes: 1, armazon: 1, armazones: 1, unidades: 1, es: 1, esta: 1, este: 1, se: 1, lo: 1, va: 1, vamos: 1, llevamos: 1 };
  function luResto(t, mas){ return nrm(t).split(" ").filter(function(w){ return w && !LUSTOP[w] && !(mas && mas.test(w)); }); }
  function luLocal(t){
    var n = nrm(t), S = ST(), B = S.bzData || {}, preg = /\?/.test(t) || /^(luci )?(que|cual|cuant|como|hay|tenemos|queda|decime|mostrame|ver|estado)/.test(n), m, L;
    /* una venta: "¿cómo está la WEB 1636?" */
    m = n.match(/\b(web|whats|whatsapp|venta|pedido)\s*(\d{1,5})\b/);
    if (m && (preg || n.split(" ").length <= 3)){
      L = [].concat(B.min || [], B.may || []).filter(function(x){ var k = nrm(x.venta || x.num || x.orden || ""); return k && new RegExp("(^|\\D)0*" + m[2] + "$").test(k) && (!/^(web|whats)/.test(m[1]) || k.indexOf(m[1].slice(0, 3)) === 0); });
      if (L.length && L.length <= 3){ var Q = []; try { Q = skLibre(); } catch(e){}
        return L.map(function(x){ var v = x.venta || x.num || x.cliente || "", e = luEnv(x).trim(), f = Q.filter(function(o){ return o.v === v; }), ps = skLineas(x);
          return "🛒 " + v + (x.cliente && x.cliente !== v ? " · " + x.cliente : "") + "\nEstá en «" + e.charAt(0) + e.slice(1).toLowerCase() + "»" + (x.fecha ? " · compró el " + fcorta(String(x.fecha).slice(0, 10)) : "") + (ps.length ? "\n" + ps.map(function(l){ return "• " + l.q + " " + String(l.p) + (l.hecho ? " ✓" : ""); }).join("\n") : "") + (f.length ? "\n" + f.map(function(o){ return o.n ? "⚠️ Falta " + o.n + " " + o.p : "Hay stock de " + o.p + ", falta separarlo"; }).join("\n") : ""); }).join("\n\n"); }
    }
    if (/(esperando|falta)\w* (la )?mercaderia|que (nos )?falta (de )?stock/.test(n)){ L = luEsperando(); if (!ST0.f) return null;
      return L.length ? "📦 Esperando mercadería:\n" + L.map(function(o){ return "• " + o.v + ": falta " + o.n + " " + o.p; }).join("\n") : "No hay ninguna venta esperando mercadería ✓"; }
    if (/^(luci )?que (hago|hacemos|toca|hay que hacer|tenemos que hacer)( hoy)?$/.test(n)){ var tx = ""; try { tx = textoChat(); } catch(e){} if (tx) return tx.replace(/@(Pau|Euge)\s*/g, "").trim(); }
    /* ventas de hoy, ayer, la semana o el mes */
    if (preg && /\b(vendimos|vendio|ventas|facturamos|facturado)\b/.test(n) && (m = n.match(/\b(hoy|ayer|semana|mes)\b/)) && !luResto(t, /^(vendimos|vendio|ventas|facturamos|facturado|hoy|ayer|semana|mes|hubo|hicimos|entraron)$/).length && B.min){
      var h = hoyISO(), d1 = m[1] === "ayer" ? hoyMenos(1) : m[1] === "semana" ? hoyMenos((new Date().getDay() + 6) % 7) : m[1] === "mes" ? h.slice(0, 8) + "01" : h, d2 = m[1] === "ayer" ? d1 : h;
      var en = function(x){ var f = String(x.fecha || "").slice(0, 10); return f >= d1 && f <= d2 && !/CANCEL/.test(luEnv(x)); }, mi = B.min.filter(en), ma = (B.may || []).filter(en);
      var tm = mi.reduce(function(a, x){ return a + (+x.facturar || 0); }, 0), ty = ma.reduce(function(a, x){ return a + (+x.sena || 0) + (+x.saldo || 0); }, 0);
      return "📈 " + (m[1] === "hoy" ? "Hoy" : m[1] === "ayer" ? "Ayer" : m[1] === "semana" ? "Esta semana (desde el lunes)" : "Este mes") + (mi.length + ma.length ? ":\n• Minorista: " + mi.length + (mi.length === 1 ? " venta" : " ventas") + " · " + plata(tm) + "\n• Mayorista: " + ma.length + (ma.length === 1 ? " pedido" : " pedidos") + " · " + plata(ty) + "\nTotal " + plata(tm + ty) : " no hubo ventas."); }
    /* stock: "¿tenemos toscana 65?" */
    if (/\b(stock|hay|tenemos|quedan?|armazon|armazones)\b/.test(n)){ var w = luResto(t); if (!w.length || w.length > 6) return null;
      L = stockPor(w.join(" "), /armazon/.test(n) ? "armazon" : ""); if (!L.length) L = stockPor(w.map(function(z){ return z.replace(/s$/, ""); }).join(" "), /armazon/.test(n) ? "armazon" : ""); if (!L.length) return null;
      var con = L.filter(function(s){ return +s.cantidad > 0; }), sin = L.length - con.length;
      return con.length ? "📦 En stock:\n" + con.map(function(s){ return "• " + s.producto + ": " + (+s.cantidad) + (s.tipo === "armazon" ? " (armazón)" : ""); }).join("\n") + (sin ? "\n" + (sin === 1 ? "Hay otra opción sin stock." : "Las otras " + sin + " opciones están en 0.") : "") : "No queda stock de eso:\n" + L.map(function(s){ return "• " + s.producto + ": 0" + (s.tipo === "armazon" ? " (armazón)" : ""); }).join("\n"); }
    return null;
  }
  /* la IA solo contesta: no puede cargar nada. Si sugiere un comando, va con botón; si dice que cargó algo, se corrige */
  function luIADice(txt){
    var c = (txt.match(/(^|[\s`(«"])(\/(?:pagu[eé]|pag[oó]|se[ñn]a|retiro|lleg[oó]|entra|sale|gabriel|llev[eé]|pedido|proveedor|iris|laura|horas)\s+[^`\n»"]+)/i) || [])[2] || "";
    c = c.replace(/[).,;\s]+$/, ""); if (/\.\.\.|…|\[|</.test(c)) c = "";
    var MIENTE = /(^|[^a-záéíóúñ])(carg[uü]é|registré|anoté|marqué|actualicé|agregué|guardé|dejé (anotad|cargad|registrad)|(ya )?(lo tengo|qued[óo]|está) (ya )?(anotad|registrad|cargad|guardad)[oa]s?)/i;
    var L = txt.split("\n"), q = L.filter(function(l){ return !MIENTE.test(l); }), mintio = q.length < L.length;
    if (mintio && MIENTE.test(L.filter(function(l){ return l.trim(); })[0] || "")) q = []; /* si arranca diciendo que lo cargó, lo que sigue tampoco vale */
    var out = (mintio ? q : L).join("\n").replace(/`/g, "").replace(/\n{3,}/g, "\n\n").trim();
    if (mintio) out = (out ? out + "\n\n" : "") + "Ojo: todavía no cargué nada 👀" + (c ? " Si querés, lo preparo y vos confirmás." : " Decime qué cargo y te lo muestro antes. Ej: pagué laura $30.000");
    luci(out, c ? { tipo: "iacmd", t: c } : undefined);
  }
  function luciPiensa(t, siFalla, otra){
    if (!otra && window.__nvCerebro && !window.__nvCerebro._ya){ var seg = function(){ if (seg){ seg = null; window.__nvCerebro._ya = 1; luciPiensa(t, siFalla); } }; LC.tip = true; lcPintar(); setTimeout(function(){ seg && seg(); }, 4000); window.__nvCerebro.preparar().then(function(){ seg && seg(); }, function(){ seg && seg(); }); return; }
    LC.tip = false; var loc = null; try { loc = luLocal(t); } catch(e){} if (loc){ luci(loc); return; }
    var run = window.google && google.script && google.script.run; if (!run){ siFalla(); return; }
    LC.tip = true; lcPintar();
    var hist = LC.msgs.slice(-13, -1).map(function(m){ return { yo: m.por !== "luci", t: String(m.texto || "").slice(0, 900) }; }), fin = false;
    function listo(){ if (fin) return false; fin = true; LC.tip = false; lcPintar(); return true; }
    setTimeout(function(){ if (listo()) luci("Uy, me estoy tardando mucho 🙈 Probá de nuevo en un ratito."); }, 45000);
    try {
      run.withSuccessHandler(function(r){ if (!listo()) return; if (r && r.t) luIADice(String(r.t).replace(/\*\*(.+?)\*\*/g, "$1").replace(/^\s*[*-]\s+/gm, "• ").replace(/^#+\s*/gm, "")); else if (!otra) luciPiensa(t, siFalla, true); else siFalla(); })
        .withFailureHandler(function(e){ if (!listo()) return; var m = String(e && e.message || e); if (/no disponible/i.test(m)) siFalla(); else if (/429|quota/i.test(m)) luci("Hoy ya usé todas mis consultas de IA 🙈 Mañana vuelvo a poder. Mientras tanto probá /ayuda."); else if (!otra) setTimeout(function(){ luciPiensa(t, siFalla, true); }, 1200); else luci("Uy, no pude pensar eso ahora 🙈 Probá de nuevo en un rato."); })
        .luciIA(t, luContexto(t), hist);
    } catch(e){ listo(); siFalla(); }
  }
  /* ya contestaron por este pedido: se guarda para siempre y se cierran las otras tarjetas que preguntaban lo mismo */
  function luContestado(m, motivo){
    var d = { id: m.acc.ok, q: m.acc.q, hasta: "siempre", motivo: motivo || "", por: soy(), fecha: hoyISO() }; V12OK[m.acc.ok] = d;
    if (/(^|[^a-z])ya (volvi[oó]|lleg[oó] de vuelta)/i.test(motivo || "")) try { luVolvio(m.acc.q); } catch(e){ console.warn("volvió:", e && e.message); }
    (LC.msgs || []).forEach(function(z){ if (z !== m && z.acc && z.acc.tipo === "visto" && !z.est && z.acc.ok === m.acc.ok){ if (motivo) z.elegido = motivo; lcMarcar(z, "ok"); } });
    sb().from("registros").upsert({ tabla: "luci_ok", id: d.id, data: d, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){ if (r && r.error) toast("No se pudo guardar"); }, function(){ toast("No se pudo guardar"); });
  }
  /* respuesta escrita a "¿qué pasa con el pedido X?": si nombra el pedido vale cualquier respuesta */
  function luMotivo(t){
    if (/\?\s*$/.test(t) || /^\s*(\/|ver\b|qu[eé]\b|c[oó]mo\b|cu[aá]n|d[oó]nde\b|qui[eé]n)/i.test(t)) return false;
    var A = LC.msgs.filter(function(m){ return m.acc && m.acc.tipo === "visto" && !m.est; }), nums = /\$|\d{5,}|\d\.\d{3}/.test(t) ? [] : t.match(/\d{3,}/g) || [];
    var elegidas = A.filter(function(m){ return nums.some(function(n){ return (String(m.acc.q).match(/\d+/g) || []).indexOf(n) >= 0; }); });
    if (!elegidas.length){
      if (!/esper|falta|todav[ií]a|porque|x ?q|no lleg|no (lo )?envi|no mand|demora|atras/i.test(t)) return false;
      var hace = Date.now() - 2 * 864e5; elegidas = A.filter(function(m){ return (+m.creado || 0) > hace; }); if (!elegidas.length) return false;
    }
    elegidas = elegidas.filter(function(m, k){ return elegidas.findIndex(function(z){ return z.acc.ok === m.acc.ok; }) === k; });
    var motivo = t.slice(0, 200);
    elegidas.forEach(function(m){ m.elegido = motivo; lcMarcar(m, "ok"); luContestado(m, motivo); });
    luci("Anotado ✓ " + (elegidas.length === 1 ? "El pedido " + elegidas[0].acc.q : "Los pedidos " + elegidas.map(function(m){ return m.acc.q; }).join(", ")) + ": " + motivo + "\nNo les vuelvo a preguntar 👍");
    return true;
  }
  function lcMandar(t, ya){
    t = String(t || "").trim(); if (!t) return;
    var nPre = window.__nvPresu && !/^\/?\s*(pedido|proveedora?|remito|pag\S*(?!\s+(?:(?:el|del)\s+)?presu))(?=\s|$)/i.test(t) && window.__nvPresu.num(t);
    if (nPre && (t.length <= 80 || (ST().presupuestos || []).some(function(x){ return String(x.num) === nPre; }))){ (ya ? Promise.resolve() : lcEnviar(t, soy() || "euge")).then(function(){ luPresu(nPre, t); }); return; }
    if (!ya && /^\/?\s*(carg|cre|agend|sum|anot|agreg|registr|pas)\S*\s+(me\s+|nos\s+)?(este|esta|estos|un|una|el|la|al|a)?\s*(nuevo\s+|nueva\s+)?(proveedor|proveedora|pedido|remito|presupuesto)\b/i.test(t)){
      var largoD = t.length > 45 || /\n/.test(t);
      lcEnviar(t, soy() || "euge").then(function(){ if (largoD) luDoc(t, null); else { LC.docEspera = Date.now(); luci("Dale 🙌 Mandame el remito o los datos con 📎 (foto o PDF), o pegámelos acá en un mensaje."); } });
      return;
    }
    if (!ya && LC.docEspera && Date.now() - LC.docEspera < 10 * 60e3 && t.length > 30 && t.charAt(0) !== "/"){ lcEnviar(t, soy() || "euge").then(function(){ luDoc(t, null); }); return; }
    var cmdT = t.charAt(0) === "/" ? t : (/^(horas?|pagu[eé]|pago|pagamos|se[ñn]a|lleg[oó]|retiro|entra|sale|ver|pedido|proveedora?|nuev[oa]\s+(?:pedido|proveedora?)|llev[eé]|ayuda|agreg\S*|carg\S*|anot\S*)(?=\s|$)/i.test(t) ? "/" + t : (tejPor(t.split(/\s+/)[0]) && /\d/.test(t) ? "/" + t : ""));
    (ya ? Promise.resolve() : lcEnviar(t, soy() || "euge")).then(function(){
      if (cmdT){ t = cmdT; }
      else {
        if (/\b(envi[eé]|mand[eé]|pas[eé])\b.*\bseguimientos?\b/i.test(t)){ var sp = segLista().filter(function(x){ return !avis(x); }); sp.forEach(function(x){ segMarcar(x.id); }); LC.tip = true; lcPintar(); setTimeout(function(){ LC.tip = false; luci(sp.length ? "Genial ✓ Marqué " + sp.length + (sp.length === 1 ? " seguimiento como avisado" : " seguimientos como avisados") + ". Ya no te los recuerdo 😉" : "Dale 👍 Ya estaban todos marcados como avisados."); }, 450); return; }
        if (/^(ver\s+|los\s+)?seguimientos?\b/i.test(t)){ segAbrir(); return; }
        if (/\b(tra[eé]|traer|busc[aá]|buscar)\b.*\bgu[ií]as?\b/i.test(t)){ luci("Dale, busco las guías en el mail 🔎"); segTraer(null).then(function(){ setTimeout(function(){ segAbrir(); }, 1500); }); return; }
        if (/^(conteo|contar|d[ií]a cero|contar stock|conteo de stock)\b/i.test(t)){ c0Abrir(); return; }
        if (/^(luci[,:]?\s*)?(aprend[eé]|acordate|record[aá]|anot[aá] que|sab[eé] que)\b/i.test(t)){ luAprender(t); return; }
        var sn = nrm(t), si = /^(si|dale|ok|oka|listo|de una|si dale|dale si|si por favor|si porfa|si cargalo|cargalo|confirmo|perfecto)$/.test(sn), ult = LC.msgs.filter(function(z){ return z.por === "luci" && !z.borrado; }).slice(-1)[0];
        if ((si || /^(no|no gracias|cancelar|cancela)$/.test(sn)) && ult && ult.acc && !ult.est && !ult.medias && (ult.acc.tipo === "cmd" || ult.acc.tipo === "iacmd" || (ult.acc.tipo === "presu" && (!si || ult.acc.ops.length === 1))) && Date.now() - ult.creado < 15 * 60e3){ lcAccion(ult.id, si ? "ok" : "no"); return; }
        if (luMotivo(t)) return;
        var qq = quien(t), pal = t.split(/\s+/).length;
        if (qq.pv && /(no (me |nos )?(pregunt|avis|record|nombr|repit)\S*( m[aá]s)?|ya lo sab|ya sabemos|dej[aá] de (pregunt|avis|record))/i.test(t)){
          var AL = alertas().filter(function(a){ return a.pv === qq.pv; }), vist = {};
          AL.forEach(function(a){ if (vist[a.d.id]) return; vist[a.d.id] = 1; sabeMarcar(qq.pv, a.d); });
          LC.tip = true; lcPintar(); setTimeout(function(){ LC.tip = false; luci(AL.length ? "Listo ✓ No te aviso más de " + qq.pv.proveedor + ". Sigue en A pagar, pero no lo repito. Si cambia algo (otro monto o fecha), te vuelvo a avisar 😉" : "Dale 👍 Ahora no tengo nada pendiente de " + qq.pv.proveedor + "."); }, 450);
          return;
        }
        if (qq.pv && /\b(marc|pon|dej|figur)\S*.*\b(abonad|pagad|pago|saldad)/i.test(t) && !/\?/.test(t)){ var dA = pedidosDe(qq.pv).filter(function(d){ return !d.borrado && Math.max(0, (+d.total || 0) - pagado(d)) > 0; });
          if (dA.length === 1){ var sA = (+dA[0].total || 0) - pagado(dA[0]); luci("Voy a cargar el pago de " + plata(sA) + " a " + qq.pv.proveedor + " (pedido " + fcorta(dA[0].fecha) + ": " + resumen(dA[0], 1) + "), así queda saldado.\n¿Lo cargo?", { tipo: "cmd", cmd: "pago", b: { pv: qq.pv.id, d: dA[0].id, monto: sA } }); return; }
          if (!dA.length){ luci(qq.pv.proveedor + " ya figura al día ✓"); return; } }
        if (/retir/i.test(t) && !qq.pv && (qq.tj || !/\b(aurora|licari|grass|bicentenario)\b/i.test(t))){ LC.tip = true; lcPintar(); setTimeout(function(){ LC.tip = false; luci(qq.tj ? retirarTej(qq.tj) : retirarTodas()); }, 450); return; }
        if ((qq.pv || qq.tj) && (pal <= 2 || /saldo|favor|deb[oe]|debemos|deuda|al d[ií]a/i.test(t))){ LC.tip = true; lcPintar(); setTimeout(function(){ LC.tip = false; ver(qq.w); }, 450); return; }
        luciPiensa(t, function(){ if (qq.pv || qq.tj) ver(qq.w); else luci("Se me cortó la conexión justo cuando te iba a contestar 🙈 Mandámelo de nuevo en un ratito."); });
        return;
      }
      if (t.charAt(0) === "/") { LC.tip = true; lcPintar(); setTimeout(function(){ LC.tip = false; try { procesar(t); } catch(e){ luci("Uy, algo me salió mal 🙈 Probá de nuevo."); } }, 450); }
    });
  }
  function lcAccion(id, x, i){
    if (x === "del"){
      if (LC.del !== id){ LC.del = id; lcPintar(); clearTimeout(LC.delT); LC.delT = setTimeout(function(){ LC.del = null; lcPintar(); }, 4000); return; }
      LC.del = null; var md = LC.msgs.find(function(z){ return z.id === id; }); if (!md) return;
      md.borrado = true; md.cambiado = Date.now(); LC.msgs = LC.msgs.filter(function(z){ return z.id !== id; }); lcPintar();
      sb().from("registros").upsert({ tabla: "chat", id: id, data: md, borrado: true, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){ if (r && r.error) toast("No se pudo guardar"); }, function(){ toast("No se pudo guardar"); });
      return;
    }
    var m = LC.msgs.find(function(z){ return z.id === id; }); if (m && m.acc && m.acc.tipo === "seg"){ segAbrir(); return; } if (m && m.acc && m.acc.tipo === "conteo"){ c0Abrir(); return; } if (!m || m.est) return;
    if (m.acc && (m.acc.tipo === "reparto" || m.acc.tipo === "sep")){
      if (x === "no"){ lcMarcar(m, "no"); luci("Dale, no toqué nada 👍"); return; }
      lcHacer(m, "ok", function(){ return (m.acc.tipo === "reparto" ? skRepOk(m) : skSepOk(m)).then(function(r){ return "Listo ✓ " + (m.acc.tipo === "reparto" ? "Cargué:\n" + r : r); }); });
      return;
    }
    /* sacar el aviso: se va de la lista y no se vuelve a preguntar por ese pedido. La venta no se toca */
    if (m.acc && m.acc.tipo === "visto" && x === "fuera"){
      luContestado(m, "No preguntar más");
      m.est = "ok"; m.elegido = "No preguntar más"; m.porResp = soy() || ""; m.borrado = true; m.resAt = m.cambiado = Date.now();
      LC.msgs = LC.msgs.filter(function(z){ return z.id !== id; }); lcPintar(); try { luRepintar(); } catch(e){}
      sb().from("registros").upsert({ tabla: "chat", id: id, data: m, borrado: true, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){ toast(r && r.error ? "No se pudo guardar" : "Aviso sacado. No pregunto más por " + m.acc.q); }, function(){ toast("No se pudo guardar"); });
      return;
    }
    if (m.acc && m.acc.tipo === "visto"){
      var mot = x === "ok" && i != null && i !== "" && LUMOT[+i] ? LUMOT[+i] : "";
      if (mot) m.elegido = mot;
      lcMarcar(m, x === "no" ? "no" : "ok");
      luContestado(m, mot);
      return;
    }
    if (m.acc && m.acc.tipo === "pedok"){
      if (x === "no"){ lcMarcar(m, "no"); luci("Dale, mañana a las 18 te lo vuelvo a recordar 😉"); return; }
      lcHacer(m, x === "tarea" ? "tarea" : "ok", function(){
        function ok(id, d){ return sb().from("registros").upsert({ tabla: "luci_ok", id: id, data: Object.assign({ id: id, txt: m.acc.txt, por: soy(), fecha: hoyISO() }, d || {}), borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){ if (r && r.error) throw new Error("sin conexión"); }); }
        function fin(d){ return ok(m.acc.ok, d).then(function(){ if (m.acc.k) return ok("lokp-" + String(m.acc.k).replace(/[^\w:]/g, ""), { v: m.acc.v || [] }); }); }
        if (x !== "tarea") return fin().then(function(){ return "Genial, lo taché ✓ (" + (soy() === "pau" ? "Pau" : "Euge") + ": " + m.acc.txt.replace(/^No hay /, "") + " pedido)"; });
        var tt = String(m.acc.txt || "").replace(/^No hay stock de (.+?) → pedir a (.+)$/i, "Pedir $1 a $2").replace(/^No hay armazón (.+)$/i, "Pedir armazón $1 al herrero").replace(/^No hay /i, "Conseguir "), now2 = Date.now();
        var prod = String(m.acc.txt || "").replace(/^No hay (stock de|armazón)?\s*/i, "").replace(/ → .*$/, ""), ya = arr(m.acc.v).length && arr(m.acc.v).every(function(v){ return luTareaDe(v, prod); }) ? luTareaDe(m.acc.v[0], prod) : null;
        if (ya) return fin({ tarea: ya.titulo }).then(function(){ return "Esa tarea ya estaba: «" + ya.titulo + "». No la repetí 👍"; });
        tt += (m.acc.v && m.acc.v.length ? " · " + m.acc.v.join(", ") : "");
        return luTareaNueva({ id: "lt-" + luHash(m.id), titulo: tt, fecha: hoyISO(), resp: "ambas", nota: "Lo pidió Luci: " + (m.acc.txt || ""), estado: "pendiente", creado: now2, cambiado: now2 }).then(function(){ return fin({ tarea: tt }); }).then(function(){ return "Listo ✓ Creé la tarea «" + tt + "» en Tareas. No te lo vuelvo a recordar 😉"; });
      });
      return;
    }
    if (x !== "no" && m.acc && m.acc.tipo === "presu"){ m.elegido = +i || 0; lcHacer(m, "ok", function(){ return luPresuHacer(m, i); }); return; }
    if (x === "ok" && lcSuma(m)){ lcUsados(m); return; }
    if (x === "no"){ lcMarcar(m, "no"); luci("Dale, no toco nada 👍"); return; }
    if (m.acc && m.acc.tipo === "tejstk"){
      var k = Math.max(0, +i || 0); m.elegido = k;
      if (!k){ lcMarcar(m, "ok"); luci("Dale, las " + m.acc.n + " salen directo para pedidos 📦"); return; }
      lcHacer(m, "ok", function(){ return ejecutar({ cmd: "stkmov", b: { items: [{ sid: m.acc.sid, n: k }], motivo: "entregó " + ((String(m.texto || "").match(/Retiraron de (.+?) \d/) || [])[1] || "el equipo") } }).then(function(t){ return t + (m.acc.n - k ? "\nLas otras " + (m.acc.n - k) + " quedan para pedidos 📦" : ""); }); });
      return;
    }
    if (m.acc && m.acc.tipo === "pedsel"){ var opd = m.acc.ops[+i]; if (!opd) return; m.elegido = +i; lcHacer(m, "ok", function(){ return ejecutar({ cmd: m.acc.cmd, b: Object.assign({}, m.acc.b, { d: opd[0] }) }); }); return; }
    if (m.acc && m.acc.tipo === "elegir"){ var op = m.acc.ops[+i]; if (!op) return; lcMarcar(m, "ok"); var b = m.acc.base; b.sid = op[0]; luciPropone(m.acc.cmd, b); return; }
    if (m.acc && m.acc.tipo === "iacmd"){ lcMarcar(m, "ok"); try { procesar(m.acc.t); } catch(e){ luci("No entendí ese pedido 🙈 Probá /ayuda."); } return; }
    lcHacer(m, "ok", function(){ return ejecutar(m.acc); });
  }

  /* ¿ese pago ya está cargado? (mismo monto, a la misma persona o proveedor, con 3 días de diferencia como mucho) */
  function yaPagado(acc, creado){
    var b = acc && acc.b; if (!b || !(+b.monto > 0)) return null;
    var L = [], f0 = new Date(creado || Date.now()).getTime();
    if (acc.cmd === "pagotej"){ var t = (ST().tejedoras || []).find(function(x){ return x.id === b.tej; }); L = (t && t.pagos) || []; }
    else if (acc.cmd === "pago" || acc.cmd === "pagopv"){ var pv = provs().find(function(p){ return p.id === b.pv; }); if (pv) pedidosDe(pv).forEach(function(d){ L = L.concat(d.pagos || []); }); }
    else if (acc.cmd === "pagograss"){ L = grassCfg().pagos || []; }
    else return null;
    return L.find(function(p){ var f = new Date(String(p.fecha || "") + "T12:00:00").getTime(); return Math.round(+p.monto) === Math.round(+b.monto) && !isNaN(f) && Math.abs(f - f0) <= 3 * 864e5; }) || null;
  }
  var LUDUP = {};
  function luDup(m){
    if (!m || !m.acc || m.acc.tipo !== "cmd" || m.est) return false;
    var p = yaPagado(m.acc, m.creado); if (!p) return false;
    if (!LUDUP[m.id] && sb()){ LUDUP[m.id] = 1; var q = String(p.por || "").toLowerCase(), who = q === "pau" ? "Pau" : q === "euge" ? "Euge" : "";
      m.est = "no"; m.porResp = "luci"; m.resAt = Date.now(); m.cambiado = Date.now(); m.dup = "Ya estaba cargado" + (who ? " por " + who : "") + (p.fecha ? " el " + fcorta(p.fecha) : "") + ", no lo cargué de nuevo";
      sb().from("registros").upsert({ tabla: "chat", id: m.id, data: m, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id" }).then(function(){}, function(){}); }
    return true;
  }
  /* ---- aprobaciones desde #movimientos ---- */
  var LCMOV = 0;
  function lcMovs(){
    if (!sb() || !provs().length || Date.now() - LCMOV < 60e3) return; LCMOV = Date.now();
    var desde = new Date(Math.max(Date.now() - 2 * 864e5, LUCI_INICIO)).toISOString();
    if (window.__nvHay && !window.__nvHay("movimientos", "mv", 5 * 60e3, "movimientos")) return;
    sb().from("movimientos").select("id,texto,autor,monto,contraparte,signo,creado").gte("creado", desde).order("id", { ascending: false }).limit(60).then(function(r){
      (r.data || []).forEach(function(mv){
        if (!(+mv.monto > 0) || mv.signo === "ingreso") return;
        var txt = (mv.contraparte || "") + " " + (mv.texto || ""), pv = null;
        var tg = nrm(txt).split(" ");
        if (tg.indexOf("grass") >= 0 || tg.indexOf("kronos") >= 0){
          var gfe = (function(){ var z = new Date(mv.creado || Date.now()); return z.getFullYear() + "-" + String(z.getMonth() + 1).padStart(2, "0") + "-" + String(z.getDate()).padStart(2, "0"); })();
          var glin = tg.indexOf("kronos") >= 0 && tg.indexOf("grass") < 0 ? "kronos" : "";
          var gb = { monto: +mv.monto, fecha: gfe, linea: glin, nota: "desde #movimientos", por: mv.autor || "" };
          if (yaPagado({ cmd: "pagograss", b: gb }, mv.creado)) return;
          var gid = "luci-mv-" + mv.id, gq = glin === "kronos" ? "Kronos" : "Grass";
          sb().from("registros").select("id").eq("tabla", "chat").eq("id", gid).then(function(x){
            if (x.error || (x.data && x.data.length)) return;
            var now = Date.now(), data = { id: gid, adj: [], por: "luci", reac: {}, canal: "luci", texto: "Vi en #movimientos un pago de " + plata(mv.monto) + " a " + gq + " 💳\n¿Lo registro en la cuenta de Grass?", creado: now, borrado: false, cambiado: now, acc: { tipo: "cmd", cmd: "pagograss", b: gb } };
            sb().from("registros").upsert({ tabla: "chat", id: gid, data: data, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(w){ if (!w.error){ luciPush("Pago a " + gq + " para aprobar", gid); lcLeer(); } });
          });
          return;
        }
        nrm(txt).split(" ").some(function(w){ if (w.length < 4) return false; var p = provPor(w); if (p){ pv = p; return true; } return false; });
        if (!pv){
          var tm = null; (ST().tejedoras || []).some(function(t){ var k = nrm(t.nombre).split(" ")[0]; if (k.length > 2 && nrm(txt).split(" ").indexOf(k) >= 0){ tm = tejPor(k); return true; } return false; });
          if (!tm) return; var idt = "luci-mv-" + mv.id;
          if (yaPagado({ cmd: "pagotej", b: { tej: tm.id, monto: +mv.monto } }, mv.creado)) return;
          sb().from("registros").select("id").eq("tabla", "chat").eq("id", idt).then(function(x){
            if (x.error || (x.data && x.data.length)) return;
            var now = Date.now(), data = { id: idt, adj: [], por: "luci", reac: {}, canal: "luci", texto: "Vi en #movimientos un pago de " + plata(mv.monto) + " a " + tm.nombre + " " + tjIco(tm) + "\n¿Lo cargo en su cuenta de Equipo?", creado: now, borrado: false, cambiado: now, acc: { tipo: "cmd", cmd: "pagotej", b: { tej: tm.id, monto: +mv.monto, nota: "desde #movimientos" } } };
            sb().from("registros").upsert({ tabla: "chat", id: idt, data: data, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(w){ if (!w.error){ luciPush("Pago a " + tm.nombre + " para aprobar", idt); lcLeer(); } });
          });
          return;
        }
        var cps2 = pedsPreg(pv), d = cps2[0]; if (!d) return; /* si no se le debe nada, no pregunta */
        if (yaPagado({ cmd: "pagopv", b: { pv: pv.id, monto: +mv.monto } }, mv.creado)) return;
        var id = "luci-mv-" + mv.id;
        sb().from("registros").select("id").eq("tabla", "chat").eq("id", id).then(function(x){
          if (x.error || (x.data && x.data.length)) return;
          var now = Date.now(), t = "Vi en #movimientos un pago de " + plata(mv.monto) + " a " + pv.proveedor + " 💳\n¿Lo cargo al pedido del " + fcorta(d.fecha) + " (" + resumen(d, 1) + ")?";
          var data = { id: id, adj: [], por: "luci", reac: {}, canal: "luci", texto: t, creado: now, borrado: false, cambiado: now, acc: { tipo: "cmd", cmd: "pago", b: { pv: pv.id, d: d.id, monto: +mv.monto, nota: "desde #movimientos" } } };
          if (cps2.length > 1){ data.texto = "Vi en #movimientos un pago de " + plata(mv.monto) + " a " + pv.proveedor + " 💳\nTiene " + cps2.length + " pedidos. ¿En cuál lo cargo?"; data.acc = { tipo: "pedsel", cmd: "pago", b: { pv: pv.id, monto: +mv.monto, nota: "desde #movimientos" }, ops: pedOps(pv, cps2) }; }
          if (esFifo(pv)){ var rpm = pagoFifo(pv, +mv.monto); if (rpm.length){ data.texto = "Vi en #movimientos un pago de " + plata(mv.monto) + " a " + pv.proveedor + " 💳\nLo cargo del pedido más viejo al más nuevo:\n" + fifoTxt(rpm) + "\n¿Lo cargo?"; data.acc = { tipo: "cmd", cmd: "pagofifo", b: { pv: pv.id, rep: rpm.map(function(x){ return { d: x.d, m: x.m }; }), nota: "desde #movimientos" } }; } }
          sb().from("registros").upsert({ tabla: "chat", id: id, data: data, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(w){ if (!w.error){ luciPush("Pago a " + pv.proveedor + " para aprobar", id); lcLeer(); } });
        });
      });
    }, function(){});
  }
  setInterval(function(){ try { lcMovs(); } catch(e){} }, 30000);

  /* ---- interfaz: botón en la lista de canales + panel ---- */
  var LCSS = [
    "#nluChb{display:flex!important;align-items:center;gap:12px;width:100%;box-sizing:border-box;padding:12px 14px;margin:10px 0 6px;border:1px solid #F1E4EA;border-radius:14px;background:#fff;box-shadow:0 4px 14px rgba(138,79,101,.10);text-align:left;font:inherit;color:#2A211C;cursor:pointer}",
    "#nluChb.on{background:#FBF3F6;border-color:#EAD6DE}",
    "#nluChb .av{width:46px;height:46px;min-width:46px;border-radius:50%;overflow:hidden;background:#F3E4EA;box-shadow:0 0 0 3px #fff,0 2px 8px rgba(138,79,101,.18)}",
    "#nluChb .av img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block}",
    "#nluChb .tx{flex:1;min-width:0}#nluChb .r1{display:flex;align-items:baseline;gap:8px}#nluChb .r1 b{font-weight:600;font-size:16px;flex:1}",
    "#nluChb .tm{font-style:normal;font-size:12px;color:#ABA097}",
    "#nluChb .pv{display:block;font-size:13.5px;color:#7A6D64;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}",
    "#nluBadge{background:#8A4F65;color:#fff;font-size:11px;font-weight:600;border-radius:9px;padding:2px 7px;flex:none}",
    "#nluPane{position:fixed;z-index:60;background:#fff;display:flex;flex-direction:column;font-family:Outfit,system-ui,sans-serif;color:#2A211C;border-left:1px solid #EFEBE7}",
    "#nluPane *{box-sizing:border-box}",
    "#nluPane .hd{display:flex;align-items:center;gap:10px;padding:12px 16px;background:#F3E4EA;border-bottom:1px solid #EAD6DE}",
    "#nluPane .hd .av{width:40px;height:40px;border-radius:50%;overflow:hidden;border:2px solid #fff;flex:none}#nluPane .hd .av img{width:100%;height:100%;object-fit:cover;animation:nluResp 4s ease-in-out infinite;transform-origin:50% 90%}",
    "#nluPane .hd b{font-size:16px;display:block}#nluPane .hd span{font-size:12px;color:#6E5560}",
    "#nluPane .hd .x{margin-left:auto;border:1px solid #EAD6DE;background:#fff;border-radius:8px;padding:6px 10px;font:inherit;font-size:13px;cursor:pointer;color:#8A4F65}",
    "#nluPane .ms{flex:1;overflow:auto;padding:14px 16px;background:#FFFCFA;display:flex;flex-direction:column;gap:9px}",
    "#nluPane .m{display:flex;gap:8px;align-items:flex-end;max-width:88%}#nluPane .m.yo{align-self:flex-end;flex-direction:row-reverse}",
    "#nluPane .m .a{width:26px;height:26px;border-radius:50%;overflow:hidden;flex:none;background:#F3E4EA;display:grid;place-items:center;font-size:11px;font-weight:600;color:#8A4F65}#nluPane .m .a img{width:100%;height:100%;object-fit:cover}",
    "#nluPane .m .b{background:#fff;border:1px solid #EFEBE7;border-radius:12px 12px 12px 4px;padding:8px 12px;font-size:14px;line-height:1.45;white-space:pre-wrap;word-break:break-word}",
    "#nluPane .m.yo .b{background:#5A4334;color:#fff;border-color:#5A4334;border-radius:12px 12px 4px 12px}",
    "#nluPane .m.otra .b{background:#F7F3EF}",
    "#nluPane .m small{display:block;font-size:10.5px;color:#ABA097;margin-top:3px}#nluPane .m.yo small{color:#E5D6CB}",
    "#nluPane .bt{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}",
    "#nluPane .bt button{padding:7px 12px;border-radius:7px;font:inherit;font-size:13px;font-weight:500;border:1px solid #E3DCD5;background:#fff;color:#2A211C;cursor:pointer}",
    "#nluPane .bt button.dk{background:#5A4334;color:#fff;border-color:#5A4334}",
    "#nluPane .est{font-size:12px;color:#7A6D64;margin-top:6px}",
    "#nluPane .del{cursor:pointer;color:#B8ABA2;text-decoration:underline;padding:4px 2px}",
    "#nluPane .del.si{color:#A3473B;font-weight:600;text-decoration:none}",
    "#nluPane .tip{font-size:12px;color:#ABA097;font-style:italic;padding-left:34px}",
    "#nluPane .ch{display:flex;gap:6px;flex-wrap:wrap;padding:8px 12px 0;background:#fff;border-top:1px solid #F1ECE7}",
    "#nluPane .ch button{font:inherit;font-size:12px;border:1px solid #EAD6DE;background:#FBF6F8;color:#8A4F65;border-radius:20px;padding:4px 10px;cursor:pointer}",
    "#nluPane form{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fff}",
    "#nluPane textarea{flex:1;border:1px solid #E3DCD5;border-radius:10px;padding:10px 12px;font:inherit;font-size:16px;resize:none;height:44px;outline:none}",
    "#nluPane form button{border:0;border-radius:10px;background:#8A4F65;color:#fff;font:inherit;font-weight:600;padding:0 16px;cursor:pointer}",
    ".nlu-chon .chmain{visibility:hidden}"
  ].join("\n");
  (function(){ var s = document.createElement("style"); s.textContent = LCSS; document.head.appendChild(s); })();
  (function(){ var s = document.createElement("style"); s.textContent = ".nlu-msg.nlu-grp{align-items:flex-start}.nlu-msg.nlu-grp .t{flex:1;min-width:0}.nlu-gn{font-size:12px;font-weight:500;color:#8E877E;background:#F3F0EB;border-radius:999px;padding:2px 9px;margin-left:6px;vertical-align:2px}.nlu-gr{display:flex;align-items:center;gap:10px;justify-content:space-between;border-top:1px solid #F0EDE8;padding-top:9px;margin-top:9px}.nlu-gr small{flex:1;min-width:0;margin:0!important}.nlu-gr .bt{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}@media(max-width:900px){.nlu-gr{flex-direction:column;align-items:stretch}}"; document.head.appendChild(s); })();
  function hora(t){ var d = new Date(t || Date.now()); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); }
  /* lo que pidió: cantidad y producto de la venta. "" si la venta todavía no cargó o ya no está */
  function luVentas(q){ var B = ST().bzData; return !B || !q ? [] : [].concat(B.min || [], B.may || []).filter(function(x){ return String(x.venta || x.num || x.cliente || "") === String(q); }); }
  /* ¿está volviendo? manda el estado de hoy; si la venta no cargó, lo que decía el aviso */
  function luDevo(m){ var V = luVentas((m.acc || {}).q); return V.length ? V.some(function(x){ return /DEVOLUC/.test(luEnv(x)); }) : /figura «[^»]*devoluci/i.test(m.texto || ""); }
  /* volvió: pregunta si se suma al stock. Una sola vez por venta (el id es fijo) */
  function luVolvio(q){
    var x = luVentas(q).filter(function(z){ return /DEVOLUC/.test(luEnv(z)); })[0]; if (!x) return;
    var it = [], sin = [];
    skLineas(x).forEach(function(l){ var s = skBuscarT(l.p, "terminado"); if (!s){ sin.push(l.q + " " + String(l.p).replace(/^[•·\s]+/, "")); return; } var y = it.filter(function(z){ return z.sid === s.id; })[0]; if (y) y.n += l.q; else it.push({ sid: s.id, n: l.q }); });
    if (!it.length && !sin.length) return;
    skCard("luci-dev-" + String(q).replace(/[^\w-]/g, "") + "-" + String(x.fecha || "").slice(0, 10), "↩️ Volvió el pedido " + q + (x.cliente && x.cliente !== q ? " (" + x.cliente + ")" : "") + ".\nSi está para vender, lo sumo al stock. Si vino fallado, poné 0." + (it.length ? "\nSumo al stock:\n" + it.map(skLin).join("\n") : "") + (sin.length ? "\nNo encontré en stock: " + sin.join(" · ") + " (cargalo con /entra si corresponde)." : "") + (it.length ? "\n¿Lo sumo?" : ""), { tipo: "cmd", cmd: "stkmov", b: { items: it, motivo: "devolución " + q } }, "Volvió el pedido " + q + ": ¿lo sumo al stock?", true).then(null, function(){ toast("No pude preparar el paso de stock. Fijate la conexión y cargalo con /entra"); });
  }
  function luPedido(q){
    var V = luVentas(q), ab = V.filter(function(x){ return !/ENVIAD|ENTREGAD|CANCEL|RETIRAD/.test(luEnv(x)); });
    var L = []; (ab.length ? ab : V.slice(0, 1)).forEach(function(x){ skLineas(x).forEach(function(l){ var n = String(l.p).replace(/^[•·\s]+/, "").trim(); if (n) L.push('<div><b>' + l.q + '</b><span>' + esc(n) + '</span></div>'); }); });
    return L.length ? '<div class="lu-ped"><small>Qué pidió</small>' + L.join("") + '</div>' : "";
  }
  function lcBt(m){
    var a = m.acc, bt = "";
      if (a && m.est === "haciendo") return '<div class="est">⏳ Guardando…</div>';
      if (a && !m.est){
        if (a.tipo === "elegir" || a.tipo === "pedsel") bt = '<div class="bt">' + a.ops.map(function(o, i){ if (a.tipo === "pedsel" && !pedSigue(a, o)) return ""; return '<button data-lc="' + m.id + '" data-x="ok" data-i="' + i + '">' + esc(o[1]) + '</button>'; }).join("") + '<button data-lc="' + m.id + '" data-x="no">Ninguno</button></div>';
        else if (a.tipo === "presu") bt = '<div class="bt">' + a.ops.map(function(o, i){ return '<button' + (i ? "" : ' class="dk"') + ' data-lc="' + m.id + '" data-x="ok" data-i="' + i + '">' + esc(o[0]) + '</button>'; }).join("") + '<button data-lc="' + m.id + '" data-x="no">No</button></div>';
        else if (a.tipo === "tejstk"){ var oo = []; for (var k = a.n; k >= 0; k--) oo.push('<button' + (k === a.n ? ' class="dk"' : "") + ' data-lc="' + m.id + '" data-x="ok" data-i="' + k + '">' + (k === a.n ? "Todas a stock (" + k + ")" : k === 0 ? "Ninguna (todas a pedidos)" : k + " a stock · " + (a.n - k) + " a pedidos") + '</button>'); bt = '<div class="bt">' + oo.join("") + '</div>'; }
        else if (a.tipo === "grass") bt = grBt(m);
        else if (a.tipo === "conteo") bt = '<div class="bt"><button class="dk" data-lc="' + m.id + '" data-x="c0">📦 Abrir conteo</button></div>';
        else if (a.tipo === "seg") bt = '<div class="bt"><button class="dk" data-lc="' + m.id + '" data-x="seg">📋 Ver seguimientos</button></div>';
        else if (a.tipo === "reparto") bt = skRepHtml(m);
        else if (a.tipo === "sep") bt = skSepHtml(m);
        else if (a.tipo === "iacmd") bt = '<div class="bt"><button class="dk" data-lc="' + m.id + '" data-x="ok">Sí, preparalo</button><button data-lc="' + m.id + '" data-x="no">No</button></div>';
        else if (a.tipo === "visto") bt = luPedido(a.q) + '<div class="bt">' + LUMOT.map(function(t, k){ return (k > 3) !== luDevo(m) ? "" : '<button data-lc="' + m.id + '" data-x="ok" data-i="' + k + '">' + t + '</button>'; }).join("") + '<button data-lc="' + m.id + '" data-x="fuera">✕ Sacar aviso</button></div>';
        else if (a.tipo === "pedok") bt = '<div class="bt"><button class="dk" data-lc="' + m.id + '" data-x="ok">Ya lo pedimos ✓</button><button data-lc="' + m.id + '" data-x="tarea">📝 Crear tarea</button><button data-lc="' + m.id + '" data-x="no">Todavía no</button></div>';
        else if (lcSuma(m)) bt = lcCuantos(m);
        else bt = '<div class="bt"><button class="dk" data-lc="' + m.id + '" data-x="ok">Sí, cargalo</button><button data-lc="' + m.id + '" data-x="no">No</button></div>';
        if (m.medias) bt = '<div class="est">⚠️ Se cortó mientras se guardaba. Fijate si ya quedó cargado antes de repetir.</div>' + bt;
      } else if (a && m.est) bt = luQuien(m) + '<div class="est">' + (a.tipo === "grass" ? (m.est === "ok" ? "✓ Listo" : "✓ No vino nada para stock") : a.tipo === "tejstk" ? "✓ " + (m.est === "ok" ? (m.elegido != null ? m.elegido + " a stock" : "Hecho") : "Cancelado") : a.tipo === "pedok" ? (m.est === "ok" ? "✓ Pedido" : m.est === "tarea" ? "✓ Tarea creada" : "Pendiente — te lo recuerdo mañana") : a.tipo === "visto" ? (m.elegido ? "✓ " + esc(m.elegido) + " — no vuelvo a preguntar" : "✓ Visto — no vuelvo a preguntar") : (a.tipo === "reparto" || a.tipo === "sep") ? (m.est === "ok" ? "✓ Cargado" + (m.res ? "\n" + esc(m.res) : "") : "✕ No toqué nada") : m.est === "ok" ? (a.tipo === "presu" ? "✓ Preparada" : "✓ Aprobado") : m.dup ? "✓ " + esc(m.dup) : "✕ Cancelado") + '</div>';
    return bt;
  }
  function lcPintar(){
    var P = LC.pane; if (!P) return; var box = P.querySelector(".ms"), abajo = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    var me = soy();
    box.innerHTML = (LC.msgs.length ? "" : '<div class="m"><div class="a"><img src="' + LUCI_IMG + '"></div><div class="b">¡Hola! Soy Luci 🌷 Escribime /ayuda y te muestro lo que sé hacer.</div></div>') + LC.msgs.map(function(m){
      var lu = m.por === "luci", yo = !lu && m.por === me, a = m.acc, bt = "";
      bt = lcBt(m);
      return '<div class="m' + (yo ? " yo" : lu ? "" : " otra") + '">' + (yo ? "" : '<div class="a">' + (lu ? '<img src="' + LUCI_IMG + '">' : esc(String(m.por || "?").charAt(0).toUpperCase())) + '</div>') +
        '<div class="b">' + esc(lcTexto(m)).replace(/@(Pau|Euge)/g, "<b>@$1</b>") + bt + '<small>' + (lu || yo ? "" : esc(m.por === "pau" ? "Pau" : m.por === "euge" ? "Euge" : m.por) + " · ") + hora(m.creado) + (lu || yo ? (LC.del === m.id ? ' · <span class="del si" data-lc="' + m.id + '" data-x="del">¿Borrar? Sí</span>' : ' · <span class="del" data-lc="' + m.id + '" data-x="del">borrar</span>') : "") + '</small></div></div>';
    }).join("") + (LC.tip ? '<div class="tip">Luci está escribiendo…</div>' : "");
    if (abajo || LC.primera){ box.scrollTop = box.scrollHeight; LC.primera = false; }
  }
  function lcBadge(){
    var b = document.getElementById("nluBadge"); if (!b) return;
    var n = LC.msgs.filter(function(m){ return m.por === "luci" && (m.creado || 0) > LC.visto; }).length;
    b.textContent = n || ""; b.style.display = n && !LC.open ? "" : "none";
  }
  function lcPos(){
    var P = LC.pane; if (!P) return;
    var mn = document.querySelector(".chw .chmain, .cn-app .cn-main"), movil = window.innerWidth <= 900;
    if (!mn || movil){ P.style.left = "0"; P.style.top = "0"; P.style.width = "100%"; P.style.height = "100%"; P.style.zIndex = "9500"; return; }
    var r = mn.getBoundingClientRect(); P.style.left = r.left + "px"; P.style.top = r.top + "px"; P.style.width = r.width + "px"; P.style.height = r.height + "px"; P.style.zIndex = "60";
  }
  function lcAbrir(){
    LC.open = true; LC.visto = Date.now(); try { localStorage.setItem("nvLuciVisto", String(LC.visto)); } catch(e){}
    if (!LC.pane){
      var P = document.createElement("div"); P.id = "nluPane";
      P.innerHTML = '<div class="hd"><div class="av"><img src="' + LUCI_IMG + '"></div><div><b>Luci</b><span>● en línea · compras, pagos, stock y producción</span></div><button class="x" type="button">Cerrar</button></div><div class="ms"></div>' +
        '<div class="ch"><button type="button" data-q="/ayuda">¿Qué sabés hacer?</button><button type="button" data-q="/ver ">/ver</button><button type="button" data-q="/pagué ">/pagué</button><button type="button" data-q="/iris ">/iris</button><button type="button" data-q="/entra ">/entra</button></div>' +
        '<form><textarea placeholder="Escribile a Luci… (ej: /ver aurora)"></textarea><button type="submit">Enviar</button></form>';
      document.body.appendChild(P); LC.pane = P;
      P.querySelector(".x").onclick = lcCerrar;
      var ta = P.querySelector("textarea");
      P.querySelector("form").onsubmit = function(e){ e.preventDefault(); var t = ta.value; ta.value = ""; lcMandar(t); };
      ta.onkeydown = function(e){ if (e.key === "Enter" && !e.shiftKey){ e.preventDefault(); P.querySelector("form").onsubmit(e); } };
      P.querySelector(".ch").onclick = function(e){ var b = e.target.closest("[data-q]"); if (!b) return; if (b.dataset.q === "/ayuda"){ lcMandar("/ayuda"); return; } ta.value = b.dataset.q; ta.focus(); };
      P.querySelector(".ms").oninput = P.querySelector(".ms").onchange = function(e){
        var t = e.target; if (!t || !t.dataset || !t.dataset.rv) return; LC.rv = LC.rv || {};
        var v = t.type === "checkbox" ? t.checked : t.value; (LC.rv[t.dataset.rv] = LC.rv[t.dataset.rv] || {})[t.dataset.ri] = v;
        if (t.dataset.n){ var k = Math.max(0, Math.min(+t.dataset.n, +v || 0)), sp = t.closest(".rpr") && t.closest(".rpr").querySelector("span b"); if (sp) sp.textContent = (+t.dataset.n - k); }
      };
      P.querySelector(".ms").onclick = function(e){ var b = e.target.closest("[data-lc]"); if (!b) return; lcAccion(b.dataset.lc, b.dataset.x, b.dataset.i); };
    }
    LC.pane.style.display = "flex"; LC.primera = true; lcPos(); lcPintar(); lcLeer(); lcBadge();
    var w = document.querySelector(".chw"); if (w) w.classList.add("nlu-chon");
    var cb = document.getElementById("nluChb"); if (cb) cb.classList.add("on");
  }
  function lcCerrar(){ if (LC.open && window.__nvCN) setTimeout(window.__nvCN.luciCerro, 0); LC.open = false; if (LC.pane) LC.pane.style.display = "none"; var w = document.querySelector(".chw"); if (w) w.classList.remove("nlu-chon"); var cb = document.getElementById("nluChb"); if (cb) cb.classList.remove("on"); }
  window.__nvLuciImg = LUCI_IMG; window.__nvLuciCerrar = function(){ lcCerrar(); };
  window.__nvLuciInfo = function(){ var u = LC.msgs[LC.msgs.length - 1]; return { t: u ? +u.creado || 0 : 0, tx: u ? (u.por === "luci" ? "" : "Vos: ") + String(u.texto || "").replace(/@(Pau|Euge)\s*/g, "").split("\n")[0] : "", n: LC.open ? 0 : LC.msgs.filter(function(m){ return m.por === "luci" && (m.creado || 0) > LC.visto; }).length }; };
  function lcMontar(){
    if (window.__nvCN && document.querySelector(".cn-app")){ var li = window.__nvLuciInfo(), lh = li.t + "|" + li.n; if (lh !== lcMontar.h){ lcMontar.h = lh; window.__nvCN.pronto(); } if (LC.open){ if (document.querySelector(".cn-app").getBoundingClientRect().width) lcPos(); else lcCerrar(); } return; }
    var mov = document.querySelector(".chw .chb.nvmovtop"), w = document.querySelector(".chw");
    if (!mov || !w){ if (LC.open) lcCerrar(); return; }
    if (!document.getElementById("nluChb")){
      var b = document.createElement("button"); b.type = "button"; b.id = "nluChb"; b.setAttribute("data-nvg", "top");
      b.innerHTML = '<span class="av"><img src="' + LUCI_IMG + '" alt=""></span><span class="tx"><span class="r1"><b>Luci</b><em class="tm"></em></span><span class="pv">Tu compañera para compras, pagos y stock 🌷</span></span><span id="nluBadge"></span>';
      b.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); lcAbrir(); }, true);
      mov.parentNode.insertBefore(b, mov.nextSibling); lcBadge();
      if (!w.__nlu){ w.__nlu = 1; w.addEventListener("click", function(e){ var o = e.target.closest(".chb"); if (o && o.id !== "nluChb" && LC.open) lcCerrar(); }, true); }
    }
    var cb = document.getElementById("nluChb"); if (cb && cb.previousElementSibling !== mov) mov.parentNode.insertBefore(cb, mov.nextSibling);
    if (cb){
      var ult = LC.msgs.filter(function(m){ return m.por === "luci"; }).slice(-1)[0], cp = cb.querySelector(".pv"), ct = cb.querySelector(".tm");
      if (ult){ var tx = String(ult.texto).replace(/@(Pau|Euge)\s*/g, "").split("\n")[0]; if (cp.textContent !== tx) cp.textContent = tx; var hh = hora(ult.creado); if (ct.textContent !== hh) ct.textContent = hh; }
    }
    if (LC.open){ w.classList.add("nlu-chon"); lcPos(); }
  }
  setInterval(function(){ try { lcMontar(); } catch(e){} }, 700);
  window.addEventListener("resize", function(){ try { lcPos(); } catch(e){} });
  setInterval(function(){ if (!document.hidden && (LC.open || !LC.sig)) lcLeer(); }, 5000);
  setInterval(function(){ if (!document.hidden && !LC.open) lcLeer(); }, 60000);
  window.__nvLuciChat = lcAbrir;
  /* mensajes a Luci escritos desde la pantalla de Chats (no desde su panel): también los responde, en el equipo de quien escribió */
  var LCEXT = Date.now() - 60e3, LCVISTOS = {}, LSLCX = "nvLuciExt";
  try { LCVISTOS = JSON.parse(localStorage.getItem(LSLCX) || "{}") || {}; } catch(e){ LCVISTOS = {}; }
  function lcExternos(){
    var yo = soy(); if (!sb() || !yo || !(LOADED || ST().loaded)) return;
    if (window.__nvHay && !window.__nvHay("chat", "ext", 60e3)) return;
    var desde = Math.max(LCEXT, Date.now() - 10 * 60e3) - 5000;
    sb().from("registros").select("id,data").eq("tabla", "chat").eq("por", yo).gte("actualizado", new Date(desde).toISOString()).then(function(r){
      (r && r.data || []).forEach(function(x){ var d = x.data || {};
        if (d.canal !== "luci" || /^l[cu]/.test(x.id) || d.borrado || LCVISTOS[x.id] || !(+d.creado > LCEXT - 5000)) return;
        LCVISTOS[x.id] = Date.now(); try { var lim = Date.now() - 864e5; Object.keys(LCVISTOS).forEach(function(k){ if (LCVISTOS[k] < lim) delete LCVISTOS[k]; }); localStorage.setItem(LSLCX, JSON.stringify(LCVISTOS)); } catch(e){}
        try { if (LC.msgs.every(function(z){ return z.id !== x.id; })) LC.msgs.push(d); } catch(e){}
        var tx = String(d.texto || "").trim(); if (tx && !/^📷/.test(tx)) lcMandar(tx, true);
      });
    }, function(){});
  }
  setInterval(function(){ try { lcExternos(); } catch(e){} }, 8000);
  window.__nvLuciCmd = function(t){ procesar(t); return LC.msgs; }; window.__nvLuciAcc = lcAccion; window.__nvLuciVer = { ctx: luContexto, ficha: fichaTej, retirar: retirarTej, todas: retirarTodas, quien: quien };
  /* ---------- Luci 18:00: pedidos sin armazón / sin stock ---------- */
  var LU_EXT = { aurora: ["mantua", "ravenna", "arezzo"], licari: ["vat", "roma", "pisa"], "la afortunada": ["gaetta"], grass: ["puglia", "cinque", "taormina", "liguria", "lombardia", "arauco", "brescia"] };
  var LU_GEN = { aplique: 1, colgante: 1, velador: 1, de: 1, pie: 1, mesa: 1, luz: 1, tipo: 1, set: 1, x: 1 };
  function luPalabras(s){ return nrm(s).split(" ").filter(function(w){ return w && !LU_GEN[w]; }); }
  function luEnv(x){ var e = x.env || x.estado || ""; if (Array.isArray(e)) e = e.join(" "); return String(e).toUpperCase(); }
  function luAbiertos(){
    var B = ST().bzData || {}, L = [].concat(B.min || [], B.may || []);
    return L.filter(function(x){ return /REVISAR|PARA HACER|EN PROCESO/.test(luEnv(x)); });
  }
  function luFaltantes(){
    var arms = (ST().stock || []).filter(function(s){ return !s.borrado && s.tipo === "armazon"; });
    var ters = (ST().stock || []).filter(function(s){ return !s.borrado && (s.tipo || "terminado") !== "armazon" && (+s.cantidad || 0) > 0; });
    var F = {}, NEC = null; try { if (ST0.f){ NEC = {}; skLibre().forEach(function(o){ if (o.n > 0) NEC[o.v + "|" + o.sid] = o.n; }); } } catch(e){ NEC = null; }
    luAbiertos().forEach(function(x){
      var ps = arr(x.prods).length ? arr(x.prods) : String(x.productos || "").split(/\n|,/).filter(Boolean);
      var cs = String(x.cant || "").split("\n").filter(function(l){ return /\[.\]/.test(l); });
      var vta = x.venta || x.num || x.cliente || "";
      ps.forEach(function(p, i){
        var ln = cs[i] || "", hecho = /\[x\]/i.test(ln), q = +((ln.match(/\]\s*(\d+)/) || [])[1]) || 1;
        if (hecho) return;
        var st = NEC && skBuscar(p, "terminado");
        if (st){ var nn = NEC[vta + "|" + st.id] || 0; if (!nn) return; q = Math.min(q, nn); if (!skFalta(st, q, vta, x.cliente).tarea || luTareaDe(vta, st.producto)) return; }
        var np = nrm(p), wp = np.split(" "), wq = luPalabras(p).filter(function(z){ return z.length > 1; });
        var hayTer = ters.some(function(s){ var n = nrm(s.producto), nw = n.split(" "); return wq.every(function(z){ return nw.indexOf(z) >= 0 || /\d/.test(z) && n.indexOf(z.replace(/cm$/, "")) >= 0; }); });
        if (hayTer && !st) return;
        /* producto propio: buscar su armazón (todas sus palabras en el nombre del producto) */
        var cand = arms.filter(function(a){ var w = luPalabras(a.producto); return w.length && w.every(function(z){ return wp.indexOf(z) >= 0 || /\d/.test(z) && np.indexOf(z) >= 0; }); });
        cand.sort(function(a, b){ return luPalabras(b.producto).length - luPalabras(a.producto).length; });
        if (cand.length){
          var a = cand[0], wa = luPalabras(a.producto);
          var k = "arm:" + a.id; F[k] = F[k] || { k: k, txt: "No hay armazón " + a.producto, q: 0, hay: +a.cantidad || 0, v: [] }; F[k].q += q; if (F[k].v.indexOf(vta) < 0) F[k].v.push(vta);
          return;
        }
        /* producto de proveedor */
        Object.keys(LU_EXT).some(function(pv){
          var mo = LU_EXT[pv].filter(function(m){ return wp.indexOf(m) >= 0; })[0]; if (!mo) return false;
          var k = "ext:" + np.replace(/\s+/g, ""), nom = pv === "la afortunada" ? "La Afortunada" : pv.charAt(0).toUpperCase() + pv.slice(1);
          F[k] = F[k] || { k: k, txt: "No hay stock de " + String(p).replace(/^(Colgante|Aplique|Velador)\s+/i, "") + " → pedir a " + nom, q: 0, hay: 0, v: [] }; F[k].q += q; if (F[k].v.indexOf(vta) < 0) F[k].v.push(vta);
          return true;
        });
      });
    });
    return Object.keys(F).map(function(k){ return F[k]; }).filter(function(f){ return f.q > f.hay; });
  }
  function luOkId(f){ return "lok-" + f.k.replace(/[^\w:]/g, "") + "-" + f.v.slice().sort().join("_").replace(/\s+/g, ""); }
  /* a las 18: si hoy se retiró de una tejedora y falta pagarle */
  function luciPagosHoy(){
    var hoy = hoyISO();
    (ST().tejedoras || []).filter(function(t){ return !t.borrado && arr(t.cargos).some(function(c){ return c.fecha === hoy; }); }).forEach(function(t){
      var d = tjCuenta(t); if (d <= 0) return;
      var hoyM = arr(t.cargos).filter(function(c){ return c.fecha === hoy; }).reduce(function(a, c){ return a + (+c.monto || 0); }, 0);
      luciDecir("luci-pago-" + t.id + "-" + hoy, "@Pau @Euge Hoy le retiraron a " + t.nombre + " por " + plata(hoyM) + " y le falta cobrar " + plata(d) + " " + tjIco(t) + "\nAcuérdense de pagarle hoy. Cuando lo hagan escribime: pagué " + plata(d).replace("$ ", "") + " a " + t.nombre, "Falta pagarle " + plata(d) + " a " + t.nombre);
    });
  }
  var LU6 = 0;
  function luci18(forzar){
    if (!sb() || !(LOADED || ST().loaded) || (!forzar && Date.now() - LU6 < 10 * 60e3)) return Promise.resolve(); LU6 = Date.now();
    var d = new Date(), dw = d.getDay();
    if (!forzar && (dw === 0 || dw === 6 || d.getHours() < 18 || d.getHours() >= 22)) return Promise.resolve();
    try { luciPagosHoy(); } catch(e){}
    if (!ST().bzData) return Promise.resolve();
    return skaCargar().then(function(){ return luci18b(); });
  }
  function luci18b(){
    var fs = luFaltantes(); if (!fs.length) return Promise.resolve();
    var hoy = hoyISO(), cab = "luci-18-" + hoy;
    return sb().from("registros").select("id,data").eq("tabla", "luci_ok").or("id.like.lok-%,id.like.lokp-%").limit(6000).then(function(r){
      var ok = {}, okp = {}; (r.data || []).forEach(function(x){ ok[x.id] = 1; if (/^lokp-/.test(x.id) && x.data && x.data.v) okp[x.id.slice(5)] = x.data.v; });
      fs = fs.filter(function(f){ var pv0 = okp[f.k.replace(/[^\w:]/g, "")]; return !ok[luOkId(f)] && !(pv0 && f.v.every(function(v){ return pv0.indexOf(v) >= 0; })); }); if (!fs.length) return;
      return sb().from("registros").select("id").eq("tabla", "chat").eq("id", cab).then(function(x){
        if (x.error || (x.data && x.data.length)) return;
        var now = Date.now(), filas = [{ tabla: "chat", id: cab, data: { id: cab, adj: [], por: "luci", reac: {}, canal: "luci", texto: "@Pau @Euge Chicas, no se olviden de los pedidos 🙏\n" + fs.map(function(f){ return "• " + f.txt; }).join("\n") + "\nCuando esté pedido, tocá el botón así lo tacho.", creado: now, borrado: false, cambiado: now }, borrado: false, actualizado: new Date(now).toISOString(), por: "luci" }];
        fs.forEach(function(f, i){
          var id = "luci-18-" + hoy + "-" + i, t = now + i + 1;
          filas.push({ tabla: "chat", id: id, data: { id: id, adj: [], por: "luci", reac: {}, canal: "luci", texto: f.txt + " (faltan " + (f.q - f.hay) + ")\nPara: " + f.v.join(", "), creado: t, borrado: false, cambiado: t, acc: { tipo: "pedok", ok: luOkId(f), txt: f.txt, k: f.k, v: f.v } }, borrado: false, actualizado: new Date(t).toISOString(), por: "luci" });
        });
        return sb().from("registros").upsert(filas, { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(w){ if (!w.error){ luciPush("Chicas, no se olviden de los pedidos: " + fs.map(function(f){ return f.txt.replace(/^No hay /, ""); }).join(", "), cab); lcLeer(); } });
      });
    }, function(){});
  }
  setInterval(function(){ try { luci18(); } catch(e){} }, 60000);
  window.__nvLuci18 = { faltan: luFaltantes, correr: function(){ LU6 = 0; return luci18(true); } };
  /* pedidos de clientes con más de 12 días sin entregar → aviso diario */
  var LU12 = 0, V12OK = {};
  function hoyMas3(){ var d = new Date(); d.setDate(d.getDate() + 3); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  var LUMOT = ["📦 Ya sale, se envía", "🧶 Esperando tejedora", "🚚 Esperando proveedor", "🙋 El cliente pidió esperar", "↩️ Ya volvió", "🚚 Todavía está volviendo"];
  function luci12(forzar){
    if (!sb() || !(LOADED || ST().loaded) || !ST().bzData || (!forzar && Date.now() - LU12 < 15 * 60e3)) return []; LU12 = Date.now();
    var d = new Date(); if (!forzar && (finde() || d.getHours() < 9 || d.getHours() >= 21)) return [];
    var B = ST().bzData, hoy = hoyISO(), lim = hoyMenos(10), viejo = hoyMenos(60), out = [], L = [];
    [].concat(B.min || [], B.may || []).forEach(function(x){
      var e = luEnv(x).trim(), f = String(x.fecha || "").slice(0, 10);
      if (!e || /ENVIAD|ENTREGAD|CANCEL|RETIRAD|EMBALAR|LISTO/.test(e) || !f || f > lim || f < viejo) return; /* "Para embalar" o "Listo para enviar" ya van a salir: no se pregunta */
      var dias = Math.round((Date.parse(hoy) - Date.parse(f)) / 864e5), q = x.venta || x.num || x.cliente || "";
      out.push(q); L.push({ x: x, e: e, dias: dias, q: q, k: "v12-" + String(q).replace(/[^\w-]/g, "") });
    });
    if (forzar === "ver" || !L.length) return out;
    sb().from("registros").select("id,data").eq("tabla", "luci_ok").limit(3000).then(function(r){
      if (r.error) return;
      var ok = {}; (r.data || []).forEach(function(z){ ok[z.id] = z.data || {}; if (/^v12-/.test(z.id)) V12OK[z.id] = z.data || {}; });
      L.forEach(function(z){
        var o = ok[z.k]; if (o && (!o.fecha || String(o.fecha) >= String(z.x.fecha || "").slice(0, 10))){
          (LC.msgs || []).forEach(function(m){ if (!m.acc || m.acc.tipo !== "visto" || m.est || m.acc.ok !== z.k) return; m.est = "ok"; m.elegido = o.motivo || ""; m.porResp = o.por || ""; m.resAt = m.cambiado = Date.now(); sb().from("registros").upsert({ tabla: "chat", id: m.id, data: m, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id" }).then(function(){ luRepintar(); }, function(){}); });
          return;
        }
        var x = z.x, e = z.e, q = z.q;
        luciDecir("luci-12d-" + String(q).replace(/\s+/g, "") + "-s" + Math.floor(Date.parse(hoy) / 6048e5), "@Pau @Euge Chicas, ¿qué está pasando con el pedido " + q + (x.cliente && x.cliente !== q ? " (" + x.cliente + ")" : "") + "? 🤔\nPasaron " + z.dias + " días desde su compra y todavía figura «" + e.charAt(0) + e.slice(1).toLowerCase() + "».", "¿Qué pasa con el pedido " + q + "? Pasaron " + z.dias + " días", { tipo: "visto", ok: z.k, q: q });
      });
    }, function(){});
    return out;
  }
  setInterval(function(){ try { luci12(); } catch(e){} }, 60000);
  window.__nvLuci12 = function(){ LU12 = 0; return luci12("ver"); };
  /* ---------- Seguimientos del día para Pau (lista para mandar por WhatsApp) ---------- */
  var SEGOK = {};
  function segLeerOk(){ if (!sb()) return Promise.resolve(); return sb().from("registros").select("id").eq("tabla", "luci_seg").then(function(r){ if (!r.error){ SEGOK = {}; (r.data || []).forEach(function(x){ SEGOK[x.id] = 1; }); } }, function(){}); }
  /* "enviado" en el seguimiento = ya se le avisó al cliente (igual que en Etiquetas → Seguimientos). Si no tiene, la fecha es cuando se cargó la guía */
  function segFecha(x){ var e = String(x.enviado || "").slice(0, 10); if (e) return e; var t = +x.cambiado || 0; if (!t) return ""; var dd = new Date(t); return dd.getFullYear() + "-" + String(dd.getMonth() + 1).padStart(2, "0") + "-" + String(dd.getDate()).padStart(2, "0"); }
  function avis(x){ return !!(x && (x.enviado || SEGOK[x.id])); }
  function segFila(x){ var f = segFecha(x); return x && x.id && x.guia && f >= hoyMenos(3) && f >= "2026-11-27"; }
  function segLista(){ return (ST().seguimiento || []).filter(function(x){ return !x.borrado && segFila(x); }).sort(function(a, b){ return segFecha(b).localeCompare(segFecha(a)) || String(a.nombre).localeCompare(String(b.nombre)); }); }
  function segMsg(x){
    var emp = x.empresa || "Vía Cargo", g = String(x.guia || ""), se = (window.SEG_EMP || []).filter(function(e){ return e[0] === emp; })[0] || [];
    var url = /v[ií]a\s*cargo/i.test(emp) ? "https://viacargo.com.ar/seguimiento-de-envio/" : String(se[1] || "").replace("{g}", g);
    return "Hola, queremos avisarte que tu pedido fue despachado! ✨\n\n📦 Transporte: " + emp + "\n🔢 Código de seguimiento: " + g + (url ? "\n\nPodés verificar su estado desde acá 👉 " + url : "") + "\n\nMuchas gracias por elegirnos ! Cualquier cosa, estamos a tu disposición !";
  }
  function segTel(t){ t = String(t || "").replace(/\D/g, ""); if (!t) return ""; if (/^0/.test(t)) t = t.replace(/^0/, ""); if (t.length === 10) t = "549" + t; if (/^54(?!9)/.test(t) && t.length === 12) t = "549" + t.slice(2); return t; }
  function segCopiar(txt){
    try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt).then(function(){ toast("Copiado ✓"); }, function(){ segCopiar2(txt); }); } catch(e){}
    segCopiar2(txt);
  }
  function segCopiar2(txt){ var ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("Copiado ✓"); } catch(e){} ta.remove(); }
  function segMarcar(id){ SEGOK[id] = 1; var sx = (ST().seguimiento || []).filter(function(z){ return z.id === id; })[0]; if (sx && !sx.enviado){ sx.enviado = hoyISO(); try { guardarFila("seguimiento", Object.assign({}, sx)); } catch(e){} } segPintar(); sb().from("registros").upsert({ tabla: "luci_seg", id: id, data: { id: id, por: soy(), fecha: hoyISO() }, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(){}); }
  /* guías de Vía Cargo que entraron sueltas ("vc…"): se pasan a la venta, así la tarjeta de Etiquetas dice "Seguimiento cargado".
     Y si la venta ya está ENVIADO, el seguimiento queda marcado como avisado */
  var SEGSY = 0;
  function segVenta(v){ var B = ST().bzData, n = String(v || "").replace(/\s+/g, " ").trim().toUpperCase(); if (!B || !n) return null; return (B.min || []).filter(function(r){ return String(r.num || "").toUpperCase() === n || String(r.venta || "").toUpperCase() === n; })[0] || null; }
  function segLev(a, b){ if (Math.abs(a.length - b.length) > 2) return 9; var d = []; for (var i = 0; i <= a.length; i++){ d[i] = [i]; for (var j = 1; j <= b.length; j++) d[i][j] = i ? Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : j; } return d[a.length][b.length]; }
  function segPal(t){ return nrm(String(t || "").replace(/\]\(.*?\)/g, " ").replace(/[\[\]\/]+/g, " ")).replace(/[^a-z ]/g, " ").split(" ").filter(function(w){ return w.length > 2; }); }
  function segPorNombre(nm, ids){
    var B = ST().bzData; if (!B) return null; var W = segPal(nm); if (!W.length) return null;
    var desde = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10), usadas = {};
    Object.keys(ids || {}).forEach(function(k){ var y = ids[k]; if (y && y.guia && y.venta) usadas[String(y.venta).toUpperCase()] = 1; });
    var best = null, bs = 0, empate = false;
    (B.min || []).forEach(function(r){
      if (String(r.fecha || "") < desde || /CANCEL|ENTREGAD/i.test(String(r.env || "")) || usadas[String(r.num || "").toUpperCase()]) return;
      var C = segPal(r.cliente), sc = 0;
      W.forEach(function(w){ if (C.some(function(c){ return c === w || (w.length > 4 && c.length > 4 && segLev(w, c) <= (Math.min(w.length, c.length) >= 7 ? 2 : 1)); })) sc++; });
      if (sc < 2 && !(W.length === 1 && sc === 1)) return;
      if (sc > bs){ bs = sc; best = r; empate = false; } else if (sc === bs) empate = true;
    });
    return empate ? null : best;
  }
  function segSync(){
    if (!sb() || !(LOADED || ST().loaded) || !ST().bzData || Date.now() - SEGSY < 60e3) return; SEGSY = Date.now();
    var L = (ST().seguimiento || []).filter(function(x){ return x && !x.borrado; }), ids = {}; L.forEach(function(x){ ids[x.id] = x; });
    var lim = Date.now() - 10 * 864e5, LOC = window.__nvLocal;
    /* guías de Vía Cargo sin venta: buscar la venta por el nombre del destinatario (aunque esté mal escrito) */
    L.forEach(function(x){
      if (!/^vc/.test(x.id) || !x.guia || x.venta || !x.nombre || (+x.cambiado || 0) < lim) return;
      var r = segPorNombre(x.nombre, ids); if (!r) return;
      x.venta = String(r.num || r.venta);
      var Wn = segPal(x.nombre), Cn = segPal(r.cliente);
      if (!Wn.every(function(w){ return Cn.indexOf(w) >= 0; })){ x.aclara = "En Vía Cargo figura «" + String(x.nombre).trim() + "»"; x.nombre = String(r.cliente || "").replace(/\]\(.*?\)/g, "").replace(/[\[\]\n\t]+/g, " ").replace(/\s+/g, " ").trim() || x.nombre; }
      guardarFila("seguimiento", Object.assign({}, x));
    });
    L.forEach(function(x){
      if (!/^vc/.test(x.id) || !x.guia || !x.venta) return; var r = segVenta(x.venta); if (!r || ids[r.id]) return;
      var nu = Object.assign({}, x, { id: r.id, nota: "guía de Vía Cargo (" + x.id + ")" }); ids[r.id] = nu;
      guardarFila("seguimiento", nu);
      try { if (LOC && LOC.borrar) LOC.borrar(["seguimiento", x.id]); } catch(e){}
    });
    Object.keys(ids).forEach(function(k){ var x = ids[k]; if (!x.guia || x.enviado || (+x.cambiado || 0) < lim) return; var r = segVenta(x.venta) || ((ST().bzData.min || []).filter(function(z){ return z.id === x.id; })[0]);
      if (r && /ENVIAD|ENTREGAD/i.test(String(r.env || ""))){ x.enviado = hoyISO(); guardarFila("seguimiento", Object.assign({}, x)); } });
  }
  setInterval(function(){ try { segSync(); } catch(e){} }, 20000);
  /* tabla de ventas: al lado del estado, el seguimiento (avisado ✓ o para marcar) */
  function segDeVenta(r){ var L = (ST().seguimiento || []).filter(function(x){ return x && !x.borrado && x.guia; }); return L.filter(function(x){ return x.id === r.id; })[0] || L.filter(function(x){ return r.num && String(x.venta || "").toUpperCase() === String(r.num).toUpperCase(); })[0] || null; }
  function segChips(){
    var B = ST().bzData; if (!B) return; var X = {}; (B.min || []).forEach(function(r){ X[r.id] = r; });
    document.querySelectorAll(".bz-host").forEach(function(hh){ var sr = hh.shadowRoot; if (!sr) return;
      if (!sr.querySelector("style[data-nvsg]")){ var st = document.createElement("style"); st.setAttribute("data-nvsg", "1"); st.textContent = ".nvsg{display:inline-flex;align-items:center;gap:4px;margin:5px 0 0;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:600;white-space:nowrap;border:1px solid #E6DCD5;background:#fff;color:#5A4334;cursor:pointer}.nvsg.ok{background:#E8F3EC;border-color:#CFE6D7;color:#3F7A55;cursor:default}"; sr.appendChild(st);
        sr.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest(".nvsg[data-sg]"); if (!b) return; e.stopPropagation(); e.preventDefault(); var id = b.dataset.sg; if (!window.confirm("¿Ya le mandaste el seguimiento al cliente?")) return; segMarcar(id); b.className = "nvsg ok"; b.removeAttribute("data-sg"); b.textContent = "📦 Seguimiento avisado ✓"; }, true); }
      sr.querySelectorAll("table.grid").forEach(function(tb){
        var hr = Array.prototype.find.call(tb.querySelectorAll("tr"), function(tr){ return tr.querySelector("th"); }); if (!hr) return;
        var ths = Array.prototype.slice.call(hr.children), j = ths.findIndex(function(th){ return /^ENV[IÍ]O\b/i.test(String(th.textContent || "").trim()); }); if (j < 0) return;
        tb.querySelectorAll("tr[data-id]").forEach(function(tr){
          var r = X[tr.dataset.id]; if (!r) return; var x = segDeVenta(r), td = tr.children.length === ths.length ? tr.children[j] : tr.children[j + 1]; if (!td || td.classList.contains("editing")) return;
          var c = td.querySelector(".nvsg"), want = !x ? "" : avis(x) ? "ok" : "pend"; if (!want){ if (c) c.remove(); return; }
          if (c && c.dataset.st === want) return; if (c) c.remove();
          c = document.createElement("div"); c.dataset.st = want;
          if (want === "ok"){ c.className = "nvsg ok"; c.textContent = "📦 Seguimiento avisado ✓"; c.title = (x.empresa || "") + " " + x.guia; }
          else { c.className = "nvsg"; c.dataset.sg = x.id; c.textContent = "📦 Avisar seguimiento ☐"; c.title = "Tocá cuando le mandes la guía al cliente · " + (x.empresa || "") + " " + x.guia; }
          td.appendChild(c);
        });
      });
    });
  }
  (window.__nvBaseP = window.__nvBaseP || []).push([33, segChips]);
  window.__nvSegChips = segChips; setInterval(function(){ try { segChips(); window.__nvSegErr = ""; } catch(e){ window.__nvSegErr = String(e && e.stack || e); } }, 1500);
  function segPintar(){
    var B = document.getElementById("nluSeg"); if (!B) return;
    var L = segLista(), pend = L.filter(function(x){ return !avis(x); }), dias = {};
    L.forEach(function(x){ var f = segFecha(x); (dias[f] = dias[f] || []).push(x); });
    var h = '<div class="sh"><button class="x" data-sg="cerrar">✕</button><b>Seguimientos</b><small>' + (pend.length ? pend.length + " para mandar · tocá WhatsApp y se abre el chat con el mensaje listo" : "Todo mandado ✓ ¡Bien ahí!") + '</small><button class="tr" data-sg="traer">🔄 Traer guías del mail</button></div><div class="sl">';
    if (!L.length) h += '<p class="vac">No hay envíos con guía en los últimos días.</p>';
    Object.keys(dias).sort().reverse().forEach(function(f){
      h += '<div class="dia">' + (f === hoyISO() ? "Hoy" : fcorta(f)) + '</div>';
      dias[f].forEach(function(x){
        var ok = avis(x), tel = segTel(x.tel);
        h += '<div class="it' + (ok ? " ok" : "") + '"><b>' + esc(x.nombre || "Cliente") + (x.venta ? ' · ' + esc(x.venta) : "") + '</b><small>' + esc(x.empresa || "") + ' · ' + esc(x.guia) + (ok ? " · ya mandado ✓" : "") + (x.aclara ? '<br><i style="font-size:11.5px;color:#A0938B">' + esc(x.aclara) + '</i>' : "") + '</small>' +
          (ok ? "" : '<div class="r">' + (tel ? '<a class="wa" data-sg="wa" data-id="' + esc(x.id) + '" href="https://wa.me/' + tel + '?text=' + encodeURIComponent(segMsg(x)) + '" target="_blank" rel="noopener">WhatsApp</a>' : '<span class="no">Sin teléfono</span>') + '<button data-sg="cp" data-id="' + esc(x.id) + '">Copiar</button><button data-sg="ok" data-id="' + esc(x.id) + '">✓ Enviado</button></div>') + '</div>';
      });
    });
    h += '</div>' + (pend.length > 1 ? '<button class="all" data-sg="todos">Copiar todos los mensajes juntos</button>' : "");
    B.innerHTML = h;
  }
  function segTraer(btn){
    if (!window.__nvTraerGuias){ toast("Recargá el tablero y probá de nuevo"); return Promise.resolve(); }
    if (btn){ btn.disabled = true; btn.textContent = "Buscando en el mail…"; }
    var fin = function(){ if (btn){ btn.disabled = false; btn.textContent = "🔄 Traer guías del mail"; } setTimeout(function(){ try { segPintar(); } catch(e){} }, 1500); };
    return Promise.resolve(window.__nvTraerGuias()).then(fin, fin);
  }
  function segAbrir(){
    var P = LC.pane || document.body;
    var B = document.getElementById("nluSeg");
    if (!B){ B = document.createElement("div"); B.id = "nluSeg"; P.appendChild(B);
      B.onclick = function(e){
        var b = e.target.closest("[data-sg]"); if (!b) return; var a = b.dataset.sg, x = segLista().filter(function(z){ return z.id === b.dataset.id; })[0];
        if (a === "cerrar"){ B.remove(); return; }
        if (a === "traer"){ segTraer(b); return; }
        if (a === "cp" && x){ segCopiar(segMsg(x)); return; }
        if (a === "ok" && x){ segMarcar(x.id); return; }
        if (a === "wa" && x){ setTimeout(function(){ if (!avis(x) && window.confirm("¿Ya le mandaste el seguimiento a " + (x.nombre || "este cliente") + "?")) segMarcar(x.id); }, 1500); return; }
        if (a === "todos"){ segCopiar(segLista().filter(function(z){ return !avis(z); }).map(function(z){ return "👤 " + (z.nombre || "") + (z.tel ? " · " + z.tel : "") + "\n" + segMsg(z); }).join("\n\n————————\n\n")); }
      };
    }
    segPintar(); segLeerOk().then(segPintar);
  }
  (function(){ var s = document.createElement("style"); s.textContent = [
    "#nluSeg{position:absolute;inset:0;z-index:5;background:#FFFCFA;display:flex;flex-direction:column;font-family:Outfit,system-ui,sans-serif}",
    "#nluSeg .sh{padding:14px 16px 10px;border-bottom:1px solid #EFE4E0;background:#fff;position:relative}#nluSeg .sh b{font-size:17px;font-weight:600}#nluSeg .sh small{display:block;color:#8A7A72;font-size:13px;margin-top:2px;padding-right:30px}",
    "#nluSeg .tr{margin-top:8px;padding:7px 12px;border-radius:10px;border:1px solid #E6D8D3;background:#fff;font:inherit;font-size:13px;cursor:pointer;color:#5A4334}#nluSeg .tr:disabled{opacity:.6}",
    "#nluSeg .x{position:absolute;right:12px;top:12px;width:32px;height:32px;border-radius:50%;border:1px solid #EFE4E0;background:#fff;font-size:15px;cursor:pointer;color:#5A4334}",
    "#nluSeg .sl{flex:1;overflow:auto;padding:10px 14px 14px}#nluSeg .dia{font-size:12px;font-weight:600;color:#8A4F65;text-transform:uppercase;letter-spacing:.06em;margin:10px 2px 6px}",
    "#nluSeg .it{border:1px solid #EFE4E0;border-radius:14px;padding:10px 12px;margin-bottom:8px;background:#fff}#nluSeg .it b{font-size:14.5px;font-weight:600}#nluSeg .it small{display:block;color:#8A7A72;font-size:12.5px;margin:2px 0 8px;word-break:break-all}",
    "#nluSeg .it.ok{background:#F6F4F2}#nluSeg .it.ok b{color:#A0938B}#nluSeg .it.ok small{margin-bottom:0}",
    "#nluSeg .r{display:flex;gap:6px}#nluSeg .r>*{flex:1;text-align:center;padding:9px 0;border-radius:10px;font:inherit;font-size:13.5px;border:1px solid #E6D8D3;background:#fff;color:#2A211C;text-decoration:none;cursor:pointer}",
    "#nluSeg .r .wa{background:#E8F3EC;color:#3F7A55;border-color:#CFE6D7;font-weight:500}#nluSeg .r .no{color:#A0938B;font-size:12.5px}",
    "#nluSeg .all{margin:0 14px 14px;padding:12px;border-radius:12px;border:0;background:#54433D;color:#fff;font:inherit;font-size:14.5px;cursor:pointer}#nluSeg .vac{color:#8A7A72;font-size:14px}"
  ].join("\n"); document.head.appendChild(s); })();
  /* aviso a Pau: a la tarde si hubo envíos hoy; a la mañana si quedó alguno sin mandar */
  var LUSEG = 0;
  function luciSeg(){
    if (!sb() || !(LOADED || ST().loaded) || Date.now() - LUSEG < 10 * 60e3) return; LUSEG = Date.now();
    var d = new Date(), h = d.getHours(), dw = d.getDay(); if (dw === 0 || dw === 6) return;
    segLeerOk().then(function(){
      var hoy = hoyISO(), L = segLista(), deHoy = L.filter(function(x){ return segFecha(x) === hoy; }), viejos = L.filter(function(x){ return segFecha(x) < hoy && !avis(x); });
      if (h >= 17 && h < 22 && deHoy.filter(function(x){ return !avis(x); }).length){ var id = "luci-seg-" + hoy; luciDecirAcc(id, "@Pau hoy salieron " + deHoy.length + (deHoy.length === 1 ? " envío" : " envíos") + " 📦\nTe dejé los seguimientos listos para mandar.", "Seguimientos de hoy listos para mandar"); }
      if (h >= 10 && h < 21 && viejos.length){ var id2 = "luci-segp-" + hoy; luciDecirAcc(id2, "@Pau quedaron " + viejos.length + (viejos.length === 1 ? " seguimiento" : " seguimientos") + " sin mandar de " + (viejos.length === 1 ? "un día anterior" : "días anteriores") + " 🙏\n¿Los mandamos hoy?", "Quedaron seguimientos sin mandar"); }
    });
  }
  function luciDecirAcc(id, texto, aviso){
    return sb().from("registros").select("id").eq("tabla", "chat").eq("id", id).then(function(r){
      if (r.error || (r.data && r.data.length)) return;
      var now = Date.now();
      return sb().from("registros").upsert({ tabla: "chat", id: id, data: { id: id, adj: [], por: "luci", reac: {}, canal: "luci", texto: texto, creado: now, borrado: false, cambiado: now, acc: { tipo: "seg" } }, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(w){ if (!w.error){ luciPush(aviso, id); lcLeer(); } });
    });
  }
  setInterval(function(){ try { luciSeg(); } catch(e){} }, 60000);
  window.__nvSeg = { abrir: segAbrir, lista: segLista, msg: segMsg };
  /* ---------- Día cero del stock: conteo guiado y compartido (Pau y Euge) ---------- */
  var C0 = { n: {}, grupo: null, q: "", busy: false, des: "" };
  /* recuento general: la fecha en que se vuelve a contar todo. Lo contado queda aparte y pasa al stock recién al terminar */
  var C0F = "2026-12-23", C0P = "c" + C0F.slice(2).replace(/-/g, "") + "-";
  function c0Pend(){ return hoyISO() >= C0F && !!ST0.f && ST0.f < C0F; }
  function c0Fila(id, data){ return { tabla: "luci_conteo", id: id, data: data, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }; }
  /* copia de las cantidades de antes: se guarda una sola vez y no se pisa */
  function c0Copia(){
    var it = (ST().stock || []).filter(function(s){ return !s.borrado; }), id = "copia-" + C0F; if (!it.length) return Promise.reject(new Error("sin stock"));
    return sb().from("registros").upsert(c0Fila(id, { id: id, at: Date.now(), stock: it.map(function(s){ return [s.id, s.producto, +s.cantidad || 0, s.tipo || "terminado"]; }) }), { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(r){ if (r.error) throw r.error; });
  }
  /* las preguntas de stock que quedaron sin responder ya están adentro del conteo: se cierran para no contarlas dos veces */
  function c0Pendientes(){
    (LC.msgs || []).filter(function(m){ var a = m && m.acc; return m && m.por === "luci" && a && !m.est && (a.cmd === "stkmov" || a.cmd === "entra" || a.tipo === "reparto" || a.tipo === "tejstk" || a.tipo === "grass"); }).forEach(function(m){ m.dup = "Ya entró en el conteo de stock del " + fcorta(hoyISO()); lcMarcar(m, "no"); });
  }
  function c0Items(){ var c = (ST().config || []).find(function(x){ return x.id === "stock_arch"; }), d = c && c.datos; if (typeof d === "string") try { d = JSON.parse(d); } catch(e){ d = null; } var A = arr((d || {}).ids); return (ST().stock || []).filter(function(s){ return !s.borrado && s.producto && A.indexOf(s.id) < 0; }); }
  function c0Grupo(s){ return (s.tipo || "terminado") === "armazon" ? "Armazones" : (s.categoria || "Otros"); }
  function c0Grupos(){
    var G = {}; c0Items().forEach(function(s){ var g = c0Grupo(s); (G[g] = G[g] || []).push(s); });
    var orden = Object.keys(G).sort(function(a, b){ return (a === "Armazones" ? -1 : b === "Armazones" ? 1 : G[b].length - G[a].length); });
    return orden.map(function(g){ return { g: g, L: G[g].sort(function(a, b){ return String(a.producto).localeCompare(String(b.producto)); }) }; });
  }
  function c0Leer(todo){
    if (!sb()) return Promise.resolve(false);
    var q = sb().from("registros").select("id,data").eq("tabla", "luci_conteo").like("id", C0P + "%"), t0 = Date.now(); if (!todo && C0.des) q = q.gte("actualizado", C0.des);
    return q.limit(3000).then(function(r){
      if (r.error) return false; C0.des = new Date(t0 - 5 * 60e3).toISOString();
      (r.data || []).forEach(function(x){ var d = x.data, l = d && C0.n[d.sid]; if (d && d.sid && (!l || (!l.pend && (+d.at || 0) >= (+l.at || 0)))) C0.n[d.sid] = d; }); return true;
    }, function(){ return false; });
  }
  var C0T = {};
  function c0Subir(sids){
    var V = sids.map(function(k){ return C0.n[k]; }).filter(Boolean); if (!V.length) return Promise.resolve(true);
    return sb().from("registros").upsert(V.map(function(c){ return c0Fila(C0P + c.sid, { sid: c.sid, n: c.n, por: c.por, at: c.at }); }), { onConflict: "tabla,id" }).then(function(r){ if (r.error) return false; V.forEach(function(c){ c.pend = false; }); return true; }, function(){ return false; });
  }
  function c0Faltan(){ return Object.keys(C0.n).filter(function(k){ return C0.n[k].pend; }); }
  function c0Set(sid, n){
    n = Math.max(0, Math.round(n)); C0.n[sid] = { sid: sid, n: n, por: soy(), at: Date.now(), pend: true }; c0Pintar();
    clearTimeout(C0T.t); C0T.t = setTimeout(function sube(){ c0Subir(c0Faltan()).then(function(ok){ if (!ok){ toast("Sin conexión: lo guardo apenas vuelva"); C0T.t = setTimeout(sube, 8000); } }); }, 500);
  }
  /* mientras está abierto, trae lo que va contando la otra */
  setInterval(function(){ if (!document.getElementById("nluC0") || document.hidden) return; var a = document.activeElement; if (a && a.dataset && a.dataset.c0in) return; c0Leer().then(function(ok){ var z = document.activeElement; if (ok && !(z && z.dataset && z.dataset.c0in)) c0Pintar(); }); }, 20000);
  function c0Pintar(){
    var B = document.getElementById("nluC0"); if (!B) return;
    var GS = c0Grupos(), tot = c0Items().length, hechos = c0Items().filter(function(s){ return C0.n[s.id]; }).length, pct = tot ? Math.round(hechos * 100 / tot) : 0;
    var h = '<div class="sh"><button class="x" data-c0="cerrar">✕</button><b>Conteo de stock</b><small>' + hechos + ' de ' + tot + ' contados · se guarda solo, pueden contar las dos a la vez<br>Cuenten solo lo libre: lo que ya está separado para un pedido no va</small><div class="pr"><i style="width:' + pct + '%"></i></div></div>';
    if (!C0.grupo){
      h += '<div class="sl">' + GS.map(function(G){ var c = G.L.filter(function(s){ return C0.n[s.id]; }).length; return '<button class="gr" data-c0="g" data-g="' + esc(G.g) + '"><b>' + esc(G.g) + '</b><span>' + c + ' / ' + G.L.length + (c === G.L.length ? " ✓" : "") + '</span></button>'; }).join("") + '</div>';
      h += '<button class="all" data-c0="fin">Terminar el conteo</button>';
    } else {
      var G = GS.filter(function(x){ return x.g === C0.grupo; })[0] || { L: [] }, q = nrm(C0.q);
      var L = G.L.filter(function(s){ return !q || nrm(s.producto).indexOf(q) >= 0; });
      h += '<div class="tb"><button data-c0="volver">← Grupos</button><input id="nluC0q" placeholder="Buscar en ' + esc(C0.grupo) + '…" value="' + esc(C0.q) + '"></div><div class="sl">';
      h += L.map(function(s){
        var c = C0.n[s.id], ac = +s.cantidad || 0, v = c ? c.n : null;
        return '<div class="row' + (c ? " ok" : "") + '"><div class="n">' + esc(s.producto) + '<small>El tablero dice ' + ac + (c && c.n !== ac ? ' <i class="dif">contaste ' + c.n + '</i>' : "") + (c && c.por ? ' · ' + (c.por === "pau" ? "Pau" : "Euge") : "") + '</small></div><div class="q"><button data-c0="m" data-id="' + esc(s.id) + '">−</button><input data-c0in="' + esc(s.id) + '" inputmode="numeric" value="' + (v == null ? "" : v) + '" placeholder="·"><button data-c0="p" data-id="' + esc(s.id) + '">+</button></div></div>';
      }).join("") + (L.length ? "" : '<p class="vac">No hay productos con ese nombre.</p>') + '</div>';
      var i = GS.map(function(x){ return x.g; }).indexOf(C0.grupo), sig = GS[i + 1], sc0 = G.L.filter(function(s){ return !C0.n[s.id]; }).length;
      if (sc0) h += '<button class="all cl" data-c0="cero">Los ' + sc0 + ' sin contar: no hay (0)</button>';
      h += '<button class="all" data-c0="' + (sig ? "g" : "volver") + '"' + (sig ? ' data-g="' + esc(sig.g) + '"' : "") + '>' + (sig ? "Seguir con " + esc(sig.g) + " →" : "Listo, volver a los grupos") + '</button>';
    }
    var ae = document.activeElement, foc = ae && ae.id === "nluC0q", sel = foc ? ae.selectionStart : 0, sc = (B.querySelector(".sl") || {}).scrollTop || 0;
    B.innerHTML = h;
    var nsl = B.querySelector(".sl"); if (nsl) nsl.scrollTop = sc;
    if (foc){ var qi = document.getElementById("nluC0q"); if (qi){ qi.focus(); try { qi.setSelectionRange(sel, sel); } catch(e){} } }
  }
  function c0Terminar(){
    if (C0.busy) return; C0.busy = true; toast("Juntando lo que contaron las dos…"); ST0.at = 0;
    function corta(t){ C0.busy = false; toast(t); }
    c0Subir(c0Faltan()).then(function(ok){ return ok && c0Leer(true); }).then(function(ok){
      if (!ok) return corta("No hay conexión. No cambié nada, probá de nuevo");
      return stkDia0().then(function(){
        if (!c0Pend()) return corta("Este conteo ya está cerrado");
        var it = c0Items(), cont = it.filter(function(s){ return C0.n[s.id]; }), falta = it.length - cont.length, cambian = cont.filter(function(s){ return C0.n[s.id].n !== (+s.cantidad || 0); }), i = 0;
        if (!cont.length) return corta("Todavía no contaron nada");
        if (!window.confirm("Contaron " + cont.length + " productos (" + cambian.length + " cambian).\n" + (falta ? falta + " sin contar quedan como están.\n" : "") + "¿Cierro el conteo y paso estos números al stock?")){ C0.busy = false; return; }
        toast("Guardando el stock…");
        function sig(){
          if (i >= cambian.length) return c0Cierre({ contados: cont.length }).then(function(){
            C0.busy = false; var B = document.getElementById("nluC0"); if (B) B.remove();
            luci("Listo ✓ Cerré el conteo: contaron " + cont.length + " productos y " + cambian.length + " cambiaron.\nDesde hoy este es el stock oficial 💪").then(function(){ try { return skSepCard(); } catch(e){} });
          });
          var s = cambian[i++]; if (i % 25 === 0) toast("Guardando " + i + " de " + cambian.length + "…");
          window.__nvStkMot = "conteo de stock"; s.cantidad = C0.n[s.id].n; s.nota = (s.nota ? s.nota + " · " : "") + "conteo " + fcorta(hoyISO());
          var gu = guardarFila("stock", s); window.__nvStkMot = ""; return gu.then(sig);
        }
        return c0Copia().then(sig);
      });
    }).then(null, function(){ corta("Se cortó guardando. No se pierde nada: tocá Terminar de nuevo"); });
  }
  function c0Cierre(o){
    var id = "dia0-" + hoyISO(), at = Date.now();
    return sb().from("registros").upsert(c0Fila(id, Object.assign({ id: id, cerrado: true, fecha: hoyISO(), at: at, por: soy() }, o)), { onConflict: "tabla,id" }).then(function(r){
      if (r.error) throw r.error; ST0.f = hoyISO(); ST0.ts = at; c0Pendientes(); try { luRepintar(); } catch(e){}
    });
  }
  function c0Abrir(){
    if (!c0Pend()){ stkDia0().then(function(){ if (c0Pend()) c0Abrir(); else toast(hoyISO() < C0F ? "El conteo arranca el " + fcorta(C0F) : "El conteo ya está cerrado. Para corregir uno, cambialo en Stock"); }); return; }
    var P = LC.pane && LC.pane.offsetWidth ? LC.pane : document.body, B = document.getElementById("nluC0");
    if (!B){
      B = document.createElement("div"); B.id = "nluC0"; if (P === document.body) B.className = "sola"; P.appendChild(B);
      B.onclick = function(e){
        var b = e.target.closest("[data-c0]"); if (!b) return; var a = b.dataset.c0, s = b.dataset.id;
        if (a === "cerrar"){ B.remove(); return; }
        if (a === "g"){ C0.grupo = b.dataset.g; C0.q = ""; c0Pintar(); var sl = B.querySelector(".sl"); if (sl) sl.scrollTop = 0; return; }
        if (a === "volver"){ C0.grupo = null; C0.q = ""; c0Pintar(); return; }
        if (a === "m" || a === "p"){ var cur = C0.n[s] ? C0.n[s].n : 0; c0Set(s, cur + (a === "p" ? 1 : -1)); return; }
        if (a === "cero"){
          var F0 = (c0Grupos().filter(function(x){ return x.g === C0.grupo; })[0] || { L: [] }).L.filter(function(z){ return !C0.n[z.id]; });
          if (!F0.length || !window.confirm("¿Pongo 0 en los " + F0.length + " productos de " + C0.grupo + " que no contaron?")) return;
          F0.forEach(function(z){ C0.n[z.id] = { sid: z.id, n: 0, por: soy(), at: Date.now(), pend: true }; }); c0Set(F0[0].id, 0); return;
        }
        if (a === "fin"){ c0Terminar(); }
      };
      B.oninput = function(e){
        if (e.target.id === "nluC0q"){ C0.q = e.target.value; c0Pintar(); return; }
        var sid = e.target.dataset && e.target.dataset.c0in; if (!sid) return; var v = String(e.target.value).replace(/\D/g, ""); if (v === "") return; c0Set(sid, +v);
      };
    }
    c0Pintar(); c0Leer(true).then(function(ok){ if (!ok) toast("No pude traer lo contado, revisá la conexión"); c0Pintar(); });
  }
  (function(){ var s = document.createElement("style"); s.textContent = [
    "#nluC0{position:absolute;inset:0;z-index:6;background:#FFFCFA;display:flex;flex-direction:column;font-family:Outfit,system-ui,sans-serif;color:#2A211C}",
    "#nluC0 .sh{padding:14px 16px 12px;border-bottom:1px solid #EFE4E0;background:#fff;position:relative}#nluC0 .sh b{font-size:17px;font-weight:600}#nluC0 .sh small{display:block;color:#8A7A72;font-size:13px;margin:2px 0 8px;padding-right:34px}",
    "#nluC0.sola{position:fixed;z-index:99990;max-width:680px;margin:0 auto;box-shadow:0 0 0 100vmax rgba(42,33,28,.35);padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}#nluC0 .all.cl{background:#fff;color:#3A2A22;border:1px solid #D9CEC7;margin-bottom:0}",
    "#nluC0 .pr{height:8px;border-radius:9px;background:#F3E9EC}#nluC0 .pr i{display:block;height:8px;border-radius:9px;background:#C98AA3}",
    "#nluC0 .x{position:absolute;right:12px;top:12px;width:32px;height:32px;border-radius:50%;border:1px solid #EFE4E0;background:#fff;font-size:15px;cursor:pointer;color:#5A4334}",
    "#nluC0 .sl{flex:1;overflow:auto;padding:10px 14px}#nluC0 .vac{color:#8A7A72}",
    "#nluC0 .gr{display:flex;width:100%;justify-content:space-between;align-items:center;padding:13px 14px;margin-bottom:8px;border:1px solid #EFE4E0;border-radius:14px;background:#fff;font:inherit;font-size:15px;cursor:pointer;color:#2A211C}#nluC0 .gr span{color:#8A4F65;font-size:13.5px}",
    "#nluC0 .tb{display:flex;gap:8px;padding:10px 14px 0}#nluC0 .tb button{border:1px solid #E6D8D3;background:#fff;border-radius:10px;padding:8px 10px;font:inherit;font-size:13.5px;cursor:pointer;color:#2A211C;white-space:nowrap}#nluC0 .tb input{flex:1;min-width:0;border:1px solid #E6D8D3;border-radius:10px;padding:8px 10px;font:inherit;font-size:16px}",
    "#nluC0 .row{display:flex;align-items:center;gap:10px;border:1px solid #EFE4E0;border-radius:12px;padding:9px 10px;background:#fff;margin-bottom:7px}#nluC0 .row.ok{background:#F7FBF7;border-color:#D9EAD9}",
    "#nluC0 .row .n{flex:1;min-width:0;font-size:14px}#nluC0 .row .n small{display:block;color:#8A7A72;font-size:12px;margin-top:1px}#nluC0 .dif{font-style:normal;color:#8A4F65;background:#FBEEF3;border-radius:6px;padding:0 5px}",
    "#nluC0 .q{display:flex;align-items:center;gap:5px;flex:none}#nluC0 .q button{width:34px;height:34px;border-radius:10px;border:1px solid #E6D8D3;background:#fff;font-size:18px;cursor:pointer;color:#2A211C}#nluC0 .q input{width:44px;height:34px;text-align:center;border:1px solid #E6D8D3;border-radius:10px;font:inherit;font-size:16px;font-weight:600}",
    "#nluC0 .all{margin:8px 14px 14px;padding:13px;border-radius:12px;border:0;background:#54433D;color:#fff;font:inherit;font-size:15px;cursor:pointer}"
  ].join("\n"); document.head.appendChild(s); })();
  /* el martes 1/12 Luci avisa que arranca el día cero */
  var LUC0 = 0;
  function luciDia0(){
    if (!sb() || !(LOADED || ST().loaded) || Date.now() - LUC0 < 10 * 60e3) return; LUC0 = Date.now();
    var d = new Date(); if (!c0Pend()){ LUC0 = 0; return; } if (d.getHours() * 60 + d.getMinutes() < 510){ LUC0 = 0; return; }
    var id = "luci-dia0-" + C0F; c0Copia().then(null, function(){});
    sb().from("registros").select("id").eq("tabla", "chat").eq("id", id).then(function(r){
      if (r.error || (r.data && r.data.length)) return; var now = Date.now();
      sb().from("registros").upsert({ tabla: "chat", id: id, data: { id: id, adj: [], por: "luci", reac: {}, canal: "luci", texto: "@Pau @Euge Hoy contamos todo el stock y arrancamos de cero 📦\nCuenten por grupos desde el celu, las dos a la vez si quieren. Se guarda solo y pueden pausar.\nLo que ya está separado para un pedido no se cuenta. Si venden algo mientras cuentan, sepárenlo y réstenlo de lo contado.\nCuando terminen, tocan «Terminar el conteo».", creado: now, borrado: false, cambiado: now, acc: { tipo: "conteo" } }, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(w){ if (!w.error){ luciPush("Hoy contamos todo el stock 📦", id); lcLeer(); } });
    });
  }
  setInterval(function(){ try { luciDia0(); } catch(e){} }, 60000);
  window.__nvC0 = { abrir: c0Abrir, grupos: c0Grupos };
  /* día cero cargando las cantidades directo en Stock: botón para decir "terminamos, arrancamos desde hoy" */
  function c0Manual(){
    if (!window.confirm("¿Terminaron de cargar el stock?\nDesde hoy el tablero toma estas cantidades como el stock oficial y empieza a descontar las ventas solo.")) return;
    c0Cierre({ contados: c0Items().length, modo: "stock" }).then(function(){
      var o = document.getElementById("nvC0Ban"); if (o) o.remove();
      toast("Listo ✓ Desde hoy el stock es el oficial");
      luci("Listo ✓ Cerraron el conteo desde Stock. Desde hoy este es el stock oficial 💪\nYa no hace falta descontar las ventas a mano: lo hago yo.").then(function(){ try { return skSepCard(); } catch(e){} });
    }, function(){ toast("No se guardó, revisá la conexión"); });
  }
  function c0Banner(){
    try {
      var S = N().S, o = document.getElementById("nvC0Ban");
      if (!S || S.tab !== "stock" || !c0Pend()){ if (sb()) stkDia0(); if (o) o.remove(); return; }
      if (sb()) stkDia0();
      var L = document.getElementById("list"); if (!L || o || !S.loaded) return;
      var d = document.createElement("div"); d.id = "nvC0Ban";
      d.style.cssText = "display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#F4EEE8;border:1px solid #E8DCD1;border-radius:14px;padding:12px 14px;margin:0 0 12px;color:#3A2419";
      d.innerHTML = '<div style="flex:1;min-width:200px"><b style="font-size:14.5px">📦 Hoy contamos todo el stock</b><div style="font-size:13px;color:#7A6A60;margin-top:2px;line-height:1.4">Cuenten solo lo libre: lo separado para pedidos no va. Las cantidades de abajo cambian recién al terminar.</div></div>' +
        '<button type="button" style="border:0;border-radius:99px;background:#3A2419;color:#fff;font:inherit;font-size:14px;font-weight:600;padding:11px 18px;cursor:pointer">Contar ahora</button><button type="button" style="border:0;background:none;color:#6A5A50;font:inherit;font-size:13.5px;text-decoration:underline;padding:10px 4px;cursor:pointer">Ya lo cargué acá abajo</button>';
      d.querySelectorAll("button")[0].onclick = c0Abrir; d.querySelectorAll("button")[1].onclick = c0Manual; L.insertBefore(d, L.firstChild);
    } catch(e){}
  }
  setInterval(c0Banner, 700);
  /* no traer más clientes solos desde Airtable (creaba duplicados) */
  function sinSyncAT(){ try { if (window.__nv && window.__nv.S) window.__nv.S.mcSynced = true; } catch(e){} }
  sinSyncAT(); setInterval(sinSyncAT, 1000);
  /* ---------- Luci lee fotos: capturas de pagos de Facebook (USD) y preguntas con foto ---------- */
  function fotoA64(file){
    return new Promise(function(res, rej){
      var fr = new FileReader(); fr.onerror = rej;
      fr.onload = function(){ var im = new Image(); im.onerror = rej; im.onload = function(){
        var M = 1600, w = im.width, h = im.height, k = Math.min(1, M / Math.max(w, h)), c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", 0.85).split(",")[1]);
      }; im.src = fr.result; };
      fr.readAsDataURL(file);
    });
  }
  function usdCargados(){ return sb().from("registros").select("data,borrado").eq("tabla", "fin_usd").limit(2000).then(function(r){ return (r.data || []).filter(function(x){ return !x.borrado && x.data; }).map(function(x){ return x.data; }); }); }
  function dDias(a, b){ return Math.abs((Date.parse(a) - Date.parse(b)) / 864e5); }
  function archA64(file){ return new Promise(function(res, rej){ var fr = new FileReader(); fr.onerror = rej; fr.onload = function(){ res(String(fr.result || "").split(",").pop()); }; fr.readAsDataURL(file); }); }
  function docDatos(P){ P = P || {}; return [P.contacto, P.tel && "Tel " + P.tel, P.mail, P.cuit && "CUIT " + P.cuit, [P.direccion, P.ciudad].filter(Boolean).join(", "), P.web, P.alias && "Alias " + P.alias].filter(Boolean); }
  function docLinea(x){ return x.cant + " " + x.producto + (x.detalle ? " (" + x.detalle + ")" : "") + (+x.precio ? " a " + plata(x.precio) : ""); }
  function luDoc(txt, file){
    var run = window.google && google.script && google.script.run; if (!run){ luci("Ahora no puedo leer eso 🙈 Probá en un rato."); return; }
    LC.docEspera = 0;
    if (file) lcEnviar("📎 " + (txt || file.name || "Te mandé un archivo"), soy() || "euge");
    LC.tip = true; lcPintar();
    var esPdf = file && (/pdf/i.test(file.type || "") || /\.pdf$/i.test(file.name || ""));
    var pr = !file ? Promise.resolve(null) : esPdf ? archA64(file).then(function(b){ return { mime: "application/pdf", data: b }; }) : fotoA64(file).then(function(b){ return { mime: "image/jpeg", data: b }; });
    pr.then(function(img){
      var q = "Sos la asistente de compras de Nervo Design (iluminación y deco, Córdoba). Nervo Design es el CLIENTE: los datos de Nervo Design, María Eugenia Abdon o Paula Abdon NO son del proveedor. " +
        "Leé " + (img ? "el archivo (remito, presupuesto, factura o datos de contacto)" + (txt ? " y el mensaje" : "") : "el mensaje") + " y devolvé SOLO un JSON, sin texto extra: " +
        '{"proveedor":{"nombre":"","contacto":"","tel":"","mail":"","cuit":"","direccion":"","ciudad":"","web":"","alias":"","pago":""},"items":[{"cant":0,"producto":"","detalle":"","precio":0}],"total":0,"fecha":"AAAA-MM-DD","nro":"","nota":""}. ' +
        "Reglas: no inventes nada; lo que no aparece va vacío o 0. nombre = el nombre comercial del proveedor. precio = precio unitario en pesos, número sin puntos. total = total a pagar del pedido. Ignorá renglones vacíos o en $0. Si solo hay datos del proveedor, items va []. nro = número de remito o presupuesto solo si aparece como tal (ej: R-01731, N° 245); nunca uses la fecha. nota = condición importante en pocas palabras (ej: se confirma con la seña)." +
        (LSAB.l.length ? "\nCosas que ya sabemos (si un producto tiene otro nombre en Nervo, usá el de Nervo en producto y poné el del proveedor en detalle): " + LSAB.l.slice(-40).join(" | ") : "") +
        (txt ? "\n\nMENSAJE: " + String(txt).slice(0, 3500) : "");
      run.withSuccessHandler(function(r){
        LC.tip = false; lcPintar();
        var m = String(r && r.t || "").match(/\{[\s\S]*\}/), J = null; try { J = JSON.parse(m ? m[0] : "null"); } catch(e){ J = null; }
        if (!J || !J.proveedor || !String(J.proveedor.nombre || "").trim()){ luci("No pude leer bien de qué proveedor es 🙈 ¿Me lo mandás de nuevo o me escribís el nombre?"); return; }
        var P = J.proveedor, nm = String(P.nombre).trim(), ex = provs().find(function(p){ return nrm(p.proveedor) === nrm(nm); }) || provPor(nm.split(/\s+/)[0]);
        var its = (J.items || []).filter(function(x){ return x && String(x.producto || "").trim() && (+x.cant || 0) > 0; }).map(function(x){ return { cant: +x.cant, producto: String(x.producto).trim(), detalle: String(x.detalle || "").trim(), precio: Math.round(+x.precio || 0) }; });
        var tot = Math.round(+J.total || 0) || its.reduce(function(a, x){ return a + x.cant * x.precio; }, 0), fe = /^\d{4}-\d{2}-\d{2}$/.test(J.fecha || "") ? J.fecha : hoyISO(), nro = String(J.nro || "").trim();
        var dup = ex && its.length && pedidosDe(ex).some(function(d){ return !d.borrado && ((nro && d.orden === nro) || (+d.total === tot && d.fecha === fe)); });
        var dd = docDatos(P);
        luci((ex ? "Proveedor: " + ex.proveedor + " (ya lo tengo ✓)" : "Proveedor nuevo: " + nm) + (dd.length ? "\n" + dd.join(" · ") : "") +
          (its.length ? "\n\nPedido" + (nro ? " " + nro : "") + " del " + fcorta(fe) + ":\n" + its.map(function(x){ return "• " + docLinea(x); }).join("\n") + (tot ? "\nTotal a pagar: " + plata(tot) : "") : "") +
          (J.nota ? "\n📝 " + J.nota : "") + (dup ? "\n\n⚠️ Ese pedido parece que ya está cargado." : "") + "\n\n¿Lo cargo así?",
          { tipo: "cmd", cmd: "docprov", b: { p: P, ex: ex ? ex.id : "", items: its, total: tot, nro: nro, nota: String(J.nota || ""), fecha: fe } });
      }).withFailureHandler(function(e){ LC.tip = false; lcPintar(); var s2 = String(e && e.message || e); luci(/429|quota/i.test(s2) ? "Hoy ya usé todas mis consultas de IA 🙈 Mañana vuelvo a poder." : "No pude leerlo 🙈 Probá de nuevo."); })
        .luciIA(q, "{}", [], img);
    }, function(){ LC.tip = false; lcPintar(); luci("No pude abrir ese archivo 🙈"); });
  }
  function luFoto(file, txt){
    var esPdf0 = /pdf/i.test(file.type || "") || /\.pdf$/i.test(file.name || "");
    if (esPdf0 || /proveedor|pedido|remito|presupuesto|factura|cotizaci/i.test(txt || "") || (LC.docEspera && Date.now() - LC.docEspera < 10 * 60e3 && !/facebook|meta|publicidad|usd|d[oó]lar/i.test(txt || ""))) return luDoc(txt, file);
    var run = window.google && google.script && google.script.run; if (!run){ luci("Ahora no puedo ver fotos 🙈 Probá en un rato."); return; }
    lcEnviar("📷 " + (txt || "Te mandé una captura"), soy() || "euge");
    LC.tip = true; lcPintar();
    fotoA64(file).then(function(b64){
      var fb = !txt || /facebook|meta|publicidad|usd|d[oó]lar/i.test(txt);
      var q = fb ? "Mirá esta captura de movimientos de una billetera o banco. Devolvé SOLO un JSON (sin texto extra) con los pagos a Facebook o Meta (publicidad), así: [{\"fecha\":\"YYYY-MM-DD\",\"usd\":156.45,\"estado\":\"hecho o en proceso\"}]. Usá el monto en USD/USDs/USDc, nunca el de ARS. Si no dice el año, es " + new Date().getFullYear() + ". Si no hay pagos de Facebook devolvé []." : String(txt);
      run.withSuccessHandler(function(r){
        LC.tip = false; lcPintar();
        var t = String(r && r.t || "");
        if (!fb){ luci(t.replace(/\*\*(.+?)\*\*/g, "$1") || "No pude leer la foto 🙈"); return; }
        var m = t.match(/\[[\s\S]*\]/), L = []; try { L = JSON.parse(m ? m[0] : "[]"); } catch(e){ L = null; }
        if (!L){ luci("No pude leer bien la captura 🙈 ¿Me mandás otra más nítida?"); return; }
        L = L.filter(function(x){ return x && x.fecha && +x.usd > 0; });
        if (!L.length){ luci("En esa captura no vi pagos de Facebook 🤔"); return; }
        usdCargados().then(function(C){
          var usados = {}, falta = [], ya = [];
          L.forEach(function(x){
            var hit = C.filter(function(c, i){ return !usados[c.id] && Math.abs((+c.monto || 0) - (+x.usd)) < 0.02 && dDias(c.fecha, x.fecha) <= 3; })[0];
            if (hit){ usados[hit.id] = 1; ya.push(x); } else falta.push(x);
          });
          var lin = function(x){ return "• " + fcorta(x.fecha) + " · " + String((+x.usd).toFixed(2)).replace(".", ",") + " USD" + (/proceso/i.test(x.estado || "") ? " (en proceso)" : ""); };
          if (!falta.length){ luci("Revisé la captura: los " + L.length + " pagos de Facebook ya están cargados en Dólares publicidad ✓"); return; }
          luci("Revisé la captura 👀\n" + (ya.length ? "Ya estaban cargados " + ya.length + ".\n" : "") + "Faltan cargar:\n" + falta.map(lin).join("\n") + "\n¿Los dejo para aprobar en 🇺🇸 Movimientos USD (pago tuyo de publicidad, plata a recuperar)?", { tipo: "cmd", cmd: "usdfb", b: { items: falta } });
        });
      }).withFailureHandler(function(e){ LC.tip = false; lcPintar(); var s = String(e && e.message || e); luci(/429|quota/i.test(s) ? "Hoy ya usé todas mis consultas de IA 🙈 Mañana vuelvo a poder." : "No pude leer la foto 🙈 Probá de nuevo."); })
        .luciIA(q, fb ? "{}" : luContexto(), [], { mime: "image/jpeg", data: b64 });
    }, function(){ LC.tip = false; lcPintar(); luci("No pude abrir esa imagen 🙈"); });
  }
  function luFotoMontar(){
    var P = LC.pane; if (!P || P.querySelector(".cam")) return;
    var f = P.querySelector("form"), ta = P.querySelector("textarea"); if (!f) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "cam"; b.title = "Mandar foto o PDF (remitos, pedidos, datos de proveedores)"; b.textContent = "📎";
    var inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*,application/pdf"; inp.style.display = "none";
    b.onclick = function(){ inp.click(); };
    inp.onchange = function(){ var fl = inp.files && inp.files[0]; if (!fl) return; var t = ta.value.trim(); ta.value = ""; inp.value = ""; luFoto(fl, t); };
    f.insertBefore(inp, f.firstChild); f.insertBefore(b, f.firstChild);
  }
  setInterval(function(){ try { luFotoMontar(); } catch(e){} }, 800);
  (function(){ var s = document.createElement("style"); s.textContent = "#nluPane form .cam{background:#FBF6F8!important;color:#8A4F65!important;border:1px solid #EAD6DE!important;padding:0 12px!important;font-size:18px!important}"; document.head.appendChild(s); })();
  /* ---------- Movimientos en el celu: cada movimiento como tarjeta (sin tabla ancha) ---------- */
  (function(){
    var P = "html:not(#a):not(#b):not(#c) body ";
    var R = [
      ".nvmov-tb{overflow-x:visible!important;min-width:0!important;max-width:100%!important}",
      ".nvmov-blqb,.nvmov-dia{min-width:0!important;max-width:100%!important}",
      ".nvmov-th{display:none!important}",
      ".nvmov-tb>.nvmov-it{min-width:0!important;width:auto!important;max-width:100%!important}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:10px!important;padding:12px 12px 6px!important;width:auto!important;min-width:0!important;max-width:100%!important;box-sizing:border-box;align-items:end}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c{width:auto!important;min-width:0!important;max-width:none!important;border:0!important;padding:0!important;height:auto!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-end;order:3}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(1){order:0;flex-direction:row!important;align-items:center!important}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(10){order:1;flex-direction:row!important;align-items:center!important;justify-content:flex-end!important}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(2){order:2;grid-column:1/-1}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(7){grid-column:1/-1}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(9){order:9;grid-column:1/-1}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(9):empty{display:none!important}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(n+2):nth-child(-n+8)::before{display:block;font-size:11px;font-weight:600;color:#9A8A82;text-transform:uppercase;letter-spacing:.06em;margin:0 0 4px 2px}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(2)::before{content:'Concepto'}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(3)::before{content:'Fecha'}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(4)::before{content:'Categoría'}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(5)::before{content:'Total'}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(6)::before{content:'Cuenta'}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(7)::before{content:'Notas'}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr>.nvmov-c:nth-child(8)::before{content:'Se carga a'}",
      ".nvmov-tb>.nvmov-it>.nvmov-tr .nvmov-in{width:100%!important;min-width:0!important;box-sizing:border-box;font-size:16px!important;border:1px solid #EAE2DC!important;border-radius:10px!important;padding:8px 10px!important;background:#fff!important;height:auto!important;text-align:left!important}",
      ".nvmov-tb>.nvmov-it>.nvmov-sub{width:auto!important;max-width:100%!important;min-width:0!important;box-sizing:border-box;padding:4px 12px 12px!important}",
      ".nvmov-tb>.nvmov-it>.nvmov-sub *{white-space:normal!important;overflow-wrap:anywhere;text-overflow:clip!important;max-width:100%}"
    ];
    var s = document.createElement("style"); s.textContent = "@media (max-width:760px){" + R.map(function(r){ return r.replace(/(^|,)\s*\.nvmov/g, function(m, a){ return a + P + ".nvmov"; }); }).join("\n") + "}"; document.head.appendChild(s);
    function arreglar(){
      if (window.innerWidth >= 760) return;
      var L = document.querySelectorAll(".nvmov-tb>.nvmov-it>.nvmov-tr");
      for (var i = 0; i < L.length; i++){ var st = L[i].getAttribute("style") || ""; if (st.indexOf("minmax(0px, 1fr)") < 0 && st.indexOf("minmax(0,1fr)") < 0) L[i].style.setProperty("grid-template-columns", "minmax(0,1fr) minmax(0,1fr)", "important"); }
    }
    try { new MutationObserver(function(){ arreglar(); }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["style"] }); } catch(e){}
    setInterval(arreglar, 700);
  })();
  /* ---------- Movimientos USD: todo lo de dólares pasa primero por aprobación ---------- */
  var UP = { L: [], at: 0, abierto: false, vista: "pend" };
  function usdPendLeer(){ if (!sb()) return Promise.resolve(); return sb().from("registros").select("data,borrado").eq("tabla", "usd_pend").limit(1000).then(function(r){ if (r.error) return; UP.L = (r.data || []).filter(function(x){ return !x.borrado && x.data; }).map(function(x){ return x.data; }).sort(function(a, b){ return String(b.fecha).localeCompare(String(a.fecha)) || (+b.creado || 0) - (+a.creado || 0); }); UP.at = Date.now(); usdPintar(); }, function(){}); }
  function usdPendNuevo(o){
    var now = Date.now(), id = o.id || ("up" + now + Math.random().toString(36).slice(2, 5));
    var d = { id: id, fecha: o.fecha || hoyISO(), concepto: o.concepto || "", monto: +o.monto || 0, notas: o.notas || "", origen: o.origen || "", por: o.por || soy() || "", creado: now, estado: "pendiente" };
    return sb().from("registros").upsert({ tabla: "usd_pend", id: id, data: d, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(r){ if (!r.error){ UP.at = 0; } return !r.error; });
  }
  function usdGuardar(d){ return sb().from("registros").upsert({ tabla: "usd_pend", id: d.id, data: d, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }); }
  function usdAprobar(d){
    var now = Date.now(), id = "usd" + now, m = +d.monto || 0;
    var f = { id: id, at: "", por: d.por || soy() || "euge", fecha: d.fecha || hoyISO(), monto: String(m), notas: d.notas || "", creado: String(now), inicial: "", cambiado: String(now), concepto: String(d.concepto || (m < 0 ? "COMPRA " + (-m) + " USD PARA RECUPERAR PUBLICIDAD" : "PAGO " + m + " USD PUBLICIDAD")).toUpperCase() };
    return sb().from("registros").upsert({ tabla: "fin_usd", id: id, data: f, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){
      if (r.error){ toast("No se pudo aprobar"); return; }
      d.estado = "aprobado"; d.aprobado_por = soy(); d.aprobado_at = now; d.fin_id = id; return usdGuardar(d).then(function(){ toast("Aprobado ✓ pasó a Dólares publicidad"); usdPintar(); });
    });
  }
  function usdMonto(n){ n = +n || 0; return (n < 0 ? "−" : "+") + " US$ " + Math.abs(n).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function usdPintar(){
    var S = document.getElementById("nvUsdBlq"); if (!S) return;
    var pend = UP.L.filter(function(d){ return d.estado === "pendiente"; }), L = UP.vista === "pend" ? pend : UP.vista === "apr" ? UP.L.filter(function(d){ return d.estado === "aprobado"; }) : UP.L.filter(function(d){ return d.estado === "descartado"; });
    S.classList.toggle("cerr", !UP.abierto);
    S.querySelector(".nvmov-blqh em").textContent = pend.length ? pend.length + " para revisar" : "al día";
    S.querySelector(".nvmov-blqh em").className = pend.length ? "pen" : "ok";
    var B = S.querySelector(".nvusd-b"); if (!UP.abierto){ B.innerHTML = ""; return; }
    var ae = document.activeElement; if (ae && B.contains(ae) && /INPUT/.test(ae.tagName)) return;
    B.innerHTML = '<div class="nvusd-tabs">' + [["pend", "Pendientes " + pend.length], ["apr", "Aprobados"], ["des", "Descartados"]].map(function(t){ return '<button data-uv="' + t[0] + '"' + (UP.vista === t[0] ? ' class="on"' : "") + '>' + t[1] + '</button>'; }).join("") + '</div>' +
      '<div class="nvusd-tb"><div class="nvusd-tr nvusd-th"><span></span><span>Concepto</span><span>Fecha</span><span>Pagado (+) / Recuperado (−) USD</span><span>Notas</span><span></span></div>' +
      (L.length ? L.map(function(d){
        var ed = d.estado === "pendiente";
        return '<div class="nvusd-tr" data-id="' + esc(d.id) + '"><span class="c0">' + (ed ? '<button class="ok" data-ua="ok">✓ Aprobar</button>' : '<i class="est">' + (d.estado === "aprobado" ? "✓ Aprobado" : "Descartado") + '</i>') + '</span>' +
          '<span class="c1"><input data-uf="concepto" value="' + esc(d.concepto) + '" placeholder="Concepto"' + (ed ? "" : " disabled") + '></span>' +
          '<span class="c2"><input type="date" data-uf="fecha" value="' + esc(d.fecha) + '"' + (ed ? "" : " disabled") + '></span>' +
          '<span class="c3"><input data-uf="monto" inputmode="decimal" class="' + ((+d.monto || 0) < 0 ? "neg" : "pos") + '" value="' + String(+d.monto || 0).replace(".", ",") + '"' + (ed ? "" : " disabled") + '></span>' +
          '<span class="c4"><input data-uf="notas" value="' + esc(d.notas) + '" placeholder="Notas"' + (ed ? "" : " disabled") + '></span>' +
          '<span class="c5">' + (ed ? '<button class="x" data-ua="no" title="Descartar">✕</button>' : "") + '</span>' +
          (d.origen ? '<small class="or">' + esc(d.origen) + '</small>' : "") + '</div>';
      }).join("") : '<p class="vac">' + (UP.vista === "pend" ? "No hay movimientos en dólares para revisar ✓" : "Nada por acá.") + '</p>') + '</div>';
  }
  /* compra de USD: un solo paso carga los pesos que salen (Movimientos, para revisar) y los dólares a favor de Nervo (Movimientos USD, aprobado) */
  function ucNum(v){ v = String(v || "").replace(/[^\d.,]/g, ""); if (/,/.test(v)) v = v.replace(/\./g, "").replace(",", "."); else if (/\.\d{3}(\.|$)/.test(v)) v = v.replace(/\./g, ""); return Number(v) || 0; }
  function usdCompraAbrir(){
    var vj = document.getElementById("nvUsdC"); if (vj) vj.remove();
    var yo = soy() === "pau" ? "pau" : "euge", ov = document.createElement("div"); ov.id = "nvUsdC";
    ov.innerHTML = '<div class="bx"><div class="hd"><b>💵 Compra de USD</b><button type="button" data-uc="no" class="x">✕</button></div>' +
      '<label>Dólares que compraste<input id="ucU" inputmode="decimal" placeholder="Ej: 200"></label>' +
      '<label>Pesos que salieron<input id="ucP" inputmode="numeric" placeholder="Ej: 327.000"></label>' +
      '<div class="g2"><label>Fecha<input id="ucF" type="date" value="' + hoyISO() + '"></label>' +
      '<label>Salieron de la cuenta de<select id="ucQ"><option value="euge"' + (yo === "euge" ? " selected" : "") + '>Euge</option><option value="pau"' + (yo === "pau" ? " selected" : "") + '>Pau</option></select></label></div>' +
      '<div class="pv" id="ucV"></div><div class="bt"><button type="button" data-uc="no">Cancelar</button><button type="button" data-uc="ok" class="pri">Cargar</button></div></div>';
    document.body.appendChild(ov);
    function pv(){ var u = ucNum(document.getElementById("ucU").value), p = ucNum(document.getElementById("ucP").value), el = document.getElementById("ucV");
      el.innerHTML = u && p ? 'Se va a cargar:<br>• <b>Movimientos</b>: −' + plata(p) + ' · Compra USD ' + u + ' <span>(queda para revisar)</span><br>• <b>Movimientos USD</b>: −' + u + ' USD, se descuentan de lo que hay para recuperar <span>(ya aprobado)</span><br><span>Cotización: ' + plata(Math.round(p / u)) + ' por dólar</span>' : '<span>Completá dólares y pesos.</span>'; }
    ov.addEventListener("input", pv); pv();
    ov.addEventListener("click", function(e){
      if (e.target === ov){ ov.remove(); return; }
      var b = e.target.closest("[data-uc]"); if (!b) return;
      if (b.dataset.uc === "no"){ ov.remove(); return; }
      var u = ucNum(document.getElementById("ucU").value), p = ucNum(document.getElementById("ucP").value), f = document.getElementById("ucF").value || hoyISO(), q = document.getElementById("ucQ").value;
      if (!u){ toast("Poné cuántos dólares compraste"); return; } if (!p){ toast("Poné cuántos pesos salieron"); return; }
      b.disabled = true; b.textContent = "Cargando…";
      var cot = Math.round(p / u), now = Date.now();
      sb().from("movimientos").insert({ msg_id: "usdc:" + now, msg_at: new Date().toISOString(), autor: soy() || q, texto: "Compra USD " + u + " · " + plata(p), adj: [], tipo: "otro", signo: "egreso", monto: p, fecha: f, por: q, cuenta: q,
        contraparte: "COMPRA USD " + u, concepto: "Cotización " + plata(cot) + " por dólar", cat: "6.1 MKT - PUBLICIDAD DIGITAL", falta: [], estado: "pendiente" }).select().then(function(r){
        if (r.error || !r.data || !r.data[0]){ b.disabled = false; b.textContent = "Cargar"; toast("No se pudo cargar: " + (r.error && r.error.message || "")); return; }
        var d = { id: "usdm-" + r.data[0].id, fecha: f, concepto: "COMPRA " + u + " USD PARA RECUPERAR PUBLICIDAD", monto: -u, notas: plata(p) + " (" + plata(cot) + " por dólar)", origen: "Botón Compra de USD", por: soy() || q, creado: now, estado: "pendiente" };
        return Promise.resolve(usdAprobar(d)).then(function(){ ov.remove(); UP.at = 0; usdPendLeer(); toast("Listo ✓ Cargué los pesos en Movimientos y descontó " + u + " USD de lo que hay para recuperar"); });
      }, function(e){ b.disabled = false; b.textContent = "Cargar"; toast("No se pudo cargar"); });
    });
    setTimeout(function(){ var i = document.getElementById("ucU"); if (i) i.focus(); }, 30);
  }
  function usdMontar(){
    var P = document.querySelector("section.nvmovp"); if (!P){ return; }
    var S = document.getElementById("nvUsdBlq");
    if (!S || !P.contains(S)){
      S = document.createElement("section"); S.id = "nvUsdBlq"; S.className = "nvmov-blq cerr";
      S.innerHTML = '<button class="nvmov-blqh" type="button"><i class="nvmov-chev">›</i><b>🇺🇸 Movimientos USD</b><em class="ok">al día</em><small>Pagos de publicidad con dólares de Euge (+) y compras para recuperar (−) · al aprobar pasan a Dólares publicidad · Euge</small></button><div class="nvusd-b"></div>';
      P.insertBefore(S, P.querySelector("#nvInfoBlq")); /* ventas, pesos, dólares, información */
      S.querySelector(".nvmov-blqh").onclick = function(){ UP.abierto = !UP.abierto; usdPintar(); };
      S.addEventListener("click", function(e){
        if (e.target.closest(".nvusd-cb")){ usdCompraAbrir(); return; }
        var v = e.target.closest("[data-uv]"); if (v){ UP.vista = v.dataset.uv; usdPintar(); return; }
        var a = e.target.closest("[data-ua]"); if (!a) return; var row = a.closest("[data-id]"), d = UP.L.filter(function(x){ return x.id === row.dataset.id; })[0]; if (!d) return;
        if (a.dataset.ua === "ok"){ if (!(+d.monto)) { toast("Falta el monto en USD"); return; } a.disabled = true; usdAprobar(d); }
        if (a.dataset.ua === "no"){ d.estado = "descartado"; usdGuardar(d).then(usdPintar); }
      });
      S.addEventListener("change", function(e){
        var f = e.target.dataset && e.target.dataset.uf; if (!f) return; var row = e.target.closest("[data-id]"), d = UP.L.filter(function(x){ return x.id === row.dataset.id; })[0]; if (!d) return;
        var v = e.target.value; if (f === "monto"){ v = Number(String(v).replace(/\s/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".")) || 0; e.target.className = v < 0 ? "neg" : "pos"; }
        d[f] = v; usdGuardar(d);
      });
      usdPintar();
    }
    if (Date.now() - UP.at > 20000) usdPendLeer();
  }
  setInterval(function(){ try { usdMontar(); } catch(e){} }, 800);
  (function(){ var s = document.createElement("style"); s.textContent = [
    "#nvUsdBlq .nvmov-blqh em.ok{background:#E2EBDB;color:#3F5E31;font-style:normal}",
    "#nvUsdBlq.cerr .nvusd-b{display:none}",
    "#nvUsdBlq .nvusd-cbar{padding:0 14px 10px}.nvusd-cb{border:1px solid #E6DCD5;background:#fff;border-radius:10px;padding:8px 14px;font:inherit;font-size:13.5px;font-weight:600;color:#5A4334;cursor:pointer}.nvusd-cb:hover{background:#FBF8F5}",
    "#nvUsdC{position:fixed;inset:0;background:rgba(40,28,20,.35);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px}",
    "#nvUsdC .bx{background:#fff;border-radius:16px;width:100%;max-width:420px;padding:18px 20px;box-shadow:0 20px 60px rgba(0,0,0,.2);font-family:inherit;color:#2A211C}",
    "#nvUsdC .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}#nvUsdC .hd b{font-size:17px}#nvUsdC .x{border:0;background:none;font-size:16px;color:#9A8A82;cursor:pointer}",
    "#nvUsdC label{display:block;font-size:12.5px;color:#7A6D64;margin-bottom:10px}#nvUsdC input,#nvUsdC select{display:block;width:100%;box-sizing:border-box;margin-top:4px;border:1px solid #E6DCD5;border-radius:10px;padding:9px 10px;font:inherit;font-size:15px;color:#2A211C;background:#fff}",
    "#nvUsdC .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    "#nvUsdC .pv{background:#FBF8F5;border:1px solid #F0E8E2;border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.6;margin:4px 0 12px}#nvUsdC .pv span{color:#9A8A82}",
    "#nvUsdC .bt{display:flex;gap:8px;justify-content:flex-end}#nvUsdC .bt button{border:1px solid #E6DCD5;background:#fff;border-radius:10px;padding:9px 16px;font:inherit;font-size:14px;cursor:pointer;color:#5A4334}#nvUsdC .bt .pri{background:#5A4334;border-color:#5A4334;color:#fff;font-weight:600}",
    "#nvUsdBlq .nvusd-b{padding:6px 14px 14px}",
    ".nvusd-tabs{display:flex;gap:6px;margin:4px 0 10px}.nvusd-tabs button{border:1px solid #EAE2DC;background:#fff;border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer;color:#5A4334}.nvusd-tabs button.on{background:#F3E4EA;border-color:#EAD6DE;color:#8A4F65;font-weight:600}",
    ".nvusd-tb{border:1px solid #EFE7E1;border-radius:12px;overflow:hidden;background:#fff}",
    ".nvusd-tr{display:grid;grid-template-columns:108px minmax(160px,2fr) 140px 170px minmax(120px,1.4fr) 40px;gap:8px;align-items:center;padding:8px 10px;border-top:1px solid #F3EDE8;position:relative}",
    ".nvusd-th{border-top:0;background:#FAF7F4;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#9A8A82}",
    ".nvusd-tr input{width:100%;box-sizing:border-box;border:1px solid transparent;border-radius:8px;padding:7px 8px;font:inherit;font-size:14px;background:transparent;color:#2A211C}.nvusd-tr input:not([disabled]):hover,.nvusd-tr input:focus{border-color:#EAE2DC;background:#fff;outline:none}",
    ".nvusd-tr input.pos{color:#9A4A68;font-weight:600;text-align:right}.nvusd-tr input.neg{color:#3F7A55;font-weight:600;text-align:right}",
    ".nvusd-tr .ok{border:1px solid #CFE6D7;background:#E8F3EC;color:#3F7A55;border-radius:9px;padding:6px 10px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}",
    ".nvusd-tr .x{border:0;background:none;color:#B5A79F;font-size:15px;cursor:pointer}.nvusd-tr .est{font-style:normal;font-size:12px;color:#8A7A72}",
    ".nvusd-tr .or{grid-column:2/-1;font-size:11.5px;color:#A0938B;margin-top:-4px;padding-left:8px}",
    ".nvusd-b .vac{color:#8A7A72;font-size:14px;padding:12px}",
    "@media (max-width:760px){.nvusd-th{display:none}.nvusd-tr{grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding:12px}.nvusd-tr .c0{order:0}.nvusd-tr .c5{order:1;text-align:right}.nvusd-tr .c1{order:2;grid-column:1/-1}.nvusd-tr .c2{order:3}.nvusd-tr .c3{order:4}.nvusd-tr .c4{order:5;grid-column:1/-1}.nvusd-tr .or{order:6;grid-column:1/-1;padding:0}.nvusd-tr input{border-color:#EAE2DC;background:#fff;font-size:16px}.nvusd-tr input.pos,.nvusd-tr input.neg{text-align:left}}"
  ].join("\n"); document.head.appendChild(s); })();
  window.__nvUsd = { leer: usdPendLeer, nuevo: usdPendNuevo };
  /* ---------- Stock automático (se activa solo después de cerrar el día cero) ---------- */
  var ST0 = { f: null, ts: 0, at: 0 };
  function stkDia0(){
    if ((ST0.f && !c0Pend()) || !sb() || Date.now() - ST0.at < 5 * 60e3) return Promise.resolve(ST0.f); ST0.at = Date.now();
    return sb().from("registros").select("id,data").eq("tabla", "luci_conteo").like("id", "dia0-%").then(function(r){
      var L = (r.data || []).map(function(x){ return x.data; }).filter(function(d){ return d && d.cerrado && d.fecha; }).sort(function(a, b){ return String(a.fecha).localeCompare(String(b.fecha)); });
      if (L.length){ var U = L[L.length - 1], ant = ST0.f; ST0.f = U.fecha; ST0.ts = +U.at || Date.parse(U.fecha + "T00:00:00"); ST0.t1 = Date.parse(L[0].fecha + "T00:00:00"); if (ant && ant !== ST0.f) try { luRepintar(); } catch(e){} } return ST0.f;
    }, function(){ return ST0.f; });
  }
  var SK_GEN = { colgante: 1, aplique: 1, velador: 1, de: 1, la: 1, el: 1, x: 1, kit: 0 };
  function skPal(s){ return nrm(s).split(" ").filter(function(w){ return w && w.length > 1 && !SK_GEN[w]; }); }
  /* busca el producto de stock que mejor coincide con un texto (todas las palabras del stock en el texto, o al revés) */
  /* busca el producto de stock que coincide con la venta, producto por producto:
     tiene que coincidir el modelo (Amapola, Toscana…); si los dos dicen color o medida, tienen que ser los mismos; si hay empate entre dos, no elige */
  var SK_G2 = { colgante: 1, aplique: 1, velador: 1, de: 1, del: 1, la: 1, el: 1, x: 1, y: 1, con: 1, cm: 1, lampara: 1, alto: 1, medida: 1 };
  var SK_SEC = { mesa: 1, pie: 1, papel: 1, kraft: 1, cordon: 1, hilo: 1, yute: 1, rattan: 1, tela: 1, set: 1, mini: 1, fibra: 1, madera: 1, tejido: 1, combinacion: 1, en: 1 };
  var SK_COL = { negro: 1, tostado: 1, natural: 1, habano: 1, gris: 1, blanco: 1, crudo: 1, beige: 1, chocolate: 1, marron: 1, verde: 1, terracota: 1, miel: 1, oscuro: 1, claro: 1 };
  function skTok(x){ var t = String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/(\d)\s*[x×]\s*(?=\d)/g, "$1 ").replace(/(\d)\s*cm\b/g, "$1").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim(), o = [];
    t.split(" ").forEach(function(w){ if (w && (w.length > 1 || /\d/.test(w)) && !SK_G2[w] && o.indexOf(w) < 0) o.push(w); }); return o; }
  function skIgual(a, b){ return a.length === b.length && a.every(function(z){ return b.indexOf(z) >= 0; }); }
  function skBuscar(txt, tipo){
    var W = skTok(txt); if (!W.length) return null;
    var cW = W.filter(function(z){ return SK_COL[z]; }), nW = W.filter(function(z){ return /^\d+$/.test(z); });
    var L = (ST().stock || []).filter(function(s){ return !s.borrado && s.producto && ((s.tipo || "terminado") === "armazon") === (tipo === "armazon"); });
    var best = null, bp = -1e9, empate = false;
    L.forEach(function(s){
      var P = skTok(s.producto); if (!P.length) return;
      var m = P.filter(function(z){ return W.indexOf(z) >= 0; }), xP = P.filter(function(z){ return W.indexOf(z) < 0; }), xW = W.filter(function(z){ return P.indexOf(z) < 0; });
      if (!P.some(function(z){ return !SK_COL[z] && !/\d/.test(z) && !SK_SEC[z] && W.indexOf(z) >= 0; })) return;
      var cP = P.filter(function(z){ return SK_COL[z]; }), nP = P.filter(function(z){ return /^\d+$/.test(z); });
      if (cW.length && cP.length && !skIgual(cW, cP)) return;
      /* armazones: "parma 50" es Parma 50x35; alcanza con que las medidas escritas estén */
      if (nW.length && nP.length && !(tipo === "armazon" ? nW.every(function(z){ return nP.indexOf(z) >= 0; }) : skIgual(nW, nP))) return;
      var sc = m.length * 10 - xP.length * 3 - xW.length * 3; if (!(sc > 0 || !xW.length)) return;
      if (sc > bp){ bp = sc; best = s; empate = false; } else if (sc === bp && best && skTok(best.producto).sort().join(" ") !== P.slice().sort().join(" ")) empate = true;
    });
    return empate ? null : best;
  }
  /* distancia entre palabras: cuántas letras hay que cambiar */
  function skDist(a, b){ var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j; for (i = 1; i <= a.length; i++){ var d = p[0]; p[0] = i; for (j = 1; j <= b.length; j++){ var t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, d + (a[i - 1] === b[j - 1] ? 0 : 1)); d = t; } } return p[b.length]; }
  function skDeTipo(tipo){ return (ST().stock || []).filter(function(s){ return !s.borrado && s.producto && ((s.tipo || "terminado") === "armazon") === (tipo === "armazon"); }); }
  /* corrige palabras mal escritas con las que existen en el stock ("fireenzes" → "firenze") */
  function skCorr(txt, tipo){
    var V = {}; skDeTipo(tipo).forEach(function(s){ skTok(s.producto).forEach(function(w){ if (!/\d/.test(w)) V[w] = 1; }); }); V = Object.keys(V);
    return skTok(txt).map(function(w){
      if (/\d/.test(w) || w.length < 4 || V.indexOf(w) >= 0) return w;
      var max = w.length >= 7 ? 2 : 1, L = V.filter(function(v){ return v.length >= 4; }).map(function(v){ return [skDist(w, v), v]; }).sort(function(a, b){ return a[0] - b[0]; });
      return L.length && L[0][0] <= max && !(L[1] && L[1][0] === L[0][0]) ? L[0][1] : w;
    }).join(" ");
  }
  /* lo que ya contestaron una vez queda aprendido */
  var SKAL = {}, SKALT = 0;
  function skAlias(){ if (!sb() || Date.now() - SKALT < 10 * 60e3) return Promise.resolve(); SKALT = Date.now(); return sb().from("registros").select("data").eq("tabla", "luci_alias").limit(500).then(function(r){ (r.data || []).forEach(function(x){ var d = x.data; if (d && d.k) SKAL[d.k] = d.sid; }); }, function(){ SKALT = 0; }); }
  function skAprende(txt, tipo, sid){ var k = tipo + ":" + nrm(txt); if (SKAL[k] === sid) return; SKAL[k] = sid; sb().from("registros").upsert({ tabla: "luci_alias", id: "al-" + luHash(k), data: { k: k, sid: sid, txt: txt, por: soy() }, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(){}, function(){}); }
  function skSabido(txt, tipo){ var id = SKAL[tipo + ":" + nrm(txt)]; return id ? skDeTipo(tipo).filter(function(s){ return s.id === id; })[0] || null : null; }
  function skBuscarT(txt, tipo){ return skSabido(txt, tipo) || skBuscar(txt, tipo) || skBuscar(skCorr(txt, tipo), tipo); }
  /* los más parecidos, para preguntar "¿es este?" */
  function skSugerir(txt, tipo){
    var W = skTok(skCorr(txt, tipo));
    return skDeTipo(tipo).map(function(s){ var P = skTok(s.producto), m = P.filter(function(z){ return W.indexOf(z) >= 0; }); if (!m.some(function(z){ return !SK_COL[z] && !/\d/.test(z) && !SK_SEC[z]; })) return null; return { s: s, p: m.length * 10 - (P.length - m.length) * 2 - (skTipo(s.producto) && nrm(txt).indexOf(skTipo(s.producto)) < 0 ? 3 : 0) }; }).filter(Boolean).sort(function(a, b){ return b.p - a.p; }).slice(0, 5).map(function(x){ return x.s; });
  }
  function skParecidos(txt){
    var W = skTok(txt), M = skMod(txt), N = W.filter(function(z){ return /^\d+$/.test(z); }), C = W.filter(function(z){ return SK_COL[z]; }); if (!M.length) return [];
    var L = (ST().stock || []).filter(function(s){ if (s.borrado || !s.producto || s.tipo === "armazon") return false; var P = skTok(s.producto), d = P.filter(function(z){ return /^\d+$/.test(z); })[0]; if (N.length && d && d !== N[0]) return false; return M.concat(N, C).every(function(z){ return P.indexOf(z) >= 0; }); });
    return L.length <= 8 ? L : [];
  }
  function skCard(id, texto, items, aviso, siempre, alCrear){
    if (finde() && !siempre) return Promise.resolve();
    return sb().from("registros").select("id").eq("tabla", "chat").eq("id", id).then(function(r){
      if (r.error || (r.data && r.data.length)) return; var now = Date.now();
      var data = { id: id, adj: [], por: "luci", reac: {}, canal: "luci", texto: texto, creado: now, borrado: false, cambiado: now };
      if (items) data.acc = items;
      return sb().from("registros").upsert({ tabla: "chat", id: id, data: data, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).select("id").then(function(w){ if (!w.error && !(w.data && !w.data.length)){ luciPush(aviso || texto.split("\n")[0], id); lcLeer(); if (alCrear) try { alCrear(); } catch(e){} } });
    });
  }
  /* falta stock en una venta: ¿ya está encargado/pedido? si no, qué hay que hacer (tejer / pedir armazones al herrero / pedir al proveedor) */
  function skFalta(s, m, v, cli){
    var nombre = s.producto, encargado = null, pedido = null;
    (ST().tejedoras || []).filter(function(t){ return !t.borrado; }).forEach(function(t){
      arr(t.encargos).forEach(function(e){ if (encargado || e.estado === "retirado" || skBuscar(e.que, "terminado") !== s) return;
        var q = Math.max(0, (+e.cant || 0) - arr(e.retiros).reduce(function(a, r){ return a + (+r.cant || 0); }, 0)); if (q > 0) encargado = { quien: t.nombre, q: q }; });
    });
    if (!encargado){
      var enc = 0; provs().forEach(function(pv){ pedidosDe(pv).forEach(function(dd){ if (!dd || dd.borrado || etapaDe(pv, dd) === "deposito") return;
        String(dd.detalle || dd.nota || "").split("\n").forEach(function(l){ if (!l.trim() || /^\s*\[[xX]\]/.test(l)) return; l = skLimpia(l); var qq = +((l.match(/^(\d{1,3})\s*(?:x|u|un|unid\.?)?\s/i) || [])[1]) || 0; if (skBuscar(qq ? l.replace(/^\d+\s*(?:(?:x|u|un)\s)?\s*/i, "") : l, "terminado") !== s) return; enc += qq || 1e6; pedido = pv.proveedor; }); }); });
      if (pedido){ /* lo que ya esperan las ventas anteriores no cuenta */
        var otras = 0; try { if (ST0.f) skLibre().some(function(o){ if (String(o.sid) !== String(s.id)) return false; if (String(o.v) === String(v)) return true; otras += o.n; return false; }); } catch(e){}
        var quedan = Math.max(0, enc - otras); if (quedan < m){ m -= quedan; pedido = null; }
      }
    }
    if (encargado) return { txt: m + " " + nombre + " → ya está encargado a " + encargado.quien + " (" + encargado.q + " en curso)" };
    if (pedido) return { txt: m + " " + nombre + " → ya está pedido a " + pedido };
    var h = skHacer(s, m);
    return { txt: m + " " + nombre + " → creé la tarea «" + h.t + "»" + (h.arm ? (h.hay ? " (hay " + h.hay + " armaz" + (h.hay > 1 ? "ones" : "ón") + ")" : " (no hay armazón)") : ""), tarea: h.t + " · venta " + v, sid: s.id, m: m, v: String(v),
      nota: "Venta " + v + (cli && cli !== v ? " (" + cli + ")" : "") + ": falta " + m + " " + nombre + " en stock." };
  }
  function skMod(x){ return skTok(x).filter(function(z){ return !SK_COL[z] && !/\d/.test(z) && (!SK_SEC[z] || z === "mini" || z === "pie") && !{ luz: 1, epoxi: 1, lienzo: 1, pantalla: 1, tostada: 1, arpillera: 1 }[z]; }); }
  function skTipo(x){ return (nrm(x).match(/\b(aplique|velador|colgante|escalera|perchero|mesa|espejo)\b/) || [])[1] || ""; }
  /* armazones que sirven para un producto (Toscana y Carmina comparten armazón) */
  function skArmazones(nombre){
    var M = skMod(nombre), N = skTok(nombre).filter(function(z){ return /^\d+$/.test(z); }), tp = skTipo(nombre); if (!M.length) return [];
    function al(L){ return L.map(function(z){ return z === "carmina" ? "toscana" : z; }); }
    return (ST().stock || []).filter(function(a){ if (a.borrado || a.tipo !== "armazon") return false; var ta = skTipo(a.producto);
      if (ta ? ta !== tp : (tp && tp !== "colgante")) return false; if (!skIgual(al(skMod(a.producto)), al(M))) return false;
      var na = skTok(a.producto).filter(function(z){ return /^\d+$/.test(z); }); return !na.length || !N.length || na.every(function(z){ return N.indexOf(z) >= 0; }); });
  }
  /* a quién se lo compramos: lo que dice la ficha, el último pedido que lo tuvo, o la lista de siempre */
  function skProveedor(s){
    var M = skMod(s.producto), q = "", f = "";
    provs().forEach(function(pv){ if (/herrer/i.test(pv.proveedor)) return;
      try { if (!q && (fichaDe(pv).productos || []).some(function(p){ var w = skMod(p.n); return w.length && w.every(function(z){ return M.indexOf(z) >= 0; }); })) q = pv.proveedor; } catch(e){}
      pedidosDe(pv).forEach(function(d){ if (d.borrado || String(d.fecha || "") <= f) return; if (lineas(d).some(function(l){ return skBuscar(l, "terminado") === s; })){ f = String(d.fecha || ""); q = pv.proveedor; } }); });
    if (!q) Object.keys(LU_EXT).some(function(k){ if (LU_EXT[k].some(function(z){ return M.indexOf(z) >= 0; })){ q = k.replace(/(^|\s)\w/g, function(c){ return c.toUpperCase(); }); return true; } return false; });
    return q;
  }
  function skHacer(s, m){
    var n = s.producto, A = skArmazones(n), hay = A.reduce(function(t, a){ return t + Math.max(0, +a.cantidad || 0); }, 0), pv, f = m - hay;
    if (!A.length){ pv = skProveedor(s); return { t: pv ? "Pedir " + m + " " + n + " a " + pv : "Reponer " + m + " " + n }; }
    return { arm: 1, hay: hay, t: hay >= m ? "Tejer " + m + " " + n : hay > 0 ? "Tejer " + hay + " " + n + " y pedir " + f + " armaz" + (f > 1 ? "ones" : "ón") + " al herrero" : "Pedir " + m + " armaz" + (m > 1 ? "ones" : "ón") + " de " + n + " al herrero y tejer" };
  }
  /* ¿ya hay una tarea (abierta o hecha) por ese producto para esa venta? */
  function luTareaDe(v, prod){
    var nv = " " + nrm(v) + " ", M = skMod(prod); if (nv.trim().length < 3 || !M.length) return null;
    return (ST().tareas || []).filter(function(t){ if (t.borrado) return false; var x = " " + nrm((t.titulo || "") + " " + (t.nota || "")) + " "; return x.indexOf(nv) >= 0 && M.every(function(z){ return x.indexOf(" " + z + " ") >= 0; }); })[0] || null;
  }
  /* una sola tarea por producto: si ya hay una abierta sin tocar, se suma la venta ahí */
  var SKTQ = Promise.resolve();
  function skTareas(L){
    var p = SKTQ; /* de a una, así dos ventas juntas no crean dos tareas iguales */
    L.forEach(function(z){ if (!z.tarea) return; p = p.then(function(){
      var s = stockId(z.sid); if (!s || luTareaDe(z.v, s.producto)) return; var now = Date.now();
      return sb().from("registros").select("data").eq("tabla", "tareas").eq("borrado", false).eq("data->>luk", String(z.sid)).then(function(r){
      var ab = (r.data || []).map(function(x){ return x.data; }).filter(function(t){ return t && !t.borrado && t.estado === "pendiente" && t.lut === t.titulo; })[0];
      if (ab){ var vs = String(ab.luv || "").split("|").filter(Boolean); if (vs.indexOf(z.v) >= 0) return; vs.push(z.v); var tot = (+ab.lun || 0) + z.m, ti = skHacer(s, tot).t + " · ventas " + vs.join(", ");
        return guardarFila("tareas", { id: ab.id, titulo: ti, lut: ti, lun: tot, luv: vs.join("|"), nota: (ab.nota ? ab.nota + "\n" : "") + z.nota }); }
      return luTareaNueva({ id: "lt-" + luHash(z.v + "|" + z.sid), titulo: z.tarea, lut: z.tarea, luk: z.sid, lun: z.m, luv: z.v, fecha: hoyISO(), resp: "ambas", nota: z.nota, estado: "pendiente", creado: now, cambiado: now });
      });
    }).then(null, function(){}); });
    SKTQ = p; return p;
  }
  function skLin(x){ var s = stockId(x.sid); return "• " + (x.n > 0 ? "+" : "") + x.n + " " + (s ? s.producto : "?") + " (hay " + (+(s || {}).cantidad || 0) + " → " + Math.max(0, (+(s || {}).cantidad || 0) + x.n) + ")"; }
  /* 1) ventas: restan del stock terminado */
  function skVentas(){
    var B = ST().bzData; if (!B) return;
    [].concat(B.min || [], B.may || []).forEach(function(x){
      var f = String(x.fecha || "").slice(0, 10), cre = +x.creado || 0, env = luEnv(x);
      if (!f || f < ST0.f || (cre && cre < ST0.ts) || /CANCEL/.test(env)) return;
      /* desde el 1/12 a la tarde: lo que entró antes ya lo revisaron; avisa apenas entra cada venta nueva (aunque esté pendiente de revisar) */
      if (cre ? cre < SKCORTE : f <= "2026-12-01") return;
      var ps = arr(x.prods).length ? arr(x.prods) : String(x.productos || "").split(/\n|,/).filter(Boolean), cs = String(x.cant || "").split("\n").filter(function(l){ return /\[.\]/.test(l); });
      var items = [], sin = [], esp = [], espS = [], asig = {}, usa = {}, yaS = SKA[x.venta || x.num || x.cliente || ""] || {}, yaP = Object.assign({}, yaS.por || {}); if (yaS.todo || yaS.resto) return;
      ps.forEach(function(p, i){ var q = +((String(cs[i] || "").match(/\]\s*(\d+)/) || [])[1]) || 1, s = skBuscar(p, "terminado"); if (!s){ sin.push(q + " " + p); return; }
        var yq = Math.min(q, +yaP[s.id] || 0); if (yq){ yaP[s.id] -= yq; q -= yq; if (!q) return; }
        var hay = Math.max(0, (+s.cantidad || 0) - (usa[s.id] || 0)), t = Math.min(q, hay); usa[s.id] = (usa[s.id] || 0) + t;
        if (t) { items.push({ sid: s.id, n: -t }); asig[s.id] = (asig[s.id] || 0) + t; } if (q - t){ esp.push((q - t) + " " + s.producto); espS.push({ s: s, m: q - t }); } });
      var v = x.venta || x.num || x.cliente || "", id = "luci-stv-" + String(v || x.id).replace(/\s+/g, "");
      /* finde: solo avisar si a esta compra le falta stock (el resto lo pregunta el lunes) */
      if (finde()){
        var falta = [];
        ps.forEach(function(p, i){ var q = +((String(cs[i] || "").match(/\]\s*(\d+)/) || [])[1]) || 1, s = skBuscar(p, "terminado"); if (s && (+s.cantidad || 0) < q) falta.push(p + " (hay " + (+s.cantidad || 0) + ", pidieron " + q + ")"); });
        try { luFaltantes().forEach(function(f){ if (f.v.indexOf(v) >= 0) falta.push(f.txt.replace(/^No hay /, "")); }); } catch(e){}
        if (falta.length) skCard("luci-stf-" + String(v || x.id).replace(/\s+/g, ""), "⚠️ Entró la venta " + v + (x.cliente && x.cliente !== v ? " (" + x.cliente + ")" : "") + " y falta stock:\n" + falta.map(function(z){ return "• " + z; }).join("\n"), null, "Falta stock para la venta " + v, true);
      }
      if (!items.length && !esp.length) return;
      var FL = espS.map(function(z){ return skFalta(z.s, z.m, v, x.cliente); });
      var cab = "🛒 Entró la venta " + v + (x.cliente && x.cliente !== v ? " (" + x.cliente + ")" : "") + ".", pie = (FL.length ? "\nNo hay stock de:\n" + FL.map(function(z){ return "• " + z.txt; }).join("\n") : "") + (sin.length ? "\nNo encontré en stock: " + sin.join(", ") + "." : "");
      var crear = function(){ skTareas(FL); };
      if (!items.length){ skCard(id, cab + pie, null, "Venta " + v + ": falta stock", false, crear); return; }
      skCard(id, cab + " Resto del stock:\n" + items.map(skLin).join("\n") + pie + "\n¿Lo resto?", { tipo: "cmd", cmd: "stkmov", b: { items: items, motivo: "venta " + v, asig: { v: v, por: asig } } }, "Venta " + v + ": restar del stock", false, crear);
    });
  }
  /* 2) retiros de tejedoras: preguntar cuántas van a stock y cuántas a pedidos */
  function skTejedoras(){
    (ST().tejedoras || []).filter(function(t){ return !t.borrado; }).forEach(function(t){
      arr(t.encargos).forEach(function(e){
        arr(e.retiros).forEach(function(r, ri){
          if (!r.fecha || r.fecha < ST0.f || !(+r.cant > 0)) return;
          var n = +r.cant, s = skBuscarT(e.que, "terminado"), id = "luci-tjs-" + t.id + "-" + e.id + "-" + ri;
          var cs = s ? [] : skParecidos(e.que);
          if (cs.length){ skCard(id, "🧶 Retiraron de " + t.nombre + " " + n + " × " + String(e.que || "").replace(/^[•·\s]+/, "") + ".\n¿Cuál es, para sumarlo al stock? Si va directo a un pedido, tocá «Ninguno».", { tipo: "elegir", cmd: "entra", base: { n: n }, ops: cs.map(function(z){ return [z.id, z.producto]; }) }, "Retiro de " + t.nombre + ": ¿cuál es?"); return; }
          if (!s){ skCard(id, "🧶 Retiraron de " + t.nombre + " " + n + " × " + String(e.que || "").replace(/^[•·\s]+/, "") + ".\nNo encontré ese producto en stock 🙈 Si van a stock, cargalo con /entra.", null, "Retiro de " + t.nombre); return; }
          skReparto(id, "🧶 Retiraron de " + t.nombre + " " + n + " × " + s.producto + ".", [{ sid: s.id, n: n }], "Retiro de " + t.nombre + ": ¿qué va a stock y qué a pedidos?", t.nombre);
        });
      });
    });
  }
  /* 3) Gabriel y proveedores: cuando el pedido llega al depósito, sumar lo que vino */
  function skIngresos(){
    provs().forEach(function(pv){
      var arm = /herrer/i.test(pv.proveedor);
      pedidosDe(pv).forEach(function(d){
        if (!arm && /^\s*\[[xX]\]/m.test(String(d.detalle || ""))){ skParcial(pv, d); return; }
        if (arm){ skGabriel(pv, d); return; }
        skEntero(pv, d, arm);
      });
    });
  }
  /* Gabriel trae por partes. La primera vez se anota lo ya tildado sin preguntar; después se pregunta solo por lo nuevo */
  var SKG = {};
  function skGabriel(pv, d){
    if (finde()) return; var key = "stg-" + pv.id + "-" + d.id, dep = etapaDe(pv, d) === "deposito"; if (SKG[key]) return;
    if (dep && (d.etapaAt || Date.parse((d.fecha || "2000-01-01") + "T12:00:00")) < ST0.ts) return;
    var ls = String(d.detalle || "").split("\n").filter(function(l){ return l.trim() && !/^\s*#\s/.test(l) && (dep || /^\s*\[[xX]\]/.test(l)); }).map(skLimpia).filter(Boolean);
    SKG[key] = 1;
    sb().from("registros").select("data").eq("tabla", "luci_stl").eq("id", key).then(function(r){
      if (r.error) return; var rec = r.data && r.data[0] && r.data[0].data;
      function marca(l){ return sb().from("registros").upsert({ tabla: "luci_stl", id: key, data: { id: key, asked: l }, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id" }).then(function(w){ if (w.error) throw w.error; }); }
      if (!rec){ if (dep) skEntero(pv, d, true); else return marca(ls); return; }
      var q = (rec.asked || []).slice(), nue = ls.filter(function(l){ var i = q.indexOf(l); if (i < 0) return true; q.splice(i, 1); return false; }); if (!nue.length) return;
      var items = [], sin = [];
      nue.forEach(function(l){ var m = l.match(/^(\d+)\s*(?:x|u|un|unid\w*)?\.?\s+(.+)$/i), s = m && (skSabido(m[2], "armazon") || skBuscar(m[2], "armazon")); if (s) items.push({ sid: s.id, n: +m[1] }); else sin.push(l); });
      return marca((rec.asked || []).concat(nue)).then(function(){
        return skCard("luci-stg-" + pv.id + "-" + d.id + "-" + (rec.asked || []).length + "-" + luHash(nue.join("|")), "🔨 Gabriel trajo " + (dep ? "lo que faltaba" : "una parte") + " del pedido del " + fcorta(d.fecha) + ".\n" + (items.length ? "Sumo al stock:\n" + items.map(skLin).join("\n") : "") + (sin.length ? "\nNo encontré en stock: " + sin.join(" · ") + " (cargalo con /entra si corresponde)." : "") + (items.length ? "\n¿Lo sumo?" : ""), { tipo: "cmd", cmd: "stkmov", b: { items: items, motivo: "Gabriel " + fcorta(d.fecha) } }, "Gabriel trajo armazones: sumar al stock");
      });
    }).then(function(){ SKG[key] = 0; }, function(){ SKG[key] = 0; });
  }
  function skEntero(pv, d, arm){
        if (etapaDe(pv, d) !== "deposito") return;
        var t = d.etapaAt || Date.parse((d.fecha || "2000-01-01") + "T12:00:00"); if (t < ST0.ts) return;
        var items = [], sin = [];
        String(d.detalle || "").split(/\n|,/).map(function(l){ return l.trim(); }).filter(function(l){ return l && !/^#\s/.test(l); }).map(skLimpia).forEach(function(l){
          var m = l.match(/^(\d+)\s*(?:x|u|un|unid\w*)?\.?\s+(.+)$/i) || l.match(/^(.+?)\s*x\s*(\d+)$/i); if (!m) { sin.push(l); return; }
          var q = /^\d+$/.test(m[1]) ? +m[1] : +m[2], txt = /^\d+$/.test(m[1]) ? m[2] : m[1], s = arm ? skSabido(txt, "armazon") || skBuscar(txt, "armazon") : skBuscarT(txt, "terminado");
          if (s) items.push({ sid: s.id, n: q }); else sin.push(l);
        });
        if (!items.length && !sin.length) return;
        var id = "luci-sti-" + pv.id + "-" + d.id;
        if (!arm && items.length){ skReparto(id, "📦 Llegó al depósito el pedido de " + pv.proveedor + " (" + fcorta(d.fecha) + ")." + (sin.length ? "\nNo encontré en stock: " + sin.join(" · ") + " (cargalo con /entra si corresponde)." : ""), items, pv.proveedor + ": ¿qué va a stock y qué a pedidos?", pv.proveedor); return; }
        skCard(id, (arm ? "🔨 Llegaron los armazones de Gabriel" : "📦 Llegó al depósito el pedido de " + pv.proveedor) + " (" + fcorta(d.fecha) + ").\n" + (items.length ? "Sumo al stock:\n" + items.map(skLin).join("\n") : "") + (sin.length ? "\nNo encontré en stock: " + sin.join(" · ") + " (cargalo con /entra si corresponde)." : "") + (items.length ? "\n¿Lo sumo?" : ""), items.length || arm ? { tipo: "cmd", cmd: "stkmov", b: { items: items, motivo: (arm ? "Gabriel" : pv.proveedor) + " " + fcorta(d.fecha) } } : null, (arm ? "Armazones de Gabriel" : pv.proveedor) + ": sumar al stock");
  }
  var SKT = 0, SKCORTE = Date.parse("2026-12-01T21:10:00Z");
  function luciStock(){
    if (!sb() || !(LOADED || ST().loaded) || Date.now() - SKT < 60e3) return; SKT = Date.now();
    stkDia0().then(function(f){ return f ? skaCargar().then(function(){ return f; }) : f; }).then(function(f){ return skAlias().then(function(){ return f; }); }).then(function(f){ if (!f) return; try { skVentas(); } catch(e){} try { skTejedoras(); } catch(e){} try { skIngresos(); } catch(e){} try { skGrass(); } catch(e){} });
  }
  setInterval(function(){ try { luciStock(); } catch(e){} }, 60000);
  window.__nvStk = { buscar: skBuscar, dia0: function(){ return ST0.f; } };
  /* ---------- Nervo 2026 en el celu: solapas en una sola tira deslizable y tarjetitas chicas ---------- */
  (function(){
    var CSS = "@media (max-width:760px){" +
      "nav.tabs.nv2{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;max-width:100%!important;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:2px!important}" +
      "nav.tabs.nv2::-webkit-scrollbar{display:none}" +
      "nav.tabs.nv2 .bt{flex:0 0 auto!important;white-space:nowrap!important}" +
      ".edash{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important;overflow:visible!important}" +
      ".edash .edt{min-height:0!important;height:auto!important;width:auto!important;min-width:0!important;padding:7px 9px!important;border-radius:12px!important;gap:1px!important;justify-content:center!important;align-items:flex-start!important;text-align:left!important}" +
      ".edash .edt b{font-size:18px!important;line-height:1.1!important}" +
      ".edash .edt span{font-size:10.5px!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;max-width:100%!important;display:block!important}" +
      "}";
    CSS += "/*nvVtaCelu*/@media (max-width:760px){.gsh,.gsh b{color:#222!important;-webkit-text-fill-color:currentColor}.mc,.mcd{grid-template-columns:minmax(0,1fr)!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important}.mcd>*{min-width:0!important;max-width:100%!important;box-sizing:border-box!important}.mcd .mct{flex-wrap:wrap!important}.mcd .mcs{flex-direction:row!important;flex-wrap:wrap!important;align-items:center!important;gap:6px 10px!important;margin-top:0!important}.mcd .mcf{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:8px!important}.mcd .mcf .kmv{grid-column:1/-1!important;width:100%!important;padding:8px 10px!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;text-overflow:ellipsis;font-size:14px!important}.mcd .mcf .kmv:focus,.mcd .mcf .kmv:active{font-size:16px!important}.mcd .mcf .kq,.mcd .mcf .mcx{width:100%!important;min-width:0!important;padding:0!important;margin:0!important}}";
    function poner(){
      var hs = document.querySelectorAll(".bz-host");
      for (var i = 0; i < hs.length; i++){ var sr = hs[i].shadowRoot; if (!sr || sr.getElementById("nvMovil")) continue; var s = document.createElement("style"); s.id = "nvMovil"; s.textContent = CSS; sr.appendChild(s); }
    }
    setInterval(function(){ try { poner(); } catch(e){} }, 1000);
    (window.__nvBaseP = window.__nvBaseP || []).push([20, poner]);
  })();
  /* ---------- Reparto: lo que llega (tejedoras, proveedores) ¿a stock o a pedidos? ---------- */
  var SKA = {}, SKAt = 0;
  function skaCargar(forzar){
    if (!forzar && Date.now() - SKAt < 60e3) return Promise.resolve(SKA); SKAt = Date.now();
    return sb().from("registros").select("id,data,borrado").eq("tabla", "sk_asig").limit(5000).then(function(r){ if (r.error){ SKAt = 0; if (forzar) throw new Error(r.error.message); return SKA; }
      var o = {}; (r.data || []).forEach(function(x){ if (!x.borrado && x.data && x.data.v) o[x.data.v] = x.data; }); SKA = o; return SKA;
    }, function(e){ if (forzar) throw e; return SKA; });
  }
  function skaGuardar(d){
    var id = "asig-" + String(d.v).replace(/[^\w-]/g, ""); d.id = id; SKA[d.v] = d;
    return sb().from("registros").upsert({ tabla: "sk_asig", id: id, data: d, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){ if (r && r.error) throw new Error(r.error.message); return r; });
  }
  function skAsig(v, sid, n){ if (!v || !(n > 0)) return Promise.resolve(); var d = SKA[v] || { v: v, por: {} }; d.por = d.por || {}; d.por[sid] = (+d.por[sid] || 0) + n; return skaGuardar(d); }
  function skLineas(x){
    var ps = arr(x.prods).length ? arr(x.prods) : String(x.productos || "").split(/\n|,/).filter(Boolean), cs = String(x.cant || "").split("\n").filter(function(l){ return /\[.\]/.test(l); });
    return ps.map(function(p, i){ var ln = cs[i] || ""; return { p: p, q: +((ln.match(/\]\s*(\d+)/) || [])[1]) || 1, hecho: /\[x\]/i.test(ln) }; });
  }
  function skAbierto(x){ return /REVISAR|PARA HACER|EN PROCESO|PENDIENTE/.test(luEnv(x)) && !/ENVIAD|ENTREGAD|CANCEL|RETIRAD|EMBALAR|LISTO/.test(luEnv(x)); }
  /* qué pedidos abiertos están esperando cada producto: { sid: [{ v, cli, falta }] } (los más viejos primero) */
  function skDemanda(){
    var B = ST().bzData || {}, D = {};
    [].concat(B.min || [], B.may || []).filter(skAbierto).sort(function(a, b){ return String(a.fecha || "").localeCompare(String(b.fecha || "")); }).forEach(function(x){
      var v = x.venta || x.num || x.cliente || ""; if (!v) return; var a = SKA[v] || {}; if (a.todo) return;
      var nec = {};
      skLineas(x).forEach(function(l){ if (l.hecho) return; var s = skBuscar(l.p, "terminado"); if (s) nec[s.id] = (nec[s.id] || 0) + l.q; });
      Object.keys(nec).forEach(function(sid){ var f = nec[sid] - (+((a.por || {})[sid]) || 0); if (f > 0) (D[sid] = D[sid] || []).push({ v: v, cli: x.cliente && x.cliente !== v ? x.cliente : "", falta: f }); });
    });
    return D;
  }
  /* lo que piden las ventas abiertas contra lo que hay: [{ v, cli, sid, p, n (falta de verdad), hay (se puede separar del stock) }] */
  function skLibre(){
    var D = skDemanda(), out = [];
    Object.keys(D).forEach(function(sid){ var s = stockId(sid), libre = Math.max(0, +(s || {}).cantidad || 0);
      D[sid].forEach(function(o){ var h = Math.min(libre, o.falta); libre -= h; out.push({ v: o.v, cli: o.cli, sid: sid, p: s ? s.producto : "producto", n: o.falta - h, hay: h }); }); });
    return out;
  }
  /* tarjeta de reparto: lineas = [{ sid, n }] */
  function skReparto(id, titulo, lineas, aviso, motivo){
    return skaCargar().then(function(){
      var D = skDemanda(), its = [];
      lineas.forEach(function(l){
        var s = stockId(l.sid); if (!s || !(l.n > 0)) return;
        var peds = (D[l.sid] || []).slice(0, 8), esp = peds.reduce(function(t, p){ return t + p.falta; }, 0), aPed = Math.min(l.n, esp);
        its.push({ sid: l.sid, prod: s.producto, n: l.n, sug: l.n - aPed, peds: peds });
      });
      if (!its.length) return;
      return skCard(id, titulo + "\n¿Qué va a stock y qué a pedidos? Les dejo una sugerencia según los pedidos que lo están esperando; cámbienla si hace falta 👇", { tipo: "reparto", items: its, motivo: motivo || "" }, aviso);
    });
  }
  function skRv(m, i, def){ var o = (LC.rv || {})[m.id] || {}; return o[i] == null ? def : o[i]; }
  function skRepHtml(m){
    var a = m.acc;
    return '<div class="rp">' + a.items.map(function(it, i){
      var v = Math.max(0, Math.min(it.n, +skRv(m, i, it.sug) || 0));
      return '<div class="rpi"><b>' + esc(it.prod) + '</b> · llegaron ' + it.n +
        '<small>' + (it.peds.length ? "Lo esperan: " + it.peds.map(function(p){ return esc(p.v) + (p.cli ? " " + esc(p.cli) : "") + " (" + p.falta + ")"; }).join(" · ") : "Ningún pedido lo está esperando") + '</small>' +
        '<div class="rpr"><label>A stock <input type="number" inputmode="numeric" min="0" max="' + it.n + '" data-rv="' + m.id + '" data-ri="' + i + '" data-n="' + it.n + '" value="' + v + '"></label><span>→ <b>' + (it.n - v) + '</b> a pedidos</span></div></div>';
    }).join("") + '</div><div class="bt"><button class="dk" data-lc="' + m.id + '" data-x="ok">Cargar ✓</button><button data-lc="' + m.id + '" data-x="no">No tocar nada</button></div>';
  }
  function skRepOk(m){
    var a = m.acc, res = [], p = Promise.resolve();
    return skaCargar(true).then(function(){
      var D = skDemanda();
      a.items.forEach(function(it, i){
        var k = Math.max(0, Math.min(it.n, +skRv(m, i, it.sug) || 0)), resto = it.n - k, s = stockId(it.sid);
        m.paso = m.paso || {}; if (k && s && !m.paso["s" + i]){ p = p.then(function(){ return skMover(s, k, a.motivo || (String(m.texto || "").match(/(?:pedido de|Retiraron de|Llegó de) (.+?)(?: \(| \d|\.|\n|$)/) || [])[1] || ""); }).then(function(){ m.paso["s" + i] = 1; }); }
        var asign = [];
        if (!m.paso["a" + i]) (D[it.sid] || []).forEach(function(pd){ if (resto <= 0) return; var t = Math.min(resto, pd.falta); resto -= t; asign.push(pd.v + (t > 1 ? " (" + t + ")" : "")); p = p.then(function(){ return skAsig(pd.v, it.sid, t); }); });
        p = p.then(function(){ m.paso["a" + i] = 1; });
        res.push("• " + it.prod + ": " + k + " a stock" + (it.n - k ? " · " + (it.n - k) + " a pedidos" + (asign.length ? " → " + asign.join(", ") : "") : "") + (resto > 0 ? " (" + resto + " sin pedido asignado)" : ""));
      });
      return p.then(function(){ m.res = res.join("\n"); return m.res; });
    });
  }
  /* día cero: pedidos en proceso, ¿ya tienen la mercadería separada? */
  function skSepCard(){
    var B = ST().bzData || {}, L = [].concat(B.min || [], B.may || []).filter(skAbierto).filter(function(x){ return !(SKA[x.venta || x.num || x.cliente || ""] || {}).todo; });
    if (!L.length) return;
    var its = L.map(function(x){ return { v: x.venta || x.num || x.cliente || "", cli: x.cliente || "", prods: skLineas(x).filter(function(l){ return !l.hecho; }).map(function(l){ return l.q + " " + String(l.p).replace(/^[•·\s]+/, ""); }).join(", ") }; }).filter(function(z){ return z.v && z.prods; });
    if (!its.length) return;
    var id = "luci-sep-" + hoyISO(), now = Date.now();
    return sb().from("registros").upsert({ tabla: "chat", id: id, data: { id: id, adj: [], por: "luci", reac: {}, canal: "luci", texto: "Último paso del conteo 🙌\nEstos pedidos están en proceso. Tilden los que YA tienen la mercadería separada en el depósito. Los que no tilden quedan «esperando mercadería» y, cuando llegue, les pregunto qué va para cada uno.", creado: now, borrado: false, cambiado: now, acc: { tipo: "sep", items: its } }, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(){ lcLeer(); });
  }
  function skSepHtml(m){
    return '<div class="rp">' + m.acc.items.map(function(it, i){ var on = skRv(m, i, false); on = on === true || on === "true"; return '<label class="sp"><input type="checkbox" data-rv="' + m.id + '" data-ri="' + i + '"' + (on ? " checked" : "") + '><span><b>' + esc(it.v) + '</b>' + (it.cli && it.cli !== it.v ? " " + esc(it.cli) : "") + '<small>' + esc(it.prods) + '</small></span></label>'; }).join("") +
      '</div><div class="bt"><button class="dk" data-lc="' + m.id + '" data-x="ok">Listo ✓</button></div>';
  }
  function skSepOk(m){
    var sel = m.acc.items.filter(function(it, i){ var on = skRv(m, i, false); return on === true || on === "true"; });
    return skaCargar(true).then(function(){ return Promise.all(sel.map(function(it){ return skaGuardar({ v: it.v, todo: true, por: {} }); })); }).then(function(){
      m.res = sel.length + " separados · " + (m.acc.items.length - sel.length) + " esperando mercadería"; return m.res;
    });
  }
  (function(){ var s = document.createElement("style"); s.textContent = [
    ".lu-ped{margin:10px 0 2px;padding:9px 12px;border:1px solid #EAE6E2;border-radius:8px;background:#FAF8F6;font-size:14px;line-height:1.4}.lu-ped small{display:block!important;margin:0 0 3px!important;font-size:12px;color:#8C7F79;text-align:left}.lu-ped div{display:flex;gap:8px;padding:2px 0}.lu-ped b{min-width:20px;font-weight:600}.lu-ped span{flex:1;min-width:0;overflow-wrap:anywhere}",
    "#nluPane .rp{display:flex;flex-direction:column;gap:8px;margin-top:8px}",
    "#nluPane .rpi{background:#FBF8F5;border:1px solid #EFE7E0;border-radius:10px;padding:8px 10px}",
    "#nluPane .rpi small,#nluPane .sp small{display:block;color:#9A8A82;font-size:12px;margin-top:2px}",
    "#nluPane .rpr{display:flex;align-items:center;gap:10px;margin-top:6px;font-size:13px;flex-wrap:wrap}",
    "#nluPane .rpr input{width:64px;font-size:16px;border:1px solid #E3DCD5;border-radius:8px;padding:4px 8px;margin-left:6px}",
    "#nluPane .sp{display:flex;gap:10px;align-items:flex-start;background:#FBF8F5;border:1px solid #EFE7E0;border-radius:10px;padding:8px 10px;cursor:pointer}",
    "#nluPane .sp input{width:20px;height:20px;margin-top:1px;flex:none;accent-color:#8A4F65}"
  ].join("\n"); document.head.appendChild(s); })();
  /* ---------- Gestión: Luci · Proveedores y pagos (A pagar · Proveedores · Producción propia) ---------- */
  var G = { herr: false, grCer: null }, GS = null;
  try { G.grCer = localStorage.getItem("nvGrCer") !== "0"; } catch(e){ G.grCer = true; }
  G.pp = "";
  function gN(){ return window.__nv || {}; }
  function gModo(){
    var s = ST();
    if (s.tab === "proveedores"){ var v = s.provView || "ped"; return v === "eq" ? "prod" : (v === "gr" || v === "cat") ? "grass" : "pagar"; }
    if (s.tab === "provcat") return V.vista === "luci" ? "luci" : "prov";
    return "";
  }
  function gIr(k){
    var s = ST(), n = gN();
    G.pp = "";
    if (k === "prov"){ G.herr = false; if (window.__nvFichasAbrir) window.__nvFichasAbrir(); return; }
    G.herr = false; if (k === "prod") s.tejView = "enc"; s.provView = k === "prod" ? "eq" : "ped"; if (k === "pagar") s.pcP = ""; s.anim = true;
    if (s.tab !== "proveedores") n.setTab("proveedores"); else n.render();
    window.scrollTo(0, 0);
  }
  window.__nvGrassAbrir = function(v){ var s = ST(), n = gN(); G.herr = false; s.provView = v || "gr"; s.anim = true; if (s.tab !== "proveedores") n.setTab("proveedores"); else n.render(); window.scrollTo(0, 0); };
  /* cuenta corriente de Grass (misma cuenta que la solapa de Grass: pagos a la factura más vieja) */
  function gGrass(){
    var r = (ST().config || []).find(function(x){ return x.id === "cc_grass"; }), d = (r && r.datos) || {};
    var fs = (d.facturas || []).map(function(f){ return Object.assign({}, f, { monto: +f.monto || 0 }); }).sort(function(a, b){ return String(a.fecha || "").localeCompare(String(b.fecha || "")) || String(a.num).localeCompare(String(b.num)); });
    var ps = (d.pagos || []).map(function(p){ return Object.assign({}, p, { monto: +p.monto || 0 }); }).sort(function(a, b){ return String(a.fecha || "").localeCompare(String(b.fecha || "")); });
    var pag = {}; fs.forEach(function(f){ pag[f.id] = 0; });
    function ap(m, lin){ for (var i = 0; i < fs.length && m > 0; i++){ var f = fs[i]; if (lin && f.linea !== lin) continue; var x = Math.min(f.monto - pag[f.id], m); if (x <= 0) continue; pag[f.id] += x; m -= x; } return m; }
    var resto = 0; ps.forEach(function(p){ resto += ap(p.monto, p.linea || ""); }); if (resto > 0) ap(resto, "");
    var hoy = hoyISO(), L = { grass: 0, kronos: 0 }, ab = [];
    fs.forEach(function(f){
      var s = f.monto - pag[f.id]; if (s <= 0.5) return; L[f.linea] = (L[f.linea] || 0) + s;
      var v = "", dias = null; if (f.fecha){ var p = f.fecha.split("-").map(Number), dt = new Date(p[0], p[1], p[2]); v = dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); dias = Math.round((Date.parse(v) - Date.parse(hoy)) / 864e5); }
      ab.push({ f: f, s: s, v: v, dias: dias });
    });
    return { ab: ab, L: L, saldo: ab.reduce(function(t, x){ return t + x.s; }, 0) };
  }
  function gGrassBloque(){
    var g = gGrass(); if (!g.ab.length) return null;
    var venc = g.ab.filter(function(x){ return x.dias != null && x.dias < 0; }).length, sem = g.ab.filter(function(x){ return x.dias != null && x.dias >= 0 && x.dias <= 7; }).length;
    var w = document.createElement("div"); w.id = "gGrBl"; w.className = "ggr" + (G.grCer ? " cer" : "");
    var h = '<div class="ggr-h" data-g="tg"><span class="ggr-ar">▾</span><b>Grass 🌿</b><small>a mes vencido · ' + g.ab.length + (g.ab.length === 1 ? " remito abierto" : " remitos abiertos") + '</small>' +
      (venc ? '<span class="gp r">⚠ ' + venc + (venc === 1 ? " vencido" : " vencidos") + '</span>' : "") + (sem ? '<span class="gp a">' + sem + " vence" + (sem === 1 ? "" : "n") + ' esta semana</span>' : "") +
      '<span class="ggr-sp"></span><span class="ggr-l">Grass ' + plata(g.L.grass || 0) + ' · Kronos ' + plata(g.L.kronos || 0) + '</span><b class="ggr-t">' + plata(g.saldo) + '</b><button type="button" class="ggr-b" data-g="cuenta">Ver cuenta y pagar</button></div><div class="ggr-l2">';
    g.ab.forEach(function(x){
      var c = x.dias == null ? "" : x.dias < 0 ? "r" : x.dias <= 7 ? "a" : "v", t = x.dias == null ? "" : x.dias < 0 ? "venció " + fcorta(x.v) : x.dias === 0 ? "vence hoy" : x.dias <= 7 ? "vence en " + x.dias + (x.dias === 1 ? " día" : " días") : "vence " + fcorta(x.v);
      h += '<div class="ggr-r"><i class="gd ' + c + '"></i><span class="ggr-n">' + esc((x.f.tipo === "factura" ? "Factura " : "Remito ") + (x.f.num || "")) + '</span><span class="ggr-f">' + fcorta(x.f.fecha) + ' · ' + (x.f.linea === "kronos" ? "Kronos" : "Grass") + '</span><span class="ggr-v ' + c + '">' + t + '</span><b>' + plata(x.s) + '</b></div>';
    });
    w.innerHTML = h + '</div>';
    w.onclick = function(e){ var b = e.target.closest("[data-g]"); if (!b) return; if (b.dataset.g === "cuenta"){ e.stopPropagation(); window.__nvGrassAbrir("gr"); return; } G.grCer = !G.grCer; w.classList.toggle("cer", G.grCer); try { localStorage.setItem("nvGrCer", G.grCer ? "1" : "0"); } catch(x){} };
    return w;
  }
  /* herrero dentro de Producción propia */
  function gHerrero(){
    var s = ST(), p = (s.proveedores || []).find(function(x){ return /herrer/i.test(x.proveedor || ""); });
    var w = document.createElement("div"); w.id = "gHerr";
    if (!p){ w.innerHTML = '<div class="npl-empty">No encontré al herrero en proveedores.</div>'; return w; }
    var ps = (p.pedidos || []).slice().sort(function(a, b){ return String(b.fecha || "").localeCompare(String(a.fecha || "")); });
    var pg = function(x){ return (x.pagos || []).reduce(function(t, q){ return t + (+q.monto || 0); }, 0); };
    var debe = ps.reduce(function(t, x){ return t + Math.max(0, (+x.total || 0) - pg(x)); }, 0), abiertos = ps.filter(function(x){ return !/entreg|recib|fin/i.test(String(x.estado || "")); }).length;
    var arms = (s.stock || []).filter(function(x){ return !x.borrado && x.tipo === "armazon"; }).reduce(function(t, x){ return t + (+x.cantidad || 0); }, 0);
    var h = '<div class="gh-top"><div class="gh-av">G</div><div><b>' + esc(p.proveedor) + '</b><small>Armazones' + (p.alias ? " · alias " + esc(p.alias) : "") + '</small></div><span class="ggr-sp"></span><button type="button" class="gbtn l" data-g="ver">Ver y editar pedidos</button><button type="button" class="gbtn" data-g="nuevo">+ Pedido</button></div>' +
      '<div class="gh-k"><div>Le debemos<b' + (debe ? ' class="r"' : "") + '>' + plata(debe) + '</b></div><div>Pedidos abiertos<b>' + abiertos + '</b></div><div>Armazones en stock<b>' + arms + '</b></div><div>Último pedido<b>' + (ps[0] && ps[0].fecha ? fcorta(ps[0].fecha) : "—") + '</b></div></div>' +
      '<div class="gh-l">' + (ps.length ? ps.map(function(x){ var t = +x.total || 0, pa = pg(x), f = Math.max(0, t - pa);
        return '<div class="gh-r" data-g="ver"><span class="gh-f">' + (x.fecha ? fcorta(x.fecha) : "—") + '</span><span class="gh-d">' + esc(String(x.detalle || "").replace(/\s*\n\s*/g, " · ")) + '</span><span class="gh-n">' + (t ? plata(t) : "a confirmar") + '</span><span class="gh-n g">' + (pa ? plata(pa) : "—") + '</span><span class="gh-n ' + (f ? "r" : "") + '">' + (t ? (f ? plata(f) : "Pagado ✓") : "—") + '</span></div>'; }).join("") : '<div class="npl-empty">Todavía no hay pedidos al herrero.</div>') + '</div>';
    w.innerHTML = h;
    w.onclick = function(e){ var b = e.target.closest("[data-g]"); if (!b) return; var n = gN(); s.pcP = p.id; s.provView = "ped"; G.herr = false; n.render(); window.scrollTo(0, 0);
      if (b.dataset.g === "nuevo") setTimeout(function(){ var fb = document.getElementById("fab"); if (fb && !fb.hidden) fb.click(); }, 120); };
    return w;
  }
  /* Producción propia: tarjetas por persona (como el mockup) y se entra a cada una */
  function gTcDefaults(){
    try { var st = JSON.parse(localStorage.getItem("tc_col") || "{}"), ch = false;
      (ST().tejedoras || []).forEach(function(t){ ["ret", "pag"].forEach(function(k){ var id = t.id + ":" + k; if (!(id in st)){ st[id] = true; ch = true; } }); });
      if (ch){ localStorage.setItem("tc_col", JSON.stringify(st)); var n = gN(); if (n.render) n.render(); }
    } catch(e){}
  }
  function gTejs(){ return (ST().tejedoras || []).filter(function(t){ return !t.borrado && t.tipo !== "empleado"; }).sort(function(a, b){ return (a.creado || 0) - (b.creado || 0); }); }
  function gPPCard(k, ini, bg, fg, nom, sub, pills){
    return '<div class="gpc" data-pp="' + k + '"><div class="gpc-t"><div class="gh-av" style="background:' + bg + ';color:' + fg + '">' + ini + '</div><div><b>' + esc(nom) + '</b><small>' + esc(sub) + '</small></div><span class="gpc-ar">›</span></div><div class="gpc-p">' + pills + '</div></div>';
  }
  function gPPGrid(list){
    var s = ST(), cards = [].slice.call(list.querySelectorAll(".tc.tc2")), tj = gTejs(), h = '<div class="gpp-top"><span class="gpp-l">Tocá una persona para ver todo lo suyo</span></div>';
    h += '<div class="gpp-k gpp-kb">🧶 Tejedoras<button type="button" class="gbtn l" data-pp="app:pre">Precios de tejido</button></div><div class="gpp-g">';
    tj.forEach(function(t, i){
      var kp = cards[i] ? [].slice.call(cards[i].querySelectorAll(".tc-kp > *")).map(function(x){ return x.textContent.replace(/\s+/g, " ").trim(); }) : [];
      var tej = (kp[0] || "").match(/^[\d.,]+\s*u\./), fal = (kp[2] || "").match(/^\$\s*[\d.]+/), ult = ((t.cargos || []).map(function(c){ return c.fecha || ""; }).sort().pop()) || "";
      var debe = fal && fal[0].replace(/\D/g, "") !== "0";
      h += gPPCard("tej:" + i, esc(String(t.nombre || "?").charAt(0)), "#FBEFF3", "#924767", t.nombre, "Tejedora" + (t.alias ? " · alias " + t.alias : ""),
        (debe ? '<span class="gp r">le debemos ' + esc(fal[0]) + '</span>' : '<span class="gp v">al día ✓</span>') + (tej ? '<span class="gp">' + esc(tej[0]) + ' tejiendo</span>' : "") + (ult ? '<span class="gp">último retiro ' + fcorta(ult) + '</span>' : ""));
    });
    h += '<div class="gpc gpc-add" data-pp="tej-new"><b>+ Agregar tejedora</b></div></div>';
    var p = (s.proveedores || []).find(function(x){ return /herrer/i.test(x.proveedor || ""); });
    if (p){ var pg = function(x){ return (x.pagos || []).reduce(function(t, q){ return t + (+q.monto || 0); }, 0); }, ps = p.pedidos || [];
      var debe2 = ps.reduce(function(t, x){ return t + Math.max(0, (+x.total || 0) - pg(x)); }, 0), conf = ps.filter(function(x){ return !(+x.total); }).length;
      h += '<div class="gpp-k">🔨 Herrero</div><div class="gpp-g">' + gPPCard("herr", "G", "#EEE9E2", "#6b5d57", "Gabriel", "Armazones",
        (debe2 ? '<span class="gp r">debemos ' + plata(debe2) + '</span>' : '<span class="gp v">al día ✓</span>') + (conf ? '<span class="gp a">' + conf + ' a confirmar</span>' : "") + '<span class="gp">' + ps.length + ' pedidos</span>') + '</div>';
    }
    var em = (s.tejedoras || []).filter(function(t){ return !t.borrado && t.tipo === "empleado"; });
    if (em.length){
      h += '<div class="gpp-k">📦 Empaquetado</div><div class="gpp-g">';
      em.forEach(function(t){ var up = (t.pagos || []).map(function(q){ return q.fecha || ""; }).sort().pop() || "", sin = (t.horas || []).filter(function(x){ return (x.fecha || "") > up; }).length, uh = (t.horas || []).map(function(x){ return x.fecha || ""; }).sort().pop() || "";
        h += gPPCard("app:hrs", esc(String(t.nombre || "?").charAt(0)), "#EAF0F6", "#4A6A8A", t.nombre, "Empaqueta · mar y jue desde las 9 h",
          (sin ? '<span class="gp a">' + sin + (sin === 1 ? " día sin pagar" : " días sin pagar") + '</span>' : '<span class="gp v">al día ✓</span>') + (uh ? '<span class="gp">último día ' + fcorta(uh) + '</span>' : "") + (up ? '<span class="gp">último pago ' + fcorta(up) + '</span>' : "")); });
      h += '</div>';
    }
    var w = document.createElement("div"); w.id = "gPP"; w.innerHTML = h;
    w.onclick = function(e){ var b = e.target.closest("[data-pp]"); if (!b) return; var k = b.dataset.pp, n = gN();
      if (k === "tej-new"){ var bt = [].slice.call(list.querySelectorAll("button.btn-link")).find(function(x){ return /Agregar otra/i.test(x.textContent); }); if (bt) bt.click(); return; }
      if (k.indexOf("app:") === 0){ G.pp = "app"; ST().tejView = k.slice(4); n.render(); window.scrollTo(0, 0); return; }
      G.pp = k; gPPPintar(list); window.scrollTo(0, 0); };
    return w;
  }
  function gPPBack(list){
    var bk = document.getElementById("gPPb"); if (bk && bk.parentNode === list) return;
    bk = document.createElement("button"); bk.type = "button"; bk.id = "gPPb"; bk.className = "g-back"; bk.textContent = "← Producción propia";
    bk.onclick = function(){ G.pp = ""; var s = ST(); if (s.tejView && s.tejView !== "enc"){ s.tejView = "enc"; gN().render(); } else gPPPintar(list); window.scrollTo(0, 0); };
    list.insertBefore(bk, list.firstChild);
  }
  function gProd(list){
    var s = ST(); if (!list.querySelector(".tej-sw")) return;
    if (s.tejView && s.tejView !== "enc") G.pp = "app"; else if (G.pp === "app") G.pp = "";
    gPPPintar(list);
  }
  function gPPPintar(list){
    var cards = [].slice.call(list.querySelectorAll(".tc.tc2")), grid = document.getElementById("gPP"), hp = document.getElementById("gHerr");
    if (G.pp === "app"){ if (grid) grid.remove(); if (hp) hp.remove(); gPPBack(list); return; }
    if (G.pp === ""){
      var bk = document.getElementById("gPPb"); if (bk) bk.remove(); if (hp) hp.remove();
      if (!grid || grid.parentNode !== list){ grid = gPPGrid(list); list.insertBefore(grid, list.firstChild); }
      [].forEach.call(list.children, function(c){ if (c !== grid) c.style.display = "none"; });
      return;
    }
    if (grid) grid.remove(); gPPBack(list);
    if (G.pp === "herr"){
      if (!hp || hp.parentNode !== list){ hp = gHerrero(); list.appendChild(hp); }
      [].forEach.call(list.children, function(c){ c.style.display = (c === hp || c.id === "gPPb") ? "" : "none"; });
      return;
    }
    if (hp) hp.remove();
    var i = +String(G.pp).split(":")[1];
    [].forEach.call(list.children, function(c){ c.style.display = (c.id === "gPPb" || c === cards[i]) ? "" : "none"; });
  }
  function gSeg(modo){
    var list0 = document.getElementById("list"); if (!list0) return;
    if (!GS){
      GS = document.createElement("div"); GS.id = "gSeg"; GS.setAttribute("role", "tablist");
      GS.innerHTML = '<button type="button" data-k="pagar">A pagar</button><button type="button" data-k="prov">Proveedores</button><button type="button" data-k="prod">Producción propia</button><button type="button" data-k="serv">Servicios</button>';
      GS.onclick = function(e){ var b = e.target.closest("button"), sv = window.__nvServ; if (!b) return; if (b.dataset.k === "serv"){ if (sv) sv.abrir(); } else { if (sv) sv.cerrar(); gIr(b.dataset.k); } };
    }
    var ref = document.getElementById("gGrH") || list0; if (GS.nextSibling !== ref) list0.parentNode.insertBefore(GS, ref);
    var act = window.__nvServ && window.__nvServ.on() ? "serv" : modo === "grass" ? "prov" : modo;
    [].forEach.call(GS.children, function(b){ b.classList.toggle("on", b.dataset.k === act); });
  }
  function gGrassHead(on){
    var hd = document.getElementById("gGrH"), list0 = document.getElementById("list");
    if (!on){ if (hd) hd.remove(); return; }
    var v = ST().provView;
    if (!hd){
      hd = document.createElement("div"); hd.id = "gGrH";
      hd.innerHTML = '<button type="button" class="g-back" data-k="volver">← Proveedores</button><div class="gg-t"><div class="gh-av" style="background:#E2EBDB;color:#3F5E31">G</div><div><b>Grass 🌿</b><small>Compra por web · paga a mes vencido · Grass y Kronos</small></div><span class="ggr-sp"></span><a class="gbtn l" href="https://grass.com.ar/tienda/" target="_blank" rel="noopener">🌐 grass.com.ar</a></div>' +
        '<div class="gg-tabs"><button type="button" data-k="gr">Pagos</button><button type="button" data-k="cat">Pedidos y stock de la web</button></div>';
      hd.onclick = function(e){ var b = e.target.closest("button"); if (!b) return; if (b.dataset.k === "volver"){ gIr("prov"); return; } window.__nvGrassAbrir(b.dataset.k); };
    }
    if (list0 && hd.nextSibling !== list0) list0.parentNode.insertBefore(hd, list0);
    [].forEach.call(hd.querySelectorAll(".gg-tabs button"), function(b){ b.classList.toggle("on", b.dataset.k === v); });
  }
  /* menú "Más" del celu: Luci y Proveedores y pagos (sin la solapa vieja de Proveedores) */
  function gCerrarMas(){ var c = [].slice.call(document.querySelectorAll("button")).find(function(x){ return x.textContent.trim() === "Cerrar" && x.offsetParent; }); if (c) c.click(); }
  function gMas(){
    [].forEach.call(document.querySelectorAll(".nvmas-i"), function(b){
      var t = b.querySelector(".nvmas-t"); if (!t) return; var tx = t.textContent.trim();
      if (tx === "Proveedores"){ b.style.display = "none"; return; }
      if (tx === "Luci"){ var ic = b.querySelector(".nvmas-ic"); if (ic && !ic.querySelector("img")) ic.innerHTML = '<img src="' + LUCI_IMG + '" alt="" style="width:100%;height:100%;border-radius:inherit;object-fit:cover">'; }
    });
  }
  /* A pagar en la compu: fecha con "hace", proveedor con inicial y color, todo legible */
  var GPAL = [["#F3E4EA","#8A4F65"],["#E2EBDB","#3F5E31"],["#E4ECF5","#46618A"],["#ECE4DB","#5A4334"],["#ECE7F3","#6A4E86"],["#E0EEEB","#3C6E66"]];
  function gPedDesk(list){
    [].forEach.call(list.querySelectorAll(".pc-tbl tbody tr"), function(tr){
      if (tr.children.length < 10 || tr.dataset.g) return; tr.dataset.g = "1";
      var f = tr.children[1], a = tr.children[2], p = tr.children[3];
      f.innerHTML = '<div class="gfe"><b>' + esc(f.textContent) + '</b>' + a.innerHTML + '</div>';
      var n = p.textContent.trim(), nn = n === n.toUpperCase() ? n.toLowerCase().replace(/(^|\s)\S/g, function(m){ return m.toUpperCase(); }) : n, h = 0;
      n.toLowerCase().split("").forEach(function(c){ h = (h * 31 + c.charCodeAt(0)) >>> 0; }); var c = GPAL[h % GPAL.length];
      p.innerHTML = '<span class="gpv"><i style="background:' + c[0] + ';color:' + c[1] + '">' + esc(nn.charAt(0)) + '</i><span>' + esc(nn) + '</span></span>';
    });
  }
  /* Luci "latente" en el menú: puntito que late + cuántas cosas tiene esperando */
  function gLuciPend(){ try { return (LC.msgs || []).filter(function(m){ return m && m.acc && !m.est && m.acc.tipo !== "seg" && m.acc.tipo !== "conteo" && m.acc.tipo !== "iacmd"; }).length; } catch(e){ return 0; } }
  function gDing(){ try { var C = window.__nvAC || (window.__nvAC = new (window.AudioContext || window.webkitAudioContext)()); if (C.state === "suspended") C.resume();
    [[880, 0], [1320, 0.13]].forEach(function(f){ var o = C.createOscillator(), g = C.createGain(), t0 = C.currentTime + f[1]; o.type = "sine"; o.frequency.value = f[0]; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.35); o.connect(g); g.connect(C.destination); o.start(t0); o.stop(t0 + 0.4); }); } catch(e){} }
  function gLuciVisto(){ try { var ms = LC.msgs || []; if (!ms.length) return; var ul = ms.reduce(function(a, m){ return m && m.por === "luci" && (m.creado || 0) > a ? m.creado : a; }, 0), aca = gModo() === "luci" || LC.open;
      if (aca && ul > (LC.visto || 0)){ LC.visto = Date.now(); localStorage.setItem("nvLuciVisto", String(LC.visto)); }
      var np = gLuciPend(); if (LC._np != null && np > LC._np && !aca) gDing(); LC._np = np; } catch(e){} }
  function gLuciBadge(){
    gLuciVisto(); var n = gLuciPend(), els = [document.getElementById("nluNav")].concat([].slice.call(document.querySelectorAll(".nvmas-i")).filter(function(b){ var t = b.querySelector(".nvmas-t"); return t && t.textContent.trim() === "Luci"; }));
    els.forEach(function(el){ if (!el) return; var b = el.querySelector(".g-lb");
      if (!n){ if (b) b.remove(); el.classList.remove("g-late"); return; }
      el.classList.add("g-late"); if (!b){ b = document.createElement("span"); b.className = "g-lb"; el.appendChild(b); } if (b.textContent !== String(n)) b.textContent = n; });
  }
  /* burbuja de Luci: salta cuando dice algo nuevo, y una vez por día si hay cosas esperando */
  function gNombre(){ var x = soy(); return x === "pau" ? "Pau" : x === "euge" ? "Euge" : "chicas"; }
  function gBurbuja(){
    var bb = document.getElementById("gLuB"), hoy = hoyISO(), msg = "", key = ""; if (bb) bb.remove(); return;
    if (LC.open || gModo() === "luci" || !(LC.msgs || []).length){ if (bb) bb.remove(); return; }
    var nuevos = LC.msgs.filter(function(m){ return m.por === "luci" && (m.creado || 0) > (LC.visto || 0); });
    var cerr = ""; try { cerr = localStorage.getItem("nvLuBCer") || ""; } catch(e){}
    if (nuevos.length){
      var u = nuevos[nuevos.length - 1]; key = "m:" + u.id;
      var t = String(u.texto || "").replace(/@Pau|@Euge/g, "").replace(/^\s*(Chicas,?\s*)/i, "").split("\n")[0].trim();
      msg = (nuevos.length > 1 ? "Te dejé " + nuevos.length + " mensajes. " : "") + t;
    } else {
      var n = gLuciPend(), vd = ""; try { vd = localStorage.getItem("nvLuBDia") || ""; } catch(e){}
      if (!n || vd === hoy) { if (bb) bb.remove(); return; }
      key = "d:" + hoy; msg = "¡Atención a mi solapa! Tengo " + n + (n === 1 ? " cosa esperando" : " cosas esperando") + " que me respondan.";
    }
    if (cerr === key){ if (bb) bb.remove(); return; }
    if (bb && bb.dataset.k === key) return;
    if (!bb){
      bb = document.createElement("div"); bb.id = "gLuB"; document.body.appendChild(bb);
      bb.onclick = function(e){ var k = bb.dataset.k; try { localStorage.setItem("nvLuBCer", k); if (k.indexOf("d:") === 0) localStorage.setItem("nvLuBDia", hoyISO()); } catch(x){}
        bb.remove(); if (e.target.closest(".x")) return; lcAbrir(); };
    }
    bb.dataset.k = key;
    bb.innerHTML = '<img src="' + LUCI_IMG + '" alt=""><div class="tx"><b>Hola ' + gNombre() + ' 👋</b><span>' + esc(msg.length > 140 ? msg.slice(0, 137) + "…" : msg) + '</span><small>Tocá para ver</small></div><button type="button" class="x" aria-label="Cerrar">×</button>';
  }
  function gestion(){
    try {
      var pg = document.getElementById("tab-pagos"), pc = document.getElementById("tab-provcat"), ln = document.getElementById("nluNav");
      if (pc) pc.style.display = "none"; if (ln && ln.style.display === "none") ln.style.display = "";
      if (pg){ var lb = pg.querySelector(".lb"); if (lb && lb.textContent !== "Proveedores y pagos") lb.textContent = "Proveedores y pagos"; }
      if (ln && pg && ln.nextElementSibling !== pg) pg.parentNode.insertBefore(ln, pg);
      gMas(); gLuciBadge(); gBurbuja();
      var modo = gModo(), s = ST();
      document.body.classList.toggle("nvg-on", !!modo && modo !== "luci");
      document.body.classList.toggle("nvg-luci", modo === "luci");
      if (pg && s.tab === "provcat") pg.setAttribute("aria-selected", modo === "prov" ? "true" : "false");
      if (ln) ln.setAttribute("aria-selected", modo === "luci" ? "true" : "false");
      var st = document.getElementById("secTitle"), tt = modo === "luci" ? "Luci" : modo ? "Proveedores y pagos" : "";
      if (st && tt && st.textContent !== tt) st.textContent = tt;
      if (!modo || modo === "luci"){ if (GS && GS.parentNode) GS.remove(); gGrassHead(false); return; }
      gSeg(modo); gGrassHead(modo === "grass");
      var list = document.getElementById("list");
      if (modo === "pagar" && list && !document.getElementById("gGrBl") && !ST().pcP){ var rs = list.querySelector(".pc-res"); if (rs){ var bl = gGrassBloque(); if (bl) rs.parentNode.insertBefore(bl, rs.nextSibling); } }
      if (modo === "pagar" && list && window.innerWidth > 800) gPedDesk(list);
      if (modo === "pagar" && list) gPedChk(list);
      if (modo === "prod" && list) gProd(list); else G.pp = "";
    } catch(e){}
  }
  (window.__nvDeco = window.__nvDeco || []).push(gestion);
  setInterval(gestion, 350); /* titileo */
  var gTcD = setInterval(function(){ if ((ST().tejedoras || []).length){ clearInterval(gTcD); gTcDefaults(); } }, 2000);
  (function(){ var s = document.createElement("style"); s.textContent = [
    "body.nvg-on .pc-tabs3,body.nvg-on #nfiSeg,body.nvg-luci #nfiSeg{display:none!important}",
    "body.nvg-on .tej-sw{display:none!important}",
    "#gLuB{position:fixed;right:22px;bottom:96px;z-index:9400;display:flex;gap:12px;align-items:flex-start;max-width:340px;background:#fff;border:1px solid #EFE3E8;border-radius:20px 20px 6px 20px;padding:12px 36px 12px 12px;box-shadow:0 14px 40px rgba(60,30,40,.18);cursor:pointer;animation:gLuIn .35s ease-out}",
    "#gLuB img{width:44px;height:44px;border-radius:50%;object-fit:cover;flex:none;animation:gLate 1.8s ease-out infinite}#gLuB .tx{display:flex;flex-direction:column;gap:3px;font-size:13.5px;color:#4a3f3b;line-height:1.35}#gLuB b{font-size:14.5px;color:#2F2624}#gLuB small{color:#924767;font-weight:600;font-size:12px}",
    "#gLuB .x{position:absolute;top:6px;right:8px;border:0;background:none;font-size:18px;color:#B8ABA2;cursor:pointer;line-height:1}@keyframes gLuIn{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}",
    "@media (max-width:760px){#gLuB{left:14px;right:14px;max-width:none;bottom:calc(96px + env(safe-area-inset-bottom))}}",

    "#nluNav{position:relative}#nluNav .g-lb,.nvmas-i .g-lb{margin-left:auto;background:#924767;color:#fff;font-size:11px;font-weight:700;min-width:20px;height:20px;border-radius:10px;display:inline-grid;place-items:center;padding:0 6px;box-sizing:border-box}",
    ".g-late img{animation:gLate 1.8s ease-out infinite;border-radius:50%}@keyframes gLate{0%{box-shadow:0 0 0 0 rgba(146,71,103,.55)}70%{box-shadow:0 0 0 8px rgba(146,71,103,0)}100%{box-shadow:0 0 0 0 rgba(146,71,103,0)}}",

    "#tab-pagos .lb{white-space:nowrap}#tab-pagos #n-pagos{display:none!important}",
    ".pc-tbl td.acts .btn-pay{white-space:nowrap;padding:7px 14px!important;border-radius:10px!important}",
    "@media (min-width:801px){.pc-tw{background:#fff;border:1px solid #EFE8E3;border-radius:16px;overflow:hidden!important}table.pc-tbl{table-layout:auto!important;width:100%!important;min-width:0!important;border:0!important;border-collapse:collapse!important;font-size:14px}",
    ".pc-tbl th{width:auto!important;background:#FBF8F5!important;font-size:11px!important;letter-spacing:.08em;color:#8C7F79!important;font-weight:600!important;padding:12px 10px!important;border:0!important;border-bottom:1px solid #EFE8E3!important;white-space:nowrap}",
    ".pc-tbl td{padding:14px 10px!important;border:0!important;border-bottom:1px solid #F3EEEA!important;vertical-align:middle!important;white-space:nowrap;overflow:visible!important;text-overflow:clip!important;max-width:none!important}.pc-tbl tr:last-child td{border-bottom:0!important}.pc-tbl tr:hover td{background:#FDFBFA}.pc-tbl .pc-rz{display:none!important}",
    ".pc-tbl th:nth-child(3),.pc-tbl td:nth-child(3){display:none!important}.pc-tbl td:nth-child(4){min-width:150px!important;font-weight:600}.gpv{display:flex;align-items:center;gap:10px}.gpv span{white-space:nowrap}.gpv i{flex:none;width:32px;height:32px;border-radius:10px;display:grid;place-items:center;font-style:normal;font-size:13px;font-weight:600}",
    ".gfe b{display:block;font-weight:500}.gfe .pc-age{display:inline-block;margin-top:4px}",
    ".pc-tbl td:nth-child(5){white-space:normal!important;max-width:260px!important;min-width:180px!important;color:#6b5d57;font-size:13px;line-height:1.4}.pc-tbl .pc-dx{display:-webkit-box!important;-webkit-box-orient:vertical!important;-webkit-line-clamp:3!important;overflow:hidden!important;white-space:normal!important}",
    ".pc-tbl td.fa{font-weight:700!important;font-size:15px!important}.pc-tbl td.tt{color:#6b5d57!important;font-weight:500!important;font-size:13px!important}.pc-tbl td.pg{color:#4E7A5A!important;font-weight:500!important;font-size:13px!important}.pc-tbl td:nth-child(9){white-space:normal!important;max-width:100px!important;font-size:13px}.pc-tbl td.vd{color:#A3473B!important;font-weight:600}",
    ".pc-tbl select{border:0!important;border-radius:20px!important;padding:6px 12px!important;font-size:12.5px!important;font-weight:600!important;width:auto!important;min-width:0!important;max-width:none!important}.pc-tbl td:nth-child(10){width:1%!important}}",
    ".pc-tbl .pc-es-pedir{background:#F6DDE6!important;color:#8A3F5E!important}.pc-tbl .pc-es-curso{background:#F7E6C4!important;color:#7E5612!important}.pc-tbl .pc-es-espera{background:#DDE8F3!important;color:#3D5A82!important}.pc-tbl .pc-es-entregado,.pc-tbl .pc-es-ok{background:#DDEBDF!important;color:#3F6B4A!important}",

    "body.nvg-on .btn-pay{background:#924767!important;border-color:#924767!important;color:#fff!important}",
    ".gpp-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}.gpp-l{color:#8C7F79;font-size:13px}",
    ".gpp-k{font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:#8C7F79;font-weight:600;margin:20px 0 10px}.gpp-kb{display:flex;align-items:center;justify-content:space-between;gap:10px}.gpp-kb .gbtn{text-transform:none;letter-spacing:0;font-size:12.5px;padding:6px 12px}",
    ".gpp-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px}",
    ".gpc{background:#fff;border:1px solid #EFE8E3;border-radius:16px;padding:14px 16px;cursor:pointer;transition:box-shadow .15s,transform .15s}.gpc:hover{box-shadow:0 8px 24px rgba(60,40,30,.07);transform:translateY(-1px)}",
    ".gpc-t{display:flex;align-items:center;gap:12px}.gpc-t b{font-size:16px;display:block}.gpc-t small{color:#8C7F79;font-size:12.5px}.gpc-ar{margin-left:auto;font-size:22px;color:#C9BDB6}",
    ".gpc-p{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}.gp{background:#F7F2EE;color:#6b5d57}.gp.v{background:#EAF2EC;color:#4E7A5A}",
    ".gpc-add{display:grid;place-items:center;border-style:dashed;color:#8C7F79;min-height:84px}",
    "#gPPb{display:block;margin:0 0 12px}",
    "@media (max-width:800px){.pc-tw{overflow:visible!important}table.pc-tbl,.pc-tbl tbody{display:block!important;width:100%!important;min-width:0!important}.pc-tbl thead{display:none!important}",
    ".pc-tbl tr{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;grid-template-areas:'pv pv fa' 'fe ha es' 'de de de' 'tt pg ve' 'dl ac ac';gap:6px 10px;background:#fff;border:1px solid #EFE8E3;border-radius:14px;padding:12px 14px;margin:0 0 10px;align-items:center}",
    ".pc-tbl tr>td{display:block!important;border:0!important;padding:0!important;width:auto!important;min-width:0!important;max-width:none!important;background:none!important;text-align:left!important;white-space:normal!important}",
    ".pc-tbl tr>td:nth-child(1){grid-area:dl}.pc-tbl tr>td:nth-child(2){grid-area:fe;color:#8C7F79;font-size:12.5px}.pc-tbl tr>td:nth-child(3){grid-area:ha}.pc-tbl tr>td:nth-child(4){grid-area:pv;font-size:16px;font-weight:600}",
    ".pc-tbl tr>td:nth-child(5){grid-area:de;color:#6b5d57;font-size:13px}.pc-tbl tr>td:nth-child(6){grid-area:tt}.pc-tbl tr>td:nth-child(7){grid-area:pg}.pc-tbl tr>td:nth-child(8){grid-area:fa;text-align:right!important;font-size:16px;font-weight:700}",
    ".pc-tbl tr>td:nth-child(9){grid-area:ve}.pc-tbl tr>td:nth-child(10){grid-area:es;justify-self:end}.pc-tbl tr>td:nth-child(11){grid-area:ac;justify-self:end}",
    ".pc-tbl tr>td:nth-child(6)::before{content:'Total';display:block;font-size:10.5px;color:#9A8A82;text-transform:uppercase;letter-spacing:.06em}.pc-tbl tr>td:nth-child(7)::before{content:'Pagado';display:block;font-size:10.5px;color:#9A8A82;text-transform:uppercase;letter-spacing:.06em}.pc-tbl tr>td:nth-child(9)::before{content:'Vence';display:block;font-size:10.5px;color:#9A8A82;text-transform:uppercase;letter-spacing:.06em}",
    ".pc-tbl tr>td:nth-child(5),.pc-tbl tr>td:nth-child(6),.pc-tbl tr>td:nth-child(7),.pc-tbl tr>td:nth-child(9),.pc-tbl tr>td:nth-child(11){display:block!important}}",

    "#gSeg{display:inline-flex;background:#F3EEEA;border-radius:14px;padding:4px;gap:4px;margin:2px 0 18px;max-width:100%;overflow-x:auto;scrollbar-width:none}#gSeg::-webkit-scrollbar{display:none}",
    "#gSeg button{border:0;background:transparent;font:inherit;font-size:14.5px;color:#6b5d57;padding:9px 18px;border-radius:11px;cursor:pointer;white-space:nowrap}#gSeg button.on{background:#fff;color:#2F2624;font-weight:600;box-shadow:0 2px 8px rgba(60,40,30,.08)}",
    "#gGrH{margin:0 0 16px}.g-back{border:0;background:none;font:inherit;font-size:13px;color:#8C7F79;cursor:pointer;padding:0;margin-bottom:10px}",
    ".gg-t{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.gg-t b{font-size:22px;display:block}.gg-t small{color:#8C7F79}",
    ".gg-tabs{display:flex;gap:4px;border-bottom:1px solid #EFE8E3;margin-top:14px;overflow-x:auto}.gg-tabs button{border:0;background:none;font:inherit;font-size:14px;color:#8C7F79;padding:10px 14px;border-bottom:2px solid transparent;cursor:pointer;white-space:nowrap}.gg-tabs button.on{color:#2F2624;border-color:#924767;font-weight:600}",
    ".gh-av{width:46px;height:46px;border-radius:13px;display:grid;place-items:center;font-weight:600;font-size:18px;background:#EEE9E2;color:#6b5d57;flex:none}",
    ".ggr-sp{flex:1}.gbtn{border:0;border-radius:10px;background:#924767;color:#fff;font:inherit;font-size:13px;font-weight:600;padding:8px 14px;cursor:pointer;white-space:nowrap;text-decoration:none}.gbtn.l{background:#F7F2EE;color:#2F2624}",
    ".ggr{background:#fff;border:1px solid #EFE8E3;border-radius:14px;margin:4px 0 14px;overflow:hidden}",
    ".ggr-h{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#FBF8F5;cursor:pointer;flex-wrap:wrap}.ggr-h small{color:#8C7F79}.ggr-ar{display:inline-block;transition:transform .15s;color:#8C7F79}.ggr.cer .ggr-ar{transform:rotate(-90deg)}",
    ".ggr-l{color:#8C7F79;font-size:13px}.ggr-t{color:#A3473B;font-size:16px}.ggr-b{border:0;border-radius:10px;background:#924767;color:#fff;font:inherit;font-size:13px;font-weight:600;padding:7px 12px;cursor:pointer}",
    ".gp{font-size:12px;border-radius:20px;padding:2px 9px}.gp.r{background:#FBEAE7;color:#A3473B}.gp.a{background:#FBF1DE;color:#9A6B1F}",
    ".ggr.cer .ggr-l2{display:none}.ggr-r{display:grid;grid-template-columns:12px minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) auto;gap:10px;align-items:center;padding:9px 14px;border-top:1px solid #F3EEEA;font-size:13.5px}",
    ".gd{width:8px;height:8px;border-radius:50%;background:#ccc}.gd.r{background:#C0574A}.gd.a{background:#D9A441}.gd.v{background:#6E9B74}.ggr-f{color:#8C7F79}.ggr-v.r{color:#A3473B}.ggr-v.a{color:#9A6B1F}.ggr-v.v{color:#4E7A5A}",
    "@media (max-width:760px){.ggr-r{grid-template-columns:12px minmax(0,1fr) auto}.ggr-f,.ggr-v{grid-column:2}.ggr-r b{grid-column:3;grid-row:1}.ggr-l{width:100%}}",
    "#gHerr{margin-top:6px}.gh-top{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.gh-top b{font-size:18px;display:block}.gh-top small{color:#8C7F79}",
    ".gh-k{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}.gh-k div{background:#fff;border:1px solid #EFE8E3;border-radius:12px;padding:10px 12px;font-size:12px;color:#8C7F79}.gh-k b{display:block;font-size:18px;color:#2F2624;margin-top:2px}.gh-k b.r{color:#A3473B}",
    "@media (max-width:760px){.gh-k{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    ".gh-l{background:#fff;border:1px solid #EFE8E3;border-radius:14px;overflow:hidden}.gh-r{display:grid;grid-template-columns:56px minmax(0,1fr) 110px 110px 110px;gap:10px;padding:11px 14px;border-top:1px solid #F3EEEA;font-size:13.5px;cursor:pointer;align-items:center}.gh-r:first-child{border-top:0}.gh-r:hover{background:#FBF8F5}",
    ".gh-d{color:#6b5d57}.gh-n{text-align:right;white-space:nowrap}.gh-n.g{color:#4E7A5A}.gh-n.r{color:#A3473B;font-weight:600}",
    "@media (max-width:760px){.gh-r{grid-template-columns:48px minmax(0,1fr) auto}.gh-r .gh-n:not(:last-child){display:none}}"
  ].join("\n"); document.head.appendChild(s); })();
  /* Pedidos: cuadradito por producto para marcar lo que ya llegó + estado "Entrega parcial" */
  function pkLin(s){ var t = String(s).replace(/^\s+/, ""); if (/^#\s/.test(t)) return { on: false, nb: true, tx: t.replace(/^#\s+/, "").trim() }; if (/^\[[xX]\]/.test(t)) return { on: true, tx: t.slice(3).trim() }; if (/^\[ \]/.test(t)) return { on: false, tx: t.slice(3).trim() }; return { on: false, tx: String(s).trim() }; }
  function pkTx(s){ return String(s).replace(/\*\*|~~|__|==/g, "").replace(/^[-•*]\s*/, ""); }
  function pkCuenta(det){ var n = 0, k = 0; String(det || "").split("\n").forEach(function(l){ if (!l.trim()) return; var L = pkLin(l); if (L.nb) return; n++; if (L.on) k++; }); return { n: n, k: k }; }
  function pkBuscar(det){ var r = null; (ST().proveedores || []).some(function(p){ var x = (Array.isArray(p.pedidos) ? p.pedidos : []).find(function(d){ return (d.detalle || "") === det; }); if (x){ r = { p: p, x: x }; return true; } return false; }); return r; }
  function pkToggle(det, i, btn){
    var r = pkBuscar(det); if (!r){ toast("No encontré el pedido, probá de nuevo"); return; }
    var ls = String(r.x.detalle || "").split("\n"); if (ls[i] == null) return;
    var L = pkLin(ls[i]); ls[i] = L.on ? L.tx : "[x] " + L.tx;
    var nd = ls.join("\n"), c = pkCuenta(nd);
    if (btn) btn.classList.toggle("on", !L.on);
    r.x.detalle = nd;
    if (c.n && c.k === c.n) r.x.estado = "entregado"; else if (c.k) r.x.estado = "espera";
    guardarProv(r.p);
  }
  function pkSel(sel, det){
    if (!sel) return; var c = pkCuenta(det), par = c.k > 0 && c.k < c.n;
    if (!sel.querySelector('option[value="__par"]')){ var o = document.createElement("option"); o.value = "__par"; o.textContent = "Entrega parcial"; var e = sel.querySelector('option[value="entregado"]'); sel.insertBefore(o, e); }
    if (sel.value !== "__par") sel.dataset.r = sel.value;
    if (par && sel.value !== "__par"){ sel.value = "__par"; sel.classList.add("pc-es-par"); }
  }
  function gPedChk(list){
    [].forEach.call(list.querySelectorAll(".pc-tbl tbody tr"), function(tr){
      if (tr.children.length < 10) return;
      var dt = tr.querySelector("td.det"); if (!dt) return; var det = dt.title || "";
      if (!det.trim()) return;
      pkSel(tr.querySelector("select.pc-es"), det);
      if (dt.dataset.k === det && dt.querySelector(".gck")) return;
      var its = [], k = 0;
      det.split("\n").forEach(function(l, i){ if (!l.trim()) return; var L = pkLin(l); if (L.nb){ its.push('<div class="gck-t">' + esc(pkTx(L.tx)) + '</div>'); return; } if (L.on) k++;
        its.push('<button type="button" class="gck-i' + (L.on ? " on" : "") + '" data-i="' + i + '" title="' + (L.on ? "Desmarcar" : "Marcar como entregado") + '"><i></i><span>' + esc(pkTx(L.tx)) + '<em> (entregado)</em></span></button>'); });
      var MX = 6;
      var cn = pkCuenta(det);
      dt.innerHTML = (k ? '<div class="gck-c' + (k === cn.n ? " ok" : "") + '">Llegó ' + k + ' de ' + cn.n + '</div>' : "") + '<div class="gck">' + its.slice(0, MX).join("") + (its.length > MX ? '<span class="gck-m">+' + (its.length - MX) + ' más · tocá para ver todo</span>' : "") + '</div>';
      dt.dataset.k = det;
      dt.onclick = function(e){ var b = e.target.closest(".gck-i"); if (!b) return; e.stopPropagation(); pkToggle(dt.dataset.k, +b.dataset.i, b); };
    });
  }
  /* en la hoja del pedido: tocar el cuadradito marca la línea, y el estado se acomoda solo */
  function pkHojaEst(ed){
    var sh = ed.closest(".sheet, form, [role=dialog]") || document, c = { n: 0, k: 0 };
    [].forEach.call(ed.children, function(d){ if (!d.textContent.trim() || d.dataset.nb) return; c.n++; if (d.dataset.done) c.k++; });
    var lbl = c.n && c.k === c.n ? "Entregado" : c.k ? "Esperando entrega" : "";
    if (!lbl) return;
    var b = [].find.call(sh.querySelectorAll("button"), function(x){ return x.textContent.trim() === lbl && x.closest(".seg, [role=group], .pc-seg, .sg") ; }) || [].find.call(sh.querySelectorAll("button"), function(x){ return x.textContent.trim() === lbl; });
    if (b && b.getAttribute("aria-pressed") !== "true" && !b.classList.contains("on")) b.click();
    var nt = sh.querySelector(".gck-hint"); if (nt) nt.textContent = c.k && c.k < c.n ? "Entrega parcial · llegó " + c.k + " de " + c.n : c.k ? "Llegó todo ✓" : "";
  }
  document.addEventListener("click", function(e){
    var d = e.target.closest && e.target.closest(".rtw:has(#f-pcd) .rted > div"); if (!d || !d.textContent.trim() || d.dataset.nb) return;
    if (e.clientX - d.getBoundingClientRect().left > 30) return;
    e.preventDefault();
    if (d.dataset.done) delete d.dataset.done; else d.dataset.done = "1";
    var ed = d.parentNode; ed.dispatchEvent(new Event("input", { bubbles: true })); pkHojaEst(ed);
  }, true);
  document.addEventListener("change", function(e){
    var s = e.target; if (!s.matches || !s.matches("select.pc-es") || s.value !== "__par") return;
    e.stopPropagation(); e.stopImmediatePropagation();
    var tr = s.closest("tr"), dt = tr && tr.querySelector("td.det"), c = pkCuenta(dt ? dt.title : "");
    if (!(c.k > 0 && c.k < c.n)) s.value = s.dataset.r || "espera";
    toast("Tildá en el pedido lo que ya llegó ✓");
    if (tr) tr.click();
  }, true);
  setInterval(function(){
    var ta = document.getElementById("f-pcd"); if (!ta) return; var w = ta.closest(".rtw"); if (!w || w.dataset.gk) return; w.dataset.gk = "1";
    var h = document.createElement("div"); h.className = "gck-hint"; w.parentNode.insertBefore(h, w);
    var ay = w.querySelector(".rtay"); if (ay) ay.textContent = "Tocá el cuadradito de cada producto que ya llegó";
    var ed = w.querySelector(".rted"); if (ed){ pkNbInit(ed, ta, w); pkHojaEst(ed); }
  }, 400);
  /* renglones sin cuadradito (títulos o notas): se guardan con "# " adelante */
  function pkNbInit(ed, ta, w){
    [].forEach.call(ed.children, function(d){
      if (!/^#\s/.test(d.textContent)) return;
      var tw = document.createTreeWalker(d, NodeFilter.SHOW_TEXT), n = tw.nextNode();
      if (n){ n.nodeValue = n.nodeValue.replace(/^#\s+/, ""); d.dataset.nb = "1"; }
    });
    ed.addEventListener("input", function(){ pkNbSync(ed, ta); });
    var bar = w.querySelector(".rtb"), ay = bar && bar.querySelector(".rtay");
    function lineas(){ var sel = window.getSelection(); if (!sel.rangeCount) return []; var r = sel.getRangeAt(0); return [].filter.call(ed.children, function(d){ return r.intersectsNode(d) && d.textContent.trim(); }); }
    function boton(lbl, tt, fn){ var b = document.createElement("button"); b.type = "button"; b.className = "rtbtn gck-b"; b.textContent = lbl; b.title = tt; b.onmousedown = function(e){ e.preventDefault(); }; b.onclick = function(e){ e.preventDefault(); fn(); }; if (bar) bar.insertBefore(b, ay || null); }
    boton("☐ Cuadradito", "Pone o saca el cuadradito en los renglones donde está el cursor", function(){
      var L = lineas(); if (!L.length){ toast("Poné el cursor en el renglón"); return; }
      var saco = L.some(function(d){ return !d.dataset.nb; });
      L.forEach(function(d){ if (saco){ d.dataset.nb = "1"; delete d.dataset.done; } else delete d.dataset.nb; });
      ed.dispatchEvent(new Event("input", { bubbles: true })); pkHojaEst(ed);
    });
    boton("↵ Separar", "Si pegaste varios productos en un renglón separados por comas, los pone uno por renglón", function(){
      var L = lineas(), hubo = false;
      L.forEach(function(d){ var ps = d.textContent.split(/\s*[,;]\s*/).map(function(x){ return x.trim(); }).filter(Boolean); if (ps.length < 2) return; hubo = true;
        ps.forEach(function(p){ var nd = document.createElement("div"); nd.textContent = p; ed.insertBefore(nd, d); }); d.remove(); });
      if (!hubo){ toast("Ese renglón no tiene comas para separar"); return; }
      ed.dispatchEvent(new Event("input", { bubbles: true })); pkHojaEst(ed);
    });
  }
  function pkNbSync(ed, ta){
    [].forEach.call(ed.querySelectorAll("div[data-nb]"), function(d){ if (!d.textContent.trim()) delete d.dataset.nb; });
    var ds = [].filter.call(ed.children, function(d){ return d.textContent.trim(); }), j = 0;
    ta.value = ta.value.split("\n").map(function(l){ if (!l.trim()) return l; var d = ds[j++]; if (d && d.dataset.nb && !/^#\s/.test(l)) return "# " + l.replace(/^\[[xX ]\]\s*/, ""); return l; }).join("\n");
  }
  (function(){ var s = document.createElement("style"); s.textContent = [
    ".gck{display:flex;flex-direction:column;gap:3px;align-items:flex-start}",
    ".gck-i{display:flex;align-items:flex-start;gap:8px;border:0;background:none;font:inherit;font-size:13px;color:#4a3f3b;text-align:left;padding:2px 6px 2px 2px;margin:0;border-radius:6px;cursor:pointer;line-height:1.35;max-width:100%}",
    ".gck-i:hover{background:#F7F2EE}.gck-i i{flex:none;width:16px;height:16px;border:1.5px solid #C9BDB6;border-radius:4px;background:#fff;margin-top:1px;box-sizing:border-box;display:grid;place-items:center;font-style:normal;font-size:11px;color:#fff}",
    ".gck-i em{display:none;font-style:normal;color:#3F6B4A;font-weight:600;font-size:12px}",
    ".gck-i.on{background:#E3F0E1;color:#2F5A3B}.gck-i.on i{background:#4E8A5A;border-color:#4E8A5A}.gck-i.on i::after{content:'✓'}.gck-i.on em{display:inline}",
    ".gck-c{display:inline-block;font-size:11.5px;font-weight:600;color:#7E5612;background:#F7E6C4;border-radius:6px;padding:2px 8px;margin-bottom:5px}.gck-c.ok{color:#3F6B4A;background:#DDEBDF}",
    ".gck-m{font-size:12px;color:#8C7F79;padding-left:26px}",
    ".pc-tbl select.pc-es-par,.pc-tbl .pc-es.pc-es-par{background:#E9EFD8!important;color:#55702F!important}",
    ".rtw:has(#f-pcd) .rted>div{position:relative;padding-left:30px!important;margin:1px 0!important;border-radius:6px}",
    ".rtw:has(#f-pcd) .rted>div::before{content:''!important;position:absolute;left:5px;top:.28em;width:17px;height:17px;border:1.5px solid #C9BDB6;border-radius:5px;background:#fff;box-sizing:border-box;margin:0!important;cursor:pointer;display:grid!important;place-items:center;font-size:12px;color:#fff}",
    ".rtw:has(#f-pcd) .rted>div:has(>br:only-child)::before{display:none!important}",
    ".rtw:has(#f-pcd) .rted>div[data-done]{background:#E3F0E1!important;color:#2F5A3B!important;padding-right:6px!important}",
    ".rtw:has(#f-pcd) .rted>div[data-done]::before{content:'✓'!important;background:#4E8A5A;border-color:#4E8A5A}",
    ".rtw:has(#f-pcd) .rted>div[data-done]::after{content:' (entregado)';color:#3F6B4A;font-weight:600;font-size:12.5px}",
    ".gck-t{font-size:12.5px;font-weight:600;color:#8C7F79;padding:4px 0 1px}",
    ".rtw:has(#f-pcd) .rted>div[data-nb]{padding-left:8px!important;font-weight:600;color:#8C7F79}.rtw:has(#f-pcd) .rted>div[data-nb]::before,.rtw:has(#f-pcd) .rted>div[data-nb]::after{display:none!important}",
    ".rtb .gck-b{width:auto!important;padding:0 10px!important;white-space:nowrap;font-size:13px}",
    ".gck-hint{font-size:13px;font-weight:600;color:#55702F;margin:0 0 6px}.gck-hint:empty{display:none}"
  ].join(""); document.head.appendChild(s); })();
  /* ===================== Panel de Luci ===================== */
  function luNom(x){ return x === "pau" ? "Pau" : x === "euge" ? "Euge" : (x || ""); }
  function luQuien(m){ if (m.dup) return '<div class="lu-qr">✓ ' + esc(m.dup) + '</div>'; return m.porResp ? '<div class="lu-qr">Lo respondió ' + esc(luNom(m.porResp)) + (m.resAt ? " · " + hora(m.resAt) + (new Date(m.resAt).toDateString() !== new Date().toDateString() ? " del " + new Date(m.resAt).getDate() + "/" + (new Date(m.resAt).getMonth() + 1) : "") : "") + '</div>' : ""; }
  function luVisible(){ return V.vista === "luci" && ROOT && ROOT.isConnected; }
  function luRepintar(){ if (!luVisible()) return; var ae = document.activeElement; if (ae && ROOT.contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName)) return; pintar(); }
  /* renglones de pedidos: sacar marcas de tildado y formato */
  function skLimpia(l){ return String(l).replace(/^\s*\[[ xX]\]\s*/, "").replace(/\*\*|~~|__|==/g, "").replace(/^[-•*]\s*/, "").trim(); }
  function skParse(l, arm){
    l = skLimpia(l); var m = l.match(/^(\d+)\s*(?:x|u|un|unid\w*)?\.?\s+(.+)$/i) || l.match(/^(.+?)\s*x\s*(\d+)$/i); if (!m) return { sin: l };
    var q = /^\d+$/.test(m[1]) ? +m[1] : +m[2], txt = /^\d+$/.test(m[1]) ? m[2] : m[1], s = skBuscarT(txt, arm ? "armazon" : "terminado");
    return s ? { sid: s.id, n: q } : { sin: l };
  }
  function luHash(s){ var h = 0; String(s).split("").forEach(function(c){ h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return h.toString(36); }
  /* entrega parcial: cuando se tildan renglones de un pedido, Luci pregunta qué va a stock y qué a ventas (una vez por renglón) */
  var SKP = {};
  function skParcial(pv, d){
    if (finde()) return; var key = "stl-" + pv.id + "-" + d.id; if (SKP[key]) return; SKP[key] = 1;
    var ls = String(d.detalle || "").split("\n").filter(function(l){ return /^\s*\[[xX]\]/.test(l); }).map(skLimpia).filter(Boolean);
    sb().from("registros").select("data").eq("tabla", "luci_stl").eq("id", key).then(function(r){
      var rec = r && r.data && r.data[0] && r.data[0].data, asked = rec ? rec.asked || [] : null;
      var ref = d.etapaAt || Date.parse((d.fecha || "2000-01-01") + "T12:00:00");
      function marca(lista){ return sb().from("registros").upsert({ tabla: "luci_stl", id: key, data: { id: key, asked: lista }, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id" }); }
      if (!asked && ref < (ST0.t1 || ST0.ts)) return marca(ls);
      asked = asked || [];
      var nuevos = ls.filter(function(l){ return asked.indexOf(l) < 0; }); if (!nuevos.length) return;
      var items = [], sin = []; nuevos.forEach(function(l){ var p = skParse(l); if (p.sid) items.push({ sid: p.sid, n: p.n }); else sin.push(p.sin); });
      var id = "luci-stl-" + pv.id + "-" + d.id + "-" + luHash(nuevos.join("|")), tit = "📦 Llegó una parte del pedido de " + pv.proveedor + " (" + fcorta(d.fecha) + ").";
      return marca(asked.concat(nuevos)).then(function(){
        if (items.length) return skReparto(id, tit + (sin.length ? "\nNo encontré en stock: " + sin.join(" · ") + " (si va a stock, cargalo con /entra)." : ""), items, pv.proveedor + ": llegó una parte, ¿qué va a stock?", pv.proveedor);
        return skCard(id, tit + "\nLlegó: " + sin.join(" · ") + "\nNo lo encontré en el stock. Si va a stock, cargalo con /entra.", null, pv.proveedor + ": llegó una parte");
      });
    }).then(function(){ SKP[key] = 0; }, function(){ SKP[key] = 0; });
  }
  /* Grass: cada remito nuevo → Luci pregunta qué vino y lo reparte entre stock y ventas */
  function skGrass(){
    if (finde()) return;
    var r = (ST().config || []).find(function(x){ return x.id === "cc_grass"; }), fs = ((r && r.datos) || {}).facturas || [];
    var d0 = ST0.ts ? new Date(ST0.t1 || ST0.ts) : null; if (!d0) return;
    var desde = d0.getFullYear() + "-" + String(d0.getMonth() + 1).padStart(2, "0") + "-" + String(d0.getDate()).padStart(2, "0");
    fs.filter(function(f){ return f.tipo === "remito" && String(f.fecha || "") >= desde; }).forEach(function(f){
      var lin = f.linea === "kronos" ? "Kronos" : "Grass";
      skCard("luci-grr-" + f.id, "📦 Cargaron el remito " + (f.num ? "N° " + f.num + " " : "") + "de " + lin + " (" + fcorta(f.fecha) + ").\n¿Qué vino? Pegámelo acá abajo, un producto por renglón con la cantidad adelante, y les digo qué va a stock y qué a ventas.", { tipo: "grass", linea: lin, num: f.num || "", fecha: f.fecha || "" }, lin + ": ¿qué vino en el remito?");
    });
  }
  function grBt(m){
    return '<div class="bt lu-gr"><textarea data-grt="' + esc(m.id) + '" rows="4" placeholder="Ej:&#10;4 Colgante Puglia bamboo&#10;2 Colgante Cinque Terre"></textarea>' +
      '<button class="dk" data-lc="' + esc(m.id) + '" data-x="gr">Listo, repartir</button><button data-lc="' + esc(m.id) + '" data-x="grno">No vino nada para stock</button></div>';
  }
  function grListo(m, x, box){
    if (x === "grno"){ lcMarcar(m, "no"); return; }
    var ta = box && box.querySelector('textarea[data-grt="' + m.id + '"]'), t = ta ? ta.value.trim() : "";
    if (!t){ toast("Pegá qué vino en el remito"); if (ta) ta.focus(); return; }
    var items = [], sin = [];
    t.split(/\n|,/).map(function(l){ return l.trim(); }).filter(Boolean).forEach(function(l){ var p = skParse(l); if (p.sid) items.push({ sid: p.sid, n: p.n }); else sin.push(p.sin); });
    lcMarcar(m, "ok");
    var a = m.acc, tit = "📦 Remito " + (a.num ? "N° " + a.num + " " : "") + "de " + a.linea + ".";
    if (items.length) skReparto("luci-grq-" + m.id.replace(/^luci-grr-/, "") + "-" + luHash(t), tit + (sin.length ? "\nNo encontré en stock: " + sin.join(" · ") + " (si va a stock, cargalo con /entra)." : ""), items, a.linea + ": ¿qué va a stock?", a.linea).then(function(){ lcLeer(); });
    else luci("No encontré esos productos en el stock 🙈 Revisá cómo están escritos o cargalos con /entra.");
  }
  /* antes de responder: fijarse que la otra no lo haya respondido ya */
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("[data-lc]"); if (!b) return;
    var x = b.dataset.x; if (x === "del" || x === "c0" || x === "seg") return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var id = b.dataset.lc, i = b.dataset.i, m = (LC.msgs || []).find(function(z){ return z.id === id; }); if (!m || m.est || m.chk) return;
    var box = b.closest(".b, .lq") || document;
    m.chk = true;
    sb().from("registros").select("data").eq("tabla", "chat").eq("id", id).limit(1).then(function(r){
      m.chk = false; var d = r && r.data && r.data[0] && r.data[0].data;
      if (d && d.est && !(d.est === "haciendo" && Date.now() - (d.resAt || 0) > LCMED)){ m.est = d.est; m.porResp = d.porResp; m.resAt = d.resAt; m.elegido = d.elegido; m.res = d.res; lcPintar(); luRepintar(); toast("Esto ya lo respondió " + (d.porResp ? luNom(d.porResp) : "la otra") + " ✓"); return; }
      if (m.acc && m.acc.tipo === "grass"){ grListo(m, x, box); return; }
      lcAccion(id, x, i); setTimeout(luRepintar, 300);
    }, function(){ m.chk = false; lcAccion(id, x, i); });
  }, true);
  /* casilleros del reparto dentro del panel */
  function luRv(e){
    var t = e.target; if (!t || !t.dataset || !t.dataset.rv || !t.closest("#nfiRoot")) return; LC.rv = LC.rv || {};
    var v = t.type === "checkbox" ? t.checked : t.value; (LC.rv[t.dataset.rv] = LC.rv[t.dataset.rv] || {})[t.dataset.ri] = v;
    if (t.dataset.n){ var k = Math.max(0, Math.min(+t.dataset.n, +v || 0)), sp = t.closest(".rpr") && t.closest(".rpr").querySelector("span b"); if (sp) sp.textContent = (+t.dataset.n - k); }
  }
  document.addEventListener("input", luRv, true); document.addEventListener("change", luRv, true);
  document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest("#nfiRoot [data-ld]"); if (!b) return; e.preventDefault(); e.stopPropagation(); if (b.dataset.ld === "chat") lcAbrir(); }, true);
  var LUD = { sig: null, ska: false };
  setInterval(function(){ if (!luVisible() || document.hidden) return; var sg = LC.sig + (ST().bzData ? "|v" : ""); if (sg !== LUD.sig){ LUD.sig = sg; luRepintar(); } }, 2500);
  var DIAS7 = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], DIAC = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  function luISO(d){ return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  var LUTAG = { reparto: ["STOCK", "#E2EBDB", "#3F5E31"], sep: ["DÍA CERO", "#E2EBDB", "#3F5E31"], tejstk: ["TEJEDORAS", "#E2EBDB", "#3F5E31"], visto: ["AVISO", "#F7E6C4", "#7E5612"], pedok: ["PEDIDO", "#E4ECF5", "#46618A"], elegir: ["ELEGIR", "#ECE7F3", "#6A4E86"], grass: ["GRASS", "#E0EEEB", "#3C6E66"] };
  function luQ(m){
    var a = m.acc, tg = LUTAG[a.tipo] || ["CONFIRMAR", "#F3E4EA", "#8A4F65"], ls = String(lcTexto(m) || "").replace(/@(Pau|Euge)\s*/g, "").split("\n");
    return '<div class="lq' + (m.est ? " hecha" : "") + '"><div class="lq-t"><span class="lq-tag" style="background:' + tg[1] + ';color:' + tg[2] + '">' + tg[0] + '</span>' + hora(m.creado) + (new Date(m.creado).toDateString() !== new Date().toDateString() ? " · " + new Date(m.creado).getDate() + "/" + (new Date(m.creado).getMonth() + 1) : "") + '</div>' +
      '<p><b>' + esc(ls[0]) + '</b>' + (ls.length > 1 ? "<br>" + ls.slice(1).map(esc).join("<br>") : "") + '</p><div class="b">' + lcBt(m) + '</div></div>';
  }
  function luSemana(){
    var out = [], hoy = new Date(), h0 = luISO(hoy), h7 = luISO(new Date(Date.now() + 6 * 864e5)), plata7 = 0;
    for (var k = 0; k < 7; k++){ var dd = new Date(Date.now() + k * 864e5), w = dd.getDay(), f = luISO(dd);
      if (w === 2) out.push({ f: f, t: "Etiquetas a Andrés (Vía Cargo)", s: "Lucas retira los pedidos" });
      if (w === 2 || w === 4) out.push({ f: f, t: "Empaqueta Damián · 9:00", s: "" }); }
    provs().forEach(function(pv){ pedidosDe(pv).forEach(function(d){
      var sal = Math.max(0, (+d.total || 0) - pagado(d)); if (!sal || !d.vence || d.vence > h7) return;
      plata7 += sal; out.push({ f: d.vence < h0 ? h0 : d.vence, t: (d.vence < h0 ? "Vencido · " : "Vence pago a ") + pv.proveedor, s: plata(sal), r: d.vence < h0, m: sal });
    }); });
    var r = (ST().config || []).find(function(x){ return x.id === "cc_grass"; }), gd = (r && r.datos) || {}, fs = (gd.facturas || []).slice().sort(function(a, b){ return String(a.fecha || "").localeCompare(String(b.fecha || "")); }), pg = (gd.pagos || []).reduce(function(t, p){ return t + (+p.monto || 0); }, 0);
    fs.forEach(function(f){ var t = +f.monto || 0, x = Math.min(t, pg); pg -= x; var s = t - x; if (s <= 0.5 || !f.fecha) return;
      var v = new Date(+f.fecha.slice(0, 4), +f.fecha.slice(5, 7), +f.fecha.slice(8, 10)), vi = luISO(v); if (vi > h7) return;
      plata7 += s; out.push({ f: vi < h0 ? h0 : vi, t: (vi < h0 ? "Vencido · " : "Vence ") + (f.linea === "kronos" ? "Kronos" : "Grass") + (f.num ? " " + f.num : ""), s: plata(s), r: vi < h0, m: s, g: f.linea === "kronos" ? "Kronos" : "Grass", v: vi }); });
    out.sort(function(a, b){ return (b.r ? 1 : 0) - (a.r ? 1 : 0) || a.f.localeCompare(b.f); });
    return { items: out, plata: plata7 };
  }
  function luEsperando(){
    if (!ST0.f) return []; try { return skLibre().filter(function(o){ return o.n > 0; }); } catch(e){ return []; }
  }
  function luSeparar(){ if (!ST0.f) return []; try { return skLibre().filter(function(o){ return o.hay > 0; }); } catch(e){ return []; } }
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("#nfiRoot [data-lsep]"); if (!b) return; e.preventDefault(); e.stopPropagation(); if (b.disabled) return;
    var o = luSeparar()[+b.dataset.lsep]; if (!o || o.v !== b.dataset.v){ luRepintar(); return; }
    b.disabled = true; b.textContent = "Separando…"; var por = {}; por[o.sid] = o.hay;
    ejecutar({ cmd: "stkmov", b: { sep: 1, items: [{ sid: o.sid, n: -o.hay }], asig: { v: o.v, por: por } } }).then(function(t){ toast(String(t).split("\n").length > 1 ? "Listo ✓ Separado para " + o.v : t); luRepintar(); }, function(){ toast("No se pudo guardar. Probá de nuevo"); luRepintar(); });
  }, true);
  var LUSOP = [["Stock con cada venta", "avisa si falta", 1], ["Retiros de tejedoras", "stock / ventas", 1], ["Pedidos que llegan", "stock / ventas", 1], ["Entregas parciales", "lo que se tilda", 1], ["Remitos de Grass", "qué vino", 1], ["Etiquetas y empaque", "martes y jueves", 1], ["Pagos y vencimientos", "proveedores y Grass", 1], ["Conteo semanal", "5 productos", 0], ["Reclamo por falla", "a proveedor", 0], ["Aviso de aumentos", "precios", 0]];
  /* del 1 al 10: catálogo a mayoristas y "bienvenido el mes" a minoristas. Luci los prepara, ustedes los mandan */
  function luMails(){ var m = window.__nvMailMes; if (!m) return []; return m.faltan().filter(function(c){ var z = LZZ["mail-" + c + "-" + m.clave()]; return !(z && z >= hoyISO()); }); }
  function luMailsHtml(L){
    if (!L.length) return ""; var m = window.__nvMailMes, me = m.mes(), t = m.temas(), i = m.tema();
    function bts(c){ return '<div class="lm-b"><button type="button" class="nlu-btn dk" data-a="lu-mm" data-x="ir" data-c="' + c + '">Revisar y mandar</button><button type="button" class="nlu-btn" data-a="lu-mm" data-x="zz" data-c="' + c + '">Mañana</button></div>'; }
    return '<div class="ld-c lm"><h3>💌 ' + (L.length > 1 ? "Empezó " + me + ": hay 2 mails para mandar" : "Falta un mail de " + me) + '</h3><p class="ld-sub">Del 1 al 10. Se los dejo preparados: ustedes los revisan y los mandan.</p><div class="lm-g' + (L.length > 1 ? "" : " uno") + '">' +
      (L.indexOf("may") >= 0 ? '<div class="lm-i"><b>Mayoristas: catálogo de ' + me + '</b><small>Para los que tienen mail cargado</small>' + bts("may") + '</div>' : "") +
      (L.indexOf("min") >= 0 ? '<div class="lm-i"><b>Minoristas: bienvenido ' + me + '</b><small>Elegí un tema y armo el mail</small><div class="lm-t">' + t.map(function(x, k){ return '<button type="button" data-a="lu-mm" data-x="tema" data-i="' + k + '" aria-pressed="' + (k === i) + '">' + esc(x[0]) + '</button>'; }).join("") + '</div>' + bts("min") + '</div>' : "") + '</div></div>';
  }
  window.__nvLuMails = function(){ luRepintar(); };
  /* lo avisa en el chat el primer día hábil del mes y otra vez el último hábil antes del 10, si todavía falta alguno */
  var LUMM = 0;
  function luciMails(){
    var m = window.__nvMailMes; if (!m || !sb() || !(LOADED || ST().loaded) || Date.now() - LUMM < 10 * 60e3 || finde()) return;
    var d = new Date(), dia = d.getDate(); if (dia > 10 || d.getHours() < 9) return; LUMM = Date.now();
    m.leer().then(function(ok){
      var L = m.faltan(); if (!ok || !L.length) return;
      var u = new Date(d.getFullYear(), d.getMonth(), 10); while (u.getDay() === 0 || u.getDay() === 6) u.setDate(u.getDate() - 1);
      var fin = dia >= u.getDate(), id = "luci-mail-" + m.clave() + (fin ? "-fin" : ""), me = m.mes(), now = Date.now();
      var q = L.length > 1 ? "el catálogo a mayoristas y el «Bienvenido " + me + "» a minoristas" : L[0] === "may" ? "el catálogo a mayoristas" : "el «Bienvenido " + me + "» a minoristas";
      var tx = "@Pau @Euge " + (fin ? "Último aviso del mes: todavía falta mandar " + q + " 💌" : "Empezó " + me + " 💌 Falta mandar " + q + ".") + "\nEntrá a Luci y tocá «Revisar y mandar»: te lo dejo preparado y lo mandás vos.";
      sb().from("registros").select("id").eq("tabla", "chat").eq("id", id).then(function(r){
        if (r.error || (r.data && r.data.length)) return;
        sb().from("registros").upsert({ tabla: "chat", id: id, data: { id: id, adj: [], por: "luci", reac: {}, canal: "luci", texto: tx, creado: now, borrado: false, cambiado: now }, borrado: false, actualizado: new Date().toISOString(), por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(w){ if (!w.error){ luciPush(fin ? "Falta mandar un mail de " + me + " 💌" : "Empezó " + me + ": hay mails para mandar 💌", id); lcLeer(); } });
      });
    }, function(){ LUMM = 0; });
  }
  setInterval(function(){ try { luciMails(); } catch(e){} }, 60000);
  /* ---------- __luPed: junta las tareas "Pedir…" por proveedor y arma un solo mensaje. Nunca lo manda sola ---------- */
  var LPQ = {}, LPX = {}, LPG = [];
  function lpLee(t){
    var x = String(t.titulo || "").replace(/\s+/g, " ").trim(), suf = "", v = "", m = x.match(/ · (?:(?:ventas?|pedidos?) (.+)|(WEB .+))$/i);
    if (m){ suf = m[0]; v = (m[1] || m[2]).trim(); x = x.slice(0, m.index).trim(); }
    if (/\bretiro\b|devoluci|presupuesto/i.test(x)) return null;
    if ((m = x.match(/^tejer (\d+) (.+?) y pedir (\d+) armaz\S* al herrero$/i))) return { t: t, suf: suf, v: v, arm: 1, n: +m[3], p: m[2], te: +m[1] + +m[3], a: "herrero" };
    if ((m = x.match(/^pedir (?:(\d+) )?armaz\S* (?:de )?(.+?) al? herrero( y .*)?$/i))) return { t: t, suf: suf, v: v, arm: 1, n: +m[1] || 0, p: m[2], te: m[3] ? +m[1] || 0 : 0, tj: !!m[3], a: "herrero" };
    if ((m = x.match(/^pedir (?:(\d+) )?(.+) al? (.+)$/i))) return { t: t, suf: suf, v: v, n: +m[1] || 0, p: m[2], a: m[3] };
    if ((m = x.match(/^reponer (\d+) (.+)$/i))) return { t: t, suf: suf, v: v, n: +m[1], p: m[2], a: "proveedor" };
    return null;
  }
  function lpProv(a, p){
    if (/^proveedor$/i.test(a)){
      var id = SKAL["prov:" + nrm(p)], ap = id && provs().filter(function(z){ return String(z.id) === String(id); })[0]; if (ap) return ap;
      a = skProveedor(skBuscar(p, "terminado") || { producto: p }); if (!a) return { id: "", proveedor: "" };
    }
    if (/herrer|gabriel/i.test(a)) return provs().filter(traeEl)[0] || { id: "", proveedor: "Herrero" };
    var n = nrm(a), P = provs().filter(function(z){ return nrm(z.proveedor) === n; })[0] || provs().filter(function(z){ return n.length > 3 && nrm(z.proveedor).split(" ")[0] === n.split(" ")[0]; })[0];
    return P || (LU_EXT[n] || n === "kronos" ? { id: "", proveedor: a.charAt(0).toUpperCase() + a.slice(1) } : null);
  }
  function lpNom(o){ if (!o.arm) return o.p; var A = skArmazones(o.p); return A.length === 1 ? A[0].producto : o.p; }
  function lpGrupos(){
    try { skAlias(); } catch(e){}
    var G = {}, LIB = []; try { if (ST0.f) LIB = skLibre(); } catch(e){}
    (ST().tareas || []).forEach(function(t){
      if (!t || t.borrado || t.rep || (t.estado !== "pendiente" && t.estado !== "haciendo")) return;
      var o = lpLee(t); if (!o) return; var pv = lpProv(o.a, o.p); if (!pv) return;
      /* si desde que se creó la tarea entró stock, se pide solo lo que todavía falta */
      var s = !o.arm && o.n && o.v && skBuscar(o.p, "terminado"), des = 0;
      if (s){ var vs = o.v.split(/, | y /), F = vs.map(function(v){ return LIB.filter(function(z){ return String(z.sid) === String(s.id) && nrm(z.v) === nrm(v); })[0]; }); if (F.every(Boolean)){ var nec = F.reduce(function(a, z){ return a + z.n; }, 0); if (!nec) return; if (nec < o.n){ des = o.n - nec; o.n = nec; } } }
      var k = pv.id || nrm(pv.proveedor) || "sin", g = G[k] = G[k] || { k: String(k), pv: pv, L: {}, ts: 0, vs: [] }, nom = lpNom(o), kl = nrm(nom) + (o.n ? "" : "|s");
      var l = g.L[kl] = g.L[kl] || { k: k + "|" + kl, p: nom, n: 0, os: [] }; l.n += o.n; l.os.push(o); g.ts++; g.des = (g.des || 0) + des; if (o.v && g.vs.indexOf(o.v) < 0) g.vs.push(o.v);
    });
    return Object.keys(G).map(function(k){ var g = G[k]; g.L = Object.keys(g.L).map(function(z){ return g.L[z]; }); return g; })
      .filter(function(g){ var z = LZZ["ped-" + g.k]; return !(z && z >= hoyISO()); }).sort(function(a, b){ return a.pv.proveedor ? b.pv.proveedor ? a.pv.proveedor.localeCompare(b.pv.proveedor) : -1 : 1; });
  }
  function lpCant(l){ var q = LPQ[l.k]; return q == null ? (l.n || 1) : q; }
  function lpExtra(g){ return String(LPX[g.k] || "").split("\n").map(function(x){ return x.trim(); }).filter(Boolean); }
  function lpLineas(g){ return g.L.filter(function(l){ return lpCant(l) > 0; }).map(function(l){ return (l.n || LPQ[l.k] ? lpCant(l) + " " : "") + l.p; }).concat(lpExtra(g)); }
  function lpNombre(g){ return traeEl(g.pv) || /herrero/i.test(g.pv.proveedor) ? "Gabriel" : g.pv.proveedor; }
  function lpMsg(g){ var her = lpNombre(g) === "Gabriel";
    return luSaludo(her ? "Hola Gabi" : "Hola") + (her ? "Te encargo estos armazones:" : "Te hago un pedido:") + "\n" + lpLineas(g).map(function(l){ return "• " + l; }).join("\n") + "\n" + (her ? "Para cuando los tendrias?" : "Me pasas el total y para cuando estaria?"); }
  /* ¿ya hay un pedido sin llegar con estos mismos productos? */
  function lpYaHay(g){ if (!g.pv.id) return null; return pedidosDe(g.pv).filter(function(d){ if (!d || d.borrado || etapaDe(g.pv, d) === "deposito") return false; var X = lineas(d).map(function(z){ return nrm(z).replace(/^\d+ /, ""); }); return g.L.some(function(l){ return X.indexOf(nrm(l.p)) >= 0; }); })[0] || null; }
  function lpHtml(L){
    if (!L.length) return "";
    return '<div class="ld-c lm lp"><h3>🛍️ ' + (L.length > 1 ? "Hay " + L.length + " pedidos para hacer" : "Hay un pedido para hacer") + '</h3><p class="ld-sub">Junté lo que falta de cada proveedor. Ustedes lo mandan; yo después lo anoto y cierro las tareas.</p><div class="lm-g' + (L.length > 1 ? "" : " uno") + '">' +
      L.map(function(g, i){
        function bt(x, tx, c){ return '<button type="button" class="nlu-btn ' + (c || "") + '" data-a="lu-ped" data-x="' + x + '" data-i="' + i + '" data-k="' + esc(g.k) + '">' + tx + '</button>'; }
        var ya = g.pv.proveedor && lpYaHay(g), hay = lpLineas(g).length;
        return '<div class="lm-i"><b>' + esc(g.pv.proveedor ? lpNombre(g) : "¿A quién se lo pedimos?") + '</b><small>' + (g.vs.length ? (g.vs.length > 1 ? "Para las ventas " : "Para la venta ") + esc(g.vs.join(", ")) : g.ts + (g.ts > 1 ? " tareas" : " tarea")) + (g.des ? " · ya descontado lo que hay en stock" : "") + '</small>' +
          (g.pv.proveedor ? '<div class="nlu-tx lp-tx">' + esc(lpMsg(g)) + '</div>' + (ya ? '<small class="lp-ya">Ojo: ya hay un pedido del ' + fcorta(ya.fecha) + ' con algo de esto.</small>' : "") +
            '<div class="lm-b">' + (hay ? bt("wa", "Abrir en WhatsApp", "wa") + bt("ya", "Ya lo pedí") : "") + bt("ed", "Cambiar") + bt("zz", "Mañana", "ghost") + '</div>'
          : '<div class="lp-sin">' + g.L.map(function(l){ return '<label><span>' + esc((l.n ? l.n + " " : "") + l.p) + '</span><select data-lpv="' + esc(l.os[0].p) + '" aria-label="Proveedor de ' + esc(l.p) + '"><option value="">Elegir proveedor…</option>' + provs().map(function(p){ return '<option value="' + esc(p.id) + '">' + esc(p.proveedor) + '</option>'; }).join("") + '</select></label>'; }).join("") + '</div>') + '</div>';
      }).join("") + '</div></div>';
  }
  document.addEventListener("change", function(e){ var s = e.target; if (!s || !s.dataset || !s.dataset.lpv || !s.value) return; var id = s.value; skAprende(s.dataset.lpv, "prov", id); s.blur(); toast("Anotado ✓ Me lo acuerdo para la próxima"); luRepintar(); }, true);
  function lpClick(el){
    var g = LPG.filter(function(z){ return z.k === el.dataset.k; })[0], x = el.dataset.x; if (!g){ luRepintar(); return; }
    if (x === "zz"){ toast("Dale, te lo recuerdo mañana"); lsbGuardar("zz-", { id: "ped-" + g.k }, { hasta: hoyISO() }); }
    else if (x === "ed") lpEditar(g);
    else if (x === "ya") lpCerrar(g);
    else if (x === "wa"){ window.open("https://wa.me/" + luTel(g.pv) + "?text=" + encodeURIComponent(lpMsg(g)), "_blank", "noopener"); lpCerrar(g, 1); }
  }
  function lpEditar(g){
    hoja('<h5 class="nfi-sh-t">Pedido para ' + esc(lpNombre(g)) + '</h5><p class="nlu-hp">Poné 0 en lo que no quieras pedir ahora: la tarea queda abierta.</p>' +
      g.L.map(function(l, i){ return '<div class="nlu-ll"><span>' + esc(l.p) + '</span><label><input type="number" inputmode="numeric" min="0" max="999" data-k="' + i + '" value="' + lpCant(l) + '" aria-label="Cantidad de ' + esc(l.p) + '"></label></div>'; }).join("") +
      '<label class="lp-mas">¿Sumamos algo más? Un producto por renglón<textarea id="lpX" class="nlu-ta" rows="3" placeholder="Ej: 2 Aplique Pisa"></textarea></label><div class="nfi-sh-btns"><button class="npl-btn" id="lpN">Cancelar</button><button class="nlu-btn dk" id="lpG">Guardar</button></div>', function(hj, cerrar){
        hj.querySelector("#lpX").value = LPX[g.k] || ""; hj.querySelector("#lpN").onclick = cerrar;
        hj.querySelector("#lpG").onclick = function(){
          [].forEach.call(hj.querySelectorAll("[data-k]"), function(z){ var l = g.L[+z.dataset.k], q = Math.max(0, Math.min(999, parseInt(z.value, 10) || 0)); LPQ[l.k] = q; });
          LPX[g.k] = hj.querySelector("#lpX").value.trim(); cerrar(); luRepintar();
        };
      }, true);
  }
  function lpCerrar(g, wa){
    var ya = lpYaHay(g), n = lpLineas(g).length, an = !!g.pv.id;
    hoja('<h5 class="nfi-sh-t">' + (wa ? "¿Se lo mandaste a " : "¿Ya se lo pediste a ") + esc(lpNombre(g)) + '?</h5><p class="nlu-hp">' + (an ? "Si decís que sí, anoto el pedido en Proveedores y cierro las tareas." : "Si decís que sí, cierro las tareas.") + (ya ? " Ya hay uno del " + fcorta(ya.fecha) + ": si es el mismo, no lo anoto de nuevo." : "") + '</p><div class="nlu-det">' + lpLineas(g).map(esc).join("<br>") + '</div><div class="nfi-sh-btns" style="margin-top:14px;flex-wrap:wrap"><button class="npl-btn" id="lpN">Todavía no</button>' + (ya ? '<button class="npl-btn" id="lpM">Es el mismo</button>' : "") + '<button class="nlu-btn dk" id="lpS">Sí, ya lo pedí</button></div>', function(hj, cerrar){
      function ir(anotar){ [].forEach.call(hj.querySelectorAll("button"), function(b){ b.disabled = true; });
        lpHacer(g, anotar).then(function(r){ cerrar(); toast(r); luRepintar(); }, function(){ [].forEach.call(hj.querySelectorAll("button"), function(b){ b.disabled = false; }); toast("No se pudo guardar. Fijate la conexión y probá de nuevo"); }); }
      hj.querySelector("#lpN").onclick = cerrar; hj.querySelector("#lpS").onclick = function(){ ir(an); }; var b = hj.querySelector("#lpM"); if (b) b.onclick = function(){ ir(false); };
    }, true);
  }
  /* qué le pasa a cada tarea según cuánto se pidió */
  function lpTareas(g){
    var R = [], hoy = fcorta(hoyISO()), q0 = lpNombre(g);
    g.L.forEach(function(l){
      var q = lpCant(l), left = q; if (!q) return;
      l.os.forEach(function(o){
        var tk = o.n ? Math.min(o.n, left) : 0, falta = o.n - tk; if (o.n && !tk) return; left -= tk;
        var r = { id: o.t.id, nota: (o.t.nota ? o.t.nota + "\n" : "") + "Pedido a " + q0 + " el " + hoy + (o.n ? ": " + tk + (o.arm ? tk > 1 ? " armazones" : " armazón" : "") : "") + "." };
        if (falta) r.titulo = (o.arm ? (o.te > falta ? "Tejer " + (o.te - falta) + " " + o.p + " y pedir " + falta + " armazones al herrero" : "Pedir " + falta + " armazones de " + o.p + " al herrero" + (o.tj ? " y tejer" : "")) : "Pedir " + falta + " " + o.p + " a " + (g.pv.proveedor || "proveedor")) + o.suf;
        else if (o.te || o.tj) r.titulo = "Tejer " + (o.te ? o.te + " " : "") + o.p + o.suf;
        else r.estado = "hecha";
        R.push(r);
      });
    });
    return R;
  }
  function lpHacer(g, anotar){
    var T = lpTareas(g), D = lpLineas(g), tit = {}; g.L.forEach(function(l){ l.os.forEach(function(o){ tit[o.t.id] = String(o.t.titulo); }); });
    if (!D.length) return Promise.resolve("No hay nada para pedir");
    var ids = T.map(function(r){ return String(r.id); });
    /* mirar lo último guardado: la otra pudo haberlo pedido recién */
    return Promise.all([ids.length ? sb().from("registros").select("id,data,borrado").eq("tabla", "tareas").in("id", ids) : { data: [] }, anotar ? sb().from("registros").select("data").eq("tabla", "proveedores").eq("id", String(g.pv.id)).maybeSingle() : { data: null }]).then(function(Q){
      if (Q[0].error || Q[1].error) throw new Error("sin conexión");
      var viva = {}; (Q[0].data || []).forEach(function(x){ var d = x.data || {}; if (!x.borrado && d.estado !== "hecha" && String(d.titulo) === tit[x.id]) viva[x.id] = 1; });
      if (ids.some(function(i){ return !viva[i]; })) return "Esto cambió recién, puede que ya lo haya pedido la otra. Miralo de nuevo";
      var p = Promise.resolve(), nd = null;
      if (anotar){
        var pv = provs().filter(function(z){ return z.id === g.pv.id; })[0]; if (!pv || !Q[1].data) throw new Error("sin proveedor");
        var id = "pd" + luHash(ids.map(function(i){ return i + tit[i]; }).join("|") + D.join("|")), P = arr((Q[1].data.data || {}).pedidos);
        if (!P.some(function(z){ return z && z.id === id; })){
          nd = { id: id, orden: "", total: 0, vence: "", nota: "", pagos: [], estado: "espera", detalle: D.join("\n"), fecha: hoyISO(), retiro: "", retiroOk: false };
          aplicarEtapa(nd, FLU[tipoDe(pv.proveedor)][0][0]); p = guardarFila("proveedores", { id: pv.id, pedidos: P.concat([nd]) }).then(function(){ pv.pedidos = P.concat([nd]); });
        }
      }
      T.forEach(function(r){ p = p.then(function(){ return guardarFila("tareas", r); }); });
      return p.then(function(){ g.L.forEach(function(l){ delete LPQ[l.k]; }); delete LPX[g.k]; var tj = T.filter(function(r){ return /^Tejer/.test(r.titulo || ""); }).length;
        return (anotar ? "Listo ✓ Pedido anotado" : "Listo ✓ Tareas cerradas") + (tj ? ". Queda la tarea de tejer" : ""); });
    });
  }
  function vLuci(){
    var viejo = vLuciViejo(); if (!provs().length) return viejo;
    if (!LUD.ska){ LUD.ska = true; try { skaCargar().then(function(){ luRepintar(); }); } catch(e){} }
    var ic = viejo.indexOf('<div class="nlu-sec">Cómo vienen los pedidos'), cols = ic >= 0 ? viejo.slice(ic) : "";
    var ia = viejo.indexOf('<div class="nlu-msgs">'), alerts = ia >= 0 && ic > ia ? viejo.slice(ia, ic) : "";
    var P = (LC.msgs || []).filter(function(m){ return m.por === "luci" && m.acc && !m.est && m.acc.tipo !== "seg" && m.acc.tipo !== "conteo" && m.acc.tipo !== "iacmd" && !luDup(m); });
    var H = (LC.msgs || []).filter(function(m){ return m.por === "luci" && m.acc && m.est && m.porResp && (Date.now() - (m.resAt || 0)) < 2 * 864e5; }).slice(-3).reverse();
    var c0 = c0Pend();
    var MM = luMails(); LPG = []; try { LPG = lpGrupos(); } catch(e){ console.warn("pedidos Luci:", e && e.message); } if (window.__nvMailMes) window.__nvMailMes.leer();
    var nA = (LA || []).length + (c0 ? 1 : 0) + MM.length + LPG.length, nNec = P.length + nA, E = luEsperando(), SP = luSeparar(), W = luSemana(), WP = luPagos(), me = soy(), hoy = new Date();
    var urg = P.length ? String(P[0].texto || "").replace(/@(Pau|Euge)\s*/g, "").split("\n")[0] : (LA || []).length ? luTxt(LA[0].t) : "";
    var h = '<div class="ld">';
    h += '<div class="ld-hero"><img src="' + LUCI_IMG + '" alt="Luci"><div class="ld-hx"><b class="ld-ttl">Hola ' + (me ? luNom(me) : "chicas") + ' 👋 Hoy es ' + DIAS7[hoy.getDay()] + '</b><p>' +
      (nNec ? 'Tengo <b>' + nNec + (nNec === 1 ? " cosa" : " cosas") + '</b> que necesito que me respondan.' + (urg ? " Lo primero: " + esc(urg.length > 120 ? urg.slice(0, 117) + "…" : urg) : "") : "Hoy no tengo nada para preguntarles ✓ Todo en orden.") + '</p></div>' +
      '<div class="ld-st"><div class="ld-pill' + (nNec ? " r" : "") + '"><small>Te necesito</small><b>' + nNec + '</b></div><div class="ld-pill' + (E.length ? " a" : "") + '"><small>Esperando mercadería</small><b>' + E.length + '</b></div><div class="ld-pill"><small>Pagos 7 días</small><b>' + (WP.tot ? plata(WP.tot).replace("$ ", "$") : "—") + '</b></div></div></div>';
    h += luMailsHtml(MM) + lpHtml(LPG);
    h += '<div class="ld-g2"><div class="ld-c"><h3>📌 Necesito de ustedes' + (nNec - MM.length - LPG.length ? '<span class="n">' + (nNec - MM.length - LPG.length) + '</span>' : "") + '</h3><p class="ld-sub">Respondé acá mismo. Lo que responde una, le desaparece a la otra.</p>' +
      (c0 ? '<div class="nlu-msg"><div class="nlu-dot" style="background:#E4ECF7">📦</div><div class="t">Hoy contamos todo el stock<small>Por grupos y las dos a la vez, si quieren. Se guarda solo.</small></div><div class="bt"><button class="nlu-btn dk" data-a="lu-c0">Contar ahora</button></div></div>' : "") +
      (P.length ? P.map(luQ).join("") : "") + (alerts ? alerts : "") + (!(nNec - MM.length - LPG.length) ? '<div class="ld-z">Nada pendiente ✓ Cuando algo se trabe, te aviso acá.</div>' : "") +
      (H.length ? '<div class="ld-k">Ya respondido</div>' + H.map(function(m){ return '<div class="ld-hr"><span>' + esc(String(m.texto || "").replace(/@(Pau|Euge)\s*/g, "").split("\n")[0]) + '</span>' + luQuien(m) + '</div>'; }).join("") : "") + '</div>';
    W.items = W.items.filter(function(x){ return !x.m; });
    h += '<div class="ld-col">' + luPagosHtml(WP) + '<div class="ld-c"><h3>📦 Esperando mercadería' + (E.length ? '<span class="n">' + E.length + '</span>' : "") + '</h3><p class="ld-sub">Ventas que no salen hasta que llegue algo. Cuando llega, les pregunto.</p>' +
      (E.length ? E.slice(0, 12).map(function(x){ return '<div class="ld-r"><span class="ld-dot"></span><div class="ld-x">' + esc(x.v) + (x.cli ? " · " + esc(x.cli) : "") + '<small>Falta ' + x.n + " " + esc(x.p) + '</small></div></div>'; }).join("") + (E.length > 12 ? '<div class="ld-z">+' + (E.length - 12) + ' más</div>' : "") :
        '<div class="ld-z">' + (ST0.f ? "No hay ventas esperando mercadería ✓" : "Arranca después del conteo del día cero (martes 1/12).") + '</div>') +
      (SP.length ? '<div class="ld-k">Hay en stock, falta separar</div>' + SP.slice(0, 12).map(function(x, i){ return '<div class="ld-r"><span class="ld-dot" style="background:#77957B"></span><div class="ld-x">' + esc(x.v) + (x.cli ? " · " + esc(x.cli) : "") + '<small>' + x.hay + " " + esc(x.p) + '</small></div><button type="button" class="ld-sep" data-lsep="' + i + '" data-v="' + esc(x.v) + '">Separar ' + x.hay + '</button></div>'; }).join("") : "") + '</div></div></div>';
    var T = []; try { T = todos().filter(function(x){ return x.e !== "deposito"; }).sort(function(a, b){ return String(a.d.fecha || "").localeCompare(String(b.d.fecha || "")); }); } catch(e){}
    h += '<div class="ld-g3"><div class="ld-c"><h3>🗓 Próximos 7 días</h3>' + (W.items.length ? W.items.slice(0, 9).map(function(x){ var d = new Date(x.f + "T12:00:00"); return '<div class="ld-r' + (x.r ? " rr" : "") + '"><div class="ld-d"><small>' + DIAC[d.getDay()] + '</small><b>' + d.getDate() + '</b></div><div class="ld-x">' + esc(x.t) + (x.s ? '<small>' + esc(x.s) + '</small>' : "") + '</div></div>'; }).join("") : '<div class="ld-z">Semana tranquila ✓</div>') + '</div>';
    h += '<div class="ld-c"><h3>🚚 Pedidos en camino' + (T.length ? '<span class="n">' + T.length + '</span>' : "") + '</h3>' + (T.length ? T.slice(0, 7).map(function(x){
        var st = FLU[tipoDe(x.pv.proveedor, x.d)] || [], ix = st.map(function(s){ return s[0]; }).indexOf(x.e), pc = st.length > 1 ? Math.max(8, Math.round(ix / (st.length - 1) * 100)) : 20, ck = pkCuenta(x.d.detalle), sal = Math.max(0, (+x.d.total || 0) - pagado(x.d));
        return '<div class="ld-r" data-a="lu-card" data-pv="' + esc(x.pv.id) + '" data-pid="' + esc(x.d.id) + '" style="cursor:pointer"><div class="ld-x">' + esc(x.pv.proveedor) + '<small>' + esc(ETQ[x.e] || x.e) + (ck.k && ck.k < ck.n ? " · llegó " + ck.k + " de " + ck.n : "") + (sal ? " · falta " + plata(sal) : "") + '</small><div class="ld-bar"><i style="width:' + pc + '%"></i></div></div></div>'; }).join("") : '<div class="ld-z">No hay pedidos en camino.</div>') + '</div>';
    var hechos = LUSOP.filter(function(s){ return s[2]; }).length;
    h += '<div class="ld-c"><h3>✅ Rutina (SOP)</h3><p class="ld-sub">Lo que ya hago sola y lo que falta.</p><div class="ld-bar"><i style="width:' + Math.round(hechos / LUSOP.length * 100) + '%"></i></div><small class="ld-m">' + hechos + ' de ' + LUSOP.length + ' pasos funcionando</small>' +
      '<div class="ld-sop">' + LUSOP.map(function(s){ return '<div class="' + (s[2] ? "ok" : "") + '">' + (s[2] ? "✓ " : "○ ") + esc(s[0]) + '<small>' + esc(s[1]) + '</small></div>'; }).join("") + '</div></div></div>';
    h += '<div class="ld-c ld-chat" data-ld="chat"><img src="' + LUCI_IMG + '" alt=""><div><b>Hablale a Luci</b><small>Preguntale o contale algo («estamos esperando los kits»)</small></div><span class="ld-cb">Abrir chat</span></div>';
    return h + cols.replace('<div class="nlu-sec">Cómo vienen los pedidos', '<div class="nlu-sec" style="margin-top:22px">Todos los pedidos por estado') + '</div>';
  }
  (function(){ var s = document.createElement("style"); s.textContent = [
    "#nfiRoot .nlu-hero,#nfiRoot .nlu-rut{display:none}",
    ".ld-c.lm{margin-top:14px;background:#FDF3F6;border-color:#F6DEE6}.lm-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.lm-g.uno{grid-template-columns:1fr}.lm-i{background:#fff;border:1px solid #F3E4EA;border-radius:var(--lmr,14px);padding:13px 15px;min-width:0;display:flex;flex-direction:column}.lm-i>b{font-weight:500;font-size:15px}.lm-i>small{color:#7A6D64;font-size:13px}.lm-b{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:12px}",
    ".lp-tx{white-space:pre-line;margin-top:10px;overflow-wrap:anywhere}.lp-ya{margin-top:8px;color:#8A4A12!important}.lp-sin label{display:block;padding:10px 0;font-size:14.5px}.lp-sin select{display:block;width:100%;margin-top:6px;border:1px solid #D9CEC7;border-radius:10px;background:#fff;padding:9px 10px;font:inherit;font-size:16px;color:#2A211C}.lp-mas{display:block;font-size:14px;color:#6A5A50;margin-top:12px}.lp-mas textarea{margin-top:6px}",
    ".lm-t{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}.lm-t button{border:1px solid #E8E1DB;background:#fff;border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;color:#2F2624;cursor:pointer;text-align:left}.lm-t button[aria-pressed=true]{background:#5F4C47;border-color:#5F4C47;color:#fff}@media(max-width:760px){.lm-g{grid-template-columns:1fr}}",
    ".ld{font-family:Outfit,system-ui,sans-serif;color:#2F2624}.ld b{font-weight:600}",
    ".ld-hero{display:flex;gap:18px;align-items:center;background:linear-gradient(120deg,#F6E9EE,#FBF4EC);border:1px solid #F0E2E7;border-radius:22px;padding:18px 20px;flex-wrap:wrap}",
    ".ld-hero>img{width:70px;height:70px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 4px #fff,0 0 0 6px #E9D3DC;flex:none}.ld-hx{flex:1;min-width:220px}.ld-ttl{font-size:20px;display:block}.ld-hx p{margin:4px 0 0;color:#5f514b;font-size:14.5px;line-height:1.45}",
    ".ld-st{display:flex;gap:10px;flex-wrap:wrap}.ld-pill{background:#fff;border:1px solid #EFE8E3;border-radius:14px;padding:9px 14px;min-width:112px}.ld-pill small{display:block;color:#8C7F79;font-size:12px}.ld-pill b{font-size:21px}.ld-pill.r b{color:#A3473B}.ld-pill.a b{color:#7E5612}",
    ".ld-g2{display:grid;grid-template-columns:1.35fr 1fr;gap:14px;margin-top:14px}.ld-g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:14px}",
    ".ld-c{background:#fff;border:1px solid #EFE8E3;border-radius:18px;padding:15px 17px;min-width:0}.ld-c h3{margin:0 0 3px;font-size:16.5px;display:flex;align-items:center;gap:8px}.ld-c h3 .n{margin-left:auto;background:#F3E4EA;color:#924767;font-size:12px;border-radius:10px;padding:2px 9px}",
    ".ld-sub{color:#8C7F79;font-size:13px;margin:0 0 12px}.ld-z{color:#8C7F79;font-size:13.5px;padding:8px 0}.ld-k{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#8C7F79;font-weight:600;margin:14px 0 6px}.ld-m{color:#8C7F79;font-size:12.5px}",
    ".lq{border:1px solid #EFE8E3;border-radius:14px;padding:11px 13px;margin-bottom:10px}.lq-t{display:flex;gap:8px;align-items:center;font-size:12px;color:#8C7F79}.lq-tag{border-radius:6px;padding:2px 8px;font-weight:600;font-size:11px}",
    ".lq p{margin:6px 0 8px;font-size:14px;line-height:1.42}.lq .b{background:none!important;padding:0!important;max-width:none!important;box-shadow:none!important}",
    ".lq .bt{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.lq .bt button{border:0;border-radius:10px;padding:8px 13px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;background:#F3EEEA;color:#2F2624}.lq .bt button.dk{background:#924767;color:#fff}",
    ".lq .est{font-size:13px;color:#3F5E31;font-weight:600;white-space:pre-line}.lu-qr{font-size:12px;color:#8C7F79;margin-top:6px}.lu-qr::before{content:'👤 '}",
    ".lu-gr{flex-direction:column;align-items:stretch}.lu-gr textarea{width:100%;box-sizing:border-box;border:1.5px solid #D9CEC7;border-radius:10px;padding:8px 10px;font:inherit;font-size:13.5px;resize:vertical}.lu-gr button{align-self:flex-start}",
    ".ld-hr{display:flex;flex-direction:column;gap:2px;padding:7px 0;border-top:1px solid #F3EEEA;font-size:13px}.ld-hr .lu-qr{margin:0}",
    ".ld-r{display:flex;gap:10px;align-items:center;padding:9px 0;border-top:1px solid #F3EEEA;font-size:14px}.ld-c h3+.ld-r,.ld-sub+.ld-r{border-top:0}.ld-x{flex:1;min-width:0}.ld-x small{display:block;color:#8C7F79;font-size:12.5px}",
    ".ld-sep{border:1px solid #CFDCC8;background:#E2EBDB;color:#3F5E31;border-radius:10px;padding:8px 12px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;flex:none}.ld-sep[disabled]{opacity:.6}",
    ".ld-col{display:grid;gap:14px;align-content:start;min-width:0}.lp-d{width:58px;flex:none;font-size:13px;color:#7A6D64}.rr .lp-d{color:#A3473B;font-weight:600}.lp-m{white-space:nowrap}.lp-r{margin-left:auto;font-weight:400;font-size:12.5px;color:#7A6D64}.lp-t{display:flex;justify-content:space-between;border-top:1px solid #E2D8CF;padding-top:11px;margin-top:2px;font-size:16px}",
    ".nlu-wa{flex-wrap:wrap}.nlu-wa .t{flex:1 1 calc(100% - 50px)!important}.nlu-wa .t small{white-space:normal!important}.nlu-wa .bt{width:100%;flex-wrap:wrap}.nlu-tx{width:100%;box-sizing:border-box;background:#EFF6EE;border-radius:4px 14px 14px 14px;padding:10px 13px;font-size:14px;line-height:1.45}.nlu-st{width:100%;font-size:12.5px;color:#7A6D64}.nlu-btn.wa{background:#3F7D4A;color:#fff;border-color:#3F7D4A}",
    ".cq-h{font-size:14px;color:#6A5A50;margin-bottom:4px}.cq{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 0;border-top:1px solid #F1EBE5;font-size:14.5px}.cq small{display:block;font-size:12.5px;color:#7A6D64}.cq-d{background:#FCF3F5;border-top:0;border-radius:12px;padding:10px 12px;margin-bottom:6px;align-items:flex-end}.cq-d>span:first-child{flex:1;min-width:0}.cq select{width:100%;margin-top:7px;border:1px solid #D9CEC7;border-radius:10px;background:#fff;padding:9px 10px;font:inherit;font-size:16px;color:#2A211C}.cq-n{white-space:nowrap;color:#7A6D64}.cq-n input{width:60px;box-sizing:border-box;border:1px solid #D9CEC7;border-radius:10px;padding:8px 4px;font:inherit;font-size:16px;text-align:center;color:#2A211C}",
    ".nlu-hp{margin:0 0 12px;color:#7A6D64;font-size:14px}.nlu-ta{width:100%;box-sizing:border-box;border:1px solid #D9CEC7;border-radius:12px;padding:11px 13px;font:inherit;font-size:16px;line-height:1.45;margin-bottom:12px;resize:vertical}.nlu-ll{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid #F1EBE5;font-size:14.5px}.nlu-ll label{white-space:nowrap;color:#7A6D64}.nlu-ll input[type=number]{width:62px;border:1px solid #D9CEC7;border-radius:10px;padding:8px;font:inherit;font-size:16px;text-align:center}.nlu-ll input[type=checkbox]{width:22px;height:22px;vertical-align:middle}.nlu-ll~.nfi-sh-btns{margin-top:14px}",
    ".ld-dot{width:9px;height:9px;border-radius:50%;background:#D9A441;flex:none}.ld-d{width:40px;text-align:center;flex:none}.ld-d small{display:block;color:#8C7F79;font-size:10.5px;text-transform:uppercase}.ld-d b{font-size:17px}.ld-r.rr .ld-x{color:#A3473B}",
    ".ld-bar{height:7px;background:#F1EBE6;border-radius:6px;overflow:hidden;margin:6px 0 3px}.ld-bar i{display:block;height:100%;background:linear-gradient(90deg,#B37A92,#924767);border-radius:6px}",
    ".ld-sop{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:10px}.ld-sop div{border:1px solid #EFE8E3;border-radius:11px;padding:8px 10px;font-size:12.5px;color:#6b5d57}.ld-sop div.ok{color:#3F5E31}.ld-sop small{display:block;color:#9A8A82;font-size:11px}",
    ".ld-chat{display:flex;gap:12px;align-items:center;margin-top:14px;cursor:pointer;border-style:dashed;border-color:#E2D3DA}.ld-chat img{width:40px;height:40px;border-radius:50%;object-fit:cover}.ld-chat>div{flex:1}.ld-chat small{display:block;color:#8C7F79;font-size:13px}.ld-cb{background:#924767;color:#fff;border-radius:10px;padding:8px 14px;font-size:13px;font-weight:600}",
    "#nluPane .lu-gr textarea{width:100%;box-sizing:border-box;border:1px solid #D9CEC7;border-radius:10px;padding:8px;font:inherit;font-size:13.5px;margin-bottom:6px}",
    "@media (max-width:900px){.ld-g2,.ld-g3{grid-template-columns:1fr}.ld-sop{grid-template-columns:1fr 1fr}}"
  ].join(""); document.head.appendChild(s); })();
  /* chat: que nunca quede trabado sin traer mensajes nuevos (pasa en el celu al volver de segundo plano) */
  (function(){ var bt = 0, oculto = 0;
    setInterval(function(){ var c = ST().chat; if (!c) return; if (c.busy){ if (!bt) bt = Date.now(); else if (Date.now() - bt > 15000){ c.busy = false; bt = 0; c.t60 = 0; } } else bt = 0; }, 3000);
    document.addEventListener("visibilitychange", function(){ var c = ST().chat; if (!c) return;
      if (document.hidden){ oculto = Date.now(); return; }
      if (c.busy && bt && Date.now() - bt > 4000){ c.busy = false; bt = 0; }
      if (oculto && Date.now() - oculto > 30000 && c.last > 0) c.last = Math.max(1, c.last - 15 * 60e3);
      c.t60 = 0; oculto = 0; });
  })();
  /* Movimientos: "a quién se carga" a la vista (la columna quedaba escondida a la derecha y no dejaba aprobar) */
  setInterval(function(){
    [].forEach.call(document.querySelectorAll(".nvmov-sub .nvmov-al"), function(al){
      if (al.dataset.gq || !/a qui[eé]n se carga/i.test(al.textContent)) return; al.dataset.gq = "1";
      var w = al.closest(".nvmov-sub") && al.closest(".nvmov-sub").parentElement, sel = w && w.querySelector("select.quien"); if (!sel) return;
      al.textContent = "¿A quién se carga? "; al.classList.add("gq-al");
      [["euge", "Euge"], ["pau", "Pau"]].forEach(function(o){ var b = document.createElement("button"); b.type = "button"; b.className = "gq-b"; b.textContent = o[1];
        b.onclick = function(e){ e.stopPropagation(); sel.value = o[0]; sel.dispatchEvent(new Event("change", { bubbles: true })); al.querySelectorAll(".gq-b").forEach(function(x){ x.classList.toggle("on", x === b); }); }; al.appendChild(b); });
    });
  }, 800);
  (function(){ var s = document.createElement("style"); s.textContent = ".gq-al{display:inline-flex!important;align-items:center;gap:6px}.gq-b{border:0;border-radius:999px;padding:3px 10px;font:inherit;font-size:12px;cursor:pointer;background:#fff;color:#3B2418}.gq-b.on{background:#5B3A2E;color:#fff}"; document.head.appendChild(s); })();
  /* Catálogo de la tienda (nombre + foto) para elegir las fotos de cada proveedor */
  var NCAT = "Espejo Salerno|mobiliario-espejo-salerno-2-f57e5b99f241c7cfeb17251486801458\nCadena de hierro|whatsapp-image-2026-01-28-at-11-17-36-am-c8e71feffd550eb94917730707545397\nVel\u00f3n led|5-8b314e58e0ed5428cd17591752677860\nKit el\u00e9ctrico de yute|2-cd1fb3ed0933c6808017422181733946\nTabla cuadrada de Acacia|tabla-cuadrada-a82042fc82adbf5dec17696113287873\nSet Noche Isa|jarra-isa-acf57889a093e35e7c17758252534801\nSet noche Amelia|jarra-amelia-6-1be6de2d99f4b93bc317758254031036\nAlfombra Kitchen Color Natural|alfombra-kitchen-4-979b874ef85e85d4a017756029885976\nSpray Home Arom\u00e1tico|spray-coco-summer-9fdcff330c6688f6c217847295199418\nDifusor Arom\u00e1tico de Varillas|difusor-8c5cd11d4604a147e617847315610416\nAdorno de pared Bosa|adorno-de-pared-gaeta-3-da4d6d1c2cdbb31df117829293595157\nAlfombra de coco Zigzag|23-2a2607ce6f5122ca1917689976489541\nAlfombra Palatino|deco-alfombra-003-3-67e26a859fcddf90a717249490860344\nAdorno de pared Lacio|adorno-lacio-3-7a7ed882f9343e805917834311422674\nCesto Trebbia|4-6140f6699cb7c6dc0517491291261554\nAlfombra Palatino sin flecos|alfombra-algodon-26e916851ee607802e17508037830280\nAlfombra de algod\u00f3n con flecos|alfombra-algodon-51b38d2d6c5f1aa62717754829050611\nAlfombra de seagrass hoja|fotos-web-ii-25-8b6af2a20306118b8d17637369685009\nCesto T\u00edber|2-c849c89547ad4b2a1917443131687750\nTabla rectangular|3-4a2967203d300118d817592464032998\nPorta utensillos Natural|porta-utensillos-b1a689854b287042c117696102342276\nBandeja de seagrass rectangular con blanco|andejas-rectangulares-de-seagrass-con-blanco-b09cea67e014a14c0617564766466769\nCesto Nido con tapa|2-1e542d34d3e54d695817448083365965\nAlfombra rectangular seagrass|fotos-web-ii-16-db94e0b8b104e6b5da17621841979453\nJarra Goccia base redonda|jarra-de-vidrio-recta-27a481ab006b34e7fe17564743315526\nAlfombra redonda de yute|33-7e037d2e3e669e464517690013245184\nAplique Sorrento|aplique-sorrento-c287a1943b55b8ef9617782493593291\nBandeja Alessandr\u00eda|8-c5591a8e0d919c4d9017255499529237\nCesto Giulia|cesto-giulia-8a351c0621722c8ce117748801661914\nCafetera Brio con embolo negra y bamboo|2-f62523d7a646418d4f17592451812859\nAlfombra ovalada|alfombra-oval-3-f3ff8ec3f73dbfdadd17508117764811\nJarra recta Amalfi|jarra-recta-1-a8c4161c790b417a6517696234235327\nTetera Tisana Lisa|terera-vidrio-lisa-cf98237a9166d777de17564735042370\nAlfombra Persa 03|alf-persa-03-93a76c51b782b5755d17561536743798\nAlfombra Persa 01|alf-persa-1-cc92adb0f3e6ebe27217561517244027\nD\u00fao Arom\u00e1tico - Spray Home + Difusor|kit-difusorspray-df8b96cf235e3492c417879355460422\nVelador Capri|vealdor-cali-1-c12ff297f7074665f817782502612935\nFlorero Cosima|florero-jacinta-1-5a0859f13e848d040317769562708096\nAlfombra Gal\u00edpoli|alfombra-deco-ffa9367449522c377317508114999556\nJarra seagrass|fotos-web-ii-7-4171895d526237937f17721123236971\nFanal Sofia|nuevas-fotos-web-12-d9bd1469053642557217750443975484\nFanal Elena|nuevas-fotos-web-15-df4a3e4ea2a049a86e17749723897668\nCesto Essensa Set x 3|setx3-negro-54c3b6d1ea72b4343517575141201255\nBandeja rectangular seagrass con negro|bandejas-rectangulares-de-seagrass-con-negro-8723dacb1722b9a30617567408567580\nFlorero botell\u00f3n|florero-botellon-5b912b9bf758a941f617696120923999\nColgante Bolzano 30x50|colgante-bolzano-30x50-86e6f34f70e1be8b2a17913835759023\nVelador inal\u00e1mbrico Mini Hongo negro|91-2857dc08037449a15e17645980743552\nJarra cuello|jarra-59e532b8650db2d55e17696116985767\nCesto Ginevra|nuevas-fotos-web-8-5650e07588705bb24617748791712087\nFanal Isabella|nuevas-fotos-web-11-c83d17730412f95beb17750442303275\nCesto Vito|8-430972c8d901d7ef0317443154634183\nColgante Livorno|colgante-livorno-1-8b73f683ff207add9217783228924479\nZapatero Pompei (discontinuo)|zapatero-s-web-c4d3309a1a36fada6717546867814247\nCesto Vita Set x 3|cestosx3-73c89e8a265712515917575154867924\nCesto Aurora|nuevas-fotos-web-4-e349395043b9eb095117748782305148\nVelador inal\u00e1mbrico Tiberio blanco|velador-blanco-2-a6eea51848cc8b225a17544856750494\nVelador inal\u00e1mbrico Arno Greige|velador-arno-greige-3-11f57d32e159a7bc3c17544849207589\nTalla Circular|8-dae71fd8c34acc20a317525254299702\nColgante Vicenza|12-e19a8e094a3b9e9c5017762035013532\nCesto Ludovica Natural|canasto-ludovica-suela-b175f4adf78a43f54617756025519057\nCesto Ludovica Negro|canasto-ludovica-negro-9114e2a01b3a3e462817756020098922\nVelador inal\u00e1mbrico Tevere Blanco|99-c728f1f6023567203517645986116146\nVelador inal\u00e1mbrico Tevere Amarillo|4-bb516a278ed79c00f517594988028631\nVelador inal\u00e1mbrico Tevere negro|6-41f41409a02c41454217533119623744\nBandeja Adele set x 2|setx-bandeja-adele-af277cb5a8a414b2ad17749707775146\nVelador inal\u00e1mbrico Ostuni Blanco|copia-de-fotos-web-ii-1-e4ee0aaca2105e899a17660650134201\nColgante Ferrara cord\u00f3n habano|colgante-ferrara-habano-2-8c4bb91097da280a8717913159595674\nColgante Ferrara kraft tostado|colgante-ferrara-kraft-6601fa8801ddebcdfc17913156116928\nCesto bamboo Amada|cesto-bamboo-amada-45210043885f287c4a17893920502119\nCesto Serafina Set x 2|cesto-00f762091d8c13895717767173521754\nVelador de mesa Bari|velador-de-mesa-bari-4-4856f4776774599e9c17951777442784\nColgante Portofino|colgante-portofino-2-62d0aafb95869622ab17249582214608\nCaja Sara|caja-sara-dc7a63628e4c3f8aec17885477814963\nZapatero Pompei|3-ffb118045d5a8f857517434512428972\nColgante Taormina|colgante-taormina-aa12da84f392d5338817249535605286\nVelador inal\u00e1mbrico Tiberio|6-65ad4268db7dfdc1d017594975160208\nAplique Prato|aplique-prato-1936c4c9a4ab3a7e8217249578832428\nColgante Mini Firenze Invertida|mini-firenze-inv-2-67df7b8dcb7d121c0917721206463054\nColgante Avellino|colgante-avellino-3-5e01d1bc08ba75046a17249497351526\nColgante Turin|colgante-turin-natural-269187bb6e0e83b5f017249502519204\nColgante Matera|colgante-matera-7f22b230ac0e6c2b5517249526538251\nColgante Lucca 45x50|colgante-lucca-sale-4-29d7401443c5a30aa217912982180641\nColgante Lucca 40x50|colgante-lucca-sale-2-02195d4fda7dedba2c17912974204032\nVelador inal\u00e1mbrico Monterano Blanco|fotos-web-ii-52-b5314cec00a966137817645972520985\nCesto Olivia Set x 2|cesto-olivia-7-4131ea398d2a92184517894868777361\nColgante Bolzano|lampara-bolzano-f865065138083a65e917774759970794\nVelador Amalfi|img_5416-41d6706fd3010946b617531960716618\nCesto seagrass set x3|cesto-92600c1429cb63c68217852458294799\nVelador Cali|vel_cali_ch-2308a5b5d5553f91b917766875405540\nAlfombra Vivaldi|deco-alfombra-002-4-8d810be15368c9959517249495813125\nCaja organizadora Carmen set x 3|caja-olivia-cabed574c19222a11217885481692533\nColgante M\u00f3dena|fotos-web-ii-12-e39682729321a16f4417621819016300\nColgante Amalfi|colgante-amalfi-cd2e2f6560f8d4c25817782453253160\nCaja Angelina|cesto-2-c39bffe7c2cd206ef817768659848420\nAplique Pisa - Rafia|aplique-pisa-2d2f6e243f79b1284d17782461114672\nVelador Ona|velador-ona-c111efaaa0d397065317818682299890\nVelador Polignano|27-c9f44415f987c9185217308259138598\nColgante Arauco|colgante-arauco-3-b2bd300f3e6ed3309117249581104054\nAplique Umbr\u00eda|aplique-umbria-2-d78248d01323acf4c217912925231922\nAlfombra calada|7-31a725625abbbc0d2817664404772846\nPerchero Ampi Multiuso|mobiliario-perchero-bf1b8cee5d836a657e17251487710999\nAplique Taormina|aplique-taormian-d1501a0a139e91196317870877063204\nColgante Siracusa|col_siracursa_pkt-bf4e3c1810835af52717782408170508\nColgante Brescia|colgante-brescia-8-d8c0f972596b5189f617883547036324\nColgante Calabria|calabria-ab1440578d9006608517792870863860\nVelador Duomo|1-081963815fa672fb6517442318503614\nCesto Filipa set x 3|cesto-filipa-1-ce98dd3cff46620bfd17894850586475\nCaja organizadora Angelina set x 3|cesto-angelina-6-efd1f5ac8030a518cc17893966794181\nColgante Ferrara|colgante-ferrara-2-629a59a048437563b717250216062997\nColgante Bolonia|colgante-bolonia-habano-0ba78188fec010333917249594930350\nColgante Varapodio|colgante-varapodio-2-af8f0863af72b65ffa17249535346918\nAplique B\u00e9rgamo|bergamo-3805bf5c0fee6ab4f217909560991541\nCaja Amadea|caja-ca9b1541f3d9bb6e6717853371750999\nEspejo Verona|espejo-verona-8-8227cf4d6e9b54566917840466527208\nColgante Viena|colgante-viena-2-41724936a10b668ce617249545276510\nColgante Catania|catania-4c3dbaea106314586417828633999483\nEscalera Padua|29-f88a7403980a2954f317251502344748\nColgante Firenze|firenze-ab89c9b81a18c6a4f617792882864995\nVelador de Mesa Amalia|velador-de-mesa-amalia-1-59d59df81b6cbdb2ba17956996443098\nColgante Toscana|5-620b40af0edf8f49cc17470542077042\nVelador Indi|velador-indi-2-4c8d1acc9b69a596f117249551292724\nColgante Firenze XL|colgante-firenze-xl-b8c47599ee89b524b717782457074427\nColgante Pompeya|10-475ab039ec88371e7017252119601433\nColgante Carmina|colgante-carmina-6-f9c1c826f522b0e7db17249507956605\nColgante Perugia|fotos-web-ii-11-6a5bd59c0e35ffeb3c17621814414341\nVelador de mesa Potenza|velador-de-mesa-potenza-1-f2b0928faec6a6793317932070417672\nColgante Lucca|colgante-lucca-3-f02e4e199f4bc3b69917250209731934\nColgante Ferrara XL|colgante-ferrara-xl-2-4b688544575b46807e17249531773114\nVelador de mesa Ancona|velador-de-mesa-ancona-1-392c8a9885cb246fbe17932085831031\nColgante Veneto|colgante-venetto-618e6fe731e978e59a17249522292863\nColgante Procida|colgante-procida-f8bec6a9c4f07efb4717909783671936\nCaja organizadora Alice set x 4|set-alice-2-5df7cd0f5dc6dc849d17891564163861\nColgante Reggio set x 4|colgante-reggio-combo-x-4-61476ac670a02eb58317913149136907\nColgante Agrigento|colgante-agrigento-1-3ffc7da6d400b48d1117877699862924\nAplique Pisa - Esterilla Francesa|aplique-pisa-esterilla-francesa-6593c07da607948fd517822185991811\nColgante Liguria 25x25x50cm|liguria20x30x50xcm-f7e9267d12d5431c4817828545739632\nCaja organizadora Alessia set x 3|cesto-alessia-3-f7149040bf670c810017893917147148\nColgante Burano|burano-1-018adc22fda1ef19c517761005792408\nColgante Asti|asti-2-4e025738d6b8302a8917544084943977\nColgante Puglia bamboo|colgante-puglia-bamboo-2-fdbcea2e8659f3c02917249577957688\nCesto Emma set x 3|set-emma-1-85c7bbc93c80ec100417885487834665\nColgante Cagliari|cagliari-25cd6b28547b9d071d17761007328493\nVelador de Pie Ragusa|velador-de-pie-amapola-con-pantalla-siena-1-63d9c555e8887bc10c17803345050002\nColgante Mesina|colgante-mesina-5-ef773595fbf0c21e8a17249540018432\nColgante Siena|colgante-siena-e92588c5da5faaaea217249556787438\nColgante Parma Jaula|8-9280463c53c757304117252113288853\nColgante Vat|vat-3-fe07e0eb178108228517792942757924\nColgante Sicilia|colgante-sicilia-2-5e341f73d3875a484317249555912502\nBanco recibidor Venecia|banco-recibidor-a9a0ad0b81c22a42c117852578360770\nColgante Roma|colgante-roma-3-5d3927216dba6803d017249546736108\nColgante Lombard\u00eda|colgante-lombardia-30b05873982a8fe08c17249538521786\nColgante Cinque Terre|colgante-cinque-terre-bamboo-646043c179c841740817249516123712\nVelador de pie Amapola|lamp-de-pie-amapola-54e95cdc0070efd76517852457007512\nMesa de luz Paz|31-0d7c23c0ef9ba3565b17690021134384\nColgante Trento|trento-6ce80658f766c1067117761007000326\nColgante Alghero|colgante-alghero-3-01117e60fdb9d63f9117877752987132\nRecibidor Helena|recibidor-helena-3-b52100dc28bd4fd4d717853416404534\nColgante Liguria 40x40x65cm|colgante-liguria-40x50x45-2-663c57d1b745c2829e17803481847398\nColgante Praiano|colgante-praiano-2-faa70e9b5d80ec11dc17249530370690\nColgante Parma|parma50x35-c3fae08e127d0e2c8517828559038662\nVelador de pie Palermo|pie-palermo-2-56a2a7fa1248a5f1c717249525423229\nCesta Picnic Carlotta|cesto-picnic-6-30b97288c8e9b23d5b17899955168901\nColgante Liguria 40X40cm|colgante-liguria-40x40-37876b58412feeb06017762844583355\nMesa Ratona N\u00f3rdica|mobiliario-mesa-ratona-2-a9d0dd23cd9188a40b17251490648783\nColgante Castellana|colgante-castellana-4-a512dab4c5e2b6fef117283026403587\nMesa de luz Francina|mesa-de-luz-francina-2-a98cdeadf25ccb396217846399146571\nColgante Puglia rattan|6-a74bf7d7376c0a73d017446757436154\nColgante Liguria 50x50cm|liguria-50x50-3-fcebfa21e313f4f8a617561607686633\nColgante Liguria 50X25cm|liguria-50x25-7c0ff6ae08ed9f65e017761008409182\nColgante Gaeta 47x40 cm|colgante-gaeta-47x40-cm-2-99eed4fa112381854717930299468858\nColgante Arezzo|colgante-arezzo-1-f597c5e33455ead41117881196965758\nColgante Gaeta 52x40 cm|colgante-gaeta-2-32a67c21073cb93ba617921642728666\nColgante Gaeta 50x60 cm|colgante-gaeta-50x60-2-85a5105a219a1d6ed817921639875313\nVelador Pie Indi|pie-indi-4-ac2c61b04748a197e917249542029652\nColgante Ravenna|col_ravenna-463be7f08f9233e3f817884447433888\nColgante Mantua|telas-arp-2-08e109f6c53e0dc8e217909779192147\nMesa ratona G\u00e9nova Redonda|3-e354b3478edda6984517364312406415\nEspejo de Yute|mobiliario-espejo-big-c27ccfe4de964ad61d17249592314457\nTabla de Acacia|23-d6969994fa65a5d32017610553464863\nAlfombra entrada lisa|8-3187aaea03df14f6d717721097132332\nTabla de Acacia 2|26-b61138ae2f1179f13217610557282357\nTraba puertas seagrass|nuevas-fotos-web-1-38f95bcee0556e766f17748779281868\nTabla cuadrada de acacia y laja|fotos-web-ii-8-1c0e1e183afacf5a1b17605431601823\nBandeja redonda de madera y fibra natural|2-37114a9b25f5a6e19217592443507987\nBandeja redonda con tapa|10-082a4717df5fc3f24217587234927369\nTetera Tisana rayada|9-0ef7903e7e12da1d7317592462259883\nAlfombra trenzada|alfombra-trenzada-cb0c5dcca03c79986a17508116617862\nVelador inal\u00e1mbrico Tevere niquel|4-46cf86c88125233a6517533129667498\nManta trenzada|2-7deaccf82b6eb2258e17755126700950\nBandeja ovalada fibra natural set x 2|bandeja-ovalada-2-9d49707f78b0f6684917754828465563\nAlfombra yute 100% natural|37-c7d61ecc8ec284bb0517689981858339\nVelador inal\u00e1mbrico de vidrio|fotos-web-ii-6-68a3747ef9516e52fc17605424350068\nAdorno de pared N\u00e1poles|adorno-napoles-2fc1eaadb937c71a6917829230945200\nVelador inal\u00e1mbrico Brenta dorado|3-b0860cd38fd0752e9317532778136492\nBandeja de Cama|4-746a2864477997a28a17567412143777\nVelador inal\u00e1mbrico Arno Borravino|1-3eb3957ea098c7cc2617534011498108\nCesto Vittoria set x 3|cestos-setx3-fbf07f78266f7475b517748777760296\nCesto bamboo combinado|cesto222-85918fd380bc1c0c8917575366027720\nVelador inal\u00e1mbrico Treviso Animal Print|fotos-web-ii-57-cd16b7c15f0c2e870817645977862829\nPuff cuadrado yute premium|puff-0-d8c195424dc2ba6ece17561507144155\nVelador Como|velador-como-1-0d0ba26884c960734617877713034773\nColgante Cefalu|col_cafelu_rattan-1-d0ddbedef938dfd10017848906984288\nZapatero Trieste|2-80d604e0403787285317434458738703\nColgante Cerde\u00f1a|colgante-cerdena-1-1d83dbb87f1efd8a0817912940863437\nVelador de mesa Mil\u00e1n|velador-milan-2-289fa805acf2e80f5f17829419540125\nVelador Gaia-Botell\u00f3n bajo|2-ee0e79cb16d434e8be17476686050758\nColgante Sicilia 02|colgante-sicilia-02-c9ef7098580010090017249527316464\nColgante Cosenza|colgante-cosenza-4-c58584934f75ac95f917249533546421\nCesta de Picnic Ginevra|cesto-picnic-1-0dc852b557437bb89817899938630619\nColgante Liguria 60x60cm|liguria-60x60-1-c6f0af263f81ce972a17789411702975\nColgante Liguria 60X45cm|8-eff656a45b83d1b81b17423845994197\n".split("\n").filter(Boolean).map(function(l){ var p = l.split("|"); return { n: p[0], s: p[1] }; });
  function catNom(u){ u = String(u || ""); for (var i = 0; i < NCAT.length; i++) if (u.indexOf(NCAT[i].s) >= 0) return NCAT[i].n; return ""; }
  function pfNorm(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  /* Proveedor nuevo / editar datos: todo en una sola hoja */
  function provForm(f){
    var nuevo = !f, ax = f ? (f.extras || []).find(function(x){ return /alias|cbu/i.test(x.k); }) : null;
    var fotos = f ? fotosDe(f).slice(0, 3) : [];
    var prods = f ? (f.productos || []).map(function(p){ return p.n; }).join("\n") : "";
    function fld(k, lab, v, ph){ return '<label class="nfi-fl">' + lab + '<input class="npl-in" data-k="' + k + '" value="' + esc(v || "") + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : "") + '></label>'; }
    var PH = { contacto: "Ej: Florencia", tel: "Ej: 11 5555 5555", direccion: "Calle y número", ciudad: "Ej: Tigre", horario: "Ej: lun a vie 9 a 17", transporte: "Ej: Vía Cargo", web: "Link de la web o Instagram", pago: "Ej: transferencia, 50% seña" };
    hoja('<div class="nfi-mh"><h5 class="nfi-sh-t" style="margin:0!important;flex:1">' + (nuevo ? "Proveedor nuevo" : "Datos de " + esc(f.nombre)) + '</h5><button class="npl-ic" id="pfX" title="Cerrar">✕</button></div>' +
      '<div class="pf-g">' + fld("nombre", "Nombre *", f && f.nombre, "Ej: La Afortunada") + CAMPOS.map(function(c){ return fld(c[0], c[1], f && f[c[0]], PH[c[0]]); }).join("") + fld("alias", "Alias / CBU para pagar", ax && ax.v) + '</div>' +
      '<label class="nfi-fl">Qué le compramos <small>(un producto por renglón)</small><textarea id="pfProd" class="npl-ta" rows="4" placeholder="Ej:&#10;Colgante Ravenna&#10;Colgante Arezzo">' + esc(prods) + '</textarea></label>' +
      '<div class="nfi-fl" style="margin-bottom:6px">Fotos de la tarjeta <small>(hasta 3 · tocá una para sacarla)</small></div><div id="pfFo" class="pf-fo"></div>' +
      '<input id="pfQ" class="npl-in" placeholder="Buscá el producto en la tienda (ej: amadea, ravenna) o pegá un link de foto">' +
      '<div id="pfR" class="pf-r"></div>' +
      '<div class="nfi-sh-btns" style="margin-top:14px"><button class="npl-btn" id="pfNo">Cancelar</button><button class="npl-btn dark" id="pfOk">' + (nuevo ? "Crear proveedor" : "Guardar") + '</button></div>',
      function(hj, cerrar){
        function pintaFo(){
          hj.querySelector("#pfFo").innerHTML = fotos.length ? fotos.map(function(u, i){ return '<button type="button" class="pf-t" data-i="' + i + '" style="background-image:url(\'' + esc(u) + '\')"><span>' + esc(catNom(u) || "Foto " + (i + 1)) + '</span><i>✕</i></button>'; }).join("") : '<div class="pf-z">Sin fotos todavía. Buscá abajo y tocá las que quieras.</div>';
        }
        function busca(){
          var q = hj.querySelector("#pfQ").value.trim(), r = hj.querySelector("#pfR");
          if (/^https?:\/\//i.test(q)){ r.innerHTML = '<button type="button" class="npl-btn" data-u="' + esc(q) + '">+ Agregar esta foto</button>'; return; }
          var ws = pfNorm(q).split(/\s+/).filter(Boolean); if (!ws.length){ r.innerHTML = ""; return; }
          var L = NCAT.filter(function(c){ var n = pfNorm(c.n); return ws.every(function(w){ return n.indexOf(w) >= 0; }); }).slice(0, 12);
          r.innerHTML = L.length ? L.map(function(c){ var u = TNI + c.s + "-480-0.webp"; return '<button type="button" class="pf-c' + (fotos.indexOf(u) >= 0 ? " on" : "") + '" data-u="' + esc(u) + '"><img src="' + esc(u) + '" alt="" loading="lazy"><span>' + esc(c.n) + '</span></button>'; }).join("") : '<div class="pf-z">No encontré ese producto en la tienda.</div>';
        }
        pintaFo();
        hj.querySelector("#pfQ").oninput = busca;
        hj.querySelector("#pfFo").onclick = function(e){ var b = e.target.closest("[data-i]"); if (!b) return; fotos.splice(+b.dataset.i, 1); pintaFo(); busca(); };
        hj.querySelector("#pfR").onclick = function(e){ var b = e.target.closest("[data-u]"); if (!b) return; var u = b.dataset.u, i = fotos.indexOf(u);
          if (i >= 0) fotos.splice(i, 1); else { if (fotos.length >= 3){ toast("Ya hay 3 fotos: sacá una primero"); return; } fotos.push(u); }
          if (/^https?:\/\//i.test(hj.querySelector("#pfQ").value.trim())) hj.querySelector("#pfQ").value = "";
          pintaFo(); busca(); };
        hj.querySelector("#pfX").onclick = cerrar; hj.querySelector("#pfNo").onclick = cerrar;
        if (nuevo) setTimeout(function(){ var t = hj.querySelector('[data-k="nombre"]'); if (t) t.focus(); }, 60);
        hj.querySelector("#pfOk").onclick = function(){
          function g(k){ var x = hj.querySelector('[data-k="' + k + '"]'); return x ? x.value.trim() : ""; }
          var nom = g("nombre"); if (!nom){ hj.querySelector('[data-k="nombre"]').focus(); toast("Poné el nombre del proveedor"); return; }
          var o = f || { id: uid("f"), nombre: "", productos: [], extras: [], notas: "" };
          o.nombre = nom; CAMPOS.forEach(function(c){ o[c[0]] = g(c[0]); });
          var a = g("alias"); o.extras = o.extras || [];
          var xi = o.extras.findIndex(function(x){ return /alias|cbu/i.test(x.k); });
          if (xi >= 0){ if (a) o.extras[xi].v = a; else o.extras.splice(xi, 1); } else if (a) o.extras.unshift({ k: "Alias", v: a });
          var prev = o.productos || [];
          o.productos = hj.querySelector("#pfProd").value.split("\n").map(function(s){ return s.trim(); }).filter(Boolean).map(function(n){ return prev.find(function(p){ return p.n === n; }) || { n: n }; });
          o.fotos = fotos.slice(0, 3);
          cerrar(); guardar(o).then(pintar); if (nuevo) V.id = o.id; pintar(); if (nuevo) window.scrollTo(0, 0);
        };
      }, true);
  }
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest('#nfiRoot [data-a="nuevo"], #nfiRoot [data-a="ren"], #nfiRoot [data-a="c-fotos"]'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    var a = b.dataset.a, f = a === "nuevo" ? null : a === "ren" ? DB[V.id] : DB[b.dataset.id];
    if (a !== "nuevo" && !f) return; provForm(f);
  }, true);
  (function(){ var s = document.createElement("style"); s.textContent = [
    ".pf-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}@media (max-width:640px){.pf-g{grid-template-columns:1fr}}",
    ".nfi-fl small{color:#9A8A82;font-weight:400}",
    ".pf-fo{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px}",
    ".pf-t{position:relative;border:0;border-radius:12px;height:110px;background:#F3EEEA center/cover;cursor:pointer;padding:0;overflow:hidden}",
    ".pf-t span{position:absolute;left:0;right:0;bottom:0;padding:16px 8px 6px;font-size:11.5px;color:#fff;text-align:left;background:linear-gradient(transparent,rgba(0,0,0,.55))}",
    ".pf-t i{position:absolute;top:6px;right:6px;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.92);color:#5a4a44;font-style:normal;font-size:12px;display:grid;place-items:center}",
    ".pf-z{grid-column:1/-1;color:#8C7F79;font-size:13px;padding:6px 0}",
    ".pf-r{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin-top:10px;max-height:300px;overflow:auto}",
    ".pf-c{border:2px solid transparent;border-radius:12px;background:#fff;padding:0;cursor:pointer;overflow:hidden;text-align:left;font:inherit}.pf-c img{width:100%;height:90px;object-fit:cover;display:block;background:#F3EEEA}",
    ".pf-c span{display:block;font-size:11.5px;padding:5px 7px;color:#4a3f3b;line-height:1.25}.pf-c.on{border-color:#924767}.pf-c.on span{color:#924767;font-weight:600}",
    ".nfi-edit::after{content:' Editar datos';font-size:13px}",
    /* cuadraditos de pedidos más marcados */
    ".gck{gap:4px!important}.gck-i{padding:3px 8px 3px 3px!important}",
    ".gck-i i{width:18px!important;height:18px!important;border:2px solid #8C7A6D!important;border-radius:5px!important;margin-top:0!important}",
    ".gck-i:not(.on) i{background:#fff!important;box-shadow:inset 0 1px 2px rgba(60,40,30,.12)}",
    ".gck-i.on i{background:#3F7A4C!important;border-color:#3F7A4C!important}.gck-i.on{background:#DCEEDB!important;color:#24512F!important}",
    ".rtw:has(#f-pcd) .rted>div::before{width:19px!important;height:19px!important;border:2px solid #8C7A6D!important;border-radius:5px!important;box-shadow:inset 0 1px 2px rgba(60,40,30,.12)}",
    ".rtw:has(#f-pcd) .rted>div[data-done]::before{background:#3F7A4C!important;border-color:#3F7A4C!important;box-shadow:none}",
    ".rtw:has(#f-pcd) .rted>div[data-done]{background:#DCEEDB!important;color:#24512F!important}"
  ].join(""); document.head.appendChild(s); })();
  function pintar(){
    if (!ROOT || !ROOT.isConnected) return;
    ROOT.innerHTML = V.vista === "luci" ? vLuci() : V.id ? vFicha() : vLista();
  }

  /* ---------- acciones ---------- */
  function onClick(e){
    var el = e.target.closest("[data-a]"); if (!el || !ROOT.contains(el)) return;
    if (/^lu-/.test(el.dataset.a)){ luClick(el); return; }
    var a = el.dataset.a, f = V.id ? DB[V.id] : null, i = +el.dataset.i;
    if (a === "ext"){ e.stopPropagation(); return; }
    if (el.tagName === "A") e.preventDefault();
    switch (a){
      case "abrir": V.id = el.dataset.id; pintar(); window.scrollTo(0,0); break;
      case "grass": e.stopPropagation(); if (window.__nvGrassAbrir) window.__nvGrassAbrir("gr"); break;
      case "grass-web": e.stopPropagation(); if (window.__nvGrassAbrir) window.__nvGrassAbrir("cat"); break;
      case "c-fotos": { e.stopPropagation(); var ff = DB[el.dataset.id]; if (!ff) return; var cur = (ff.fotos || []).join("\n"); var t = window.prompt("Fotos de la tarjeta de " + ff.nombre + ": pegá hasta 3 links de fotos (uno por línea o separados por coma). Dejalo vacío para usar las de la web.", cur); if (t == null) return; ff.fotos = t.split(/[\n,]+/).map(function(s){ return s.trim(); }).filter(Boolean).slice(0, 3); guardar(ff).then(pintar); pintar(); break; }
      case "volver": V.id = null; pintar(); window.scrollTo(0,0); break;
      case "retiro": retiro(f); break;
      case "alias": { var al = aliasDe(f); if (al) copiar(al, "Alias copiado: " + al); break; }
      case "cp": e.stopPropagation(); copiar(f.extras[i].v); break;
      case "nuevo": { var n = pedir("Nombre del proveedor"); if (!n) return; var o = { id: uid("f"), nombre: n, productos: [], extras: [], notas: "" }; guardar(o).then(pintar); V.id = o.id; pintar(); window.scrollTo(0,0); break; }
      case "ren": { var n2 = pedir("Nombre del proveedor", f.nombre); if (!n2) return; f.nombre = n2; guardar(f).then(pintar); pintar(); break; }
      case "campo": { var k = el.dataset.k, lab = (CAMPOS.find(function(c){ return c[0] === k; }) || [k, k])[1]; var v = pedir(lab, f[k]); if (v == null) return; f[k] = v; guardar(f).then(pintar); pintar(); break; }
      case "extra": { var x = f.extras[i]; var v2 = pedir(x.k + " (dejalo vacío para sacarlo)", x.v); if (v2 == null) return; if (!v2){ if (!confirm("¿Sacar el dato “" + x.k + "”?")) return; f.extras.splice(i, 1); } else x.v = v2; guardar(f).then(pintar); pintar(); break; }
      case "extra-new": { var k2 = pedir("Nombre del dato (ej: CUIT, Mail, Alias, Mínimo de compra)"); if (!k2) return; var v3 = pedir(k2); if (v3 == null) return; f.extras = (f.extras || []).concat([{ k: k2, v: v3 }]); guardar(f).then(pintar); pintar(); break; }
      case "prod-new": { var t = pedir("Producto que le compramos"); if (!t) return; f.productos = (f.productos || []).concat([{ n: t }]); guardar(f).then(pintar); pintar(); break; }
      case "prod": {
        var p = f.productos[i];
        hoja('<h5 class="nfi-sh-t">' + esc(p.n) + '</h5>' + (p.nota ? '<p style="margin:-6px 0 10px;color:#7A6D64;font-size:13.5px">' + esc(p.nota) + '</p>' : "") +
          '<button class="it" data-x="ed"><i>✎</i>Editar nombre o nota</button><button class="it del" data-x="del"><i>🗑</i>Sacar de la lista</button>',
          function(hj, cerrar){ hj.onclick = function(ev){ var b = ev.target.closest("button.it"); if (!b) return; cerrar();
            if (b.dataset.x === "ed"){ var t2 = pedir("Producto", p.n); if (!t2) return; var nt = pedir("Nota (precio, medida, color… opcional)", p.nota || ""); p.n = t2; if (nt != null) p.nota = nt; guardar(f).then(pintar); pintar(); }
            else { if (!confirm("¿Sacar “" + p.n + "” de la lista?")) return; f.productos.splice(i, 1); guardar(f).then(pintar); pintar(); } }; });
        break;
      }
      case "ped": pedidoMenu(f, el.dataset.pid); break;
      case "ped-new": pedidoNuevo(f); break;
      case "todos": V.todos = !V.todos; pintar(); break;
      case "ir-pagar": try { N().setTab("proveedores"); window.scrollTo(0,0); } catch(x){} break;
      case "del": { if (!confirm("¿Eliminar la ficha de " + f.nombre + "?")) return; f._b = 1; V.id = null;
        sb().from("registros").update({ borrado: true, actualizado: new Date().toISOString(), por: soy() || "nervo" }).eq("tabla", TABLA).eq("id", f.id).then(function(){ toast("Eliminada"); pintar(); }); pintar(); break; }
    }
  }
  function onInput(e){ if (e.target.id === "nfiQ"){ V.q = e.target.value; var pos = e.target.selectionStart; pintar(); var q = document.getElementById("nfiQ"); if (q){ q.focus(); try { q.setSelectionRange(pos, pos); } catch(x){} } } }
  function onBlur(e){ if (e.target.id === "nfiNotas" && V.id){ var f = DB[V.id]; if (f && (f.notas || "") !== e.target.value){ f.notas = e.target.value; guardar(f); } } }

  (window.__nvDeco = window.__nvDeco || []).push(function(){ montar(); });
  function montar(){
    var s = ST(), list0 = document.getElementById("list");
    if (s.tab !== "provcat" || !list0){
      document.body.classList.remove("nfi-on");
      if (SEG && SEG.parentNode) SEG.remove(); if (ROOT && ROOT.parentNode) ROOT.remove(); return;
    }
    if (!SEG || !SEG.isConnected){
      SEG = document.createElement("div"); SEG.id = "nfiSeg";
      SEG.innerHTML = '<button data-v="luci">Luci · pedidos</button><button data-v="fichas">Fichas</button><button data-v="">Grass · precios y stock</button>';
      SEG.addEventListener("click", function(e){ var b = e.target.closest("button"); if (!b) return; V.vista = b.dataset.v; try { localStorage.setItem(LSV, V.vista); } catch(x){} montar(); window.scrollTo(0,0); });
      list0.parentNode.insertBefore(SEG, list0);
    }
    [].forEach.call(SEG.children, function(b){ b.classList.toggle("on", (b.dataset.v || "") === (V.vista || "")); });
    if (V.vista === "fichas" || V.vista === "luci"){
      if (ROOT && ROOT.isConnected && ROOT.dataset.v !== V.vista){ ROOT.dataset.v = V.vista; pintar(); }
      document.body.classList.add("nfi-on");
      if (!ROOT || !ROOT.isConnected){
        ROOT = document.createElement("div"); ROOT.id = "nfiRoot"; ROOT.dataset.v = V.vista; list0.parentNode.insertBefore(ROOT, list0.nextSibling);
        ROOT.addEventListener("click", onClick); ROOT.addEventListener("input", onInput); ROOT.addEventListener("focusout", onBlur);
        pintar();
      }
      if (!LOADED) leer();
    } else {
      document.body.classList.remove("nfi-on"); if (ROOT && ROOT.parentNode) ROOT.remove();
    }
  }
  window.__nvFichasAbrir = function(){ V.vista = "fichas"; V.id = null; try { localStorage.setItem(LSV, "fichas"); } catch(x){} if (N().setTab) N().setTab("provcat"); setTimeout(montar, 50); window.scrollTo(0,0); };
  setInterval(montar, 600); setTimeout(montar, 250);
  setInterval(function(){ if ((V.vista === "fichas" || V.vista === "luci") && ROOT && ROOT.isConnected && !document.hidden){ var ae = document.activeElement; if (!V.id && !(ae && ROOT.contains(ae) && /INPUT|TEXTAREA|SELECT/.test(ae.tagName))) pintar(); leer(); } }, 60000);
})();

/* ================= Mayoristas → Web mayorista (pedidos, carritos y visitas de nervomayorista.com) ================= */
(function(){
  if (window.__nvMayWeb) return; window.__nvMayWeb = 1;
  var LSV = "nvMayVista";
  var PED = {}, WEB = {}, LOADED = false, BUSY = false, ROOT = null, SEG = null;
  var V = { vista: "", sub: "res", ver: {} };
  V.vista = ""; /* Mayoristas abre siempre en Clientes */
  window.__nvMayVista = function(v){ V.vista = v || ""; montar(); };
  var EST = { nuevo: ["Nuevo", "#F3E4EA", "#8A4F65"], contactado: ["Contactado", "#E4ECF5", "#46618A"], confirmado: ["Confirmado", "#E2EBDB", "#3F5E31"], enviado: ["Enviado", "#ECE4DB", "#5A4334"], cancelado: ["Cancelado", "#F1EDE9", "#7A6D64"], prueba: ["🧪 De prueba", "#EFEAF5", "#6A5A86"] }; /* "de prueba": no cuenta en los números */

  function N(){ return window.__nv || {}; }
  function ST(){ return N().S || {}; }
  function soy(){ return (ST().soy || "").toLowerCase(); }
  function sb(){ return window.__sb; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function toast(m){ var t = document.createElement("div"); t.className = "npl-toast"; t.textContent = m; document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 2000); }
  function plata(n){ return "$ " + Math.round(Number(n) || 0).toLocaleString("es-AR"); }
  function hace(ts){ if (!ts) return ""; var m = Math.round((Date.now() - ts) / 60000); if (m < 1) return "recién"; if (m < 60) return "hace " + m + " min"; var h = Math.round(m / 60); if (h < 24) return "hace " + h + " h"; var d = Math.round(h / 24); return d === 1 ? "ayer" : "hace " + d + " días"; }
  function fecha(ts){ var d = new Date(ts); return d.getDate() + "/" + (d.getMonth() + 1) + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); }
  function waNum(t){ var d = String(t || "").replace(/\D/g, ""); if (!d) return ""; if (d.indexOf("54") === 0) d = d.slice(2); if (d.charAt(0) === "0") d = d.slice(1); if (d.charAt(0) !== "9") d = "9" + d; d = d.replace(/^9(\d{2,4})15/, "9$1"); return "54" + d; }
  function dominio(r){ try { return r ? new URL(r).hostname.replace(/^www\./, "") : ""; } catch(e){ return ""; } }

  function leer(){
    if (!sb() || BUSY) return Promise.resolve(); BUSY = true;
    return Promise.all([
      sb().from("registros").select("id,data,borrado").eq("tabla", "may_pedidos").limit(2000),
      sb().from("registros").select("id,data,borrado").eq("tabla", "may_web").order("actualizado", { ascending: false }).limit(1000)
    ]).then(function(rs){
      BUSY = false;
      var p = {}, w = {};
      (rs[0].data || []).forEach(function(x){ if (!x.borrado){ var o = x.data || {}; o.id = x.id; p[x.id] = o; } });
      (rs[1].data || []).forEach(function(x){ if (!x.borrado){ var o = x.data || {}; o.id = x.id; w[x.id] = o; } });
      PED = p; WEB = w; LOADED = true; pintar();
    }, function(){ BUSY = false; });
  }
  function guardar(tabla, o){
    return sb().from("registros").upsert({ tabla: tabla, id: o.id, data: o, borrado: false, actualizado: new Date().toISOString(), por: soy() || "nervo" }, { onConflict: "tabla,id" })
      .then(function(r){ if (r.error) toast("No se pudo guardar: " + r.error.message); else toast("Guardado"); });
  }

  var CSS = [
    "body.nmw-on #list{display:none!important}",
    "#nmwSeg{display:flex;gap:6px;margin:4px 0 14px;font-family:Outfit,system-ui,sans-serif}",
    "#nmwSeg button{border:0;font:inherit;font-size:14px;padding:8px 15px;border-radius:8px;background:#F4F1EE;color:#7A6D64;cursor:pointer}",
    "#nmwSeg button.on{background:#5A4334;color:#fff}",
    "#nmwRoot{font-family:Outfit,system-ui,sans-serif;color:#241C17;max-width:1100px;padding-bottom:120px}",
    "#nmwRoot *{box-sizing:border-box}",
    ".nmw-sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:14px}",
    ".nmw-sum div{background:#fff;border:1px solid #ECE7E2;border-radius:8px;padding:12px 14px;cursor:pointer}",
    ".nmw-sum div.on{border-color:#5A4334;box-shadow:inset 0 0 0 1px #5A4334}",
    ".nmw-sum b{font-size:22px;font-weight:600;display:block}.nmw-sum small{font-size:12px;color:#7A6D64}",
    ".nmw-card{background:#fff;border:1px solid #ECE7E2;border-radius:8px;padding:14px;margin-bottom:10px}",
    ".nmw-h{display:flex;align-items:flex-start;gap:10px}",
    ".nmw-h .bd{flex:1;min-width:0}.nmw-h b{font-size:15.5px;font-weight:600;display:block}.nmw-h small{font-size:12.5px;color:#7A6D64;display:block;margin-top:2px;word-break:break-word}",
    ".nmw-h .tot{font-size:16px;font-weight:600;white-space:nowrap;text-align:right}.nmw-h .tot small{font-weight:400}",
    ".nmw-items{margin:10px 0 0;padding:10px 0 0;border-top:1px solid #F3EFEB;font-size:13.5px;line-height:1.55;color:#3B2C23}",
    ".nmw-items div{display:flex;gap:8px}.nmw-items span:first-child{flex:1}.nmw-items span:last-child{color:#7A6D64;white-space:nowrap}",
    ".nmw-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center}",
    ".nmw-acts a,.nmw-acts button{display:inline-flex;align-items:center;gap:6px;border:1px solid #ECE7E2;background:#fff;border-radius:8px;font:inherit;font-size:13px;padding:7px 12px;color:#241C17;text-decoration:none;cursor:pointer}",
    ".nmw-acts a.wa{background:#2F6A3A;border-color:#2F6A3A;color:#fff}",
    ".nmw-acts select{border:1px solid #ECE7E2;border-radius:8px;font:inherit;font-size:13px;padding:7px 10px;background:#fff}",
    ".nmw-chip{display:inline-block;font-size:11px;padding:2px 8px;border-radius:4px;white-space:nowrap;margin-left:6px;vertical-align:middle}",
    ".nmw-note{font-size:13px;color:#7A6D64;margin:8px 0 0}",
    ".nmw-row{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 4px;border-top:1px solid #F3EFEB;font-size:13.5px}",
    ".nmw-row:first-child{border-top:0}.nmw-row small{color:#7A6D64;font-size:12px}.nmw-row .r{text-align:right}",
    ".nmw-empty{color:#ABA097;font-size:14px;padding:14px 4px;line-height:1.5}",
    ".nmw-info{font-size:12.5px;color:#7A6D64;margin:-4px 0 12px;line-height:1.5}",
    "@media (max-width:640px){.nmw-sum{grid-template-columns:repeat(2,minmax(0,1fr))}}"
  ].join("");
  var st = document.createElement("style"); st.id = "nmw-css"; st.textContent = CSS; document.head.appendChild(st);

  function itemsHtml(its){
    return '<div class="nmw-items">' + (its || []).map(function(it){ return '<div><span>' + esc(it.n) + (it.v && it.v !== "—" ? " · " + esc(it.v) : "") + '</span><span>× ' + (it.q || 0) + (it.p ? " · " + plata(it.p * (it.q || 0)) : "") + '</span></div>'; }).join("") + '</div>';
  }
  function abandonados(){
    var lim = Date.now() - 30 * 60000;
    return Object.keys(WEB).map(function(k){ return WEB[k]; }).filter(function(w){ return !w.oculto && (w.carrito || []).length && (w.carritoAt || 0) < lim; })
      .sort(function(a, b){ return (b.carritoAt || 0) - (a.carritoAt || 0); });
  }
  function vista(){
    var peds = Object.keys(PED).map(function(k){ return PED[k]; }).sort(function(a, b){ return (b.fecha || 0) - (a.fecha || 0); });
    var webs = Object.keys(WEB).map(function(k){ return WEB[k]; }).sort(function(a, b){ return (b.ultima || 0) - (a.ultima || 0); });
    var ab = abandonados();
    var sem = Date.now() - 7 * 864e5, vis7 = webs.filter(function(w){ return (w.ultima || 0) > sem; }).length;
    var mes = new Date(); mes = new Date(mes.getFullYear(), mes.getMonth(), 1).getTime();
    var pm = peds.filter(function(p){ return (p.fecha || 0) >= mes && p.estado !== "cancelado" && p.estado !== "prueba"; });
    var nuevos = peds.filter(function(p){ return (p.estado || "nuevo") === "nuevo"; }).length;
    var h = '<div class="nmw-sum">' +
      '<div data-a="sub" data-v="ped" class="' + (V.sub === "ped" ? "on" : "") + '"><b>' + pm.length + '</b><small>pedidos este mes · ' + plata(pm.reduce(function(a, p){ return a + (Number(p.total) || 0); }, 0)) + '</small></div>' +
      '<div data-a="sub" data-v="ped" class=""><b>' + nuevos + '</b><small>pedidos sin responder</small></div>' +
      '<div data-a="sub" data-v="car" class="' + (V.sub === "car" ? "on" : "") + '"><b>' + ab.length + '</b><small>carritos abandonados</small></div>' +
      '<div data-a="sub" data-v="vis" class="' + (V.sub === "vis" ? "on" : "") + '"><b>' + vis7 + '</b><small>visitantes en 7 días</small></div></div>';
    if (window.__nvMayTabs) h = window.__nvMayTabs(V.sub, { nuevos: nuevos });
    if (V.sub === "sel" && window.__nvMaySel) return h + window.__nvMaySel();
    if (V.sub === "res" && window.__nvMayRes) return h + (LOADED ? window.__nvMayRes(WEB, PED) : '<div class="nmw-empty">Cargando…</div>');
    if (!LOADED) return h + '<div class="nmw-empty">Cargando…</div>';
    if (V.sub === "ped"){
      if (!peds.length) h += '<div class="nmw-empty">Todavía no entró ningún pedido desde nervomayorista.com. Cuando un mayorista mande el carrito, aparece acá y les avisa en el chat #may.</div>';
      var COL; try { COL = JSON.parse(localStorage.getItem("nvMayCol") || "null"); } catch(x){} if (!COL || typeof COL !== "object") COL = { cancelado: 1, prueba: 1 };
      var ORD = ["nuevo", "contactado", "confirmado", "enviado"].concat(Object.keys(EST).filter(function(k){ return ["nuevo", "contactado", "confirmado", "enviado", "cancelado", "prueba"].indexOf(k) < 0; }), ["cancelado", "prueba"]);
      ORD.forEach(function(k){
        var eg = EST[k]; if (!eg) return;
        var gp = peds.filter(function(p){ return (EST[p.estado] ? p.estado : "nuevo") === k; }); if (!gp.length) return;
        var cerr = !!COL[k], sum = gp.reduce(function(a, p){ return a + (Number(p.total) || 0); }, 0);
        h += '<div data-a="colest" data-v="' + k + '" style="display:flex;align-items:center;gap:8px;cursor:pointer;margin:14px 2px 6px;user-select:none"><span style="width:14px;color:#7A6D64">' + (cerr ? "▸" : "▾") + '</span><span class="nmw-chip" style="margin:0;background:' + eg[1] + ';color:' + eg[2] + '">' + eg[0] + '</span><small style="color:#7A6D64">' + gp.length + (gp.length > 1 ? " pedidos" : " pedido") + " · " + plata(sum) + (cerr ? " · tocá para ver" : "") + '</small></div>';
        if (cerr) return;
      gp.forEach(function(p){
        var e = EST[p.estado || "nuevo"] || EST.nuevo, wa = waNum(p.tel);
        h += '<div class="nmw-card"><div class="nmw-h"><div class="bd"><b>' + esc(p.nombre || "Sin nombre") + '<span class="nmw-chip" style="background:' + e[1] + ';color:' + e[2] + '">' + e[0] + '</span>' + (p.wa ? '<span class="nmw-chip" style="background:#E2EBDB;color:#3F5E31">también por WhatsApp</span>' : "") + '</b>' +
          '<small>' + fecha(p.fecha) + " · " + [p.tel, p.mail].filter(Boolean).map(esc).join(" · ") + '</small></div><div class="tot">' + plata(p.total) + '<br><small>estimado</small></div></div>' +
          itemsHtml(p.items) + (p.nota ? '<div class="nmw-note">📝 ' + esc(p.nota) + '</div>' : "") +
          '<div class="nmw-acts">' + (wa ? '<a class="wa" href="https://wa.me/' + wa + '" target="_blank" rel="noopener">Escribirle por WhatsApp</a>' : "") +
          (p.mail ? '<a href="mailto:' + esc(p.mail) + '">Mail</a>' : "") +
          '<select data-a="est" data-id="' + p.id + '">' + Object.keys(EST).map(function(k){ return '<option value="' + k + '"' + ((p.estado || "nuevo") === k ? " selected" : "") + '>' + EST[k][0] + '</option>'; }).join("") + '</select>' +
          '<button data-a="nota" data-id="' + p.id + '">✎ Nota</button><button data-a="edit" data-id="' + p.id + '">✎ Editar pedido</button><button data-a="pdf" data-id="' + p.id + '">📄 Detalle PDF' + (p.num ? ' · N° ' + p.num : '') + '</button></div></div>';
      });
      });
    } else if (V.sub === "car"){
      h += '<div class="nmw-info">Gente que armó un carrito y no lo mandó (hace más de 30 minutos). Si dejó el nombre o el teléfono en el formulario, aparece acá para escribirle.</div>';
      if (!ab.length) h += '<div class="nmw-empty">No hay carritos abandonados por ahora.</div>';
      ab.forEach(function(w){
        var tot = (w.carrito || []).reduce(function(a, it){ return a + (it.p || 0) * (it.q || 0); }, 0), wa = waNum(w.tel);
        h += '<div class="nmw-card"><div class="nmw-h"><div class="bd"><b>' + esc(w.nombre || "Visitante sin datos") + '</b><small>' + hace(w.carritoAt) + (w.disp ? " · desde el " + esc(w.disp) : "") + (w.visitas > 1 ? " · entró " + w.visitas + " veces" : "") + ([w.tel, w.mail].filter(Boolean).length ? " · " + [w.tel, w.mail].filter(Boolean).map(esc).join(" · ") : "") + '</small></div>' +
          '<div class="tot">' + plata(w.total || tot) + '</div></div>' + itemsHtml(w.carrito) +
          '<div class="nmw-acts">' + (wa ? '<a class="wa" href="https://wa.me/' + wa + '?text=' + encodeURIComponent("Hola " + (String(w.nombre || "").split(" ")[0] || "") + "! Soy de Nervo Design. Vimos que armaste un carrito en el catálogo mayorista, ¿te ayudamos a terminar el pedido?") + '" target="_blank" rel="noopener">Escribirle por WhatsApp</a>' : "") +
          (w.mail ? '<a href="mailto:' + esc(w.mail) + '">Mail</a>' : "") + '<button data-a="ocultar" data-id="' + w.id + '">Ya lo vimos · sacar</button></div></div>';
      });
    } else {
      h += '<div class="nmw-info">Cada fila es una persona (un celu o una compu) que entró al catálogo. Si no dejó sus datos no sabemos quién es, pero sí si armó carrito o mandó pedido.</div><div class="nmw-card" style="padding:4px 12px">';
      if (!webs.length) h += '<div class="nmw-empty">Todavía no hay visitas registradas.</div>';
      webs.slice(0, 80).forEach(function(w){
        var est = (w.pedidos || []).length ? ["Mandó pedido", "#E2EBDB", "#3F5E31"] : (w.carrito || []).length ? ["Armó carrito", "#F3E4EA", "#8A4F65"] : ["Miró", "#F1EDE9", "#7A6D64"];
        var de = dominio(w.ref);
        h += '<div class="nmw-row"><span><b style="font-weight:500">' + esc(w.nombre || "Visitante") + '</b><span class="nmw-chip" style="background:' + est[1] + ';color:' + est[2] + '">' + est[0] + '</span></span><small class="r">' + hace(w.ultima) + '</small>' +
          '<small>' + (w.visitas || 1) + (w.visitas > 1 ? " visitas" : " visita") + (w.disp ? " · " + esc(w.disp) : "") + (de ? " · vino de " + esc(de) : "") + (w.utm ? " · " + esc(w.utm) : "") + '</small><small class="r">' + (w.primera ? "desde " + new Date(w.primera).toLocaleDateString("es-AR") : "") + '</small></div>';
      });
      h += '</div>';
    }
    return h;
  }
  function pintar(){ if (ROOT && ROOT.isConnected) ROOT.innerHTML = vista(); }

  function onClick(e){
    var el = e.target.closest("[data-a]"); if (!el || !ROOT.contains(el)) return;
    var a = el.dataset.a, id = el.dataset.id;
    if (a === "sub"){ V.sub = el.dataset.v; pintar(); }
    if (a === "colest"){ var CL; try { CL = JSON.parse(localStorage.getItem("nvMayCol") || "null"); } catch(x){} if (!CL || typeof CL !== "object") CL = { cancelado: 1, prueba: 1 }; var kv = el.dataset.v; if (CL[kv]) delete CL[kv]; else CL[kv] = 1; try { localStorage.setItem("nvMayCol", JSON.stringify(CL)); } catch(x){} pintar(); return; }
    if (a === "edit" && window.__nvPedEd){ window.__nvPedEd(PED, id, guardar, pintar); return; }
    if (a === "pdf" && window.__nvPedPDF){ window.__nvPedPDF(PED, id, guardar); return; }
    if (a === "nota"){ var p = PED[id]; var n = window.prompt("Nota del pedido", p.nota || ""); if (n == null) return; p.nota = n.trim(); guardar("may_pedidos", p).then(pintar); }
    if (a === "ocultar"){ var w = WEB[id]; if (!confirm("¿Sacar este carrito de la lista? (no se borra, solo deja de aparecer)")) return; w.oculto = true; guardar("may_web", w).then(pintar); pintar(); }
  }
  function onChange(e){
    var el = e.target; if (el.dataset.a !== "est") return; var p = PED[el.dataset.id]; if (!p) return;
    p.estado = el.value; p.estadoPor = soy(); p.estadoAt = Date.now(); guardar("may_pedidos", p).then(pintar);
  }

  function montar(){
    var s = ST(), list0 = document.getElementById("list");
    if (s.tab !== "mayoristas" || !list0){
      document.body.classList.remove("nmw-on"); try { window.__nvCat && window.__nvCat(false); } catch(x){}
      if (SEG && SEG.parentNode) SEG.remove(); if (ROOT && ROOT.parentNode) ROOT.remove(); return;
    }
    if (!SEG || !SEG.isConnected){
      SEG = document.createElement("div"); SEG.id = "nmwSeg";
      SEG.innerHTML = '<button type="button" data-v="">Clientes</button><button type="button" data-v="web">Pedidos de la web</button><button type="button" data-v="cat">Tienda mayorista</button>';
      SEG.addEventListener("click", function(e){ var b = e.target.closest("button"); if (!b) return; V.vista = b.dataset.v; try { localStorage.setItem(LSV, V.vista); } catch(x){} montar(); window.scrollTo(0,0); });
      list0.parentNode.insertBefore(SEG, list0);
    }
    var nb = Object.keys(PED).filter(function(k){ return (PED[k].estado || "nuevo") === "nuevo"; }).length;
    SEG.querySelector('[data-v="web"]').textContent = "Pedidos de la web" + (nb ? " · " + nb : "");
    [].forEach.call(SEG.children, function(b){ b.classList.toggle("on", (b.dataset.v || "") === (V.vista || "")); });
    if (V.vista === "web"){
      document.body.classList.add("nmw-on");
      if (!ROOT || !ROOT.isConnected){
        ROOT = document.createElement("div"); ROOT.id = "nmwRoot"; list0.parentNode.insertBefore(ROOT, list0.nextSibling);
        ROOT.addEventListener("click", onClick); ROOT.addEventListener("change", onChange);
        pintar(); leer();
      }
    } else {
      document.body.classList.toggle("nmw-on", V.vista === "cat"); if (ROOT && ROOT.parentNode) ROOT.remove();
    }
    try { window.__nvCat && window.__nvCat(V.vista === "cat", list0); } catch(x){ console.warn(x); }
  }
  setInterval(montar, 700); setTimeout(montar, 300);
  setInterval(function(){ if (!document.hidden && (V.vista === "web" || ST().tab === "mayoristas")){ var hp = !window.__nvHay || window.__nvHay("may_pedidos", "web", 5 * 60e3), hw = !window.__nvHay || window.__nvHay("may_web", "web", 5 * 60e3); if (hp || hw) leer(); } }, 60000);
  setTimeout(leer, 4000);
})();


// ===== Catálogo web mayorista: editor (registros may_cat / may_combo / may_conf) =====
(function(){
  if (window.__nvCatEd) return; window.__nvCatEd = 1;
  var WEB = "https://nervomayorista.com/";
  var CATS = [["colgantes", "Colgantes"], ["apliques", "Apliques"], ["veladores", "Veladores de mesa"], ["pie", "Veladores de pie"]];
  var VARS = { PKT: ["Papel kraft tostado", "#9A6A43"], PKN: ["Papel kraft negro", "#2B2522"], CH: ["Cordón habano", "#A9784A"], CN: ["Cordón natural", "#D9C2A0"], CNG: ["Cordón negro", "#222"], CG: ["Cordón gris", "#9A9690"], Negro: ["Negro", "#222"], Blanco: ["Blanco", "#F4F1EC"] };
  var ESTS = [["disp", "✓ Disponible", "#E2EBDB", "#3F5E31"], ["ped", "🧶 A pedido", "#ECE4DB", "#5A4334"], ["pre", "⏳ Preventa", "#E4ECF5", "#46618A"], ["ago", "✕ Agotado", "#F5DDD3", "#8A4A36"]];
  var ESTX = { disp: "Se puede pedir ya.", ped: "Se fabrica cuando lo piden.", pre: "Todavía no llegó, pero se puede reservar.", ago: "Se ve en la web pero no se puede pedir." };
  var LEG_FOTOS = {
  // COLGANTES — color
  'burano':       { PKN:'col_burano_pkn', PKT:'col_burano_pkt' },
  'cagliari':     { PKN:'col_cagliari_pkn', PKT:'col_cagliari_pkt' },
  'carmina':      { PKN:'col_carmina_pkn', PKT:'col_carmina_pkt' },
  'ferrara':      { CG:'col_ferrara_cg', CN:'col_ferrara_cn' },
  'firenze':      { CH:'col_firenze_50x30cm_ch' },
  'firenze-xl':   { CG:'col_firenzexl_60x38cm_cg', CH:'col_firenzexl_60x38cm_ch', CN:'col_firenzexl_60x38cm_cn' },
  'ferrara-xl':   { PKN:'col_ferraraxl_pkn' },
  'mini-firenze': { CH:'col_firenze_mini_invertida_ch', CN:'col_minifirenzeinvertida_cn' },
  'turin':        { CH:'col_turin_ch', CN:'col_turin_cn', CNG:'col_turin_cng' },
  'mesina':       { PKN:'col_mesina_pkn', PKT:'col_mesina_pkt' },
  'parma-jaula':  { CH:'col_parma_jaula_ch', PKN:'col_parma_jaula_pkn', PKT:'col_parma_jaula_pkt' },
  'parma':        { CH:'col_parma_ch', CN:'col_parma_cn', PKN:'col_parma_pkn' },
  'perugia':      { CN:'col_perugia_cn', PKN:'col_perugia_pkn', PKT:'col_perugia_pkt' },
  'pompeya':      { PKN:'col_pompeya_pkn', PKT:'col_pompeya_pkt' },
  'siena':        { PKN:'col_siena_pkn', PKT:'col_siena_pkt' },
  'toscana':      { PKN:'col_toscana_pkn', PKT:'col_toscana_pkt' },
  'trento':       { PKN:'col_trento_pkn', PKT:'col_trento_pkt' },
  'lucca':        { PKN:'col_lucca_pkn', PKT:'col_lucca_pkt' },
  'asti':         { PKT:'col_asti' },
  'sicilia':      { 'Hilo de papel kraft tostado y yute tostado':'col_silicia_pht' },
  'siracusa':     { PKN:'col_siracursa_pkn', PKT:'col_siracursa_pkt' },
  'bolonia':      { CH:'col_bolonia_ch', CN:'col_bolonia_cn', CNG:'col_bolonia_cng' },
  // COLGANTES — sin variante
  'arauco':       { default:'col_arauco_bamboo' },
  'amalfi':       { CH:'col_amalfi_ch', CN:'col_amalfi_cn' },
  'bolzano':      { default:'col_bolzano_yute' },
  'avellino':     { default:'col_avellino' },
  'castellana':   { default:'col_castellana_seagrass' },
  'calabria':     { default:'col_calabria_bamboo' },
  'arezzo':       { 'Hierro oxidado · Arpillera tostada':'col_arezzo_tostado', 'Hierro blanco · Arpillera natural':'col_arezzo_natural' },
  'cinque-terre': { default:'col_cinque_terre' },
  'lombardia':    { default:'col_lombardia' },
  'matera':       { default:'col_matera' },
  'modena':       { default:'col_modena' },
  'portofino':    { default:'col_portofino_seagrass' },
  'praiano':      { default:'col_praiano' },
  'puglia-bamboo':{ default:'col_puglia_bamboo' },
  'puglia-rattan':{ default:'col_puglia_rattan' },
  'ravenna':      { default:'col_ravenna' },
  'roma':         { default:'col_roma' },
  'taormina':     { default:'col_taormina' },
  'varapodio':    { default:'col_varapodio' },
  'vat':          { default:'col_vat' },
  'veneto':       { default:'col_veneto' },
  'viena':        { default:'col_viena_rattan' },
  // COLGANTES — medida (Tipo B)
  'vicenza':      { '16×65cm':'col_vicenza_16x65cm', '35×55cm':'col_vicenza_35x55cm', '50×80cm':'col_vicenza_50x80cm' },
  'liguria':      { default:'col_liguria_20x30x50cm' },
  'liguria-2':    { default:'col_liguria_RT_50x25cm' },
  'liguria-3':    { default:'col_liguria_rn_40x40cm' },
  'liguria-4':    { default:'col_liguria_40x40cm' },
  'liguria-5':    { default:'col_liguria_60x45cm' },
  'liguria-6':    { default:'col_liguria_40x45x60cm' },
  // VELADORES
  'capri':        { Negro:'vel_capri_negro', Blanco:'vel_capri_blanco', 'Simil madera clara con negro':'vel_capri_madera' },
  'indi-mesa':    { PKT:'vel_indi_pkt' },
  'cali':         { CH:'vel_cali_ch' },
  'duomo':        { default:'vel_duomo' },
  'ona':          { default:'vel_ona' },
  // PIE
  'amapola':      { PKN:'pie_amapola_pkn', PKT:'pie_amapola_pkt' },
  'palermo':      { default:'pie_palermo' },
  'indi-pie':     { PKN:'pie_indi_pkn', PKT:'pie_indi_pkt' },
  // APLIQUES
  'aplique-pisa':  { default:'apl_pisa' },
  'aplique-prato': { default:'apl_prato' },
};
  var P = {}, K = {}, LOADED = false, ROOT = null, ON = false, Q = "", CF = "", ED = null, DIRTY = false, SUBIENDO = 0;

  function N(){ return window.__nv || {}; }
  function soy(){ return ((N().S || {}).soy || "").toLowerCase(); }
  function sb(){ return window.__sb; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function toast(m){ var t = document.createElement("div"); t.className = "npl-toast"; t.textContent = m; document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 2200); }
  function plata(n){ return "$ " + Math.round(Number(n) || 0).toLocaleString("es-AR"); }
  function num(v){ var d = String(v == null ? "" : v).replace(/[^\d]/g, ""); return d ? parseInt(d, 10) : 0; }
  function clon(o){ return JSON.parse(JSON.stringify(o || {})); }
  function foto(n){ return !n ? "" : /^https?:/.test(n) ? n : WEB + n + ".webp"; }
  function lista(){ return Object.keys(P).map(function(k){ return P[k]; }).sort(function(a, b){ return (Number(a.orden) || 9999) - (Number(b.orden) || 9999); }); }

  // ---- lectura / escritura de campos (mismo formato que el Sheet, así la web actual y la nueva leen igual) ----
  function medidasDe(p){
    var mp = String(p.medidas_precio || "").trim();
    if (!mp) return { ok: true, rows: [{ m: p.medida || "", p: num(p.precio), no: false }], simple: true };
    var ok = true, rows = mp.split("|").map(function(x){ var a = x.split(":"); if (a.length < 2 || !/^\s*\d+\s*$/.test(a[1])) ok = false; return { m: (a[0] || "").trim(), p: num(a[1]) || num(p.precio), no: (a[2] || "").trim() === "NO" }; });
    return { ok: ok, rows: rows, simple: false };
  }
  function stockVar(p){ var o = {}; String(p.stock_variantes || "").split("|").forEach(function(x){ var a = x.split(":"); if (a.length === 2) o[a[0].trim()] = a[1].trim(); }); return o; }
  function varsDe(p){ return String(p.variantes || "").split("|").map(function(v){ return v.trim(); }).filter(Boolean); }
  function estadoDe(p){ return p.estado || (p.stock === "NO" ? "ago" : "disp"); }
  function precioDesde(p){ var r = medidasDe(p).rows.filter(function(x){ return x.p; }); return r.length ? Math.min.apply(null, r.map(function(x){ return x.p; })) : num(p.precio); }
  function legado(p){
    var m = LEG_FOTOS[p.id], out = [], seen = {};
    function add(n, et){ if (n && !seen[n]){ seen[n] = 1; out.push({ u: foto(n), et: et || "", tal: 1 }); } }
    if (m){ Object.keys(m).forEach(function(k){ add(m[k], k === "default" ? "" : (VARS[k] ? VARS[k][0] : k)); }); }
    add(p.foto, "");
    var base = (m && (m["default"] || m[Object.keys(m)[0]])) || p.foto;
    if (base) [1, 2, 3, 4, 5].forEach(function(n){ out.push({ u: WEB + base + n + ".webp", et: "", tal: 1 }); });
    return out;
  }
  function fichaWeb(p){
    var mat = p.material || "", imp = /Rattan|Seagrass|Bamboo|Yute|banano|Fibra/.test(mat);
    var kit = p.categoria === "veladores" || p.categoria === "pie" ? "Kit eléctrico incluido (negro) · Cable · Portalámparas · Interruptor"
      : p.categoria === "apliques" ? (p.id === "aplique_taormina" ? "Incluye kit y portalámparas de yute · Interruptor on/off y enchufe de plástico transparente" : "")
      : "Kit eléctrico incluido (blanco o negro) · 1m de cable · florón · portalámparas";
    var r = [];
    if (mat) r.push(["Material", mat]);
    r.push(["Origen", imp ? "Importado · Distribución exclusiva Nervo Design" : "Fabricación propia · Córdoba, Argentina"]);
    r.push(["Lámpara recomendada", "LED E27 · 8W a 12W · Luz cálida (2700K)"]);
    if (kit) r.push(["Incluye", kit]);
    r.push(["Embalaje", "Sin costo — pluribol, cartón corrugado y film de protección" + (/Rattan/.test(mat) ? " + Caja" : "")]);
    return r;
  }
  function galeriaDe(p){ return p.galeria && p.galeria.length ? p.galeria.slice() : legado(p); }
  function portada(p){ var g = p.galeria && p.galeria.length ? p.galeria : null; return g ? (g.filter(function(x){ return x.t !== "vid"; })[0] || {}).u : foto((LEG_FOTOS[p.id] || {})["default"] || p.foto); }

  function leer(){
    if (!sb()) return Promise.resolve();
    return sb().from("registros").select("tabla,id,data,borrado").in("tabla", ["may_cat", "may_combo"]).limit(5000).then(function(r){
      if (r.error){ toast("No se pudo leer el catálogo: " + r.error.message); return; }
      var p = {}, k = {};
      (r.data || []).forEach(function(x){ if (x.borrado) return; var o = x.data || {}; o.id = x.id; (x.tabla === "may_cat" ? p : k)[x.id] = o; });
      P = p; K = k; LOADED = true; if (!ED) pintar();
    });
  }
  function guardarProd(o, antes){
    o.cambiado = Date.now(); o.cambiadoPor = soy() || "";
    var now = new Date().toISOString(), yo = soy() || "nervo";
    var hist = { tabla: "may_cat_hist", id: o.id + "-" + Date.now(), data: { pid: o.id, at: Date.now(), por: yo, antes: antes || null, despues: o }, borrado: false, actualizado: now, por: yo };
    return sb().from("registros").upsert(hist, { onConflict: "tabla,id" }).then(function(){
      return sb().from("registros").upsert({ tabla: "may_cat", id: o.id, data: o, borrado: false, actualizado: now, por: yo }, { onConflict: "tabla,id" });
    }).then(function(r){ if (r.error){ toast("No se pudo guardar: " + r.error.message); return false; } P[o.id] = o; return true; });
  }

  // ---- subir fotos y videos ----
  function achicar(file){
    return new Promise(function(ok){
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function(){
        var M = 1600, w = img.naturalWidth, h = img.naturalHeight, f = Math.min(1, M / Math.max(w, h));
        var c = document.createElement("canvas"); c.width = Math.round(w * f); c.height = Math.round(h * f);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        c.toBlob(function(b){
          if (b && b.type === "image/webp") return ok(b);
          c.toBlob(function(b2){ ok(b2 || file); }, "image/jpeg", 0.86);
        }, "image/webp", 0.86);
      };
      img.onerror = function(){ URL.revokeObjectURL(url); ok(file); };
      img.src = url;
    });
  }
  function subir(file, pid){
    var vid = /^video\//.test(file.type);
    if (vid && file.size > 25 * 1048576){ toast("El video pesa más de 25 MB. Probá uno más corto."); return Promise.resolve(null); }
    return (vid ? Promise.resolve(file) : achicar(file)).then(function(b){
      var ext = vid ? (file.name.split(".").pop() || "mp4").toLowerCase() : (b.type === "image/webp" ? "webp" : "jpg");
      var path = "p/" + String(pid).replace(/[^\w-]/g, "") + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 7) + "." + ext;
      return sb().storage.from("catalogo").upload(path, b, { contentType: b.type || file.type, upsert: false }).then(function(r){
        if (r.error){ toast("No se pudo subir: " + r.error.message); return null; }
        return { u: sb().storage.from("catalogo").getPublicUrl(path).data.publicUrl, t: vid ? "vid" : "img", et: "" };
      });
    });
  }

  // ---- CSS ----
  var CSS = [
    "#nmcRoot{font-family:Outfit,system-ui,sans-serif;color:#241C17;max-width:1100px;padding-bottom:120px}",
    "#nmcRoot *,#nmcDr *{box-sizing:border-box}",
    ".nmc-av{background:#FBF3E4;border:1px solid #F0E2C6;color:#6B5320;border-radius:8px;padding:10px 14px;font-size:13px;line-height:1.5;margin-bottom:12px}",
    ".nmc-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}",
    ".nmc-bar input{flex:1;min-width:180px;border:1px solid #ECE7E2;border-radius:8px;padding:9px 12px;font:inherit;font-size:14px;background:#fff}",
    ".nmc-b{border:1px solid #ECE7E2;background:#fff;border-radius:8px;font:inherit;font-size:13.5px;padding:8px 13px;color:#241C17;cursor:pointer;white-space:nowrap}",
    ".nmc-b.pri{background:#5A4334;border-color:#5A4334;color:#fff}.nmc-b.mini{padding:5px 9px;font-size:12.5px}",
    ".nmc-chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}",
    ".nmc-chips button{border:0;background:#F4F1EE;color:#7A6D64;border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer}.nmc-chips button.on{background:#5A4334;color:#fff}",
    ".nmc-list{background:#fff;border:1px solid #ECE7E2;border-radius:8px}",
    ".nmc-it{display:flex;gap:12px;align-items:center;padding:10px 12px;border-top:1px solid #F3EFEB;cursor:pointer}.nmc-it:first-child{border-top:0}.nmc-it:hover{background:#FBF9F7}",
    ".nmc-it.off{opacity:.55}",
    ".nmc-ph{width:52px;height:64px;border-radius:6px;background:#F1EDE9 center/cover;flex:none}",
    ".nmc-it .bd{flex:1;min-width:0}.nmc-it b{font-size:14.5px;font-weight:600;display:block}.nmc-it small{font-size:12.5px;color:#7A6D64;display:block;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".nmc-it .pr{font-size:14.5px;font-weight:600;white-space:nowrap;text-align:right}",
    ".nmc-pill{display:inline-block;font-size:11px;padding:2px 8px;border-radius:4px;white-space:nowrap;margin:4px 4px 0 0}",
    "#nmcSh{position:fixed;inset:0;background:rgba(36,28,23,.35);z-index:9998}",
    "#nmcDr{position:fixed;top:0;right:0;bottom:0;width:min(620px,100%);background:#FAF7F3;z-index:9999;display:flex;flex-direction:column;font-family:Outfit,system-ui,sans-serif;color:#241C17;box-shadow:-10px 0 30px rgba(0,0,0,.12)}",
    "#nmcDr .dh{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid #ECE7E2;background:#fff}#nmcDr .dh b{flex:1;font-size:17px;font-weight:600}",
    "#nmcDr .db{flex:1;overflow:auto;padding:6px 18px 30px;-webkit-overflow-scrolling:touch}",
    "#nmcDr .df{display:flex;gap:8px;flex-wrap:wrap;padding:12px 18px;border-top:1px solid #ECE7E2;background:#fff;padding-bottom:max(12px,env(safe-area-inset-bottom))}#nmcDr .df .sp{flex:1}",
    "#nmcDr .sec{font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#7A6D64;margin:20px 0 8px;display:flex;align-items:center;gap:8px}#nmcDr .sec .nmc-b{margin-left:auto;text-transform:none;letter-spacing:0;font-weight:400}",
    "#nmcDr .mut{font-size:12.5px;color:#7A6D64;line-height:1.45}",
    "#nmcDr label.fl{display:block;font-size:12.5px;color:#7A6D64;margin-bottom:10px}",
    "#nmcDr .in{display:block;width:100%;border:1px solid #E5DED8;border-radius:8px;padding:9px 11px;font:inherit;font-size:15px;background:#fff;color:#241C17;margin-top:4px}",
    "#nmcDr textarea.in{resize:vertical;min-height:90px;line-height:1.45}",
    "#nmcDr .g2{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}",
    ".nmc-fotos{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}",
    ".nmc-f{position:relative;aspect-ratio:4/5;border-radius:8px;background:#EEE9E4 center/cover;overflow:hidden;border:2px solid transparent}",
    ".nmc-f.por{border-color:#5A4334}.nmc-f video{width:100%;height:100%;object-fit:cover;display:block}",
    ".nmc-f .t{position:absolute;left:4px;top:4px;font-size:10.5px;background:rgba(255,255,255,.92);border-radius:4px;padding:1px 6px}",
    ".nmc-f .bs{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;padding:4px;background:linear-gradient(transparent,rgba(0,0,0,.45))}",
    ".nmc-f .bs button{border:0;background:rgba(255,255,255,.95);border-radius:5px;width:26px;height:26px;font-size:13px;cursor:pointer;padding:0}",
    ".nmc-add{aspect-ratio:4/5;border:1.5px dashed #CFC4BA;border-radius:8px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:13px;color:#7A6D64;cursor:pointer;background:#fff;padding:6px}",
    ".nmc-est{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.nmc-est button{border:1px solid #E5DED8;background:#fff;border-radius:8px;padding:10px 4px;font:inherit;font-size:13px;cursor:pointer}",
    ".nmc-mrow{display:grid;grid-template-columns:1.3fr 1fr 1fr 32px;gap:6px;align-items:center;margin-bottom:6px}.nmc-mrow .in{margin-top:0}",
    ".nmc-x{border:0;background:none;color:#9A8F87;font-size:16px;cursor:pointer;padding:4px}",
    ".nmc-v{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #E5DED8;border-radius:8px;padding:7px 10px;margin-bottom:6px;font-size:14px}.nmc-v i{width:16px;height:16px;border-radius:50%;flex:none;border:1px solid rgba(0,0,0,.1)}.nmc-v span{flex:1}",
    ".nmc-v select{border:1px solid #E5DED8;border-radius:6px;font:inherit;font-size:12.5px;padding:4px 6px;background:#fff}",
    ".nmc-tag{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid #E5DED8;border-radius:999px;padding:5px 6px 5px 12px;margin:0 6px 6px 0;font-size:13.5px}",
    ".nmc-sw{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #E5DED8;border-radius:8px;padding:10px 12px;font-size:14px;cursor:pointer}.nmc-sw input{width:18px;height:18px}",
    "#nmcIn{display:flex;flex-direction:column;height:100%;min-height:0}",
    "#nmcPv{display:none}#nmcPv iframe{width:100%;height:100%;border:0;background:#fff;display:block}",
    "#nmcPv .pvh{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid #ECE7E2;font-size:13px;color:#7A6D64;background:#fff}#nmcPv .pvh b{flex:1;font-weight:600;color:#241C17}",
    "#nmcPv .pvh button{width:auto!important;flex:none!important;display:inline-flex!important;margin:0!important}@media(max-width:700px){#nmcPv .pvh span{display:none}}",
    "#nmcPv.ab{display:flex;flex-direction:column;position:fixed;inset:0;z-index:10000;background:#fff}#nmcPv>div:last-child{flex:1;min-height:0}",
    ".nmc-pvb{display:inline-flex}",
    "@media (min-width:1100px){#nmcDr{width:min(1440px,97vw)}#nmcIn{width:620px;flex:none;border-right:1px solid #ECE7E2}#nmcDr{flex-direction:row}#nmcPv{display:flex;flex-direction:column;flex:1;min-width:0}#nmcPv .pvx{display:none}.nmc-pvb{display:none}}",
    ".nmc-dst{display:grid;grid-template-columns:1fr 32px;gap:6px;margin-bottom:6px}.nmc-dst .in{margin-top:0}",
    "@media (max-width:640px){#nmcDr .g2{grid-template-columns:1fr}.nmc-est{grid-template-columns:1fr 1fr}.nmc-mrow{grid-template-columns:1fr 1fr 1fr 28px}}"
  ].join("");
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  // ---- lista ----
  function vLista(){
    var ps = lista(), q = Q.toLowerCase();
    var h = '<div class="nmc-av"><b>Este es el catálogo de nervomayorista.com.</b> Lo que cambien acá se guarda al toque y se ve en la web.</div>';
    h += '<div class="nmc-bar"><input id="nmcQ" placeholder="Buscar producto…" value="' + esc(Q) + '"><button class="nmc-b pri" data-c="nuevo">+ Producto nuevo</button></div>';
    h += '<div class="nmc-chips"><button data-c="cf" data-v="" class="' + (!CF ? "on" : "") + '">Todos · ' + ps.length + '</button>' + CATS.map(function(c){ var n = ps.filter(function(p){ return p.categoria === c[0]; }).length; return '<button data-c="cf" data-v="' + c[0] + '" class="' + (CF === c[0] ? "on" : "") + '">' + c[1] + ' · ' + n + '</button>'; }).join("") +
      '<button data-c="cf" data-v="__oc" class="' + (CF === "__oc" ? "on" : "") + '">Ocultos · ' + ps.filter(function(p){ return p.activo === "NO"; }).length + '</button></div>';
    if (!LOADED) return h + '<div class="nmc-list"><div class="nmc-it">Cargando…</div></div>';
    var f = ps.filter(function(p){ return (CF === "__oc" ? p.activo === "NO" : (!CF || p.categoria === CF)) && (!q || (p.nombre + " " + p.material + " " + p.id).toLowerCase().indexOf(q) >= 0); });
    h += '<div class="nmc-list">' + (f.length ? f.map(function(p){
      var e = ESTS.filter(function(x){ return x[0] === estadoDe(p); })[0], md = medidasDe(p).rows.map(function(r){ return r.m; }).filter(Boolean).join(" · ");
      return '<div class="nmc-it' + (p.activo === "NO" ? " off" : "") + '" data-c="abrir" data-id="' + esc(p.id) + '"><div class="nmc-ph" style="background-image:url(\'' + esc(portada(p)) + '\')"></div>' +
        '<div class="bd"><b>' + esc(p.nombre) + '</b><small>' + esc([md, p.material].filter(Boolean).join(" · ")) + '</small><div>' +
        '<span class="nmc-pill" style="background:' + e[2] + ';color:' + e[3] + '">' + e[1] + '</span>' +
        (p.activo === "NO" ? '<span class="nmc-pill" style="background:#F1EDE9;color:#7A6D64">Oculto en la web</span>' : "") +
        (p.badge ? '<span class="nmc-pill" style="background:#F3E4EA;color:#8A4F65">' + (String(p.badge).toLowerCase() === "best" ? "Más vendido" : String(p.badge).toLowerCase() === "nuevo" ? "Nuevo" : esc(p.badge)) + '</span>' : "") +
        (num(p.descuento) ? '<span class="nmc-pill" style="background:#FBF3E4;color:#6B5320">' + num(p.descuento) + '% OFF</span>' : "") + '</div></div>' +
        '<div class="pr">' + (medidasDe(p).rows.length > 1 ? '<small style="font-weight:400;color:#7A6D64;font-size:11.5px">desde</small>' : "") + plata(precioDesde(p)) + '</div></div>';
    }).join("") : '<div class="nmc-it" style="cursor:default;color:#ABA097">No hay productos con ese filtro.</div>') + '</div>';
    return h;
  }
  var MODO = "prod";
  function pintar(){
    if (!ROOT || !ROOT.isConnected) return;
    var sw = '<div class="nmc-chips" style="margin-bottom:14px"><button data-c="modo" data-v="prod" class="' + (MODO === "prod" ? "on" : "") + '">Productos</button><button data-c="modo" data-v="secc" class="' + (MODO === "secc" ? "on" : "") + '">Secciones de la portada</button><button data-c="modo" data-v="comb" class="' + (MODO === "comb" ? "on" : "") + '">Combos</button></div>';
    ROOT.innerHTML = sw + (MODO === "secc" && window.__nvSecc ? window.__nvSecc.html() : MODO === "comb" && window.__nvCombos ? window.__nvCombos.html() : vLista());
  }
  window.__nvCatPintar = function(){ if (!ED) pintar(); };

  // ---- ficha de edición ----
  function abrir(id, dup){
    var base = id ? P[id] : null;
    ED = { nuevo: !base || !!dup, antes: base && !dup ? clon(base) : null, p: base ? clon(base) : { id: "", nombre: "", categoria: CF && CF !== "__oc" ? CF : "colgantes", precio: "", medida: "", medidas_precio: "", material: "", variantes: "", badge: "", stock: "SI", activo: "SI", foto: "", pvp: "", descuento: "", usos: "", stock_variantes: "" } };
    if (dup){ ED.p.nombre = ED.p.nombre + " (copia)"; ED.p.id = ""; ED.p.galeria = galeriaDe(base); }
    if (!Array.isArray(ED.p.ficha)) ED.p.ficha = fichaWeb(ED.p);
    ED.gal = galeriaDe(ED.p); ED.med = medidasDe(ED.p); ED.galTocada = !!(ED.p.galeria && ED.p.galeria.length);
    DIRTY = !!dup;
    var sh = document.createElement("div"); sh.id = "nmcSh"; sh.onclick = cerrar; document.body.appendChild(sh);
    var d = document.createElement("div"); d.id = "nmcDr"; document.body.appendChild(d);
    d.innerHTML = '<div id="nmcIn"></div><div id="nmcPv"><div class="pvh"><b>Vista previa en la web</b><span>se actualiza sola, todavía no está guardado</span><button class="nmc-b mini pvx" data-c="pvx">Cerrar</button></div><div><iframe id="nmcIf" src="' + WEB + '?preview=1"></iframe></div></div>';
    document.getElementById("nmcIf").addEventListener("load", function(){ PVLISTO = true; previa(); });
    PVLISTO = false;
    d.addEventListener("click", onDr); d.addEventListener("input", function(){ DIRTY = true; previa(); }); d.addEventListener("change", function(e){ onDrCh(e); previa(); });
    pintarDr();
  }
  function cerrar(){
    if (!ED) return;
    if (SUBIENDO){ toast("Esperá que terminen de subir las fotos…"); return; }
    if (DIRTY && !confirm("Tenés cambios sin guardar. ¿Salir igual sin guardarlos?")) return;
    ED = null; ["nmcSh", "nmcDr"].forEach(function(i){ var e = document.getElementById(i); if (e) e.remove(); }); pintar();
  }
  function val(id){ var e = document.getElementById(id); return e ? e.value : ""; }
  function leerForm(){
    if (!ED || !document.getElementById("nmcDr")) return;
    var p = ED.p;
    ["nombre", "material", "usos", "desc", "estadoNota"].forEach(function(k){ var e = document.getElementById("nmc-" + k); if (e) p[k] = e.value.trim(); });
    p.categoria = val("nmc-categoria") || p.categoria; p.badge = val("nmc-badge"); if (p.badge === "__nueva"){ p.badge = String(val("nmc-badgeNew") || "").trim().slice(0, 28); if (p.badge) ED.bn = false; }
    p.pvp = num(val("nmc-pvp")) ? String(num(val("nmc-pvp"))) : "";
    p.descuento = num(val("nmc-descuento")) ? String(num(val("nmc-descuento"))) : "";
    p.descHasta = val("nmc-descHasta") || "";
    var cq = num(val("nmc-cq")), cp = num(val("nmc-cp")); if (cq && cp) p.cantDesc = { q: cq, pct: cp }; else delete p.cantDesc;
    if (ED.med.ok){
      ED.med.rows = [].map.call(document.querySelectorAll("#nmcDr .nmc-mrow[data-i]"), function(r){ return { m: r.querySelector(".m").value.trim(), p: num(r.querySelector(".p").value), no: !!(r.querySelector(".e") && r.querySelector(".e").value === "NO") }; });
    } else { var raw = document.getElementById("nmc-mraw"); if (raw) p.medidas_precio = raw.value.trim(); }
    p.dest = [].map.call(document.querySelectorAll("#nmcDr .dst"), function(x){ return x.value; });
    p.ficha = [].map.call(document.querySelectorAll("#nmcDr .nmc-frow"), function(r){ return [r.querySelector(".k").value, r.querySelector(".v").value]; });
    var sv = stockVar(p), vs = varsDe(p);
    [].forEach.call(document.querySelectorAll("#nmcDr select[data-vst]"), function(s){ var c = s.dataset.vst; if (s.value === "NO") sv[c] = "NO"; else delete sv[c]; });
    p.stock_variantes = Object.keys(sv).filter(function(c){ return vs.indexOf(c) >= 0 || sv[c] !== "NO"; }).map(function(c){ return c + ":" + sv[c]; }).join("|");
  }
  function volcarMedidas(){
    var p = ED.p, rows = ED.med.rows.filter(function(r){ return r.m || r.p; });
    if (!ED.med.ok) return;
    if (ED.med.simple && rows.length <= 1){
      var r = rows[0] || { m: "", p: 0, no: false };
      p.medida = r.m; p.precio = r.p ? String(r.p) : "";
    } else {
      var nuevo = rows.map(function(r){ return r.m + ":" + (r.p || "") + (r.no ? ":NO" : ""); }).join("|");
      var viejo = medidasDe(ED.antes || {}).rows.map(function(r){ return r.m + ":" + (r.p || "") + (r.no ? ":NO" : ""); }).join("|");
      if (!ED.antes || nuevo !== viejo){
        p.medidas_precio = nuevo;
        p.medida = rows.map(function(r){ return r.m; }).join(" / ");
        if (rows.length && !num(p.precio)) p.precio = String(rows[0].p || "");
      }
    }
  }
  function pintarDr(){
    var dr = document.getElementById("nmcDr"), d = document.getElementById("nmcIn"); if (!d || !ED) return;
    var p = ED.p, est = estadoDe(p), vs = varsDe(p), sv = stockVar(p), por = ED.gal.filter(function(x){ return x.t !== "vid"; })[0];
    var h = '<div class="dh"><b>' + esc(p.nombre || "Producto nuevo") + '</b>' + '<button class="nmc-b mini nmc-pvb" data-c="pv">👁 Vista previa</button>' + '<button class="nmc-x" data-c="cerrar" title="Cerrar">✕</button></div><div class="db">';
    // fotos
    h += '<div class="sec">Fotos y videos</div><div class="mut" style="margin:-2px 0 8px">La primera foto es la portada. Subí todas las que quieras: fotos 1200×1500 (vertical), videos 1080×1920 de hasta 30 seg.</div><div class="nmc-fotos" id="nmcFotos">';
    ED.gal.forEach(function(g, i){
      h += '<div class="nmc-f' + (g === por ? " por" : "") + '" data-gi="' + i + '"' + (g.t === "vid" ? "" : ' style="background-image:url(\'' + esc(g.u) + '\')"') + '>' + (g.t === "vid" ? '<video src="' + esc(g.u) + '" muted playsinline preload="metadata"></video>' : '<img src="' + esc(g.u) + '" alt="" style="display:none" data-c0="' + i + '">') +
        '<span class="t">' + (g === por ? "Portada" : g.t === "vid" ? "🎬 Video" : esc(g.et || "Foto")) + '</span>' +
        (g.t !== "vid" && varsDe(ED.p).length ? '<select data-gcol="' + i + '" title="Esta foto es del color…" style="position:absolute;left:4px;right:4px;top:24px;font-size:10.5px;padding:2px;border-radius:4px;border:1px solid #D9D0C7;background:rgba(255,255,255,.95);max-width:calc(100% - 8px)"><option value="">Color: —</option>' + varsDe(ED.p).map(function(v){ return '<option value="' + esc(v) + '"' + (g.ec === v ? " selected" : "") + '>' + esc(VARS[v] ? VARS[v][0] : v) + '</option>'; }).join("") + '</select>' : "") +
        '<div class="bs"><button data-c="gizq" data-i="' + i + '" title="Mover antes">◀</button><button data-c="gpor" data-i="' + i + '" title="Poner de portada">★</button><button data-c="gsac" data-i="' + i + '" title="Sacar de la web">✕</button><button data-c="gder" data-i="' + i + '" title="Mover después">▶</button></div></div>';
    });
    h += '<label class="nmc-add">' + (SUBIENDO ? "Subiendo " + SUBIENDO + "…" : "+ Subir fotos<br>o videos") + '<input type="file" id="nmcUp" accept="image/*,video/mp4,video/quicktime,video/webm" multiple style="display:none"></label></div>';
    // estado
    h += '<div class="sec">Estado en la web</div><div class="nmc-est">' + ESTS.map(function(e){ return '<button data-c="est" data-v="' + e[0] + '" style="' + (est === e[0] ? "background:" + e[2] + ";border-color:" + e[3] + ";color:" + e[3] + ";font-weight:600" : "") + '">' + e[1] + '</button>'; }).join("") + '</div>' +
      '<div class="mut" style="margin:6px 0 8px">' + ESTX[est] + ' Sin números de stock.</div>' +
      (est === "pre" || est === "ped" ? '<label class="fl">Aclaración que se ve en la web (opcional)<input class="in" id="nmc-estadoNota" value="' + esc(p.estadoNota || "") + '" placeholder="' + (est === "pre" ? "Ej: llega aprox. el 20/12" : "Ej: se fabrica en 7 a 10 días") + '"></label>' : "") +
      '<label class="nmc-sw"><input type="checkbox" id="nmc-activo"' + (p.activo !== "NO" ? " checked" : "") + '> Se muestra en la web <span class="mut" style="margin-left:auto">si lo destildás se oculta, no se borra</span></label>';
    // datos
    h += '<div class="sec">Datos</div><label class="fl">Nombre<input class="in" id="nmc-nombre" value="' + esc(p.nombre) + '"></label>' +
      '<div class="g2"><label class="fl">Categoría<select class="in" id="nmc-categoria">' + CATS.map(function(c){ return '<option value="' + c[0] + '"' + (p.categoria === c[0] ? " selected" : "") + '>' + c[1] + '</option>'; }).join("") + '</select></label>' +
      '<label class="fl">Etiqueta<select class="in" id="nmc-badge">' + etqOps(p).map(function(b){ return '<option value="' + esc(b[0]) + '"' + ((ED.bn && !p.badge ? b[0] === "__nueva" : String(p.badge || "").toLowerCase() === b[0].toLowerCase()) ? " selected" : "") + '>' + esc(b[1]) + '</option>'; }).join("") + '</select></label></div>' +
      (ED.bn && !p.badge ? '<label class="fl">Nombre de la etiqueta nueva<input class="in" id="nmc-badgeNew" maxlength="28" placeholder="Ej: Oferta · Últimas unidades · Edición limitada"></label><div class="mut" style="margin:-4px 0 10px">Queda guardada y después la podés elegir en cualquier producto.</div>' : "") +
      '<label class="fl">Material<input class="in" id="nmc-material" value="' + esc(p.material) + '"></label>' +
      '<label class="fl">Ideal para (uso sugerido)<input class="in" id="nmc-usos" value="' + esc(p.usos) + '"></label>';
    // medidas
    h += '<div class="sec">Medidas y precio mayorista' + (ED.med.ok ? '<button class="nmc-b mini" data-c="madd">+ Medida</button>' : "") + '</div>';
    if (ED.med.ok){
      h += '<div class="nmc-mrow mut" style="font-size:11.5px;margin-bottom:2px"><span>Medida</span><span>Precio</span><span>Estado</span><span></span></div>' + ED.med.rows.map(function(r, i){
        return '<div class="nmc-mrow" data-i="' + i + '"><input class="in m" value="' + esc(r.m) + '" placeholder="Ej: 50×30cm"><input class="in p" inputmode="numeric" value="' + (r.p ? plata(r.p) : "") + '" placeholder="$">' + (ED.med.simple && ED.med.rows.length === 1 ? '<span class="mut">usa el estado de arriba</span>' : '<select class="in e"><option value="">Disponible</option><option value="NO"' + (r.no ? " selected" : "") + '>Agotada</option></select>') + (ED.med.rows.length > 1 ? '<button class="nmc-x" data-c="mdel" data-i="' + i + '" title="Sacar medida">✕</button>' : "<span></span>") + '</div>';
      }).join("");
    } else {
      h += '<div class="mut" style="margin-bottom:6px">Este producto tiene las medidas escritas de otra forma. Formato: medida:precio separado por | (ej: 40×25cm:109900|50×30cm:119900).</div><textarea class="in" id="nmc-mraw">' + esc(p.medidas_precio) + '</textarea>';
    }
    // colores
    h += '<div class="sec">Colores / terminaciones<button class="nmc-b mini" data-c="vadd">+ Agregar</button></div>';
    h += vs.length ? vs.map(function(c){ var v = VARS[c] || [c, tonoDe(c)]; return '<div class="nmc-v"' + (VARS[c] ? "" : ' style="flex-wrap:wrap"') + '>' + (VARS[c] ? '<i style="background:' + v[1] + '"></i>' : '<i data-c="vtonoEd" data-v="' + esc(c) + '" title="Cambiar el tono del círculo" style="cursor:pointer;background:' + v[1] + '"></i>') + '<span>' + esc(v[0]) + '</span><select data-vst="' + esc(c) + '"><option value="">Disponible</option><option value="NO"' + (sv[c] === "NO" ? " selected" : "") + '>Agotado</option></select><button class="nmc-x" data-c="vdel" data-v="' + esc(c) + '" title="Sacar color">✕</button></div>'; }).join("") : '<div class="mut">Sin opciones de color.</div>';
    if (ED.vte && vs.indexOf(ED.vte) >= 0) h += '<div class="mut" style="margin:6px 0 4px">Tono del círculo para <b>' + esc(ED.vte) + '</b>:</div><div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:8px">' + TONOS.map(function(t){ return '<button type="button" data-c="vtonoSet" data-v="' + t[0] + '" title="' + t[1] + '" style="width:26px;height:26px;border-radius:50%;cursor:pointer;background:' + t[0] + ';border:2px solid ' + (tonoDe(ED.vte).toLowerCase() === t[0].toLowerCase() ? "#3A2419" : "#E6DCD5") + '"></button>'; }).join("") + '</div>';
    if (ED.vadd){
      var opv = Object.keys(VARS).filter(function(k){ return vs.indexOf(k) < 0; });
      h += '<div style="border:1px solid #EFE7E1;border-radius:12px;padding:10px 12px;margin:8px 0 10px;background:#FCFAF8">' +
        (opv.length ? '<div class="mut" style="margin-bottom:6px">Tocá una de las de siempre:</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">' + opv.map(function(k){ return '<button type="button" data-c="vpick" data-v="' + esc(k) + '" style="display:inline-flex;align-items:center;gap:6px;border:1px solid #E6DCD5;background:#fff;border-radius:99px;padding:4px 10px 4px 5px;font:inherit;font-size:12.5px;cursor:pointer"><i style="width:16px;height:16px;border-radius:50%;background:' + VARS[k][1] + '"></i>' + esc(VARS[k][0]) + '</button>'; }).join("") + '</div>' : "") +
        '<div class="mut" style="margin-bottom:6px">O escribí otra (ej: Arpillera tostada, Arpillera natural):</div><input class="in" id="nmc-vnom" value="' + esc(ED.vnom || "") + '" placeholder="Nombre del color o material" style="margin-bottom:8px">' +
        '<div class="mut" style="margin-bottom:6px">Tono del círculo en la web:</div><div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:10px">' + TONOS.map(function(t){ return '<button type="button" data-c="vtono" data-v="' + t[0] + '" title="' + t[1] + '" style="width:26px;height:26px;border-radius:50%;cursor:pointer;background:' + t[0] + ';border:2px solid ' + ((ED.vtono || "#C4966A") === t[0] ? "#3A2419" : "#E6DCD5") + '"></button>'; }).join("") + '</div>' +
        '<div style="display:flex;gap:8px;justify-content:flex-end"><button class="nmc-b" data-c="vcan">Cancelar</button><button class="nmc-b pri" data-c="vok">Agregar</button></div></div>';
    }
    // precio / descuentos
    h += '<div class="sec">Descuentos y precio al público</div><div class="g2">' +
      '<label class="fl">Descuento (%)<input class="in" id="nmc-descuento" inputmode="numeric" value="' + (num(p.descuento) || "") + '" placeholder="Ej: 10"></label>' +
      '<label class="fl">Hasta (opcional)<input class="in" id="nmc-descHasta" type="date" value="' + esc(p.descHasta || "") + '"></label></div>' +
      '<div class="mut" style="margin:-4px 0 10px">En la web se ve el precio tachado y el % OFF. Si ponés fecha, se saca solo ese día.</div>' +
      '<div class="g2"><label class="fl">Precio sugerido al público<input class="in" id="nmc-pvp" inputmode="numeric" value="' + (num(p.pvp) ? plata(p.pvp) : "") + '" placeholder="$"></label>' +
      '<label class="fl">Descuento por cantidad<span style="display:flex;gap:6px;align-items:center"><input class="in" id="nmc-cp" inputmode="numeric" value="' + ((p.cantDesc || {}).pct || "") + '" placeholder="%" style="width:70px">% llevando<input class="in" id="nmc-cq" inputmode="numeric" value="' + ((p.cantDesc || {}).q || "") + '" placeholder="6" style="width:70px">o más</span></label></div>';
    // destacados
    h += '<div class="sec">Destacados<button class="nmc-b mini" data-c="dadd">+ Agregar</button></div>' + ((p.dest || []).length ? (p.dest || []).map(function(t, i){ return '<div class="nmc-dst"><input class="in dst" value="' + esc(t) + '" placeholder="Ej: 🔥 Alta rotación"><button class="nmc-x" data-c="ddel" data-i="' + i + '" title="Borrar">✕</button></div>'; }).join("") : '<div class="mut">Ej: 🔥 Alta rotación · 🧶 Tejido a mano · 🎁 Ideal para regalar</div>');
    // descripción + ficha
    h += '<div class="sec">Descripción</div><textarea class="in" id="nmc-desc" placeholder="Contá cómo es, qué luz da, dónde queda lindo…">' + esc(p.desc || "") + '</textarea>';
    h += '<div class="sec">Ficha técnica<button class="nmc-b mini" data-c="fadd">+ Fila</button></div><div class="mut" style="margin:-2px 0 8px">Así se ve hoy en la web. Podés cambiar el texto, borrar filas con ✕ o sumar con + Fila.</div>' +
      (p.ficha || []).map(function(r, i){ return '<div class="nmc-mrow nmc-frow" style="grid-template-columns:1fr 1.4fr 32px"><input class="in k" value="' + esc(r[0]) + '" placeholder="Ej: Peso"><input class="in v" value="' + esc(r[1]) + '" placeholder="Ej: 450 g"><button class="nmc-x" data-c="fdel" data-i="' + i + '">✕</button></div>'; }).join("");
    if (p.cambiado) h += '<div class="mut" style="margin-top:22px">Último cambio: ' + new Date(p.cambiado).toLocaleString("es-AR") + (p.cambiadoPor ? " · " + esc(p.cambiadoPor) : "") + '</div>';
    h += '</div><div class="df">' + (!ED.nuevo ? '<button class="nmc-b" data-c="dup">Duplicar</button>' : "") + '<span class="sp"></span><button class="nmc-b" data-c="cerrar">Cancelar</button><button class="nmc-b pri" data-c="ok">Guardar</button></div>';
    var sc = d.querySelector(".db") ? d.querySelector(".db").scrollTop : 0; void dr;
    d.innerHTML = h; d.querySelector(".db").scrollTop = sc;
    [].forEach.call(d.querySelectorAll("img[data-c0]"), function(im){ var g = ED.gal[+im.dataset.c0]; im.onerror = function(){ if (g && g.tal){ g.falta = 1; var c = im.closest(".nmc-f"); if (c) c.style.display = "none"; } }; im.onload = function(){ if (g) delete g.falta; }; });
  }
  function repintar(){ leerForm(); pintarDr(); }
  /* etiquetas: las de siempre + las que ya se crearon en otros productos + crear una nueva */
  function etqOps(p){
    var o = [["", "Sin etiqueta"], ["nuevo", "Nuevo"], ["Best", "Más vendido"]], vis = { "": 1, nuevo: 1, best: 1 };
    var todos = []; try { var PP = window.__nvCatDatos().P || {}; todos = Object.keys(PP).map(function(k){ return PP[k]; }); } catch(e){}
    todos.concat([p]).forEach(function(x){ var b = String(x && x.badge || "").trim(), k = b.toLowerCase(); if (b && b !== "__nueva" && !vis[k]){ vis[k] = 1; o.push([b, b]); } });
    o.push(["__nueva", "＋ Crear etiqueta nueva…"]);
    return o;
  }
  /* tonos para los colores nuevos (círculo que se ve en la web) */
  var TONOS = [["#E8D5B0", "Natural / crudo"], ["#D9C2A0", "Arena"], ["#C4966A", "Tostado claro"], ["#A9784A", "Habano"], ["#8B5E3C", "Tostado oscuro"], ["#5A4334", "Chocolate"], ["#9A9690", "Gris"], ["#F4F1EC", "Blanco"], ["#222222", "Negro"], ["#7D8B6A", "Verde oliva"], ["#B5654A", "Terracota"]];
  function tonoDe(c){ var cs = (ED && ED.p && ED.p.colores) || {}; return cs[c] || (VARS[c] ? VARS[c][1] : "#D8CFC6"); }
  function onDrCh(e){
    var t = e.target; DIRTY = true;
    if (t.id === "nmcUp"){ var fs = [].slice.call(t.files || []); t.value = ""; leerForm(); fs.forEach(function(f){ SUBIENDO++; pintarDr(); subir(f, ED.p.id || "nuevo").then(function(g){ SUBIENDO--; if (ED && g){ ED.gal.push(g); ED.galTocada = true; } if (ED){ leerForm(); pintarDr(); } }); }); return; }
    if (t.dataset && t.dataset.gcol != null){ var gg = ED.gal[+t.dataset.gcol]; if (gg){ if (t.value){ gg.ec = t.value; gg.et = VARS[t.value] ? VARS[t.value][0] : t.value; } else { delete gg.ec; } ED.galTocada = true; leerForm(); pintarDr(); } return; }
    if (t.id === "nmc-activo"){ ED.p.activo = t.checked ? "SI" : "NO"; }
    if (t.id === "nmc-badge"){ ED.bn = t.value === "__nueva"; repintar(); if (ED.bn) setTimeout(function(){ var b = document.getElementById("nmc-badgeNew"); if (b) b.focus(); }, 30); }
  }
  function onDr(e){
    var el = e.target.closest("[data-c]"); if (!el) return;
    var c = el.dataset.c, i = +el.dataset.i;
    if (c === "cerrar") return cerrar();
    if (c === "pv"){ document.getElementById("nmcPv").classList.add("ab"); previa(); return; }
    if (c === "pvx"){ document.getElementById("nmcPv").classList.remove("ab"); return; }
    if (c === "ok") return ok();
    if (c === "dup"){ if (DIRTY && !confirm("Hay cambios sin guardar en este producto. ¿Duplicar igual (los cambios no se guardan)?")) return; var id = ED.antes.id; DIRTY = false; cerrar(); abrir(id, true); return; }
    e.preventDefault(); leerForm(); DIRTY = true;
    var g = ED.gal;
    if (c === "gizq" && i > 0){ g.splice(i - 1, 0, g.splice(i, 1)[0]); ED.galTocada = true; }
    if (c === "gder" && i < g.length - 1){ g.splice(i + 1, 0, g.splice(i, 1)[0]); ED.galTocada = true; }
    if (c === "gpor"){ g.unshift(g.splice(i, 1)[0]); ED.galTocada = true; }
    if (c === "gsac"){ if (!confirm("¿Sacar esta foto de la web? (el archivo no se borra)")) return; g.splice(i, 1); ED.galTocada = true; }
    if (c === "est"){ ED.p.estado = el.dataset.v; ED.p.stock = el.dataset.v === "ago" ? "NO" : "SI"; }
    if (c === "madd"){ ED.med.rows.push({ m: "", p: 0, no: false }); ED.med.simple = false; }
    if (c === "mdel"){ ED.med.rows.splice(i, 1); }
    if (c === "vadd"){ ED.vadd = !ED.vadd; ED.vte = null; if (ED.vadd) setTimeout(function(){ var n = document.getElementById("nmc-vnom"); if (n){ n.scrollIntoView({ block: "center", behavior: "smooth" }); } }, 60); }
    if (c === "vcan"){ ED.vadd = false; }
    if (c === "vtono"){ ED.vtono = el.dataset.v; var nv0 = document.getElementById("nmc-vnom"); ED.vnom = nv0 ? nv0.value : ""; }
    if (c === "vpick"){ var vs1 = varsDe(ED.p); if (vs1.indexOf(el.dataset.v) < 0) vs1.push(el.dataset.v); ED.p.variantes = vs1.join("|"); ED.vadd = false; }
    if (c === "vok"){
      var nm = String((document.getElementById("nmc-vnom") || {}).value || ED.vnom || "").replace(/[|:]/g, " ").replace(/\s+/g, " ").trim();
      if (!nm){ toast("Escribí el nombre del color o material"); return; }
      var vs2 = varsDe(ED.p); if (vs2.indexOf(nm) < 0) vs2.push(nm); ED.p.variantes = vs2.join("|");
      ED.p.colores = Object.assign({}, ED.p.colores || {}); ED.p.colores[nm] = ED.vtono || "#C4966A"; ED.vadd = false; ED.vnom = ""; ED.vtono = null;
    }
    if (c === "vtonoEd"){ ED.vte = ED.vte === el.dataset.v ? null : el.dataset.v; ED.vadd = false; }
    if (c === "vtonoSet" && ED.vte){ ED.p.colores = Object.assign({}, ED.p.colores || {}); ED.p.colores[ED.vte] = el.dataset.v; ED.vte = null; }
    if (c === "vdel"){ var v = el.dataset.v; ED.p.variantes = varsDe(ED.p).filter(function(x){ return x !== v; }).join("|"); if (ED.p.colores && ED.p.colores[v]){ ED.p.colores = Object.assign({}, ED.p.colores); delete ED.p.colores[v]; } }
    if (c === "dadd"){ ED.p.dest = (ED.p.dest || []).concat([""]); }
    if (c === "ddel"){ ED.p.dest.splice(i, 1); }
    if (c === "fadd"){ ED.p.ficha = (ED.p.ficha || []).concat([["", ""]]); }
    if (c === "fdel"){ ED.p.ficha.splice(i, 1); }
    pintarDr(); previa();
    var fo = c === "fadd" ? "#nmcDr .nmc-frow:last-of-type .k" : c === "dadd" ? "#nmcDr .dst:last-of-type" : c === "madd" ? "#nmcDr .nmc-mrow[data-i]:last-of-type .m" : "";
    if (fo){ var q = document.querySelectorAll(fo.replace(":last-of-type", "")); q = q[q.length - 1]; if (q){ q.scrollIntoView({ block: "center", behavior: "smooth" }); q.focus(); } }
  }
  var PVLISTO = false, PVT = 0;
  function previa(){
    clearTimeout(PVT);
    PVT = setTimeout(function(){
      if (!ED || !PVLISTO) return;
      var f = document.getElementById("nmcIf"); if (!f || !f.contentWindow) return;
      leerForm();
      var keep = ED.p, p = clon(ED.p); ED.p = p; try { volcarMedidas(); } catch(e){} ED.p = keep;
      if (ED.galTocada) p.galeria = ED.gal.filter(function(g){ return !g.falta; }).map(function(g){ var o = { u: g.u, t: g.t || "img" }; if (g.ec) o.ec = g.ec; return o; });
      p.dest = (p.dest || []).map(function(x){ return String(x).trim(); }).filter(Boolean);
      p.ficha = (p.ficha || []).filter(function(x){ return String(x[0] || "").trim() || String(x[1] || "").trim(); });
      if (!p.id) p.id = "__nuevo"; if (!p.nombre) p.nombre = "Producto nuevo";
      try { f.contentWindow.postMessage({ nvPrev: p }, "https://nervomayorista.com"); } catch(e){}
    }, 700);
  }
  function slug(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "producto"; }
  function ok(){
    if (SUBIENDO){ toast("Esperá que terminen de subir las fotos…"); return; }
    leerForm(); volcarMedidas();
    var p = ED.p;
    if (!p.nombre){ toast("Falta el nombre"); return; }
    if (!num(p.precio) && !medidasDe(p).rows.some(function(r){ return r.p; })){ toast("Falta el precio"); return; }
    p.dest = (p.dest || []).map(function(x){ return String(x).trim(); }).filter(Boolean);
    p.ficha = (p.ficha || []).map(function(x){ return [String(x[0] || "").trim(), String(x[1] || "").trim()]; }).filter(function(x){ return x[0] || x[1]; });
    if (ED.galTocada) p.galeria = ED.gal.filter(function(g){ return !g.falta; }).map(function(g){ var o = { u: g.u, t: g.t || "img" }; if (g.et) o.et = g.et; if (g.ec) o.ec = g.ec; return o; });
    if (ED.nuevo){
      var b = slug(p.nombre), id = b, n = 2; while (P[id]) id = b + "-" + (n++); p.id = id;
      p.orden = lista().reduce(function(m, x){ return Math.max(m, Number(x.orden) || 0); }, 0) + 1; p.creado = Date.now(); p.creadoPor = soy() || "";
      if (!p.foto && p.galeria && p.galeria[0]) p.foto = "";
    }
    var btn = document.querySelector('#nmcDr [data-c="ok"]'); if (btn){ btn.disabled = true; btn.textContent = "Guardando…"; }
    guardarProd(p, ED.antes).then(function(okk){
      if (!okk){ if (btn){ btn.disabled = false; btn.textContent = "Guardar"; } return; }
      toast("Guardado ✓"); DIRTY = false; cerrar();
    });
  }

  // ---- montaje (lo llama el módulo Web mayorista) ----
  function onClick(e){
    var el = e.target.closest("[data-c]"); if (!el || !ROOT.contains(el)) return;
    var c = el.dataset.c;
    if (c === "cf"){ CF = el.dataset.v; pintar(); }
    if (c === "abrir") abrir(el.dataset.id);
    if (c === "nuevo") abrir(null);
    if (c === "modo"){ MODO = el.dataset.v; pintar(); }
    if (/^s-/.test(c) && window.__nvSecc) window.__nvSecc.click(el, pintar);
    if (/^k-/.test(c) && window.__nvCombos) window.__nvCombos.click(el, pintar);
  }
  /* la pantalla nueva vive en tienda/ (aislada, no comparte estilos); la de siempre queda a mano como "editor anterior" */
  var TIE = null;
  function viejo(){ try { return localStorage.getItem("nvCatViejo") === "1"; } catch(e){ return false; } }
  function altoTienda(){
    var hay = !!(TIE && TIE.isConnected), celu = hay && window.innerWidth <= 900;
    document.body.classList.toggle("nvtienda", celu); if (!hay) return;
    if (celu){ if (TIE.dataset.m !== "c"){ TIE.dataset.m = "c"; TIE.style.cssText = "position:fixed;left:0;top:env(safe-area-inset-top,0px);z-index:2147483000;width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;background:#FBF4F5;box-shadow:0 -80px 0 80px #9C3A56"; } return; }
    var h = Math.max(520, window.innerHeight - Math.round(TIE.getBoundingClientRect().top + window.scrollY) - 14), k = "e" + h;
    if (TIE.dataset.m !== k){ TIE.dataset.m = k; TIE.style.cssText = "display:block;width:100%;height:" + h + "px;border:0;border-radius:16px;background:#FBF4F5"; }
  }
  window.addEventListener("resize", altoTienda);
  /* en el celu la tienda ocupa toda la pantalla: lo demás se esconde mientras está abierta */
  (function(){ var s = document.createElement("style"); s.textContent = "body.nvtienda,body.nvtienda *{visibility:hidden!important}body.nvtienda #nvTienda{visibility:visible!important}body.nvtienda{overflow:hidden!important}"; document.head.appendChild(s); })();
  window.__nvCatVer = function(){ if (TIE){ TIE.remove(); TIE = null; } altoTienda(); if (ROOT && ROOT.parentNode) ROOT.remove(); };
  window.__nvCat = function(on, list0){
    if (on && !viejo()){
      ON = false;
      if (!TIE || !TIE.isConnected){
        var sv = document.querySelector('script[src*="plan.js"]'), v = ((sv && sv.src.split("v=")[1]) || "").replace(/\D/g, "");
        TIE = document.createElement("iframe"); TIE.id = "nvTienda"; TIE.title = "Tienda mayorista"; TIE.src = "tienda/index.html" + (v ? "?v=" + v : "");
        list0.parentNode.insertBefore(TIE, list0.nextSibling);
      }
      altoTienda(); return;
    }
    if (TIE){ TIE.remove(); TIE = null; altoTienda(); }
    ON = !!on;
    if (!ON){ if (ROOT && ROOT.parentNode) ROOT.remove(); var bv = document.getElementById("nvCatNuevo"); if (bv) bv.remove(); return; }
    if (!ROOT || !ROOT.isConnected){
      ROOT = document.createElement("div"); ROOT.id = "nmcRoot"; list0.parentNode.insertBefore(ROOT, list0.nextSibling);
      ROOT.addEventListener("click", onClick);
      ROOT.addEventListener("input", function(e){ if (e.target.id === "nmcQ"){ Q = e.target.value; var pos = e.target.selectionStart; pintar(); var q = document.getElementById("nmcQ"); if (q){ q.focus(); try { q.setSelectionRange(pos, pos); } catch(x){} } } });
      pintar(); leer();
      var bn = document.createElement("button"); bn.type = "button"; bn.className = "nmc-b"; bn.id = "nvCatNuevo"; bn.textContent = "Ir a la tienda nueva"; bn.style.cssText = "position:fixed;right:18px;bottom:88px;z-index:40";
      bn.onclick = function(){ try { localStorage.removeItem("nvCatViejo"); } catch(e){} bn.remove(); window.__nvCatVer(); }; document.querySelectorAll("#nvCatNuevo").forEach(function(x){ x.remove(); }); document.body.appendChild(bn);
    }
  };
  window.__nvCatDatos = function(){ return { P: P, K: K }; };
  setInterval(function(){ if (ON && !ED && !document.hidden) leer(); }, 90000);
})();

// ===== Sin Airtable: Costos y Reseñas salen del tablero (lo de Airtable queda guardado como historial) =====
(function(){
  if (window.__nvSinAT) return; window.__nvSinAT = 1;
  function sb(){ return window.__sb; }
  function J(v){ if (Array.isArray(v)) return v; try { var x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : []; } catch(e){ return v ? [String(v)] : []; } }
  function nz(s){ return String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
  /* estas copias están congeladas (no cambian más): se guardan en el aparato y se repasan una vez por semana */
  function copia(n){
    var G = window.__nvGuarda, k = "copia-" + n;
    return (G ? G.leer(k) : Promise.resolve(null)).then(function(c){
      if (c && c.r != null && Date.now() - c.f < 7 * 864e5) return c.r;
      return sb().from("registros").select("data").eq("tabla", "at_copia").eq("id", n).then(function(q){
        var d = (q.data || [])[0], r = d && d.data && d.data.r != null ? d.data.r : null;
        if (G && r != null) G.poner(k, { r: r, f: Date.now() });
        return r;
      });
    });
  }
  function baseMin(){
    var L0 = window.__nvLocal;
    if (L0 && L0.baseLeer) return L0.baseLeer([]).then(function(b){ if (b && (b.base_min || []).length) return b.base_min; return baseMinRed(); }, baseMinRed);
    return baseMinRed();
  }
  function baseMinRed(){
    return sb().from("registros").select("id,data").eq("tabla", "base_min").eq("borrado", false).limit(20000).then(function(r){
      if (r.error) throw new Error(r.error.message);
      return (r.data || []).map(function(x){ var o = Object.assign({}, x.data || {}); o.id = x.id; return o; });
    });
  }
  function cancelada(v){ return /CANCELAD|ARCHIVAD/i.test(String(v.env || "")); }
  /* Costos · ganancia por pedido: los pedidos de Airtable (1 al 22/10) tal cual estaban + todos los del tablero */
  function pedidosGanancia(){
    return Promise.all([copia("pedidosGanancia"), baseMin()]).then(function(rs){
      var at = rs[0] || [], ya = {};
      at.forEach(function(p){ ya[nz(p.venta)] = 1; });
      var nuevos = rs[1].filter(function(v){ return v.fecha >= "2026-10-01" && !cancelada(v) && !(/\d/.test(nz(v.num || v.venta)) && ya[nz(v.num || v.venta)]); }).map(function(v){
        var ps = J(v.prods), cs = String(v.cant || "").split("\n").filter(function(l){ return l.trim(); });
        var items = ps.map(function(n, i){ var m = /(\d+)/.exec(String(cs[i] || "").replace(/^\s*\[[ xX]\]\s*/, "")); return { p: String(n).toUpperCase(), q: m ? Number(m[1]) : 1 }; });
        return { id: v.id, venta: v.num || v.venta, fecha: v.fecha, total: Number(v.facturar) || Number(v.cobrado) || 0, envio: Number(v.costoEnv) || 0, medio: J(v.metodo).join(" / "), items: items };
      });
      return at.concat(nuevos).sort(function(a, b){ return a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0; });
    });
  }
  /* Reseñas: pedidos minoristas enviados (los de Airtable que ya estaban + los del tablero) */
  function resenas(){
    return Promise.all([copia("resenasAT"), baseMin()]).then(function(rs){
      var at = rs[0] || [], ya = {}, lim = new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10);
      at.forEach(function(p){ ya[nz(p.venta)] = 1; });
      var nuevos = rs[1].filter(function(v){ return /ENVIAD|RETIRAD|ENTREGAD/i.test(String(v.env || "")) && v.fecha >= lim && !(/\d/.test(nz(v.num || v.venta)) && ya[nz(v.num || v.venta)]); }).map(function(v){
        return { id: v.id, datos: v.datos || "", fecha: v.fecha, venta: v.num || v.venta, cliente: v.cliente || "" };
      });
      return at.concat(nuevos);
    });
  }
  function poner(){
    var L = window.__nvLocal; if (!L) return false;
    L.pedidosGanancia = function(){ return pedidosGanancia(); };
    /* reseñas: sigue con lo guardado (la función de pedir reseñas está apagada y no se tocan datos) */
    return true;
  }
  if (!poner()){ var t = setInterval(function(){ if (poner()) clearInterval(t); }, 300); }
  /* textos: ya no dice Airtable donde ahora lee el tablero */
  var TX = [
    [/Leyendo pedidos de Airtable…/, "Leyendo pedidos…"],
    [/No pude leer los pedidos de Airtable\./, "No pude leer los pedidos."],
    [/Cada pedido minorista de Airtable \(desde el 1 de octubre\)/, "Cada pedido minorista (desde el 1 de octubre)"],
    [/Buscando pedidos enviados en Airtable…/, "Buscando pedidos enviados…"],
    [/Cuando en Airtable un pedido minorista pase a ENVIADO o PAQUETE RETIRADO/, "Cuando un pedido minorista pase a ENVIADO"],
    [/Desde Airtable \(última base\) · solo lectura/, "Guardados en el tablero"],
    [/Falta el token de Airtable\.|No pude leer Airtable\. Probá de nuevo\./, "No pude leer los datos. Probá de nuevo."]
  ];
  function textos(){
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, k = 0;
    while ((n = w.nextNode()) && k < 4000){ k++; var v = n.nodeValue; if (!v || v.indexOf("Airtable") < 0) continue;
      for (var i = 0; i < TX.length; i++){ if (TX[i][0].test(v)){ n.nodeValue = v.replace(TX[i][0], TX[i][1]); break; } } }
  }
  setInterval(function(){ if (!document.hidden) try { textos(); } catch(e){} }, 1200);
})();

// ===== Resultados: el mismo producto escrito distinto (APLIQUE PISA, Aplique Pisa - Rafia…) se cuenta junto =====
(function(){
  if (window.__nvVenNorm) return; window.__nvVenNorm = 1;
  function base(n){ return String(n || "").split(/\s+[·—–]\s+|\s+-\s+/)[0].replace(/\s+/g, " ").trim(); }
  function clave(n){ return base(n).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function lindo(n){ var b = base(n); if (b !== b.toUpperCase()) return b; return b.toLowerCase().replace(/(^|\s)(\S)/g, function(m, s, c){ return s + c.toUpperCase(); }); }
  function titulo(t){ return String(t || "").trim().toLowerCase().replace(/(^|\s)(\S)/g, function(m, s, c){ return s + c.toUpperCase(); }); }
  var CATW = { colgante: 1, colgantes: 1, aplique: 1, apliques: 1, velador: 1, veladores: 1, de: 1, pie: 1, mesa: 1, set: 1, x2: 1, con: 1 };
  /* pedidos mayoristas: "*3 Colgante Catania" / "[x] 2 PERUGIA KRAFT TOSTADO (embalado…)" → producto y cantidad */
  function itemsMay(rows, conocidos){
    var out = [];
    (rows || []).forEach(function(r){
      if (/CANCEL/i.test(String(r.estado || ""))) return;
      var m = String(r.fecha || "").slice(0, 7); if (!m) return;
      String(r.pedido || "").split(/\n|,(?=\s*\*)/).forEach(function(l){
        if (/\$|total|seña|sena|saldo|envio|envío/i.test(l)) return;
        var x = /^\s*(?:\[[ xX]?\]\s*)?\*?\s*(\d{1,3})\s*[x×]?\s+(.+)$/.exec(l); if (!x) return;
        var q = Number(x[1]), txt = x[2].replace(/\(.*$/, "").trim(), t = " " + clave(txt) + " ";
        if (!q || !t.trim()) return;
        var mejor = null, mt = 0;
        conocidos.forEach(function(c){ var ws = c.k.split(" ").filter(function(w){ return !CATW[w]; }); if (!ws.length) return; if (ws.every(function(w){ return t.indexOf(" " + w + " ") >= 0; }) && ws.length > mt){ mejor = c; mt = ws.length; } });
        out.push({ p: mejor ? mejor.n : titulo(txt.replace(/\b(embala\w*|enviad\w*|emabald\w*)\b.*$/i, "").split(/\s+\d/)[0]), q: q, m: m, may: 1 });
      });
    });
    return out;
  }
  function norm(r, b){
    if (!r || !Array.isArray(r.items) || r.__nvN) return r;
    var agg = {}, out = [], nom = {};
    r.items.forEach(function(it){ var k = clave(it.p); if (!k) return; var l = lindo(it.p); if (!nom[k] || (nom[k] === nom[k].toUpperCase() && l !== l.toUpperCase())) nom[k] = l; });
    var conocidos = Object.keys(nom).map(function(k){ return { k: k, n: nom[k] }; });
    var mayIts = b ? itemsMay(b.base_may, conocidos) : [];
    r.items.concat(mayIts).forEach(function(it){
      var k = clave(it.p); if (!k){ out.push(it); return; }
      if (!nom[k]) nom[k] = lindo(it.p);
      var kk = it.m + "|" + k;
      if (!agg[kk]){ agg[kk] = { p: nom[k], q: 0, m: it.m, qMin: 0, qMay: 0 }; out.push(agg[kk]); }
      var q = Number(it.q) || 0; agg[kk].q += q; if (it.may) agg[kk].qMay += q; else agg[kk].qMin += q;
    });
    return Object.assign({}, r, { items: out, __nvN: 1 });
  }
  function conBase(r){ var L = window.__nvLocal; return (L && L.baseLeer ? L.baseLeer([]) : Promise.resolve(null)).then(function(b){ return norm(r, b); }, function(){ return norm(r, null); }); }
  function poner(){
    var L = window.__nvLocal; if (!L || !L.ventas) return false; if (L.ventas.__nvN) return true;
    var orig = L.ventas;
    var f = function(a, otraVez){ return orig(a, otraVez ? function(r){ conBase(r).then(otraVez); } : otraVez).then(conBase); };
    f.__nvN = 1; L.ventas = f; return true;
  }
  if (!poner()){ var t = setInterval(function(){ if (poner()) clearInterval(t); }, 300); }
  /* tarjeta "Unidades": cuánto fue minorista y cuánto mayorista */
  var MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  function unidades(){
    try {
      var S = window.__nv && window.__nv.S; if (!S || S.tab !== "ventas" || !S.ven || !Array.isArray(S.ven.items)) return;
      if (!S.ven.__nvN){ if (!S.__nvNB){ S.__nvNB = 1; conBase(S.ven).then(function(r){ S.__nvNB = 0; if (S.ven && !S.ven.__nvN){ S.ven = r; try { window.__nv.render(); } catch(e){} } }, function(){ S.__nvNB = 0; }); } return; }
      var lab = [].find.call(document.querySelectorAll("main *"), function(e){ return e.childElementCount === 0 && e.textContent.trim() === "Unidades"; }); if (!lab) return;
      var card = lab.parentElement; if (!card) return;
      var mt = (document.querySelector("main") || document.body).innerText.match(new RegExp("(" + MESES.join("|") + ")\\s+(20\\d\\d)", "i"));
      var anioV = [].some.call(document.querySelectorAll("main button"), function(bt){ return bt.textContent.trim() === "Año" && (bt.classList.contains("on") || bt.getAttribute("aria-selected") === "true" || bt.classList.contains("active")); });
      var pre = mt ? (anioV ? mt[2] : mt[2] + "-" + String(MESES.indexOf(mt[1].toLowerCase()) + 1).padStart(2, "0")) : "";
      if (!pre) return;
      var mi = 0, ma = 0; S.ven.items.forEach(function(it){ if (String(it.m).indexOf(pre) === 0){ mi += Number(it.qMin) || 0; ma += Number(it.qMay) || 0; } });
      var tx = "Minorista " + mi + " · Mayorista " + ma, el = card.querySelector(".nv-umm");
      if (!el){ el = document.createElement("div"); el.className = "nv-umm"; el.style.cssText = "font-size:11.5px;opacity:.8;margin-top:4px"; card.appendChild(el); }
      if (el.textContent !== tx) el.textContent = tx;
    } catch(e){}
  }
  setInterval(unidades, 1500); (window.__nvDeco = window.__nvDeco || []).push(unidades);
})();

// ===== Catálogo web: secciones de la portada (las arma Nervo: título, descripción, grilla o carrusel) =====
(function(){
  if (window.__nvSecc) return;
  var SEC = {}, CARG = false, ED = null, BUSY = false;
  var TIPOS = [["manual", "Elijo yo los productos"], ["nuevas", "Las más nuevas · se arma sola"], ["elegidas", "Las más elegidas · se arma sola"], ["filtro", "Por material o palabra · se arma sola"]];
  function sb(){ return window.__sb; }
  function soy(){ try { return (window.__nv.S.soy || "").toLowerCase(); } catch(e){ return ""; } }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function toast(m){ var t = document.createElement("div"); t.className = "npl-toast"; t.textContent = m; document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 2200); }
  function nz(s){ return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function P(){ try { return window.__nvCatDatos().P || {}; } catch(e){ return {}; } }
  function nq(t){ return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(); }
  function prodsActivos(){ var p = P(); return Object.keys(p).map(function(k){ return p[k]; }).filter(function(x){ return x.activo !== "NO"; }).sort(function(a, b){ return (Number(a.orden) || 9999) - (Number(b.orden) || 9999); }); }
  function foto(p){ var g = (p.galeria || []).filter(function(x){ return x.t !== "vid"; })[0]; return g ? g.u : (p.foto ? "https://nervomayorista.com/" + p.foto + ".webp" : ""); }
  function lista(){ return Object.keys(SEC).map(function(k){ return SEC[k]; }).sort(function(a, b){ return (Number(a.orden) || 0) - (Number(b.orden) || 0); }); }
  function leer(){
    if (!sb() || BUSY) return Promise.resolve(); BUSY = true;
    return sb().from("registros").select("id,data,borrado").eq("tabla", "may_secc").limit(500).then(function(r){
      BUSY = false; var o = {}; (r.data || []).forEach(function(x){ if (!x.borrado){ var d = x.data || {}; d.id = x.id; o[x.id] = d; } }); SEC = o; CARG = true; refrescarAuto();
    }, function(){ BUSY = false; });
  }
  function guardar(o){
    o.cambiado = Date.now(); o.cambiadoPor = soy();
    return sb().from("registros").upsert({ tabla: "may_secc", id: o.id, data: o, borrado: false, actualizado: new Date().toISOString(), por: soy() || "nervo" }, { onConflict: "tabla,id" })
      .then(function(r){ if (r.error){ avisoDr("No se pudo guardar: " + r.error.message); return false; } SEC[o.id] = o; return true; });
  }
  function avisoDr(m){ toast(m); var f = document.querySelector("#nmcDr .df"); if (!f) return; var v = document.getElementById("nms-err"); if (!v){ v = document.createElement("div"); v.id = "nms-err"; v.style.cssText = "flex-basis:100%;order:-1;color:#B23A3A;font-size:13px;line-height:1.4;margin-bottom:6px"; f.style.flexWrap = "wrap"; f.insertBefore(v, f.firstChild); } v.textContent = m;
  }
  /* las secciones automáticas se recalculan solas (una vez cada 12 h, o al guardarlas) */
  function ventasItems(){
    var L = window.__nvLocal; if (!L || !L.ventas) return Promise.resolve([]);
    return L.ventas([]).then(function(r){ return (r && r.items) || []; }, function(){ return []; });
  }
  function calcular(s){
    var ps = prodsActivos(), lim = Number(s.limite) || 12;
    if (s.tipo === "nuevas"){
      return Promise.resolve(ps.slice().sort(function(a, b){ var na = String(a.badge || "").toLowerCase() === "nuevo" ? 1 : 0, nb = String(b.badge || "").toLowerCase() === "nuevo" ? 1 : 0; if (na !== nb) return nb - na; return (Number(b.creado) || Number(b.orden) || 0) - (Number(a.creado) || Number(a.orden) || 0); }).slice(0, lim).map(function(p){ return p.id; }));
    }
    if (s.tipo === "filtro"){
      var ws = nz(s.texto).split(" ").filter(Boolean);
      return Promise.resolve(ps.filter(function(p){ var t = " " + nz([p.nombre, p.material, p.categoria, p.usos].join(" ")) + " "; return ws.length && ws.every(function(w){ return t.indexOf(w) >= 0; }); }).slice(0, lim).map(function(p){ return p.id; }));
    }
    if (s.tipo === "elegidas"){
      return ventasItems().then(function(its){
        var desde = new Date(Date.now() - 120 * 864e5).toISOString().slice(0, 7), cnt = {};
        its.forEach(function(it){ if (String(it.m) < desde) return; var k = nz(it.p).replace(/^(colgante|aplique|velador( de pie)?) /, ""); cnt[k] = (cnt[k] || 0) + (Number(it.q) || 0); });
        return ps.map(function(p){ var k = nz(p.nombre).replace(/^(colgante|aplique|velador( de pie)?) /, "").replace(/ set x2$/, ""); var n = 0; Object.keys(cnt).forEach(function(c){ if (c === k || c.indexOf(k + " ") === 0) n += cnt[c]; }); return [p.id, n]; })
          .filter(function(x){ return x[1] > 0; }).sort(function(a, b){ return b[1] - a[1]; }).slice(0, lim).map(function(x){ return x[0]; });
      });
    }
    return Promise.resolve((s.productos || []).filter(function(id){ return P()[id]; }));
  }
  var AUTO = false;
  function refrescarAuto(){
    if (AUTO) return; AUTO = true;
    var pend = lista().filter(function(s){ return s.tipo && s.tipo !== "manual" && Date.now() - (Number(s.calc) || 0) > 12 * 3600e3; });
    if (!pend.length || !Object.keys(P()).length){ AUTO = false; return; }
    Promise.all(pend.map(function(s){ return calcular(s).then(function(ids){ if (JSON.stringify(ids) === JSON.stringify(s.productos || [])){ s.calc = Date.now(); } s.productos = ids; s.calc = Date.now(); return guardar(s); }); }))
      .then(function(){ AUTO = false; if (window.__nvCatPintar) window.__nvCatPintar(); }, function(){ AUTO = false; });
  }

  /* ---------- lista ---------- */
  function html(){
    var h = '<div class="nmc-av">Estas son las <b>secciones de la portada</b> de la web: vos elegís el título, una descripción corta, si se ven en <b>grilla</b> o en <b>carrusel</b>, y qué productos van. Las que dicen "se arma sola" se actualizan con los datos del tablero.</div>';
    h += '<div class="nmc-bar"><span style="flex:1;color:#7A6D64;font-size:13px">' + (CARG ? lista().length + " secciones" : "Cargando…") + '</span><button class="nmc-b pri" data-c="s-nueva">+ Sección nueva</button></div>';
    if (!CARG){ leer().then(function(){ if (window.__nvCatPintar) window.__nvCatPintar(); }); return h; }
    var ls = lista();
    if (!ls.length) h += '<div class="nmc-list"><div class="nmc-it" style="cursor:default;color:#7A6D64;line-height:1.5">Todavía no hay secciones. Ideas: <b>Las más nuevas</b>, <b>Las más elegidas</b>, <b>Puro papel kraft</b>, <b>Hecho en Argentina</b>.</div></div>';
    else h += '<div class="nmc-list">' + ls.map(function(s, i){
      var ids = s.productos || [], p = P();
      return '<div class="nmc-it" data-c="s-ed" data-id="' + esc(s.id) + '" style="align-items:flex-start' + (s.visible === false ? ';opacity:.5' : '') + '">' +
        '<div class="bd"><b>' + esc(s.titulo || "Sin título") + '</b><small>' + esc(s.desc || "") + '</small>' +
        '<div style="display:flex;gap:4px;margin-top:8px">' + ids.slice(0, 7).map(function(id){ var x = p[id]; return x ? '<span style="width:38px;height:46px;border-radius:4px;background:#F1EDE9 url(\'' + esc(foto(x)) + '\') center/cover"></span>' : ""; }).join("") + '</div>' +
        '<div><span class="nmc-pill" style="background:#F1EDE9;color:#5A4334">' + (s.modo === "carrusel" ? "↔ Carrusel" : "▦ Grilla") + '</span><span class="nmc-pill" style="background:#ECE4DB;color:#5A4334">' + esc((TIPOS.filter(function(t){ return t[0] === (s.tipo || "manual"); })[0] || TIPOS[0])[1]) + '</span><span class="nmc-pill" style="background:#E2EBDB;color:#3F5E31">' + ids.length + ' productos</span>' + (s.visible === false ? '<span class="nmc-pill" style="background:#F5DDD3;color:#8A4A36">Oculta</span>' : "") + '</div></div>' +
        '<div style="display:flex;flex-direction:column;gap:4px"><button class="nmc-b mini" data-c="s-up" data-id="' + esc(s.id) + '"' + (i ? "" : " disabled") + '>▲</button><button class="nmc-b mini" data-c="s-down" data-id="' + esc(s.id) + '"' + (i < ls.length - 1 ? "" : " disabled") + '>▼</button></div></div>';
    }).join("") + '</div>';
    return h;
  }
  function click(el, rep){
    var c = el.dataset.c, id = el.dataset.id;
    if (c === "s-nueva") abrir(null);
    if (c === "s-ed") abrir(id);
    if (c === "s-up" || c === "s-down"){
      var ls = lista(), i = ls.findIndex(function(s){ return s.id === id; }), j = c === "s-up" ? i - 1 : i + 1; if (i < 0 || j < 0 || j >= ls.length) return;
      ls.splice(j, 0, ls.splice(i, 1)[0]); Promise.all(ls.map(function(s, k){ if (s.orden === k + 1) return null; s.orden = k + 1; return guardar(s); })).then(rep); rep();
    }
  }

  /* ---------- editor ---------- */
  function abrir(id){
    var s = id ? JSON.parse(JSON.stringify(SEC[id])) : { id: "", titulo: "", desc: "", modo: "carrusel", tipo: "manual", texto: "", limite: 12, productos: [], visible: true };
    ED = { s: s, nuevo: !id, prev: [] };
    var sh = document.createElement("div"); sh.id = "nmcSh"; sh.onclick = cerrar; document.body.appendChild(sh);
    var d = document.createElement("div"); d.id = "nmcDr"; d.innerHTML = '<div id="nmcIn"></div>'; document.body.appendChild(d);
    d.addEventListener("click", onDr); d.addEventListener("change", function(e){ leerForm(); if (e.target.id === "nms-tipo" || e.target.id === "nms-texto" || e.target.id === "nms-lim") prev(); });
    d.addEventListener("input", function(e){ if (e.target.id !== "nms-bus" || !ED) return; ED.bus = e.target.value; var q = nq(ED.bus); [].forEach.call(document.querySelectorAll("#nms-res [data-q]"), function(n){ n.style.display = !q || n.dataset.q.indexOf(q) >= 0 ? "" : "none"; }); });
    prev();
  }
  function cerrar(){ ED = null; ["nmcSh", "nmcDr"].forEach(function(i){ var e = document.getElementById(i); if (e) e.remove(); }); if (window.__nvCatPintar) window.__nvCatPintar(); }
  function val(i){ var e = document.getElementById(i); return e ? e.value : ""; }
  function leerForm(){ if (!ED) return; var s = ED.s; if (document.getElementById("nms-tit")){ s.titulo = val("nms-tit").trim(); s.desc = val("nms-desc").trim(); s.tipo = val("nms-tipo") || "manual"; s.texto = val("nms-texto").trim(); s.limite = Number(val("nms-lim")) || 12; s.visible = !!(document.getElementById("nms-vis") || {}).checked; } }
  function prev(){ if (!ED) return; if (ED.s.tipo === "manual"){ ED.prev = (ED.s.productos || []).slice(); pintarDr(); return; } calcular(ED.s).then(function(ids){ if (!ED) return; ED.prev = ids; pintarDr(); }); }
  function pintarDr(){
    var d = document.getElementById("nmcIn"); if (!d || !ED) return; var s = ED.s, p = P(), man = s.tipo === "manual";
    var h = '<div class="dh"><b>' + esc(s.titulo || "Sección nueva") + '</b><button class="nmc-x" data-c="cerrar">✕</button></div><div class="db">';
    h += '<div class="sec">Cómo se ve</div><label class="fl">Título<input class="in" id="nms-tit" value="' + esc(s.titulo) + '" placeholder="Ej: Puro papel kraft"></label>' +
      '<label class="fl">Descripción corta (lo que va a encontrar)<input class="in" id="nms-desc" value="' + esc(s.desc) + '" placeholder="Ej: Tejidos a mano en Córdoba, en tostado o negro"></label>' +
      '<div class="nmc-est" style="grid-template-columns:1fr 1fr">' + [["carrusel", "↔ Carrusel"], ["grilla", "▦ Grilla"]].map(function(m){ return '<button data-c="modo" data-v="' + m[0] + '" style="' + (s.modo === m[0] ? "background:#ECE4DB;border-color:#5A4334;font-weight:600" : "") + '">' + m[1] + '</button>'; }).join("") + '</div>' +
      '<div class="mut" style="margin:6px 0 10px">Carrusel: una fila para deslizar. Grilla: todos los productos a la vista, onda catálogo.</div>' +
      '<label class="nmc-sw"><input type="checkbox" id="nms-vis"' + (s.visible !== false ? " checked" : "") + '> Se muestra en la web</label>';
    h += '<div class="sec">Qué productos van</div><label class="fl">Cómo se arma<select class="in" id="nms-tipo">' + TIPOS.map(function(t){ return '<option value="' + t[0] + '"' + ((s.tipo || "manual") === t[0] ? " selected" : "") + '>' + t[1] + '</option>'; }).join("") + '</select></label>' +
      (s.tipo === "filtro" ? '<label class="fl">Material o palabra<input class="in" id="nms-texto" value="' + esc(s.texto) + '" placeholder="Ej: kraft · rattan · seagrass · tela"></label>' : '<input type="hidden" id="nms-texto" value="' + esc(s.texto) + '">') +
      (!man ? '<label class="fl">Cuántos productos como máximo<input class="in" id="nms-lim" inputmode="numeric" value="' + (Number(s.limite) || 12) + '"></label>' : '<input type="hidden" id="nms-lim" value="' + (Number(s.limite) || 12) + '">');
    if (man){
      var sel = s.productos || [], fo = s.fotos || {}, bo = "flex:none;width:30px;height:30px;padding:0;border:1px solid #D9D0C7;border-radius:8px;background:#fff;cursor:pointer;font-size:12px;color:#5A4334";
      h += '<div class="sec">En esta sección (' + sel.length + ')</div><div class="mut" style="margin:-2px 0 8px">Así se ven en la web, en este orden. Usá ▲▼ para moverlos y ✕ para sacarlos.</div>';
      if (!sel.length) h += '<div class="mut" style="padding:16px;border:1px dashed #D9D0C7;border-radius:12px;text-align:center;margin-bottom:12px">Todavía no hay productos. Sumalos desde abajo 👇</div>';
      else h += '<div style="border:1px solid #EFE7E1;border-radius:12px;padding:2px 10px;margin-bottom:14px">' + sel.map(function(id, i){
        var x = p[id]; if (!x) return ""; var g = galS(x), act = fo[id] && g.indexOf(fo[id]) >= 0 ? fo[id] : (g[0] || foto(x));
        return '<div style="padding:8px 0;border-bottom:1px solid #F5EFEA"><div style="display:flex;align-items:center;gap:8px"><b style="flex:none;width:18px;text-align:center;color:#7A6D64">' + (i + 1) + '</b><span style="flex:none;width:40px;height:50px;border-radius:6px;background:#EEE9E4 center/cover;background-image:url(\'' + esc(act) + '\')"></span><span style="flex:1;font-size:13px;line-height:1.25">' + esc(x.nombre) + '</span>' +
          '<button type="button" data-c="sord" data-id="' + esc(id) + '" data-v="-1" title="Más adelante" style="' + bo + (i === 0 ? ";opacity:.25" : "") + '">▲</button><button type="button" data-c="sord" data-id="' + esc(id) + '" data-v="1" title="Más atrás" style="' + bo + (i === sel.length - 1 ? ";opacity:.25" : "") + '">▼</button><button type="button" data-c="pick" data-id="' + esc(id) + '" title="Sacar de la sección" style="' + bo + '">✕</button></div>' +
          (g.length > 1 ? '<div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin:6px 0 0 26px"><small style="color:#7A6D64;margin-right:2px">Foto:</small>' + g.slice(0, 12).map(function(u){ return '<button type="button" data-c="sfoto" data-id="' + esc(id) + '" data-u="' + esc(u) + '" title="Usar esta foto en la sección" style="width:28px;height:35px;padding:0;border-radius:5px;cursor:pointer;background:#F3ECEA url(\'' + esc(u) + '\') center/cover;border:2px solid ' + (u === act ? "#5A4334" : "transparent") + '"></button>'; }).join("") + '</div>' : "") + '</div>';
      }).join("") + '</div>';
      var resto = prodsActivos().filter(function(x){ return sel.indexOf(x.id) < 0; }), qb = nq(ED.bus);
      h += '<div class="sec">Sumar productos</div><input class="in" id="nms-bus" autocomplete="off" placeholder="Buscar… (ej: gaeta, kraft, aplique)" value="' + esc(ED.bus || "") + '" style="margin-bottom:8px"><div class="mut" style="margin:-2px 0 8px">Tocá un producto para sumarlo al final.</div><div class="nmc-fotos" id="nms-res" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr))">' +
        resto.map(function(x){ var k = nq(x.nombre); return '<div class="nmc-f" data-c="pick" data-id="' + esc(x.id) + '" data-q="' + esc(k) + '" style="cursor:pointer;background-image:url(\'' + esc(foto(x)) + '\')' + (qb && k.indexOf(qb) < 0 ? ";display:none" : "") + '"><span class="t">＋ ' + esc(x.nombre.replace(/^(Colgante|Aplique|Velador) /, "")) + '</span></div>'; }).join("") + '</div>';
    } else {
      h += '<div class="mut" style="margin-bottom:8px">Así queda hoy (se actualiza sola):</div><div class="nmc-fotos" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr))">' +
        (ED.prev.length ? ED.prev.map(function(id){ var x = p[id]; return x ? '<div class="nmc-f" style="background-image:url(\'' + esc(foto(x)) + '\')"><span class="t">' + esc(x.nombre.replace(/^(Colgante|Aplique|Velador) /, "")) + '</span></div>' : ""; }).join("") : '<div class="mut">Ningún producto coincide todavía.</div>') + '</div>';
    }
    (function(){
      if (man) return; var ids = ED.prev || [], fo = s.fotos || {};
      var con = ids.map(function(id){ return p[id]; }).filter(function(x){ return x && galS(x).length > 1; });
      if (!con.length) return;
      h += '<div class="sec">Qué foto se ve de cada uno</div><div class="mut" style="margin:-2px 0 8px">Por defecto va la portada. Tocá otra foto para usarla en esta sección (la del producto no cambia).</div><div style="border:1px solid #EFE7E1;border-radius:12px;padding:4px 10px;margin-bottom:10px">' +
        con.map(function(x){ var g = galS(x), act = fo[x.id] && g.indexOf(fo[x.id]) >= 0 ? fo[x.id] : g[0];
          return '<div style="padding:7px 0;border-bottom:1px solid #F5EFEA;font-size:13px">' + esc(x.nombre) + '<span style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px">' + g.slice(0, 12).map(function(u){ return '<button type="button" data-c="sfoto" data-id="' + esc(x.id) + '" data-u="' + esc(u) + '" title="Usar esta foto" style="width:32px;height:40px;padding:0;border-radius:6px;cursor:pointer;background:#F3ECEA url(\'' + esc(u) + '\') center/cover;border:2px solid ' + (u === act ? "#5A4334" : "transparent") + '"></button>'; }).join("") + '</span></div>'; }).join("") + '</div>';
    })();
    h += '</div><div class="df">' + (!ED.nuevo ? '<button class="nmc-b" data-c="borrar">Quitar sección</button>' : "") + '<span class="sp"></span><button class="nmc-b" data-c="cerrar">Cancelar</button><button class="nmc-b pri" data-c="ok">Guardar</button></div>';
    var sc = d.querySelector(".db") ? d.querySelector(".db").scrollTop : 0; d.innerHTML = h; d.querySelector(".db").scrollTop = sc;
  }
  function onDr(e){
    var el = e.target.closest("[data-c]"); if (!el || !ED) return; var c = el.dataset.c; leerForm();
    if (c === "cerrar") return cerrar();
    if (c === "modo"){ ED.s.modo = el.dataset.v; pintarDr(); }
    if (c === "pick"){ var a = ED.s.productos = ED.s.productos || [], i = a.indexOf(el.dataset.id); if (i >= 0) a.splice(i, 1); else a.push(el.dataset.id); pintarDr(); }
    if (c === "sord"){ var ao = ED.s.productos || [], io = ao.indexOf(el.dataset.id), jo = io + Number(el.dataset.v); if (io >= 0 && jo >= 0 && jo < ao.length){ ao.splice(jo, 0, ao.splice(io, 1)[0]); var nIn = document.getElementById("nmcIn"), scs = []; for (var se = nIn; se; se = se.parentElement) if (se.scrollTop) scs.push([se, se.scrollTop]); pintarDr(); scs.forEach(function(q){ q[0].scrollTop = q[1]; }); } return; }
    if (c === "sfoto"){ var fo = ED.s.fotos = Object.assign({}, ED.s.fotos || {}), gs = galS(P()[el.dataset.id]); if (el.dataset.u === gs[0]) delete fo[el.dataset.id]; else fo[el.dataset.id] = el.dataset.u; pintarDr(); }
    if (c === "borrar"){ if (!confirm("¿Sacar esta sección de la web? (queda guardada, la podés volver a mostrar)")) return; ED.s.visible = false; guardar(ED.s).then(cerrar); }
    if (c === "ok"){
      var s = ED.s; if (!s.titulo){ toast("Poné un título"); var ti = document.getElementById("nms-tit"); if (ti){ ti.style.borderColor = "#C0392B"; ti.focus(); } return; }
      if (!s.id){ s.id = "s" + Date.now().toString(36); s.orden = lista().length + 1; s.creado = Date.now(); }
      var bt = el, pv = (ED.prev || []).slice(), volver = function(){ bt.disabled = false; bt.textContent = "Guardar"; }; bt.disabled = true; bt.textContent = "Guardando…";
      (s.tipo === "manual" ? Promise.resolve(s.productos || []) : Promise.race([calcular(s), new Promise(function(r){ setTimeout(function(){ r(pv.length ? pv : (s.productos || [])); }, 8000); })])).then(function(ids){ s.productos = ids; s.calc = Date.now(); return guardar(s); })
        .then(function(ok){ if (ok){ toast("Guardado ✓"); cerrar(); } else volver(); }, function(e){ avisoDr("No se pudo guardar: " + (e && e.message || e)); volver(); });
    }
  }
  function galS(x){ var g = ((x && x.galeria) || []).filter(function(z){ return z && z.u && z.t !== "vid"; }).map(function(z){ return z.u; }); if (!g.length && x){ var f = foto(x); if (f) g = [f]; } return g; }
  window.__nvSecc = { html: html, click: click, leer: leer, ed: function(){ return ED; }, lista: lista, P: P, foto: foto };
})();

/* ===== Nervo Design 2026 · "Actualizar" lee todo de nuevo de la base (antes mostraba lo guardado) ===== */
(function(){
  if (window.__nvBzAct) return; window.__nvBzAct = 1;
  var BT = ["base_min","base_may","fin_euge","fin_pau","fin_usd"], FORZAR = 0;
  function s(v){ return v == null ? "" : (typeof v === "object" ? JSON.stringify(v) : String(v)); }
  function aviso(t){ var d = document.createElement("div"); d.textContent = t; d.style.cssText = "position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:#3B2A24;color:#fff;padding:10px 16px;border-radius:99px;font-size:14px;z-index:9999;box-shadow:0 4px 14px rgba(0,0,0,.2)"; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2200); }
  async function fresco(){
    var sb = window.__sb; if (!sb) throw new Error("sin base");
    if (window.__nvTok) { try { await window.__nvTok(); } catch(e){} }
    var all = [], from = 0;
    while (true){
      var q = await sb.from("registros").select("tabla,id,data").in("tabla", BT).eq("borrado", false).order("tabla").order("id").range(from, from + 999);
      if (q.error) throw q.error; all = all.concat(q.data || []); if ((q.data || []).length < 1000) break; from += 1000;
    }
    if (!all.length) throw new Error("vacío");
    var M = {}; BT.forEach(function(t){ M[t] = []; });
    all.forEach(function(r){ var d = Object.assign({}, r.data || {}); if (d.id == null || d.id === "") d.id = r.id; M[r.tabla].push(d); });
    var on = true; try { var c = JSON.parse(localStorage.getItem("nv-base-v1") || "null"); if (c && c.on === false) on = false; } catch(e){}
    var o = {}; BT.forEach(function(t){
      M[t].sort(function(a, b){ return (Number(a._n) || 0) - (Number(b._n) || 0); });
      o[t] = M[t].map(function(d){ var x = {}; Object.keys(d).forEach(function(k){ if (k !== "_n") x[k] = s(d[k]); }); return x; });
    });
    o.on = on; return o;
  }
  function poner(){
    var L = window.__nvLocal; if (!L || !L.baseLeer || L.baseLeer.__nvAct) return !!(L && L.baseLeer && L.baseLeer.__nvAct);
    var orig = L.baseLeer;
    var nuevo = function(a, otraVez){
      if (!FORZAR) return orig.apply(this, arguments);
      FORZAR = 0;
      var self = this, args = arguments;
      return fresco().then(function(o){ aviso("Actualizado ✓"); return o; }, function(){ return orig.apply(self, args); });
    };
    nuevo.__nvAct = 1; L.baseLeer = nuevo; return true;
  }
  if (!poner()){ var t = setInterval(function(){ if (poner()) clearInterval(t); }, 400); }
  document.addEventListener("click", function(e){
    var b = e.target && e.target.closest && e.target.closest(".bz-top .btn-link");
    if (b && /Actualizar/.test(b.textContent || "")) FORZAR = 1;
  }, true);
})();

/* ===== Ventas: las observaciones del cliente (kits, aclaraciones) se ven justo debajo del producto ===== */
(function(){
  if (window.__nvObsProd) return; window.__nvObsProd = 1;
  var CSS = ".nvobs-p{margin-top:5px;padding:4px 8px;border-radius:6px;background:#FFF3E4;border:1px solid #F0D9BE;color:#7A4A26;font-size:12px;line-height:1.35;white-space:pre-line;word-break:break-word;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;text-align:left;font-weight:500}";
  function txt(v){ return String(v == null ? "" : v).trim(); }
  function datos(){ var S = window.__nv && window.__nv.S, D = S && S.bzData; if (!D) return null; var id = {}, num = {}, ord = {};
    (D.min || []).forEach(function(r){ id[r.id] = r; if (r.num) num[String(r.num).trim()] = r; });
    (D.may || []).forEach(function(r){ id[r.id] = r; if (r.orden) ord[String(r.orden).trim()] = r; });
    return { id: id, num: num, ord: ord }; }
  function caja(o){ var d = document.createElement("div"); d.className = "nvobs-p"; d.textContent = "📝 " + o; d.title = o; return d; }
  function decorar(root, X){
    if (!root.querySelector("style[data-nvobs]")){ var st = document.createElement("style"); st.setAttribute("data-nvobs", "1"); st.textContent = CSS; root.appendChild(st); }
    /* tabla y lista por estado (compu) */
    root.querySelectorAll("table.grid").forEach(function(tb){
      var hr = Array.prototype.find.call(tb.querySelectorAll("tr"), function(tr){ return tr.querySelector("th"); }); if (!hr) return;
      var ths = Array.prototype.slice.call(hr.children), j = ths.findIndex(function(th){ return /^(PRODUCTOS|PEDIDO)\b/.test(txt(th.textContent)); }); if (j < 0) return;
      tb.querySelectorAll("tr[data-id]").forEach(function(tr){
        var r = X.id[tr.dataset.id], o = r && txt(r.obs); if (!o) return;
        var td = tr.children.length === ths.length ? tr.children[j] : tr.children[j + 1]; if (!td || td.classList.contains("editing") || td.querySelector(".nvobs-p")) return;
        td.appendChild(caja(o));
      });
    });
    /* tablero (tarjetas por columna) */
    root.querySelectorAll(".kcard").forEach(function(c){
      if (c.querySelector(".nvobs-p")) return; var b = c.querySelector(".kt b"); if (!b) return; var k = txt(b.textContent);
      var r = /^#/.test(k) ? X.num[k.slice(1)] : X.ord[k], o = r && txt(r.obs); if (!o) return;
      var ref = c.children[1]; if (ref && ref.nextSibling) c.insertBefore(caja(o), ref.nextSibling); else c.appendChild(caja(o));
    });
    /* celu: la nota ya está en la tarjeta, la subo justo debajo de los productos */
    root.querySelectorAll(".mcd").forEach(function(c){
      if (c.__nvObs) return; c.__nvObs = 1;
      var ob = Array.prototype.find.call(c.querySelectorAll(".mcl"), function(x){ return /^📝/.test(x.textContent || ""); }); if (!ob) return;
      var sub = c.querySelector(".mcs"), prod = sub && sub.nextElementSibling; if (!prod || prod === ob) return;
      ob.classList.add("nvobs-p"); c.insertBefore(ob, prod.nextSibling);
    });
  }
  var pend = 0;
  function correr(){ pend = 0; var X = datos(); if (!X) return; document.querySelectorAll(".bz-host").forEach(function(h){ if (h.shadowRoot) try { decorar(h.shadowRoot, X); } catch(e){} }); }
  function pedir(){ if (!pend){ pend = 1; setTimeout(correr, 120); } }
  (window.__nvBaseP = window.__nvBaseP || []).push([30, function(sr){ var X = datos(); if (X) decorar(sr, X); }]);
  var vistos = typeof WeakSet === "function" ? new WeakSet() : null;
  function engancharTodo(){
    document.querySelectorAll(".bz-host").forEach(function(h){ var sr = h.shadowRoot; if (!sr || (vistos && vistos.has(sr))) return; if (vistos) vistos.add(sr);
      new MutationObserver(pedir).observe(sr, { childList: true, subtree: true }); pedir(); });
  }
  function iniBz(){ try { new MutationObserver(engancharTodo).observe(document.body, { childList: true, subtree: true }); engancharTodo(); } catch(e){} }
  if (document.body) iniBz(); else document.addEventListener("DOMContentLoaded", iniBz);
})();

/* ===== Presupuestos en el celu: "Descargar PDF" comparte solo el PDF (sin el link blob: que no abre nada) ===== */
(function(){
  if (window.__nvPdfShare) return; window.__nvPdfShare = 1;
  function celu(){ try { return matchMedia("(pointer:coarse)").matches; } catch(e){ return false; } }
  function hoja(file, bajar){
    var v = document.getElementById("nvpdf-h"); if (v) v.remove();
    var w = document.createElement("div"); w.id = "nvpdf-h";
    w.style.cssText = "position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:99999;background:#fff;border-radius:16px;box-shadow:0 10px 34px rgba(43,32,28,.28);padding:16px;font:inherit;color:#2B201C";
    var t = document.createElement("div"); t.style.cssText = "font-weight:600;font-size:15px;margin-bottom:4px"; t.textContent = "📄 El PDF está listo";
    var n = document.createElement("div"); n.style.cssText = "font-size:12.5px;color:#8A7A70;margin-bottom:12px;word-break:break-all"; n.textContent = file.name;
    var f = document.createElement("div"); f.style.cssText = "display:flex;gap:8px";
    function bt(tx, pri){ var b = document.createElement("button"); b.type = "button"; b.textContent = tx; b.style.cssText = "flex:1;border:0;border-radius:12px;padding:13px 10px;font:inherit;font-size:14.5px;font-weight:600;" + (pri ? "background:#3A2419;color:#fff" : "background:#F3EDE8;color:#3A2419"); f.appendChild(b); return b; }
    var sh = bt("Compartir PDF", 1), dl = bt("Ver / guardar", 0), x = bt("✕", 0); x.style.flex = "0 0 48px";
    sh.onclick = function(){ navigator.share({ files: [file] }).then(function(){ w.remove(); }, function(e){ if (!e || e.name !== "AbortError") { w.remove(); bajar(); } }); };
    dl.onclick = function(){ w.remove(); bajar(); };
    x.onclick = function(){ w.remove(); };
    w.append(t, n, f); document.body.appendChild(w);
  }
  function envolver(){
    var J = window.jspdf; if (!J || !J.jsPDF || J.jsPDF.__nvShare) return !!(J && J.jsPDF && J.jsPDF.__nvShare);
    var Orig = J.jsPDF;
    var W = function(){ var d = new (Function.prototype.bind.apply(Orig, [null].concat(Array.prototype.slice.call(arguments))))(); var s = d.save;
      d.save = function(fn){ var self = this, args = arguments;
        var bajar = function(){ return s.apply(self, args); };
        if (!celu() || !/^(presupuesto|pedido-web)-/i.test(String(fn || "")) || !navigator.share || !navigator.canShare) return bajar();
        var file; try { file = new File([self.output("blob")], String(fn), { type: "application/pdf" }); } catch(e){ return bajar(); }
        if (!navigator.canShare({ files: [file] })) return bajar();
        navigator.share({ files: [file] }).then(function(){}, function(e){ if (e && e.name === "AbortError") return; hoja(file, bajar); });
        return self;
      };
      return d; };
    W.prototype = Orig.prototype; W.API = Orig.API; W.__nvShare = 1;
    Object.keys(Orig).forEach(function(k){ if (!(k in W)) try { W[k] = Orig[k]; } catch(e){} });
    try { J.jsPDF = W; } catch(e){ return false; }
    return J.jsPDF === W;
  }
  if (!envolver()){ var t = setInterval(function(){ if (envolver()) clearInterval(t); }, 500); }
})();

/* ===== los avisos (Guardado ✓ / errores) se ven por encima de las ventanas del catálogo ===== */
(function(){ if (window.__nvToastTop) return; window.__nvToastTop = 1; var st = document.createElement("style"); st.textContent = ".npl-toast{z-index:100000!important}"; document.head.appendChild(st); })();

/* ===== Secciones de la portada: vista previa a la derecha (cómo se ve en la web, con las otras secciones alrededor) ===== */
(function(){
  if (window.__nvSeccPv) return; window.__nvSeccPv = 1;
  var CSS = "#nmcPv.nvsp{background:#fff}" +
    "#nmcPv.nvsp .nvsp-w{position:relative;flex:1;min-height:0;overflow:auto;padding:16px 22px 40px;font-family:Outfit,system-ui,sans-serif;color:#3A2419;background:#fff}" +
    ".nvsp-franja{background:#3A2419;color:#F2E6DC;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;padding:7px 10px;border-radius:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:14px}" +
    ".nvsp-s{padding:10px 10px 14px;border-radius:12px;margin:0 -10px 10px;border:1.5px solid transparent;transition:background .2s}" +
    ".nvsp-s.otra{opacity:.45}.nvsp-s.yo{border-color:#A47864;background:#FBF8F5}" +
    ".nvsp-s.oculta{opacity:.5;border-style:dashed}" +
    ".nvsp-tag{display:inline-block;font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:#A47864;border-radius:99px;padding:3px 9px;margin-bottom:8px}" +
    ".nvsp-s h3{font-size:20px;font-weight:600;letter-spacing:-.01em;margin:0}.nvsp-s p.d{font-size:13px;color:#8E8079;font-weight:300;margin:2px 0 0}" +
    ".nvsp-row{display:flex;gap:10px;overflow-x:auto;padding:10px 0 4px;scrollbar-width:thin}.nvsp-row .nvsp-c{flex:none;width:142px}" +
    ".nvsp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px 10px;padding-top:10px}" +
    ".nvsp-c .im{aspect-ratio:4/5;border-radius:11px;background:#F7F3EF center/cover;position:relative}" +
    ".nvsp-c .bd{position:absolute;top:7px;left:7px;background:#A47864;color:#fff;font-size:9px;font-weight:600;letter-spacing:.06em;padding:3px 7px;border-radius:99px;text-transform:uppercase}" +
    ".nvsp-c b{display:block;font-size:12.5px;font-weight:500;margin-top:6px;line-height:1.2}.nvsp-c .pr{font-size:13px;font-weight:600;margin-top:2px}" +
    ".nvsp-c .bt{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px}.nvsp-c .bt span{border-radius:7px;font-size:10.5px;text-align:center;padding:6px 0;border:1px solid #3A2419}.nvsp-c .bt span+span{background:#3A2419;color:#fff}" +
    ".nvsp-vac{font-size:13px;color:#8E8079;padding:14px 0}";
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function plata(n){ n = Number(n) || 0; return n ? "$" + n.toLocaleString("es-AR") : ""; }
  function tarjeta(x, api, s){
    var bl = String(x.badge || "").toLowerCase(), f = ((s && s.fotos) || {})[x.id] || api.foto(x), bd = x.badge ? '<span class="bd">' + esc(bl === "best" ? "Más vendido" : bl === "nuevo" ? "Nuevo" : x.badge) + '</span>' : "";
    return '<div class="nvsp-c"><div class="im" style="background-image:url(\'' + esc(f) + '\')">' + bd + '</div><b>' + esc(x.nombre) + '</b><div class="pr">' + plata(x.precio) + '</div><div class="bt"><span>Ver más</span><span>+ Agregar</span></div></div>';
  }
  function bloque(s, ids, cls, api){
    var p = api.P(), xs = (ids || []).map(function(id){ return p[id]; }).filter(Boolean);
    var h = '<div class="nvsp-s ' + cls + (s.visible === false ? " oculta" : "") + '">';
    if (cls === "yo") h += '<span class="nvsp-tag">' + (s.visible === false ? "Esta sección · oculta, no se ve en la web" : "Esta sección") + '</span>';
    h += '<h3>' + esc(s.titulo || "Sin título") + '</h3>' + (s.desc ? '<p class="d">' + esc(s.desc) + '</p>' : "");
    if (!xs.length) h += '<div class="nvsp-vac">Todavía no tiene productos.</div>';
    else h += '<div class="' + (s.modo === "grilla" ? "nvsp-grid" : "nvsp-row") + '">' + xs.map(function(x){ return tarjeta(x, api, s); }).join("") + '</div>';
    return h + '</div>';
  }
  var FIRMA = "";
  function pintar(){
    var api = window.__nvSecc, dr = document.getElementById("nmcDr");
    if (!api || !api.ed || !dr || !document.getElementById("nms-tit") || document.getElementById("nmcIf")) { FIRMA = ""; return; }
    var ED = api.ed(); if (!ED) return;
    var s = JSON.parse(JSON.stringify(ED.s));
    s.titulo = (document.getElementById("nms-tit").value || "").trim();
    var de = document.getElementById("nms-desc"); if (de) s.desc = de.value.trim();
    var vi = document.getElementById("nms-vis"); if (vi) s.visible = vi.checked;
    var mios = s.tipo === "manual" ? (s.productos || []) : (ED.prev || []);
    var otras = api.lista().filter(function(x){ return x.id !== s.id && x.visible !== false; });
    var firma = JSON.stringify([s.id, s.titulo, s.desc, s.modo, s.visible, s.fotos || {}, mios, otras.map(function(x){ return [x.id, x.titulo, x.orden]; }), Object.keys(api.P()).length]);
    var pv = document.getElementById("nmcPv");
    if (firma === FIRMA && pv) return; FIRMA = firma;
    if (!pv){
      pv = document.createElement("div"); pv.id = "nmcPv"; pv.className = "nvsp";
      pv.innerHTML = '<div class="pvh"><b>Así se ve en la web</b><span>se actualiza sola · todavía no está guardado</span></div><div class="nvsp-w"></div>';
      dr.appendChild(pv);
    }
    var w = pv.querySelector(".nvsp-w"), sc = w.scrollTop;
    var todas = otras.map(function(x){ return { s: x, yo: false }; });
    var yo = { s: s, yo: true };
    if (s.id){ var lugar = api.lista().findIndex(function(x){ return x.id === s.id; }); var antes = api.lista().slice(0, Math.max(lugar, 0)).filter(function(x){ return x.visible !== false; }).length; todas.splice(antes, 0, yo); }
    else todas.push(yo);
    var h = '<div class="nvsp-franja">✦ Envíos a todo el país ✦ Efectivo o transferencia ✦ Mínimo 8 unidades, mix libre</div>';
    h += todas.map(function(t){ return bloque(t.s, t.yo ? mios : (t.s.productos || []), t.yo ? "yo" : "otra", api); }).join("");
    w.innerHTML = h; w.scrollTop = sc;
    if (!pv.dataset.ido){ pv.dataset.ido = 1; var mi = w.querySelector(".nvsp-s.yo"); if (mi) w.scrollTop = Math.max(0, mi.offsetTop - 60); }
  }
  setInterval(pintar, 350);
  document.addEventListener("input", function(e){ if (e.target && (e.target.id === "nms-tit" || e.target.id === "nms-desc")) pintar(); }, true);
})();

/* ===== Mayoristas → Web mayorista: "Resumen" con datos de la web (visitas, lo más visto, lo más agregado, carritos sin enviar) ===== */
(function(){
  if (window.__nvMayResOk) return; window.__nvMayResOk = 1;
  var CSS = [
    "#nmwRoot .nmr-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}",
    "#nmwRoot .nmr-tabs button{border:1px solid #EFE3E7;background:#fff;border-radius:999px;font:inherit;font-size:13px;padding:6px 13px;color:#5E4B3E;cursor:pointer}",
    "#nmwRoot .nmr-tabs button.on{background:#FCE4EE;border-color:#F2BCD0;color:#8E3C5E;font-weight:500}",
    "#nmwRoot .nmr-tabs i{font-style:normal;background:#E79BB8;color:#fff;border-radius:99px;font-size:11px;padding:0 6px;margin-left:5px}",
    ".nmr-per{display:flex;gap:6px;margin:0 0 12px;flex-wrap:wrap}.nmr-per button{border:1px solid #EEE6E2;background:#fff;border-radius:999px;font:inherit;font-size:12.5px;padding:5px 12px;color:#5E4B3E;cursor:pointer}.nmr-per button.on{background:#FCE4EE;border-color:#F2BCD0;color:#8E3C5E;font-weight:500}",
    ".nmr-ks{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-bottom:14px}",
    ".nmr-k{background:#fff;border:1px solid #F1E6EA;border-radius:14px;padding:12px 14px 12px 18px;position:relative}.nmr-k:before{content:'';position:absolute;left:0;top:12px;bottom:12px;width:3px;border-radius:3px;background:#EBA7C0}",
    ".nmr-k b{font-size:24px;font-weight:600;display:block;color:#241C17}.nmr-k small{font-size:12.5px;color:#7A6D64}.nmr-k i{font-style:normal;font-size:11px;background:#FCE4EE;color:#8E3C5E;border-radius:99px;padding:1px 6px;margin-left:6px}",
    ".nmr-g{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}",
    ".nmr-c{background:#fff;border:1px solid #F1E6EA;border-radius:16px;padding:14px 16px}",
    ".nmr-c h3{font-size:15px;font-weight:600;margin:0 0 2px}.nmr-c p.s{font-size:12px;color:#8D827C;margin:0 0 8px}",
    ".nmr-r{display:grid;grid-template-columns:44px minmax(0,1fr) 110px 34px;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid #F6EFF1;font-size:13.5px}.nmr-r:last-child{border:0}",
    ".nmr-r .f{width:44px;height:54px;border-radius:8px;background:#F3ECEA center/cover}.nmr-r span.n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".nmr-bar{height:7px;border-radius:4px;background:#F8EEF1;position:relative}.nmr-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:#EBA7C0}",
    ".nmr-r b{text-align:right;font-weight:600}",
    ".nmr-cart{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr) 110px 100px;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #F6EFF1;font-size:13.5px}.nmr-cart:last-of-type{border:0}",
    ".nmr-cart small{color:#8D827C;display:block;font-size:12px}.nmr-cart .tot{text-align:right;font-weight:600}",
    ".nmr-mini{display:flex;gap:4px;margin-bottom:3px}.nmr-mini span{width:26px;height:32px;border-radius:5px;background:#F3ECEA center/cover}",
    ".nmr-wa{border:1px solid #BFDCC3;color:#2F6A3A;background:#F1F8F2;border-radius:99px;padding:5px 10px;font-size:12px;text-align:center;font-weight:500;text-decoration:none;display:block}",
    ".nmr-pill{font-size:11px;padding:4px 8px;border-radius:99px;background:#FCE4EE;color:#8E3C5E;text-align:center}",
    ".nmr-fu{font-size:12px;color:#8D827C;display:flex;gap:16px;flex-wrap:wrap;margin-top:8px}",
    ".nmr-vac{font-size:13px;color:#ABA097;padding:10px 0;line-height:1.5}",
    ".nmr-mas{border:0;background:none;font:inherit;font-size:12.5px;color:#8E3C5E;cursor:pointer;padding:6px 0 0}",
    "@media (max-width:760px){.nmr-ks{grid-template-columns:repeat(2,minmax(0,1fr))}.nmr-g{grid-template-columns:1fr}.nmr-cart{grid-template-columns:1fr auto}.nmr-cart>div:nth-child(2){grid-column:1/-1;order:3}}"
  ].join("");
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  var PER = "7", CAT = null, VIS = null, CARG = false, T = 0;
  try { PER = localStorage.getItem("nvMayPer") || "7"; } catch(e){}
  function sb(){ return window.__sb; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function plata(n){ return "$ " + Math.round(Number(n) || 0).toLocaleString("es-AR"); }
  function nz(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim(); }
  function hace(ts){ if (!ts) return ""; var m = Math.round((Date.now() - ts) / 60000); if (m < 60) return "hace " + Math.max(1, m) + " min"; var h = Math.round(m / 60); if (h < 24) return "hace " + h + " h"; var d = Math.round(h / 24); return d === 1 ? "ayer" : "hace " + d + " días"; }
  function waNum(t){ var d = String(t || "").replace(/\D/g, ""); if (!d) return ""; if (d.indexOf("54") === 0) d = d.slice(2); if (d.charAt(0) === "0") d = d.slice(1); if (d.charAt(0) !== "9") d = "9" + d; d = d.replace(/^9(\d{2,4})15/, "9$1"); return "54" + d; }
  function dominio(r){ try { return r ? new URL(r).hostname.replace(/^www\./, "") : ""; } catch(e){ return ""; } }
  function fotoP(p){ if (!p) return ""; var g = (p.galeria || []).filter(function(x){ return x && x.t !== "vid"; })[0]; return g ? g.u : (p.foto ? "https://nervomayorista.com/" + p.foto + ".webp" : ""); }
  function repintar(){ var b = document.querySelector('#nmwRoot .nmr-tabs [data-v="res"].on'); if (b) b.click(); }
  function cargar(){
    if (CARG || !sb() || Date.now() - T < 60000) return; CARG = true; T = Date.now();
    Promise.all([
      sb().from("registros").select("id,data,borrado").eq("tabla", "may_cat").limit(5000),
      sb().from("registros").select("id,data,borrado").eq("tabla", "may_vistas").order("id", { ascending: false }).limit(5000)
    ]).then(function(rs){
      var c = {}; (rs[0].data || []).forEach(function(x){ if (!x.borrado && x.data){ var o = x.data; o.id = x.id; c[x.id] = o; } });
      CAT = c; VIS = (rs[1].data || []).filter(function(x){ return !x.borrado && x.data; }).map(function(x){ return x.data; });
      CARG = false; repintar();
    }, function(){ CARG = false; });
  }
  function desde(){
    var n = new Date();
    if (PER === "hoy") return new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
    if (PER === "mes") return new Date(n.getFullYear(), n.getMonth(), 1).getTime();
    return Date.now() - Number(PER) * 864e5;
  }
  function diaLocal(ts){ var d = new Date(ts); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function porNombre(n){ if (!CAT) return null; var b = nz(n), mejor = null; Object.keys(CAT).forEach(function(k){ var x = CAT[k], m = nz(x.nombre); if (m && (b === m || b.indexOf(m + " ") === 0) && (!mejor || m.length > nz(mejor.nombre).length)) mejor = x; }); return mejor; }
  function lista(rows, vacio){
    if (!rows.length) return '<div class="nmr-vac">' + vacio + '</div>';
    var max = rows[0].n || 1;
    return rows.map(function(r){ return '<div class="nmr-r"><span class="f" style="background-image:url(\'' + esc(r.f) + '\')"></span><span class="n" title="' + esc(r.t) + '">' + esc(r.t) + '</span><div class="nmr-bar"><i style="width:' + Math.max(6, Math.round(100 * r.n / max)) + '%"></i></div><b>' + r.n + '</b></div>'; }).join("");
  }

  window.__nvMayTabs = function(sub, n){
    var t = [["res", "Resumen", 0], ["ped", "Pedidos", n.nuevos], ["car", "Carritos sin enviar", 0], ["vis", "Visitantes", 0], ["sel", "Mandar selección", 0]];
    return '<div class="nmr-tabs">' + t.map(function(x){ return '<button data-a="sub" data-v="' + x[0] + '" class="' + (sub === x[0] ? "on" : "") + '">' + x[1] + (x[2] ? '<i>' + x[2] + ' nuevo' + (x[2] > 1 ? 's' : '') + '</i>' : "") + '</button>'; }).join("") + '</div>';
  };
  window.__nvMayRes = function(WEB, PED){
    cargar();
    var ini = desde(), dIni = diaLocal(ini), lim30 = Date.now() - 30 * 60000;
    var webs = Object.keys(WEB).map(function(k){ return WEB[k]; }), peds = Object.keys(PED).map(function(k){ return PED[k]; });
    var visit = webs.filter(function(w){ return (w.ultima || 0) >= ini; });
    var armaron = webs.filter(function(w){ return (w.carritoAt || 0) >= ini && ((w.carrito || []).length || (w.pedidos || []).length); });
    var mand = peds.filter(function(p){ return (p.fecha || 0) >= ini && p.estado !== "cancelado" && p.estado !== "prueba"; });
    var ab = webs.filter(function(w){ return !w.oculto && (w.carrito || []).length && (w.carritoAt || 0) >= ini && (w.carritoAt || 0) < lim30; }).sort(function(a, b){ return (b.carritoAt || 0) - (a.carritoAt || 0); });
    var vv = (VIS || []).filter(function(v){ return String(v.d) >= dIni; }), totV = vv.reduce(function(a, v){ return a + (Number(v.n) || 0); }, 0);
    var porPid = {}; vv.forEach(function(v){ porPid[v.pid] = (porPid[v.pid] || 0) + (Number(v.n) || 0); });
    var masV = Object.keys(porPid).map(function(pid){ var p = CAT && CAT[pid]; return { t: p ? p.nombre : pid, f: fotoP(p), n: porPid[pid] }; }).sort(function(a, b){ return b.n - a.n; }).slice(0, 6);
    var ag = {};
    function sumar(its){ (its || []).forEach(function(it){ var k = String(it.n || "").trim(); if (!k) return; ag[k] = (ag[k] || 0) + (Number(it.q) || 0); }); }
    webs.forEach(function(w){ if ((w.carritoAt || 0) >= ini) sumar(w.carrito); });
    mand.forEach(function(p){ sumar(p.items); });
    var masA = Object.keys(ag).map(function(k){ return { t: k, f: fotoP(porNombre(k)), n: ag[k] }; }).filter(function(x){ return x.n > 0; }).sort(function(a, b){ return b.n - a.n; }).slice(0, 6);
    var pct = armaron.length ? Math.round(100 * mand.length / armaron.length) : 0;
    var h = '<div class="nmr-per">' + [["hoy", "Hoy"], ["7", "7 días"], ["30", "30 días"], ["mes", "Este mes"]].map(function(x){ return '<button data-nmr-per="' + x[0] + '" class="' + (PER === x[0] ? "on" : "") + '">' + x[1] + '</button>'; }).join("") + '</div>';
    h += '<div class="nmr-ks">' +
      '<div class="nmr-k"><b>' + visit.length + '</b><small>visitantes</small></div>' +
      '<div class="nmr-k"><b>' + (VIS ? totV : "…") + '</b><small>productos vistos</small></div>' +
      '<div class="nmr-k"><b>' + armaron.length + '</b><small>armaron carrito</small></div>' +
      '<div class="nmr-k"><b>' + mand.length + '</b><small>mandaron pedido</small>' + (armaron.length ? '<i>' + pct + '%</i>' : "") + '</div>' +
      '<div class="nmr-k"><b>' + ab.length + '</b><small>carritos sin enviar</small></div></div>';
    h += '<div class="nmr-g"><div class="nmr-c"><h3>Lo más visto</h3><p class="s">Cuántas veces abrieron la página de cada producto</p>' + (VIS ? lista(masV, "Todavía no hay datos: se empezó a contar hoy, 30/11. Va a ir llenándose a medida que entren a ver productos.") : '<div class="nmr-vac">Cargando…</div>') + '</div>' +
      '<div class="nmr-c"><h3>Lo que más agregan al carrito</h3><p class="s">Unidades sumadas al pedido (aunque no lo hayan enviado)</p>' + lista(masA, "Nadie armó carrito en este período.") + '</div></div>';
    h += '<div class="nmr-c"><h3>Carritos sin enviar</h3><p class="s">Armaron un pedido y no lo mandaron. Si dejaron sus datos, les podés escribir.</p>';
    if (!ab.length) h += '<div class="nmr-vac">No hay carritos sin enviar en este período.</div>';
    ab.slice(0, 5).forEach(function(w){
      var its = w.carrito || [], tot = its.reduce(function(a, it){ return a + (Number(it.p) || 0) * (Number(it.q) || 0); }, 0), u = its.reduce(function(a, it){ return a + (Number(it.q) || 0); }, 0), wa = waNum(w.tel);
      var minis = its.slice(0, 4).map(function(it){ return '<span style="background-image:url(\'' + esc(fotoP(porNombre(it.n))) + '\')"></span>'; }).join("");
      var txt = its.slice(0, 3).map(function(it){ return (it.q || 0) + " × " + esc(it.n); }).join(", ") + (its.length > 3 ? " y " + (its.length - 3) + " más" : "");
      h += '<div class="nmr-cart"><div><b>' + esc(w.nombre || "Sin datos") + '</b><small>' + esc([w.tel, hace(w.carritoAt)].filter(Boolean).join(" · ")) + '</small></div>' +
        '<div><div class="nmr-mini">' + minis + '</div>' + txt + '<small>' + u + ' unidad' + (u !== 1 ? "es" : "") + (w.disp ? " · " + esc(w.disp) : "") + (u < 8 ? " · no llegó al mínimo" : "") + '</small></div>' +
        '<div class="tot">' + plata(w.total || tot) + '</div>' +
        (wa ? '<a class="nmr-wa" target="_blank" rel="noopener" href="https://wa.me/' + wa + '?text=' + encodeURIComponent("Hola " + (String(w.nombre || "").split(" ")[0] || "") + "! Soy de Nervo Design. Vimos que armaste un carrito en el catálogo mayorista, ¿te ayudamos a terminar el pedido?") + '">WhatsApp</a>' : '<span class="nmr-pill">Sin contacto</span>') + '</div>';
    });
    if (ab.length > 5) h += '<button class="nmr-mas" data-a="sub" data-v="car">Ver los ' + ab.length + ' carritos ›</button>';
    var orig = {}; visit.forEach(function(w){ var k = w.utm || dominio(w.ref) || "directo / link"; orig[k] = (orig[k] || 0) + 1; });
    var oTxt = Object.keys(orig).sort(function(a, b){ return orig[b] - orig[a]; }).slice(0, 4).map(function(k){ return k + " " + orig[k]; }).join(" · ");
    var cel = visit.filter(function(w){ return w.disp === "celu"; }).length;
    if (visit.length) h += '<div class="nmr-fu"><span>Entraron desde: ' + esc(oTxt) + '</span><span>Celu ' + Math.round(100 * cel / visit.length) + '% · Compu ' + (100 - Math.round(100 * cel / visit.length)) + '%</span></div>';
    return h + '</div>';
  };
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("[data-nmr-per]"); if (!b) return;
    PER = b.dataset.nmrPer; try { localStorage.setItem("nvMayPer", PER); } catch(x){}
    repintar();
  });
})();

/* ===== Catálogo web → Combos: elegís productos, nombre y precio; la web arma sola la cuadrícula de fotos ===== */
(function(){
  if (window.__nvCombos) return;
  var K = {}, CARG = false, ED = null;
  function sb(){ return window.__sb; }
  function soy(){ try { return (window.__nv.S.soy || "").toLowerCase(); } catch(e){ return ""; } }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function toast(m){ var t = document.createElement("div"); t.className = "npl-toast"; t.textContent = m; document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 2200); }
  function num(v){ return Number(String(v == null ? "" : v).replace(/[^\d.-]/g, "")) || 0; }
  function plata(n){ return "$ " + Math.round(Number(n) || 0).toLocaleString("es-AR"); }
  function P(){ try { return window.__nvCatDatos().P || {}; } catch(e){ return {}; } }
  function foto(p){ if (!p) return ""; var g = (p.galeria || []).filter(function(x){ return x && x.t !== "vid"; })[0]; return g ? g.u : (p.foto ? "https://nervomayorista.com/" + p.foto + ".webp" : ""); }
  function medsDe(p){ var ms = p && p.medidas_precio, out = []; if (Array.isArray(ms)) ms.forEach(function(m){ if (m && (m.m || m.medida)) out.push({ m: String(m.m || m.medida).trim(), p: num(m.p || m.precio) }); }); else String(ms || "").split("|").forEach(function(s){ var i = s.lastIndexOf(":"); var m = (i > 0 ? s.slice(0, i) : s).trim(); if (m) out.push({ m: m, p: i > 0 ? num(s.slice(i + 1)) : 0 }); }); return out; }
  function precioItem(pr, x){ var ms = medsDe(pr); if (x && x.m){ var f = ms.find(function(r){ return r.m === x.m; }); if (f && f.p) return f.p; } return precioDe(pr); }
  function precioDe(p){ var ms = medsDe(p); var v = ms.map(function(m){ return m.p; }).filter(Boolean); if (v.length) return Math.min.apply(null, v); return num(p && p.precio); }
  function prods(){ var p = P(); return Object.keys(p).map(function(k){ return p[k]; }).filter(function(x){ return x && x.nombre && x.activo !== "NO"; }).sort(function(a, b){ return (Number(a.orden) || 9999) - (Number(b.orden) || 9999); }); }
  function lista(){ return Object.keys(K).map(function(k){ return K[k]; }).sort(function(a, b){ return (Number(a.orden) || 0) - (Number(b.orden) || 0); }); }
  function leer(){
    if (!sb()) return Promise.resolve();
    return sb().from("registros").select("id,data,borrado").eq("tabla", "may_combo").limit(500).then(function(r){
      var o = {}; (r.data || []).forEach(function(x){ if (!x.borrado){ var d = x.data || {}; d.id = x.id; o[x.id] = d; } }); K = o; CARG = true;
    });
  }
  function guardar(o, borrar){
    o.cambiado = Date.now(); o.cambiadoPor = soy();
    return sb().from("registros").upsert({ tabla: "may_combo", id: o.id, data: o, borrado: !!borrar, actualizado: new Date().toISOString(), por: soy() || "nervo" }, { onConflict: "tabla,id" })
      .then(function(r){ if (r.error){ toast("No se pudo guardar: " + r.error.message); return false; } if (borrar) delete K[o.id]; else K[o.id] = o; return true; });
  }
  function galDe(pr){ var g = ((pr && pr.galeria) || []).filter(function(x){ return x && x.u && x.t !== "vid"; }).map(function(x){ return x.u; }); if (!g.length && pr){ var f = foto(pr); if (f) g = [f]; } return g; }
  function fotosElegir(pr, x){
    var g = galDe(pr); if (g.length < 2) return "";
    var act = x.f && g.indexOf(x.f) >= 0 ? x.f : g[0];
    return '<span style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px">' + g.slice(0, 12).map(function(u){ return '<button type="button" data-c="k-foto" data-id="' + esc(x.id) + '" data-u="' + esc(u) + '" title="Usar esta foto en el combo" style="width:32px;height:40px;padding:0;border-radius:6px;cursor:pointer;background:#F3ECEA url(\'' + esc(u) + '\') center/cover;border:2px solid ' + (u === act ? "#5A4334" : "transparent") + '"></button>'; }).join("") + '</span>';
  }
  function collage(c, tam){
    var p = P(), it = (c.productos || []).map(function(x){ return { u: x.f || foto(p[x.id]), q: Number(x.q) || 1 }; }).filter(function(x){ return x.u; });
    if (!it.length && c.foto) return '<span style="width:' + tam + 'px;height:' + tam + 'px;border-radius:10px;background:#F3ECEA url(\'https://nervomayorista.com/' + esc(c.foto) + '.webp\') center/cover;flex:none"></span>';
    it = it.slice(0, 4); var n = it.length, bs = Math.max(12, Math.min(20, Math.round(tam / 16)));
    return '<span style="width:' + tam + 'px;height:' + tam + 'px;border-radius:10px;overflow:hidden;display:grid;grid-template-columns:' + (n <= 1 ? "1fr" : "1fr 1fr") + ';grid-template-rows:' + (n <= 2 ? "1fr" : "1fr 1fr") + ';gap:2px;flex:none;background:#F3ECEA">' + it.map(function(x, k){ return '<i style="position:relative;background:url(\'' + esc(x.u) + '\') center/cover;' + (n === 3 && k === 0 ? "grid-row:span 2;" : "") + '">' + (x.q > 1 ? '<b style="position:absolute;top:' + Math.round(bs / 3) + 'px;right:' + Math.round(bs / 3) + 'px;background:rgba(255,255,255,.92);color:#3A2419;border-radius:99px;font:600 ' + Math.round(bs * 0.75) + 'px/1 Outfit,sans-serif;padding:' + Math.round(bs / 4) + 'px ' + Math.round(bs / 2.5) + 'px">×' + x.q + '</b>' : "") + '</i>'; }).join("") + '</span>';
  }
  function html(){
    if (!CARG){ leer().then(function(){ var b = document.querySelector('.nmc-chips [data-v="comb"].on'); if (b) b.click(); }); return '<div class="nmc-av">Cargando combos…</div>'; }
    var h = '<div class="nmc-av">Elegí los productos, ponele nombre y precio. <b>La foto del combo se arma sola</b> con las fotos de los productos. Adentro de cada combo podés elegir qué foto de cada producto se ve (los combos viejos siguen con su banner).</div>';
    h += '<div class="nmc-bar"><span style="flex:1;color:#7A6D64;font-size:13px">' + lista().length + ' combos</span><button class="nmc-b pri" data-c="k-nuevo">+ Combo nuevo</button></div><div class="nmc-list">';
    h += lista().map(function(c){
      return '<div class="nmc-it" data-c="k-ed" data-id="' + esc(c.id) + '" style="align-items:center;gap:12px">' + collage(c, 64) +
        '<div class="bd"><b>' + esc(c.nombre || "Sin nombre") + '</b><small>' + esc(c.bajada || "") + '</small><small>' + esc(String(c.items || "").split("|").map(function(x){ return x.split(":")[0]; }).join(" · ")) + '</small></div>' +
        '<div style="text-align:right;white-space:nowrap"><b>' + plata(c.precio) + '</b>' + (num(c.original) > num(c.precio) ? '<br><small style="text-decoration:line-through;color:#ABA097">' + plata(c.original) + '</small>' : "") + (c.desc ? '<br><span class="nmc-pill" style="background:#FCE4EE;color:#8E3C5E">' + esc(c.desc) + '</span>' : "") + '</div></div>';
    }).join("") + '</div>';
    return h;
  }
  function itemsTxt(c){
    var p = P();
    return (c.productos || []).map(function(x){ var q = Number(x.q) || 1, pr = p[x.id] || {}; var det = [x.m || pr.medida, pr.material].filter(Boolean).join(" · "); return (pr.nombre || x.id) + " x" + q + ":" + det.replace(/[|:]/g, " "); }).join("|");
  }
  function suma(c){ var p = P(); return (c.productos || []).reduce(function(a, x){ return a + precioItem(p[x.id], x) * (Number(x.q) || 1); }, 0); }
  function abrir(id){
    var c = id ? JSON.parse(JSON.stringify(K[id])) : { id: "", nombre: "", bajada: "", precio: "", original: "", desc: "", nota: "Todos incluyen kit eléctrico blanco o negro", productos: [], small: "" };
    ED = { c: c, nuevo: !id, q: "" };
    var sh = document.createElement("div"); sh.id = "nmcSh"; sh.onclick = cerrar; document.body.appendChild(sh);
    var d = document.createElement("div"); d.id = "nmcDr"; d.innerHTML = '<div id="nmcIn"></div>'; document.body.appendChild(d);
    d.addEventListener("click", onDr); d.addEventListener("input", onIn);
    pintarDr();
  }
  function cerrar(){ ED = null; ["nmcSh", "nmcDr"].forEach(function(i){ var e = document.getElementById(i); if (e) e.remove(); }); var b = document.querySelector('.nmc-chips [data-v="comb"].on'); if (b) b.click(); }
  function val(i){ var e = document.getElementById(i); return e ? e.value : ""; }
  function leerForm(){ if (!ED) return; var c = ED.c; c.nombre = val("nk-nom").trim(); c.bajada = val("nk-baj").trim(); c.precio = num(val("nk-pre")) || ""; c.original = num(val("nk-ori")) || ""; c.nota = val("nk-nota").trim(); c.small = (document.getElementById("nk-small") || {}).checked ? "SI" : ""; }
  function descTxt(c){ var o = num(c.original), p = num(c.precio); return o > p && p > 0 ? "-" + Math.round(100 * (o - p) / o) + "%" : ""; }
  function pintarDr(){
    var d = document.getElementById("nmcIn"); if (!d || !ED) return; var c = ED.c, p = P(), sel = {}; (c.productos || []).forEach(function(x){ sel[x.id] = Number(x.q) || 1; });
    var u = (c.productos || []).reduce(function(a, x){ return a + (Number(x.q) || 1); }, 0), sm = suma(c);
    var h = '<div class="dh"><b>' + esc(c.nombre || "Combo nuevo") + '</b><button class="nmc-x" data-c="cerrar">✕</button></div><div class="db">';
    h += '<div style="display:flex;gap:14px;align-items:center;margin:10px 0 4px">' + collage(c, 96) + '<div style="font-size:13px;color:#7A6D64;line-height:1.5">' + u + ' unidad' + (u !== 1 ? "es" : "") + ' · ' + (c.productos || []).length + ' modelo' + ((c.productos || []).length !== 1 ? "s" : "") + '<br>Suma de precios: <b style="color:#241C17">' + plata(sm) + '</b></div></div>';
    h += '<div class="sec">Cómo se ve</div><label class="fl">Nombre<input class="in" id="nk-nom" value="' + esc(c.nombre) + '" placeholder="Ej: COMBO LIVING"></label>' +
      '<label class="fl">Descripción corta<input class="in" id="nk-baj" value="' + esc(c.bajada) + '" placeholder="Ej: Ideal para armar un rincón con fibras naturales"></label>' +
      '<div class="g2" style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="fl">Precio del combo<input class="in" id="nk-pre" inputmode="numeric" value="' + esc(c.precio) + '" placeholder="Ej: 899000"></label>' +
      '<label class="fl">Precio sin descuento<input class="in" id="nk-ori" inputmode="numeric" value="' + esc(c.original || (sm || "")) + '"></label></div>' +
      '<div class="mut" id="nk-desc" style="margin:-2px 0 8px">' + (descTxt(c) ? "Se muestra con " + descTxt(c) + " de descuento" : "Si el precio del combo es menor, se muestra el % de descuento") + '</div>' +
      '<label class="fl">Nota<input class="in" id="nk-nota" value="' + esc(c.nota) + '"></label>' +
      '<label class="nmc-sw" style="margin-top:6px"><input type="checkbox" id="nk-small"' + (c.small === "SI" ? " checked" : "") + '> Tarjeta chica (combos de un solo modelo)</label>';
    h += '<div class="sec">Qué productos lleva</div><div class="mut" style="margin-bottom:8px">Tocá un producto para sumarlo. Con − y + cambiás cuántas unidades.</div>' +
      (function(){ var pp = P(), sl = (c.productos || []).filter(function(x){ return pp[x.id]; }); if (!sl.length) return ""; return '<div style="border:1px solid #EFE7E1;border-radius:12px;padding:6px 10px;margin-bottom:10px">' + sl.map(function(x){ var pr = pp[x.id], ms = medsDe(pr); return '<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #F5EFEA;font-size:13px"><span style="flex:1">' + esc(pr.nombre) + fotosElegir(pr, x) + '</span><span style="display:flex;align-items:center;gap:6px"><button data-c="k-menos" data-id="' + esc(x.id) + '" style="width:26px;height:26px;border-radius:50%;border:1px solid #E6DCD5;background:#fff;cursor:pointer">−</button><b style="min-width:22px;text-align:center">×' + (Number(x.q) || 1) + '</b><button data-c="k-mas" data-id="' + esc(x.id) + '" style="width:26px;height:26px;border-radius:50%;border:1px solid #E6DCD5;background:#fff;cursor:pointer">+</button></span>' + (ms.length > 1 ? '<select class="in" data-c="k-med" data-id="' + esc(x.id) + '" style="width:auto;max-width:55%;padding:5px 8px;font-size:12.5px"><option value="">Elegí la medida…</option>' + ms.map(function(r){ return '<option value="' + esc(r.m) + '"' + (x.m === r.m ? " selected" : "") + '>' + esc(r.m) + (r.p ? " · " + plata(r.p) : "") + '</option>'; }).join("") + '</select>' : '<span style="color:#8D827C;font-size:12px">' + esc((ms[0] && ms[0].m) || pr.medida || "") + '</span>') + '</div>'; }).join("") + '</div>'; })() +
      '<input class="in" id="nk-q" placeholder="Buscar producto…" value="' + esc(ED.q) + '" style="margin-bottom:8px">' +
      '<div class="nmc-fotos" style="grid-template-columns:repeat(auto-fill,minmax(96px,1fr))">' +
      prods().filter(function(x){ return !ED.q || x.nombre.toLowerCase().indexOf(ED.q.toLowerCase()) >= 0 || sel[x.id]; }).map(function(x){
        var q = sel[x.id] || 0;
        return '<div class="nmc-f" data-c="k-pick" data-id="' + esc(x.id) + '" style="cursor:pointer;background-image:url(\'' + esc(foto(x)) + '\');' + (q ? "border-color:#5A4334" : "opacity:.8") + '"><span class="t">' + (q ? "<b>" + q + "×</b> " : "") + esc(x.nombre.replace(/^(Colgante|Aplique|Velador) /, "")) + '</span>' +
          (q ? '<span style="position:absolute;bottom:4px;right:4px;display:flex;gap:3px"><button data-c="k-menos" data-id="' + esc(x.id) + '" style="width:22px;height:22px;border-radius:50%;border:0;background:#fff;font-weight:600;cursor:pointer">−</button><button data-c="k-mas" data-id="' + esc(x.id) + '" style="width:22px;height:22px;border-radius:50%;border:0;background:#fff;font-weight:600;cursor:pointer">+</button></span>' : "") + '</div>';
      }).join("") + '</div>';
    h += '</div><div class="df">' + (!ED.nuevo ? '<button class="nmc-b" data-c="k-borrar">Quitar combo</button>' : "") + '<span class="sp"></span><button class="nmc-b" data-c="cerrar">Cancelar</button><button class="nmc-b pri" data-c="k-ok">Guardar</button></div>';
    var sc = d.querySelector(".db") ? d.querySelector(".db").scrollTop : 0, foc = document.activeElement && document.activeElement.id; d.innerHTML = h; d.querySelector(".db").scrollTop = sc;
    if (foc === "nk-q"){ var qi = document.getElementById("nk-q"); qi.focus(); qi.setSelectionRange(qi.value.length, qi.value.length); }
    var dr = document.getElementById("nmcDr"); if (dr){ var f = dr.querySelectorAll(".nmc-f"); Array.prototype.forEach.call(f, function(e){ e.style.position = "relative"; }); }
    pintarPv();
  }
  function pintarPv(){
    var dr = document.getElementById("nmcDr"), c = ED && ED.c;
    if (dr && c){
      var pv = document.getElementById("nmcPv"); if (!pv){ pv = document.createElement("div"); pv.id = "nmcPv"; pv.className = "nvsp"; dr.appendChild(pv); }
      var it = String(itemsTxt(c) || "").split("|").filter(Boolean).map(function(x){ var a = x.split(":"); return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px;padding:3px 0;border-bottom:1px solid #F3EEE9"><span>' + esc(a[0]) + '</span><span style="color:#8D827C">' + esc(a[1] || "") + '</span></div>'; }).join("");
      pv.innerHTML = '<div class="pvh"><b>Así se ve en la web</b><span>se actualiza sola · todavía no está guardado</span></div><div class="nvsp-w"><div style="max-width:360px;margin:10px auto;border:1px solid #ECE4DC;border-radius:14px;overflow:hidden;background:#fff">' + collage(c, 360).replace('width:360px;height:360px;border-radius:10px', 'width:100%;aspect-ratio:1;border-radius:0') +
        '<div style="padding:14px 16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:17px;letter-spacing:.04em">' + esc(c.nombre || "COMBO") + '</b>' + (descTxt(c) ? '<span style="background:#3A2419;color:#fff;font-size:11px;border-radius:99px;padding:3px 9px">' + descTxt(c) + '</span>' : "") + '</div>' +
        '<div style="font-size:13px;color:#8D827C;margin:3px 0 8px">' + esc(c.bajada || "") + '</div>' + it +
        '<div style="margin-top:10px;font-size:18px;font-weight:600">' + (num(c.precio) ? plata(c.precio) : "$ —") + (num(c.original) > num(c.precio) && num(c.precio) ? ' <small style="text-decoration:line-through;color:#ABA097;font-weight:400;font-size:13px">' + plata(c.original) + '</small>' : "") + '</div>' +
        (c.nota ? '<div style="font-size:11.5px;color:#8D827C;margin-top:4px">' + esc(c.nota) + '</div>' : "") + '</div></div></div>';
    }
  }
  function onIn(e){
    if (!ED) return;
    if (e.target.id === "nk-q"){ ED.q = e.target.value; leerForm(); pintarDr(); return; }
    if (e.target.dataset && e.target.dataset.c === "k-med"){ var it = (ED.c.productos || []).find(function(x){ return x.id === e.target.dataset.id; }); if (it){ if (e.target.value) it.m = e.target.value; else delete it.m; } leerForm(); ajustarOriginal(); var o = document.getElementById("nk-ori"); if (o && ED.autoOri !== false) o.value = ED.c.original || ""; pintarDr(); return; }
    if (e.target.id === "nk-ori") ED.autoOri = false;
    leerForm(); pintarPv(); var m = document.getElementById("nk-desc"); if (m) m.textContent = descTxt(ED.c) ? "Se muestra con " + descTxt(ED.c) + " de descuento" : "Si el precio del combo es menor, se muestra el % de descuento";
  }
  function onDr(e){
    var el = e.target.closest("[data-c]"); if (!el || !ED) return; var c = el.dataset.c; leerForm();
    var ps = ED.c.productos = ED.c.productos || [], id = el.dataset.id, i = ps.findIndex(function(x){ return x.id === id; });
    if (c === "cerrar") return cerrar();
    if (c === "k-foto"){ e.stopPropagation(); if (i >= 0){ if (el.dataset.u === galDe(P()[id])[0]) delete ps[i].f; else ps[i].f = el.dataset.u; } pintarDr(); return; }
    if (c === "k-mas"){ e.stopPropagation(); if (i >= 0) ps[i].q = (Number(ps[i].q) || 1) + 1; ajustarOriginal(); pintarDr(); return; }
    if (c === "k-menos"){ e.stopPropagation(); if (i >= 0){ ps[i].q = (Number(ps[i].q) || 1) - 1; if (ps[i].q <= 0) ps.splice(i, 1); } ajustarOriginal(); pintarDr(); return; }
    if (c === "k-pick"){ if (i < 0) ps.push({ id: id, q: 1 }); ajustarOriginal(); pintarDr(); return; }
    if (c === "k-borrar"){
      if (el.dataset.ok !== "1"){ el.dataset.ok = "1"; el.textContent = "¿Seguro? Tocá de nuevo"; setTimeout(function(){ if (el.isConnected){ el.dataset.ok = ""; el.textContent = "Quitar combo"; } }, 5000); return; }
      guardar(ED.c, true).then(function(ok){ if (ok){ toast("Combo quitado de la web"); cerrar(); } }); return;
    }
    if (c === "k-ok"){
      var k = ED.c; if (!k.nombre){ toast("Ponele un nombre"); var n = document.getElementById("nk-nom"); if (n){ n.style.borderColor = "#C0392B"; n.focus(); } return; }
      if (!(k.productos || []).length){ toast("Elegí al menos un producto"); return; }
      if (!num(k.precio)){ toast("Poné el precio del combo"); var pr = document.getElementById("nk-pre"); if (pr){ pr.style.borderColor = "#C0392B"; pr.focus(); } return; }
      if (!k.id){ k.id = "combo-" + Date.now().toString(36); k.orden = lista().length + 1; k.creado = Date.now(); }
      k.items = itemsTxt(k); k.desc = descTxt(k); k.precio = String(num(k.precio)); k.original = num(k.original) ? String(num(k.original)) : "";
      el.disabled = true; el.textContent = "Guardando…";
      guardar(k).then(function(ok){ if (ok){ toast("Combo guardado ✓ Ya está en la web"); cerrar(); } else { el.disabled = false; el.textContent = "Guardar"; } });
    }
  }
  function ajustarOriginal(){ var o = document.getElementById("nk-ori"); if (!ED) return; var s = suma(ED.c); if (o && (!o.value || ED.autoOri !== false)){ ED.c.original = s || ""; ED.autoOri = true; } }
  function click(el, rep){
    var c = el.dataset.c;
    if (c === "k-nuevo") abrir(null);
    if (c === "k-ed") abrir(el.dataset.id);
  }
  window.__nvCombos = { html: html, click: click, leer: leer };
})();

/* ===== Mayoristas: las solapas (Productos/Secciones/Combos y Resumen/Pedidos/...) en la misma fila que Clientes / Web / Catálogo ===== */
(function(){
  if (window.__nvUnaFila) return; window.__nvUnaFila = 1;
  var st = document.createElement("style");
  st.textContent = '@media (min-width:900px){#nmcRoot,#nmwRoot{position:relative}#nmcRoot>.nmc-chips:first-child,#nmwRoot>.nmr-tabs:first-child{position:absolute;top:-50px;left:var(--nvSegW,420px);margin:0!important;height:36px;align-items:center;display:flex}#nmcRoot>.nmc-chips:first-child:before,#nmwRoot>.nmr-tabs:first-child:before{content:"";width:1px;height:22px;background:#E5DDD8;margin-right:6px}}';
  document.head.appendChild(st);
  function med(){ var s = document.getElementById("nmwSeg"); if (!s || !s.lastElementChild) return; var w = s.lastElementChild.getBoundingClientRect().right - s.getBoundingClientRect().left + 14; if (w > 20) document.documentElement.style.setProperty("--nvSegW", Math.round(w) + "px"); }
  setInterval(med, 800); setTimeout(med, 300);
})();

/* ===== Web mayorista → Pedidos: "Detalle (PDF)" con el mismo formato que los presupuestos, numerado desde 2698 ===== */
(function(){
  if (window.__nvPedPDF) return;
  function dia(ts){ var d = new Date(Number(ts) || Date.now()); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  window.__nvPedPDF = function(PED, id, guardar){
    var p = PED[id]; if (!p) return;
    var GEN = window.__nvPzPDF || window.__nvPzPDF2; if (!GEN){ alert("Recargá la página para usar esta función."); return; }
    if (!p.num){
      var max = 2697; Object.keys(PED).forEach(function(k){ var n = Number(PED[k].num) || 0; if (n > max) max = n; });
      p.num = max + 1; guardar("may_pedidos", p);
    }
    var doc = { num: p.num, titulo: "PEDIDO WEB", archivo: "pedido-web", tipo: "mayorista", fecha: dia(p.fecha),
      cliente: (function(){ var c0 = { nombre: p.nombre || "", tel: p.tel || "", email: p.mail || "", dir: p.dir || "", cuit: p.cuit || "" }; try { if (/•/.test(c0.email)){ var t8 = String(p.tel || "").replace(/\D/g, "").slice(-8), mc = t8.length === 8 && (window.__nv.S.mayclientes || []).find(function(x){ return String(x.tel || "").replace(/\D/g, "").slice(-8) === t8; }); c0.email = mc && mc.email ? mc.email : ""; } } catch(e){} return c0; })(),
      items: (p.items || []).map(function(it){ return { n: String(it.n || "") + (it.v && it.v !== "—" ? " · " + it.v : ""), p: Number(it.p) || 0, c: Number(it.q) || 0, d: 0 }; }),
      conds: { dg: 0, senia: Math.round((p.items || []).reduce(function(a, it){ return a + (Number(it.p) || 0) * (Number(it.q) || 0); }, 0) * 0.6), dt: 0, cuotas: 0, validez: "", notas: p.nota || "", entrega: "" } };
    GEN(doc);
  };
})();

/* ===== Web mayorista → "Mandar selección": elegís lámparas + motivo, se arma el link y el mensaje (editable) ===== */
(function(){
  if (window.__nvMaySel) return;
  var CSS = [
    ".nms2-g{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:14px;align-items:start}",
    ".nms2-c{background:#fff;border:1px solid #F1E6EA;border-radius:16px;padding:14px 16px}",
    ".nms2-c h3{font-size:15px;font-weight:600;margin:0 0 2px}.nms2-c p.s{font-size:12px;color:#8D827C;margin:0 0 10px}",
    ".nms2-q{width:100%;border:1px solid #EEE6E2;border-radius:10px;padding:8px 11px;font:inherit;font-size:13.5px;margin-bottom:10px;box-sizing:border-box}",
    ".nms2-f{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;max-height:520px;overflow:auto;padding:2px}",
    ".nms2-f div{aspect-ratio:4/5;border-radius:9px;background:#F3ECEA center/cover;position:relative;cursor:pointer;outline:2px solid transparent;outline-offset:1px}",
    ".nms2-f div.on{outline-color:#E79BB8}.nms2-f div.on:after{content:'✓';position:absolute;top:4px;right:4px;background:#E79BB8;color:#fff;border-radius:50%;width:18px;height:18px;font-size:11px;display:grid;place-items:center}",
    ".nms2-f span{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(transparent,rgba(0,0,0,.55));color:#fff;font-size:10.5px;padding:10px 6px 5px;border-radius:0 0 9px 9px}",
    ".nms2-ch{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.nms2-ch button{border:1px solid #EEE6E2;background:#fff;border-radius:99px;font:inherit;font-size:12.5px;padding:5px 11px;cursor:pointer}.nms2-ch button.on{background:#FCE4EE;border-color:#F2BCD0;color:#8E3C5E}",
    ".nms2-l{display:block;font-size:12px;color:#8D827C;margin:8px 0 4px}",
    ".nms2-in,.nms2-ta{width:100%;border:1px solid #EEE6E2;border-radius:10px;padding:8px 11px;font:inherit;font-size:13.5px;box-sizing:border-box;background:#fff}.nms2-ta{min-height:120px;resize:vertical;line-height:1.45}",
    ".nms2-link{font-size:12.5px;color:#8E3C5E;word-break:break-all;background:#FBF3F6;border-radius:8px;padding:7px 9px;margin-top:8px}",
    ".nms2-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.nms2-row a,.nms2-row button{border:1px solid #EEE6E2;background:#fff;border-radius:10px;padding:8px 12px;font:inherit;font-size:13px;cursor:pointer;color:#241C17;text-decoration:none}",
    ".nms2-row .wa{border-color:#BFDCC3;color:#2F6A3A;background:#F1F8F2}",
    ".nms2-row .pri{background:#3A2419;border-color:#3A2419;color:#fff}",
    ".nms2-ok{margin-top:10px;font-size:13px;color:#2F6A3A;background:#F1F8F2;border:1px solid #CFE6D2;border-radius:10px;padding:8px 11px}.nms2-est{margin-top:10px;font-size:13px;color:#8E3C5E;background:#FBF3F6;border-radius:10px;padding:10px 12px}.nms2-err{margin-top:10px;font-size:13px;color:#A33;background:#FDF1F1;border-radius:10px;padding:8px 11px}",
    ".nms2-pv{position:relative;margin-top:10px;background:#F6F1EC;border-radius:12px;min-height:80px;display:grid;place-items:center;overflow:hidden}.nms2-pv img{width:100%;display:block}.nms2-pv img:not([src]){display:none}.nms2-pvt{font-size:12.5px;color:#8D827C;padding:20px}",
    ".nms2-mini{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px}.nms2-mini i{width:30px;height:36px;border-radius:5px;background:#F3ECEA center/cover}",
    "@media (max-width:760px){.nms2-g{grid-template-columns:1fr}}"
  ].join("");
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  var MOT = [["nuevas", "Llegaron nuevas unidades"], ["vendido", "Lo más vendido del mes"], ["novedades", "Novedades"], ["libre", "Mensaje libre"]];
  var MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var E = { sel: [], mot: "nuevas", cli: "", msg: null, q: "" }, CAT = null, CARG = false;
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function foto(p){ if (!p) return ""; var g = (p.galeria || []).filter(function(x){ return x && x.t !== "vid"; })[0]; return g ? g.u : (p.foto ? "https://nervomayorista.com/" + p.foto + ".webp" : ""); }
  function clientes(){ try { return (window.__nv.S.mayclientes || []).filter(function(c){ return c && c.nombre; }).sort(function(a, b){ return String(a.nombre).localeCompare(String(b.nombre)); }); } catch(e){ return []; } }
  function waNum(t){ var d = String(t || "").replace(/\D/g, ""); if (!d) return ""; if (d.indexOf("54") === 0) d = d.slice(2); if (d.charAt(0) === "0") d = d.slice(1); if (d.charAt(0) !== "9") d = "9" + d; d = d.replace(/^9(\d{2,4})15/, "9$1"); return "54" + d; }
  function repintar(){ var b = document.querySelector('#nmwRoot .nmr-tabs [data-v="sel"].on'); if (b) b.click(); }
  function cargar(){
    if (CARG || !window.__sb) return; CARG = true;
    window.__sb.from("registros").select("id,data,borrado").eq("tabla", "may_cat").limit(5000).then(function(r){
      var c = {}; (r.data || []).forEach(function(x){ if (!x.borrado && x.data){ var o = x.data; o.id = x.id; c[x.id] = o; } }); CAT = c; repintar();
    }, function(){ CARG = false; });
  }
  function titulo(){ var m = E.mot; return m === "nuevas" ? "Llegaron nuevas unidades" : m === "vendido" ? "Lo más vendido de " + MESES[new Date().getMonth()] : m === "novedades" ? "Novedades" : "Elegidos para vos"; }
  function nombre1(){ var c = clientes().find(function(x){ return x.id === E.cli; }); return c ? String(c.nombre).trim().split(" ")[0] : ""; }
  function plantilla(){
    var n = nombre1(), h = "Hola" + (n ? " " + n : "") + "! Cómo estás? 🤎 ";
    if (E.mot === "nuevas") return h + "Te cuento que llegaron nuevas unidades de estos modelos. Te dejo el link para que los veas con precio y armes tu pedido:";
    if (E.mot === "vendido") return h + "Te comparto lo más vendido de " + MESES[new Date().getMonth()] + ", por si querés reponer. Están todos acá con precio:";
    if (E.mot === "novedades") return h + "Te muestro las novedades que sumamos al catálogo. Las ves acá con precio:";
    return h;
  }
  function mcode(){ return { nuevas: "n", vendido: "v", novedades: "d", libre: "l" }[E.mot] || "l"; }
  function tituloW(){ return E.tit != null && E.tit.trim() ? E.tit.trim().slice(0, 80) : titulo(); }
  function pubKey(){ return E.sel.join(".") + "|" + mcode() + "|" + tituloW(); }
  function pubOk(){ return !!(E.pub && E.pub.k === pubKey() && E.pub.listo); }
  function link(){ if (pubOk()) return E.pub.url; return "https://nervomayorista.com/?sel=" + E.sel.map(encodeURIComponent).join(".") + "&m=" + mcode() + (E.tit != null && E.tit.trim() ? "&t=" + encodeURIComponent(E.tit.trim().slice(0, 80)) : ""); }
  function pubHtml(wa, c){
    var pe = E.pub && E.pub.k === pubKey() ? E.pub : null;
    if (pubOk()) return '<div class="nms2-ok">✓ Link listo: se ve la cuadrícula al compartirlo</div><div class="nms2-link">' + esc(link()) + '</div>' +
      '<div class="nms2-row"><a class="wa" target="_blank" rel="noopener" href="https://wa.me/' + (wa || "") + '?text=' + encodeURIComponent(texto()) + '">' + (wa ? "Enviar por WhatsApp a " + esc(nombre1()) : "Abrir WhatsApp") + '</a><button data-nms="copiar">Copiar mensaje y link</button>' + (c && c.email ? '<a href="mailto:' + esc(c.email) + '?subject=' + encodeURIComponent(tituloW() + " · Nervo Design") + '&body=' + encodeURIComponent(texto()) + '">Mandar por mail</a>' : "") + '<a target="_blank" rel="noopener" href="' + esc(link()) + '">Ver cómo se ve</a><button data-nms="dlimg">Descargar imagen</button></div>';
    if (pe && !pe.err) return '<div class="nms2-est">⏳ ' + esc(pe.estado || "Armando…") + '</div>';
    return (pe && pe.err ? '<div class="nms2-err">' + esc(pe.err) + '</div>' : "") +
      '<div class="nms2-row"><button class="pri" data-nms="pub">Armar link con la cuadrícula</button><button data-nms="dlimg">Descargar imagen</button></div><p class="s" style="margin:6px 0 0;font-size:11.5px;color:#8D827C">Tarda más o menos 1 minuto. Después lo mandás por WhatsApp y en la vista previa se ve esta cuadrícula.</p>';
  }
  function publicar(btn){
    if (!COL.cv || COL.k !== E.sel.slice(0, 9).join(".")){ if (btn) btn.textContent = "Esperá, se está armando la imagen…"; return; }
    var k = pubKey(), sc = Math.min(1, 800 / COL.cv.width), cv = document.createElement("canvas");
    cv.width = Math.round(COL.cv.width * sc); cv.height = Math.round(COL.cv.height * sc); cv.getContext("2d").drawImage(COL.cv, 0, 0, cv.width, cv.height);
    var data = cv.toDataURL("image/jpeg", 0.82);
    E.pub = { k: k, estado: "Subiendo la imagen…" }; repintar();
    var fallo = function(m){ if (E.pub && E.pub.k === k){ E.pub = { k: k, err: m || "No se pudo armar el link. Probá de nuevo." }; repintar(); } };
    window.__sb.functions.invoke("selpub", { body: { ids: E.sel.slice(), m: mcode(), t: tituloW(), img: data, w: cv.width, h: cv.height } }).then(function(r){
      var dd = r && r.data; if (!r || r.error || !dd || !dd.url) return fallo(dd && dd.error);
      if (!E.pub || E.pub.k !== k) return;
      E.pub = { k: k, url: dd.url, img: dd.img, estado: "Publicando en la web… tarda más o menos 1 minuto" }; repintar();
      var n = 0; (function esperar(){ var im = new Image(); im.onload = function(){ if (E.pub && E.pub.k === k){ E.pub.listo = true; repintar(); } }; im.onerror = function(){ if (++n < 50) setTimeout(esperar, 6000); else if (E.pub && E.pub.k === k){ E.pub.listo = true; repintar(); } }; im.src = dd.img + "?v=" + Date.now(); })();
    }, function(){ fallo(); });
  }
  function texto(){ return (E.msg != null ? E.msg : plantilla()) + "\n" + link(); }
  window.__nvMaySel = function(){
    cargar();
    if (!CAT) return '<div class="nmr-vac">Cargando productos…</div>';
    var ps = Object.keys(CAT).map(function(k){ return CAT[k]; }).filter(function(p){ return p.nombre && p.activo !== "NO"; }).sort(function(a, b){ return (Number(a.orden) || 9999) - (Number(b.orden) || 9999); });
    var vis = ps.filter(function(p){ return !E.q || p.nombre.toLowerCase().indexOf(E.q.toLowerCase()) >= 0 || E.sel.indexOf(p.id) >= 0; });
    var cl = clientes(), c = cl.find(function(x){ return x.id === E.cli; }), wa = c ? waNum(c.tel) : "";
    var h = '<div class="nms2-g"><div class="nms2-c"><h3>1 · Elegí las lámparas</h3><p class="s">Tocá para sumar o sacar. Aparecen en ese orden arriba de todo en la web.</p>' +
      '<input class="nms2-q" data-nms="q" placeholder="Buscar producto…" value="' + esc(E.q) + '">' +
      '<div class="nms2-f">' + vis.map(function(p){ var i = E.sel.indexOf(p.id); return '<div data-nms="pick" data-id="' + esc(p.id) + '" class="' + (i >= 0 ? "on" : "") + '" style="background-image:url(\'' + esc(foto(p)) + '\')"><span>' + (i >= 0 ? (i + 1) + " · " : "") + esc(p.nombre.replace(/^(Colgante|Aplique|Velador) /, "")) + '</span></div>'; }).join("") + '</div></div>';
    h += '<div class="nms2-c"><h3>2 · Motivo y mensaje</h3><p class="s">El mensaje lo podés cambiar como quieras.</p>' +
      '<div class="nms2-ch">' + MOT.map(function(m){ return '<button data-nms="mot" data-v="' + m[0] + '" class="' + (E.mot === m[0] ? "on" : "") + '">' + m[1] + '</button>'; }).join("") + '</div>' +
      '<label class="nms2-l">Para (opcional)</label><select class="nms2-in" data-nms="cli"><option value="">Cualquier mayorista (sin nombre)</option>' + cl.map(function(x){ return '<option value="' + esc(x.id) + '"' + (x.id === E.cli ? " selected" : "") + '>' + esc(x.nombre) + (x.tel ? "" : " · sin celu") + '</option>'; }).join("") + '</select>' +
      '<label class="nms2-l">Título que ven al entrar a la web</label><input class="nms2-in" data-nms="tit" maxlength="80" value="' + esc(tituloW()) + '">' +
      '<label class="nms2-l">Mensaje</label><textarea class="nms2-ta" data-nms="msg">' + esc(E.msg != null ? E.msg : plantilla()) + '</textarea>' +
      (E.sel.length ? '<div class="nms2-pv"><img id="nms2Img" alt=""><div class="nms2-pvt" id="nms2Pvt">Armando la imagen…</div></div>' + pubHtml(wa, c) : '<div class="nmr-vac">Elegí al menos una lámpara para armar el link.</div>') +
      '</div></div>';
    setTimeout(armar, 0);
    return h;
  };
  var COL = { k: "", blob: null, url: "", cv: null };
  function cargarImg(u){ return new Promise(function(res){ if (!u) return res(null); var i = new Image(); i.crossOrigin = "anonymous"; i.onload = function(){ res(i); }; i.onerror = function(){ res(null); }; i.src = u + (u.indexOf("?") >= 0 ? "&" : "?") + "nvcx=1"; }); }
  function rr(x, a, b, w, h, r){ x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function grilla(n){ return n <= 1 ? [1, 1] : n === 2 ? [2, 1] : n === 3 ? [3, 1] : n === 4 ? [2, 2] : n <= 6 ? [3, 2] : [3, 3]; }
  function pvTxt(t){ var e = document.getElementById("nms2Pvt"); if (e){ e.textContent = t || ""; e.style.display = t ? "" : "none"; } }
  function armar(){
    var img = document.getElementById("nms2Img"); if (!img || !CAT) return;
    var ids = E.sel.slice(0, 9), k = ids.join(".");
    if (COL.k === k && COL.url){ img.src = COL.url; pvTxt(""); return; }
    var g = grilla(ids.length), C = g[0], Rw = g[1], W = 1080, gap = 10, cw = Math.floor((W - gap * (C + 1)) / C), ch = Math.round(cw * 5 / 4), H = ch * Rw + gap * (Rw + 1);
    Promise.all(ids.map(function(id){ return cargarImg(foto(CAT[id])); })).then(function(ims){
      if (E.sel.slice(0, 9).join(".") !== k) return;
      var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var x = cv.getContext("2d"); x.fillStyle = "#F6F1EC"; x.fillRect(0, 0, W, H);
      ims.forEach(function(im, i){
        var fila = Math.floor(i / C), enFila = Math.min(C, ims.length - fila * C), off = (C - enFila) * (cw + gap) / 2;
        var cx = gap + off + (i % C) * (cw + gap), cy = gap + fila * (ch + gap);
        x.save(); rr(x, cx, cy, cw, ch, 16); x.clip();
        if (im){ var s = Math.max(cw / im.width, ch / im.height), w = im.width * s, h = im.height * s; x.drawImage(im, cx + (cw - w) / 2, cy + (ch - h) / 2, w, h); } else { x.fillStyle = "#EDE4DE"; x.fillRect(cx, cy, cw, ch); }
        x.restore();
      });
      try {
        cv.toBlob(function(b){ if (!b){ pvTxt("No se pudo armar la imagen"); return; } if (COL.url) URL.revokeObjectURL(COL.url); COL = { k: k, blob: b, url: URL.createObjectURL(b), cv: cv }; var im2 = document.getElementById("nms2Img"); if (im2){ im2.src = COL.url; pvTxt(""); } }, "image/jpeg", 0.9);
      } catch(er){ pvTxt("No se pudo armar la imagen con estas fotos"); }
    });
  }
  function bajar(){ if (!COL.url) return; var a = document.createElement("a"); a.href = COL.url; a.download = "nervo-seleccion.jpg"; document.body.appendChild(a); a.click(); a.remove(); }
  document.addEventListener("click", function(e){
    var el = e.target.closest && e.target.closest("[data-nms]"); if (!el) return; var a = el.dataset.nms;
    if ((a === "share" || a === "copimg" || a === "dlimg") && !COL.blob){ el.textContent = "Esperá, se está armando…"; return; }
    if (a === "dlimg"){ bajar(); el.textContent = "Descargada ✓"; }
    if (a === "share"){
      var f = new File([COL.blob], "nervo-seleccion.jpg", { type: "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], text: texto() }).catch(function(){});
      else { bajar(); try { navigator.clipboard.writeText(texto()); } catch(x){} el.textContent = "Imagen descargada y mensaje copiado ✓"; }
    }
    if (a === "copimg"){
      try { COL.cv.toBlob(function(pb){ navigator.clipboard.write([new ClipboardItem({ "image/png": pb })]).then(function(){ el.textContent = "Imagen copiada ✓ pegala en el chat"; }, function(){ bajar(); el.textContent = "No se pudo copiar, la descargué"; }); }, "image/png"); } catch(x){ bajar(); el.textContent = "No se pudo copiar, la descargué"; }
    }
    if (a === "pick"){ var id = el.dataset.id, i = E.sel.indexOf(id); if (i >= 0) E.sel.splice(i, 1); else E.sel.push(id); repintar(); }
    if (a === "mot"){ E.mot = el.dataset.v; E.msg = null; repintar(); }
    if (a === "pub"){ publicar(el); }
    if (a === "copiar"){ var t = texto(); try { navigator.clipboard.writeText(t).then(function(){ el.textContent = "Copiado ✓"; }, function(){ el.textContent = "No se pudo copiar"; }); } catch(x){ el.textContent = "No se pudo copiar"; } }
  });
  document.addEventListener("change", function(e){ var el = e.target; if (el.dataset && el.dataset.nms === "tit"){ repintar(); return; } if (!el.dataset || el.dataset.nms !== "cli") return; E.cli = el.value; E.msg = null; repintar(); });
  document.addEventListener("input", function(e){
    var el = e.target; if (!el.dataset) return;
    if (el.dataset.nms === "tit"){ E.tit = el.value; return; }
    if (el.dataset.nms === "msg"){ E.msg = el.value; var lk = document.querySelector(".nms2-row a.wa"); if (lk){ var c = clientes().find(function(x){ return x.id === E.cli; }), wa = c ? waNum(c.tel) : ""; lk.href = "https://wa.me/" + (wa || "") + "?text=" + encodeURIComponent(texto()); } }
    if (el.dataset.nms === "q"){ E.q = el.value; clearTimeout(window.__nmsT); window.__nmsT = setTimeout(function(){ repintar(); setTimeout(function(){ var q = document.querySelector('[data-nms="q"]'); if (q){ q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 30); }, 250); }
  });
})();

/* ===== PDF con formato de presupuesto, disponible siempre (para Pedidos web) ===== */
(function(){
  var S = { get config(){ try { return (window.__nv && window.__nv.S && window.__nv.S.config) || []; } catch(e){ return []; } } };
  function toast(m){ try { if (window.toast) return window.toast(m); } catch(e){} alert(m); }
  const todayStr = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
  const fmtAR = n => (n===""||n==null||isNaN(Number(n))) ? "" : Number(n).toLocaleString("es-AR",{minimumFractionDigits:(Math.round(Number(n)*100)%100)?2:0,maximumFractionDigits:2});
  function pzEmp(){ const r=(S.config||[]).find(x=>x.id==="empresa"); return (r&&r.datos)||{}; }
  const pzR = n => Math.round(Number(n)||0);
  const pzM = n => "$ "+(pzR(n).toLocaleString("es-AR"));
  function pzCalc(p){
    const sub=p.items.reduce((a,it)=>a+(Number(it.p)||0)*(Number(it.c)||0)*(1-(Number(it.d)||0)/100),0);
    const dg=Number(p.conds.dg)||0, dm=sub*dg/100, total=sub-dm;
    const senia=Number(p.conds.senia)||0, dt=Number(p.conds.dt)||0, transf=total*(1-dt/100), cu=Number(p.conds.cuotas)||0;
    return {sub, dg, dm, total, senia, saldo:Math.max(0,total-senia), dt, transf, cu, unid:p.items.reduce((a,it)=>a+(Number(it.c)||0),0)};
  }
  const pzSubIt = it => (Number(it.p)||0)*(Number(it.c)||0)*(1-(Number(it.d)||0)/100);
  const PZ_LOGO="M432 411C439 410 447 409 450 408C460 406 491 390 491 387C491 385 490 386 485 389C466 400 438 404 415 401C368 393 329 357 315 308C307 280 306 269 305 199C304 140 304 129 300 112C290 57 254 18 208 12C166 7 129 24 105 59C98 69 98 69 98 48C97 24 95 11 92 13C88 15 54 30 53 30C52 30 48 31 43 33C35 35 22 38 15 38C11 38 9 40 10 42C11 42 14 43 17 43C37 45 46 58 49 86C50 98 50 274 49 298C47 327 41 339 27 342C24 342 23 343 23 344C24 346 34 347 65 347C78 347 89 348 89 348C90 348 93 348 96 348C99 347 106 347 110 346C115 346 120 346 121 345C123 345 122 342 118 341C108 339 102 331 99 316C98 307 97 115 99 101C101 85 108 64 113 59C116 56 117 54 116 54C115 54 124 45 132 39C138 34 143 31 148 30C152 29 158 27 161 26C166 25 187 26 193 28C202 31 212 37 216 41C219 43 221 45 223 46C230 52 239 68 245 86C253 109 254 121 255 190C256 220 256 247 256 248C257 250 257 255 258 260C261 286 269 310 281 332C289 347 290 348 292 351C294 352 297 356 299 359C316 382 358 407 385 410C387 410 390 410 391 410C392 411 395 411 398 412C402 412 405 412 405 412C405 413 424 412 432 411ZM469 300C489 290 489 261 469 251C448 241 425 266 436 288C443 300 457 306 469 300Z";
  function pzLib(){ return window.jspdf ? Promise.resolve() : new Promise((res,rej)=>{ const s=document.createElement("script"); s.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"; s.onload=res; s.onerror=rej; document.head.append(s); }); }
  let PZ_FONTS=null;
  async function pzFonts(){
    if(PZ_FONTS) return PZ_FONTS;
    const b64=buf=>{ let s=""; const u=new Uint8Array(buf); for(let i=0;i<u.length;i+=8192) s+=String.fromCharCode.apply(null,u.subarray(i,i+8192)); return btoa(s); };
    try{ const out={}; for(const w of [300,400,600]){ const r=await fetch("https://cdn.jsdelivr.net/fontsource/fonts/outfit@latest/latin-"+w+"-normal.ttf"); if(!r.ok) throw 0; out[w]=b64(await r.arrayBuffer()); } PZ_FONTS=out; }
    catch(e){ PZ_FONTS={}; }
    return PZ_FONTS;
  }
  function pzLogoPNG(bg,fg){ const c=document.createElement("canvas"); c.width=501; c.height=425; const x=c.getContext("2d"); x.fillStyle=bg||"#F3ECE3"; x.fillRect(0,0,501,425); x.fillStyle=fg||"#684F3A"; x.fill(new Path2D(PZ_LOGO)); return c.toDataURL("image/jpeg",0.92); }
  async function pzPDF(p){
    if(!p.items.length){ toast("Agregá al menos un producto."); return; }
    try{ await pzLib(); }catch(e){ toast("No pude cargar el generador de PDF. Revisá la conexión."); return; }
    const FN=await pzFonts();
    const {jsPDF}=window.jspdf; const doc=new jsPDF({unit:"mm",format:"a4"});
    const hasO=!!FN[400]; if(hasO){ [[300,"light"],[400,"normal"],[600,"bold"]].forEach(([w,st])=>{ doc.addFileToVFS("Outfit-"+w+".ttf",FN[w]); doc.addFont("Outfit-"+w+".ttf","Outfit",st); }); }
    const E=Object.assign({nombre:"Nervo Design"},pzEmp(),p.titulo==="PEDIDO WEB"?{web:"nervomayorista.com"}:{}), t=pzCalc(p), W=210, H=297, M=16, RX=W-M;
    const INK=[67,54,48], MUT=[148,133,122], LINE=[234,224,212], SIDE=[243,236,227], BTN=[168,132,104], BG=[252,250,246], WHITE=[255,255,255], LOGO=[104,79,58], ARENA=[229,217,201];
    const tc=c=>doc.setTextColor(...c), fc=c=>doc.setFillColor(...c), dc=c=>doc.setDrawColor(...c);
    const f=(s,w)=>{ if(hasO) doc.setFont("Outfit", w==="b"?"bold":w==="l"?"light":"normal"); else doc.setFont("helvetica", w==="b"?"bold":"normal"); doc.setFontSize(s); };
    const tr=(txt,x,y,cs)=>{ const w=doc.getTextWidth(txt)+(cs||0)*Math.max(0,txt.length-1); doc.text(txt,x-w,y,cs?{charSpace:cs}:undefined); };
    const num=p.num?String(p.num):"(borrador)", fecha=(p.fecha||todayStr()).split("-").reverse().join("/");
    
    fc(SIDE); doc.rect(0,0,W,44,"F");
    try{ doc.addImage(window.__nvPzNervoPNG(),"JPEG",M,10.5,44,9.84); }catch(e){}
    f(6.8); tc(MUT); doc.text(String(E.nombre||"Nervo Design").toUpperCase()+"  ·  ILUMINACIÓN & DECO",M,26.5,{charSpace:1.1});
    f(7.8); tc(MUT); let hy=32.5; [[E.tel,E.email].filter(Boolean).join("   ·   "), [E.web,E.dir,E.cuit?"CUIT "+E.cuit:""].filter(Boolean).join("   ·   ")].filter(Boolean).forEach(l=>{ doc.text(l,M,hy); hy+=4.2; });
    f(7.5,"b"); tc(BTN); tr(p.titulo||"PRESUPUESTO",RX,16,1.2);
    f(21,"b"); tc(INK); tr("N° "+num,RX,25.5);
    f(8); tc(MUT); tr("Fecha "+fecha,RX,31.5); if(p.conds.validez) tr("Válido por "+p.conds.validez,RX,35.7);
    let y=54;
    
    const bw=(W-2*M-6)/2;
    const box=(x,title,lines)=>{ dc(LINE); doc.setLineWidth(0.3); fc(WHITE); const h=Math.max(10+lines.length*4.8,26); doc.roundedRect(x,y,bw,h,2,2,"FD");
      f(7,"b"); tc(BTN); doc.text(title,x+5,y+6.5,{charSpace:0.9}); let ly=y+12.5; lines.forEach((l,i)=>{ f(i===0?10:8.5,i===0?"b":null); tc(i===0?INK:MUT); doc.text(doc.splitTextToSize(l,bw-10)[0],x+5,ly); ly+=4.8; }); return h; };
    const c=p.cliente||{};
    const h1=box(M,"CLIENTE",[c.nombre||"—", c.tel, c.email, c.dir, c.cuit?"CUIT/DNI "+c.cuit:""].filter(Boolean));
    const h2=box(M+bw+6,"DETALLE",[(p.titulo==="PEDIDO WEB"?"Pedido web N° "+num:"Cliente "+(p.tipo==="minorista"?"minorista":"mayorista")), "Fecha: "+fecha, p.conds.validez?"Validez: "+p.conds.validez:"", (p.cliente||{}).envio?"Envío: "+p.cliente.envio:"", p.conds.entrega?"Entrega: "+p.conds.entrega:"", t.unid+" unidades"].filter(Boolean));
    y+=Math.max(h1,h2)+9;
    
    const X={n:M+4, pr:M+118, c:M+132, d:M+150, s:RX-3};
    const head=()=>{ fc(ARENA); doc.roundedRect(M,y,W-2*M,8,1.5,1.5,"F"); f(7,"b"); tc(INK);
      doc.text("PRODUCTO",X.n,y+5.3,{charSpace:0.5}); tr("PRECIO UNIT.",X.pr,y+5.3,0.5); tr("CANT.",X.c,y+5.3,0.5); tr("DESC.",X.d,y+5.3,0.5); tr("SUBTOTAL",X.s,y+5.3,0.5); y+=10; };
    head();
    p.items.forEach((it,i)=>{ f(9); const lines=doc.splitTextToSize(String(it.n||""),X.pr-X.n-24); const h=Math.max(8,4+lines.length*4.3);
      if(y+h>H-28){ doc.addPage(); y=M; head(); }
      if(i%2===0){ fc(BG); doc.rect(M,y-1,W-2*M,h,"F"); }
      tc(INK); f(9); doc.text(lines,X.n,y+4); f(9); tc(MUT);
      tr(pzM(it.p),X.pr,y+4); tr(String(it.c),X.c,y+4); tr(Number(it.d)?fmtAR(it.d)+"%":"—",X.d,y+4);
      f(9,"b"); tc(INK); tr(pzM(pzSubIt(it)),X.s,y+4); y+=h; });
    dc(LINE); doc.line(M,y+1,RX,y+1); y+=8;
    
    if(y+50>H-24){ doc.addPage(); y=M; }
    const tx=RX-80; let ty=y;
    const lin=(a,b,col)=>{ f(9); tc(MUT); doc.text(a,tx,ty); tc(col||INK); tr(b,RX-2,ty); ty+=6; };
    lin("Subtotal",pzM(t.sub)); if(t.dg) lin("Descuento "+fmtAR(t.dg)+"%","- "+pzM(t.dm));
    ty+=4;
    const band=(a,b,col)=>{ fc(col); doc.roundedRect(tx-4,ty-5,84,9.5,1.8,1.8,"F"); f(10,"b"); tc(col===INK?WHITE:INK); doc.text(a,tx,ty+1,{charSpace:0.4}); tr(b,RX-2,ty+1); ty+=13; };
    if(p.tipo==="mayorista"){ band("TOTAL",pzM(t.total),INK); if(t.senia){ lin(p.titulo==="PEDIDO WEB"?"Seña 60%":"Seña",pzM(t.senia)); ty+=3; band(p.titulo==="PEDIDO WEB"?"SALDO 40% · ANTES DEL ENVÍO":"SALDO A PAGAR",pzM(t.saldo),ARENA); } }
    else { band("LISTA / TARJETA",pzM(t.total),INK); band("TRANSFERENCIA -"+fmtAR(t.dt)+"%",pzM(t.transf),ARENA);
      if(t.cu){ f(8.5); tc(MUT); [3,6,9].filter(n=>n<=t.cu).forEach(n=>{ doc.text(n+" cuotas sin interés de "+pzM(t.total/n),tx,ty); ty+=4.8; }); ty+=1.2; } }
    y=ty+4;
    
    if(p.conds.notas){ const ls=doc.splitTextToSize(p.conds.notas,W-2*M); if(y+10+ls.length*4.3>H-24){ doc.addPage(); y=M; }
      dc(LINE); doc.line(M,y,RX,y); y+=7; f(7,"b"); tc(BTN); doc.text("CONDICIONES Y NOTAS",M,y,{charSpace:0.9}); y+=5.5; f(8.8); tc(MUT); ls.forEach(l=>{ doc.text(l,M,y); y+=4.4; }); y+=4; }
    
    const pay=[]; if(E.alias) pay.push(["Alias",E.alias]); if(E.cbu) pay.push(["CBU / CVU",E.cbu]); if(E.titular) pay.push(["Titular",E.titular]);
    const extra=[]; if(p.tipo==="minorista"){ if(t.dt) extra.push("Transferencia: "+fmtAR(t.dt)+"% de descuento"); if(t.cu) extra.push("Tarjeta: hasta "+t.cu+" cuotas sin interés"); } else if(t.senia) extra.push("Seña: "+pzM(t.senia)+"  ·  Saldo: "+pzM(t.saldo));
    if(pay.length||extra.length){
      const bh=14+Math.max(pay.length,extra.length,1)*5.2; let by=H-18-bh;
      if(by<y){ doc.addPage(); by=H-18-bh; }
      fc(SIDE); doc.roundedRect(M,by,W-2*M,bh,2.5,2.5,"F");
      f(7,"b"); tc(BTN); doc.text("FORMAS DE PAGO",M+6,by+8,{charSpace:0.9});
      let py=by+14.5; pay.forEach(([k,v])=>{ f(8.5); tc(MUT); doc.text(k,M+6,py); f(9.5,"b"); tc(INK); doc.text(String(v),M+32,py); py+=5.2; });
      let ey=by+14.5; extra.forEach(l=>{ f(8.8); tc(INK); doc.text(l,pay.length?M+108:M+6,ey); ey+=5.2; });
    }
    
    const pages=doc.getNumberOfPages();
    for(let i=1;i<=pages;i++){ doc.setPage(i); dc(LINE); doc.setLineWidth(0.3); doc.line(M,H-12,RX,H-12); f(7.3); tc(MUT);
      doc.text([E.nombre,E.tel,E.email,E.web].filter(Boolean).join("  ·  "),M,H-7.5); tr("Página "+i+" de "+pages,RX,H-7.5); }
    const fn=(p.archivo||"presupuesto")+"-"+(p.num||"borrador")+"-"+(String(c.nombre||"cliente").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/gi,"-").toLowerCase())+".pdf";
    try{ doc.save(fn); }catch(e){ window.open(doc.output("bloburl"),"_blank"); }
  }
  window.__nvPzPDF2 = function(p){ return pzPDF(p); };
})();

/* ===== Web mayorista → Pedidos: editar un pedido (cantidades, precios, sacar o sumar productos) sin rehacerlo ===== */
(function(){
  if (window.__nvPedEd) return;
  var st = document.createElement("style");
  st.textContent = "#npeSh{position:fixed;inset:0;background:rgba(40,30,24,.35);z-index:9990}" +
    "#npeDr{position:fixed;top:0;right:0;bottom:0;width:min(560px,100%);background:#fff;z-index:9991;display:flex;flex-direction:column;font-family:Outfit,system-ui,sans-serif;color:#2B201C;box-shadow:-10px 0 30px rgba(0,0,0,.12)}" +
    "#npeDr .hd{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid #F0E8E3}#npeDr .hd b{font-size:17px}#npeDr .hd button{border:0;background:none;font-size:20px;cursor:pointer;color:#8D827C}" +
    "#npeDr .bd{flex:1;overflow:auto;padding:12px 18px}#npeDr .ft{display:flex;gap:8px;align-items:center;padding:12px 18px;border-top:1px solid #F0E8E3}" +
    "#npeDr .it{display:grid;grid-template-columns:1fr auto;gap:6px 10px;padding:10px 0;border-bottom:1px solid #F5EFEA}" +
    "#npeDr input,#npeDr select{border:1px solid #EAE1DB;border-radius:9px;padding:7px 9px;font:inherit;font-size:13.5px;background:#fff;color:#2B201C;box-sizing:border-box;width:100%}" +
    "#npeDr .q{display:flex;align-items:center;gap:6px}#npeDr .q button{width:30px;height:30px;border-radius:50%;border:1px solid #E6DCD5;background:#fff;cursor:pointer;font-size:15px}#npeDr .q b{min-width:26px;text-align:center}" +
    "#npeDr .row{display:flex;gap:8px;align-items:center}#npeDr .mut{font-size:12px;color:#8D827C}#npeDr .sec{font-size:11px;letter-spacing:.12em;color:#A88468;font-weight:600;margin:16px 0 6px}" +
    "#npeDr .del{border:0;background:none;color:#A33;cursor:pointer;font-size:12.5px}#npeDr .res{border:1px solid #F0E8E3;border-radius:10px;margin-top:6px}#npeDr .res>div{display:flex;gap:8px;align-items:center;padding:7px 9px;border-bottom:1px solid #F5EFEA;font-size:13px}" +
    "#npeDr .res i{width:34px;height:40px;border-radius:6px;background:#F3ECEA center/cover;flex:none}#npeDr .b{border:1px solid #E6DCD5;background:#fff;border-radius:10px;padding:9px 14px;font:inherit;font-size:13.5px;cursor:pointer}#npeDr .b.pri{background:#3A2419;color:#fff;border-color:#3A2419}" +
    "#npeDr .tot{margin-left:auto;font-size:16px;font-weight:600}";
  document.head.appendChild(st);
  var ED = null, CAT = null;
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function num(v){ var n = Number(String(v == null ? "" : v).replace(/[^\d.-]/g, "")); return isFinite(n) ? n : 0; }
  function plata(n){ return "$ " + Math.round(num(n)).toLocaleString("es-AR"); }
  function foto(p){ if (!p) return ""; var g = (p.galeria || []).filter(function(x){ return x && x.t !== "vid"; })[0]; return g ? g.u : (p.foto ? "https://nervomayorista.com/" + p.foto + ".webp" : ""); }
  function meds(p){ var ms = p && p.medidas_precio, out = []; if (Array.isArray(ms)) ms.forEach(function(m){ if (m && (m.m || m.medida)) out.push({ m: String(m.m || m.medida), p: num(m.p || m.precio) }); }); else String(ms || "").split("|").forEach(function(s){ var i = s.lastIndexOf(":"); var m = (i > 0 ? s.slice(0, i) : s).trim(); if (m) out.push({ m: m, p: i > 0 ? num(s.slice(i + 1)) : 0 }); }); return out; }
  function vars(p){ var v = p && p.variantes; if (Array.isArray(v)) return v.filter(Boolean); return String(v || "").split(/[|,]/).map(function(x){ return x.trim(); }).filter(Boolean); }
  function cargarCat(){ if (CAT || !window.__sb) return Promise.resolve(); return window.__sb.from("registros").select("id,data,borrado").eq("tabla", "may_cat").limit(5000).then(function(r){ CAT = {}; (r.data || []).forEach(function(x){ if (!x.borrado && x.data && x.data.nombre){ var o = x.data; o.id = x.id; CAT[x.id] = o; } }); }); }
  function total(){ return ED.items.reduce(function(a, it){ return a + num(it.p) * (num(it.q) || 0); }, 0); }
  function cerrar(){ ["npeSh", "npeDr"].forEach(function(i){ var e = document.getElementById(i); if (e) e.remove(); }); ED = null; }
  function pintar(){
    var d = document.getElementById("npeDr"); if (!d || !ED) return;
    var sc = (d.querySelector(".bd") || {}).scrollTop || 0;
    var h = '<div class="hd"><b>Editar pedido' + (ED.p.num ? " N° " + esc(ED.p.num) : "") + ' · ' + esc(ED.p.nombre || "") + '</b><button data-e="x">✕</button></div><div class="bd">';
    h += '<div class="mut">Cambiá cantidades o precios, sacá o sumá productos. El pedido original queda guardado por las dudas.</div>';
    h += ED.items.map(function(it, i){
      return '<div class="it"><div><input data-f="n" data-i="' + i + '" value="' + esc(it.n) + '"><div class="row" style="margin-top:6px"><input data-f="v" data-i="' + i + '" placeholder="Medida / color" value="' + esc(it.v && it.v !== "—" ? it.v : "") + '"><input data-f="p" data-i="' + i + '" inputmode="numeric" style="max-width:120px" value="' + esc(it.p ? Math.round(num(it.p)) : "") + '" placeholder="Precio"></div></div>' +
        '<div style="text-align:right"><div class="q"><button data-e="menos" data-i="' + i + '">−</button><b>' + (num(it.q) || 0) + '</b><button data-e="mas" data-i="' + i + '">+</button></div><div class="mut" style="margin-top:6px" data-sub="' + i + '">' + plata(num(it.p) * (num(it.q) || 0)) + '</div><button class="del" data-e="del" data-i="' + i + '">Sacar</button></div></div>';
    }).join("") || '<div class="mut" style="padding:14px 0">No quedó ningún producto.</div>';
    h += '<div class="sec">SUMAR UN PRODUCTO</div><input data-f="q" placeholder="Buscar producto del catálogo…" value="' + esc(ED.q) + '">';
    if (ED.q && CAT){
      var q = ED.q.toLowerCase(), rs = Object.keys(CAT).map(function(k){ return CAT[k]; }).filter(function(p){ return p.activo !== "NO" && String(p.nombre).toLowerCase().indexOf(q) >= 0; }).slice(0, 8);
      h += '<div class="res">' + (rs.map(function(p){ var ms = meds(p), vs = vars(p);
        return '<div><i style="background-image:url(\'' + esc(foto(p)) + '\')"></i><span style="flex:1">' + esc(p.nombre) + '</span>' +
          (ms.length > 1 ? '<select data-ms="' + esc(p.id) + '" style="width:auto;max-width:130px">' + ms.map(function(m){ return '<option value="' + esc(m.m) + '">' + esc(m.m) + (m.p ? " · " + plata(m.p) : "") + '</option>'; }).join("") + '</select>' : "") +
          (vs.length > 1 ? '<select data-vs="' + esc(p.id) + '" style="width:auto;max-width:130px">' + vs.map(function(v){ return '<option>' + esc(v) + '</option>'; }).join("") + '</select>' : "") +
          '<button class="b" data-e="add" data-id="' + esc(p.id) + '" style="padding:6px 10px">+ Sumar</button></div>'; }).join("") || '<div class="mut">No encontré ese producto.</div>') + '</div>';
    }
    h += '</div><div class="ft"><button class="b" data-e="x">Cancelar</button><span class="tot" id="npeTot">Total ' + plata(total()) + '</span><button class="b" data-e="ok">Guardar</button><button class="b pri" data-e="okpdf">Guardar y generar PDF</button></div>';
    d.innerHTML = h; var bd = d.querySelector(".bd"); if (bd) bd.scrollTop = sc;
  }
  window.__nvPedEd = function(PED, id, guardar, repintar){
    var p = PED[id]; if (!p) return;
    cerrar(); ED = { p: p, id: id, PED: PED, items: JSON.parse(JSON.stringify(p.items || [])), q: "", guardar: guardar, repintar: repintar };
    var sh = document.createElement("div"); sh.id = "npeSh"; sh.onclick = cerrar; document.body.appendChild(sh);
    var d = document.createElement("div"); d.id = "npeDr"; document.body.appendChild(d);
    d.addEventListener("click", function(e){
      var el = e.target.closest("[data-e]"); if (!el || !ED) return; var a = el.dataset.e, i = Number(el.dataset.i);
      if (a === "x") return cerrar();
      if (a === "mas"){ ED.items[i].q = (num(ED.items[i].q) || 0) + 1; pintar(); }
      if (a === "menos"){ ED.items[i].q = Math.max(1, (num(ED.items[i].q) || 1) - 1); pintar(); }
      if (a === "del"){ ED.items.splice(i, 1); pintar(); }
      if (a === "add"){
        var pr = CAT && CAT[el.dataset.id]; if (!pr) return; var ms = meds(pr), vs = vars(pr);
        var sm = d.querySelector('[data-ms="' + el.dataset.id + '"]'), sv = d.querySelector('[data-vs="' + el.dataset.id + '"]');
        var m = sm ? ms.find(function(x){ return x.m === sm.value; }) : ms[0];
        var v = [m && m.m, sv ? sv.value : (vs[0] || "")].filter(Boolean).join(" · ");
        ED.items.push({ n: pr.nombre, v: v || "—", q: 1, p: (m && m.p) || num(pr.precio) }); ED.q = ""; pintar();
      }
      if (a === "ok" || a === "okpdf"){
        var P = ED.p, items = ED.items.filter(function(it){ return (num(it.q) || 0) > 0 && String(it.n || "").trim(); });
        if (!P.itemsOrig){ P.itemsOrig = JSON.parse(JSON.stringify(P.items || [])); P.totalOrig = P.total; }
        P.items = items.map(function(it){ return { n: String(it.n).trim(), v: String(it.v || "").trim() || "—", q: num(it.q), p: num(it.p) }; });
        P.total = P.items.reduce(function(a, it){ return a + it.p * it.q; }, 0); P.editado = Date.now();
        var g = ED.guardar, rp = ED.repintar, PD = ED.PED, pid = ED.id; el.disabled = true; el.textContent = "Guardando…";
        Promise.resolve(g("may_pedidos", P)).then(function(){ cerrar(); if (rp) rp(); if (a === "okpdf" && window.__nvPedPDF) window.__nvPedPDF(PD, pid, g); });
      }
    });
    d.addEventListener("input", function(e){
      var el = e.target, f = el.dataset && el.dataset.f; if (!f || !ED) return;
      if (f === "q"){ ED.q = el.value; cargarCat().then(function(){ clearTimeout(window.__npeT); window.__npeT = setTimeout(function(){ pintar(); var qi = document.querySelector('#npeDr [data-f="q"]'); if (qi){ qi.focus(); qi.setSelectionRange(qi.value.length, qi.value.length); } }, 200); }); return; }
      var i = Number(el.dataset.i); if (!ED.items[i]) return;
      ED.items[i][f] = f === "p" ? num(el.value) : el.value;
      if (f === "p"){ var s = document.querySelector('#npeDr [data-sub="' + i + '"]'); if (s) s.textContent = plata(num(ED.items[i].p) * (num(ED.items[i].q) || 0)); var t = document.getElementById("npeTot"); if (t) t.textContent = "Total " + plata(total()); }
    });
    cargarCat(); pintar();
  };
})();

/* ===== Ventas: tocar la nota 📝 abre el pedido completo con la nota lista para leer entera y editar ===== */
(function(){
  if (window.__nvObsEd) return; window.__nvObsEd = 1;
  var CSS = ".nvobs-p{cursor:pointer;transition:background .15s}.nvobs-p:hover{background:#FCE9D2}";
  function focoObs(sr, n){
    var ta = null;
    Array.prototype.some.call(sr.querySelectorAll(".ov .panel label.fld"), function(w){
      var s = w.querySelector("span"); if (!s || !/^OBSERVACIONES/i.test((s.textContent || "").trim())) return false;
      ta = w.querySelector("textarea"); return !!ta;
    });
    if (!ta){ if ((n || 0) < 10) setTimeout(function(){ focoObs(sr, (n || 0) + 1); }, 80); return; }
    var lin = String(ta.value || "").split("\n").length;
    ta.rows = Math.max(ta.rows || 3, Math.min(14, lin + 2));
    try { ta.scrollIntoView({ block: "center" }); } catch(e){}
    try { ta.focus({ preventScroll: true }); ta.setSelectionRange(0, 0); ta.scrollTop = 0; } catch(e){}
  }
  function enganchar(sr){
    if (sr.__nvObsEd) return; sr.__nvObsEd = 1;
    var st = document.createElement("style"); st.textContent = CSS; sr.appendChild(st);
    sr.addEventListener("click", function(e){
      var b = e.target && e.target.closest && e.target.closest(".nvobs-p"); if (!b) return;
      var tr = b.closest("tr[data-id]");
      if (tr){
        var rn = tr.querySelector("td.rn"); if (!rn) return;
        e.stopPropagation(); e.preventDefault(); rn.click();
      }
      setTimeout(function(){ focoObs(sr, 0); }, 60);
    }, true);
    sr.addEventListener("mouseover", function(e){
      var b = e.target && e.target.closest && e.target.closest(".nvobs-p"); if (b && !b.__nvT){ b.__nvT = 1; b.title = "Tocá para ver la nota entera y editarla"; }
    }, true);
  }
  function todo(){ document.querySelectorAll(".bz-host").forEach(function(h){ if (h.shadowRoot) try { enganchar(h.shadowRoot); } catch(e){} }); }
  function ini(){ try { new MutationObserver(todo).observe(document.body, { childList: true, subtree: true }); todo(); } catch(e){} }
  if (document.body) ini(); else document.addEventListener("DOMContentLoaded", ini);
})();

/* ===== Ventas: pedidos de Córdoba Capital → cartel "No embalar" (CP 5000-5029 y la ciudad dice Córdoba) ===== */
(function(){
  if (window.__nvCbaCap) return; window.__nvCbaCap = 1;
  var CSS = ".nvcba{display:inline-flex;align-items:center;gap:4px;margin:0 0 5px;padding:3px 9px;border-radius:99px;background:#E4ECF7;border:1px solid #C9D8EE;color:#2F4A72;font-size:11.5px;font-weight:600;letter-spacing:.02em;white-space:nowrap}" +
    "tr.nvcba-tr>td{background:#F3F7FC!important}.kcard.nvcba-c,.mcd.nvcba-c{box-shadow:inset 3px 0 0 #8FB0DC}";
  function nrm(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim(); }
  function esCba(r){
    var d = String(r && r.datos || ""); if (!d) return false;
    var m = d.match(/\bCP\s*:?\s*[A-Za-z]?\s*(\d{4})\b\s*,?\s*([^,\n]*)/i); if (!m) return false;
    var cp = +m[1], loc = nrm(m[2]).replace(/[^a-z ]/g, "").trim();
    if (cp < 5000 || cp > 5029) return false;
    return /^(cordoba( capital)?|capital|ciudad de cordoba|cba( capital)?)$/.test(loc);
  }
  function txt(v){ return String(v == null ? "" : v).trim(); }
  function datos(){ var S = window.__nv && window.__nv.S, D = S && S.bzData; if (!D) return null; var id = {}, num = {};
    (D.min || []).forEach(function(r){ id[r.id] = r; if (r.num) num[txt(r.num)] = r; }); return { id: id, num: num }; }
  function cartel(){ var d = document.createElement("div"); d.className = "nvcba"; d.textContent = "🚫 No embalar · Córdoba Capital"; return d; }
  function decorar(root, X){
    if (!root.querySelector("style[data-nvcba]")){ var st = document.createElement("style"); st.setAttribute("data-nvcba", "1"); st.textContent = CSS; root.appendChild(st); }
    root.querySelectorAll("table.grid").forEach(function(tb){
      var hr = Array.prototype.find.call(tb.querySelectorAll("tr"), function(tr){ return tr.querySelector("th"); }); if (!hr) return;
      var ths = Array.prototype.slice.call(hr.children), j = ths.findIndex(function(th){ return /^PRODUCTOS\b/.test(txt(th.textContent)); }); if (j < 0) return;
      tb.querySelectorAll("tr[data-id]").forEach(function(tr){
        var r = X.id[tr.dataset.id]; if (!r || !esCba(r)) return;
        tr.classList.add("nvcba-tr");
        var td = tr.children.length === ths.length ? tr.children[j] : tr.children[j + 1]; if (!td || td.classList.contains("editing") || td.querySelector(".nvcba")) return;
        td.insertBefore(cartel(), td.firstChild);
      });
    });
    root.querySelectorAll(".kcard,.mcd").forEach(function(c){
      if (c.querySelector(".nvcba")) return; var b = c.querySelector(".kt b, .mct b"); if (!b) return; var k = txt(b.textContent);
      var r = /^#/.test(k) ? X.num[k.slice(1)] : null; if (!r || !esCba(r)) return;
      c.classList.add("nvcba-c"); var ref = c.firstElementChild; if (ref && ref.nextSibling) c.insertBefore(cartel(), ref.nextSibling); else c.appendChild(cartel());
    });
  }
  var pend = 0;
  function correr(){ pend = 0; var X = datos(); if (!X) return; document.querySelectorAll(".bz-host").forEach(function(h){ if (h.shadowRoot) try { decorar(h.shadowRoot, X); } catch(e){} }); }
  function pedir(){ if (!pend){ pend = 1; setTimeout(correr, 150); } }
  (window.__nvBaseP = window.__nvBaseP || []).push([31, function(sr){ var X = datos(); if (X) decorar(sr, X); }]);
  var vistos = typeof WeakSet === "function" ? new WeakSet() : null;
  function engancharTodo(){
    document.querySelectorAll(".bz-host").forEach(function(h){ var sr = h.shadowRoot; if (!sr || (vistos && vistos.has(sr))) return; if (vistos) vistos.add(sr);
      new MutationObserver(pedir).observe(sr, { childList: true, subtree: true }); pedir(); });
  }
  function ini(){ try { new MutationObserver(engancharTodo).observe(document.body, { childList: true, subtree: true }); engancharTodo(); } catch(e){} }
  if (document.body) ini(); else document.addEventListener("DOMContentLoaded", ini);
  window.__nvEsCba = esCba;
})();

/* ===== Ventas: con una venta abierta (o editando una celda) el tablero no se recarga solo — antes al cambiar de pestaña o volver a la ventana se cerraba todo ===== */
(function(){
  if (window.__nvBzEdGuard) return; window.__nvBzEdGuard = 1;
  var MK = null, pend = 0;
  function abierto(){
    var hs = document.querySelectorAll(".bz-host");
    for (var i = 0; i < hs.length; i++){
      var sr = hs[i].shadowRoot; if (!sr) continue;
      if (sr.querySelector(".ov, .pop")) return true;
      var a = sr.activeElement; if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return true;
    }
    return false;
  }
  function sync(){
    var on = abierto();
    if (on && !MK){ MK = document.createElement("div"); MK.id = "nvBzEdMk"; MK.setAttribute("role", "dialog"); MK.hidden = true; document.body.appendChild(MK); }
    else if (!on && MK){ MK.remove(); MK = null; }
    if (!on && pend){ pend = 0; try { R0 && R0(); } catch(e){} }
    return on;
  }
  var R0 = null;
  function envolver(){
    var N = window.__nv; if (!N || typeof N.render !== "function" || N.render.__nvG) return !!(N && N.render && N.render.__nvG);
    R0 = N.render; var w = function(){ if (sync()){ pend = 1; return; } return R0.apply(this, arguments); }; w.__nvG = 1; N.render = w; return true;
  }
  if (!envolver()){ var t = setInterval(function(){ if (envolver()) clearInterval(t); }, 500); }
  /* justo antes de que el tablero decida recargar (volver a la pestaña / a la ventana) */
  window.addEventListener("visibilitychange", sync, true);
  window.addEventListener("focus", sync, true);
  setInterval(sync, 400);
})();

/* ===== Luci: los avisos con varios botones bajan los botones abajo del texto (no se aprieta el texto) ===== */
(function(){
  if (window.__nvLuMsgCss) return; window.__nvLuMsgCss = 1;
  var s = document.createElement("style"); s.textContent = ".nlu-msg{flex-wrap:wrap}.nlu-msg>.t{flex:1 1 180px;min-width:160px}.nlu-msg>.bt{flex-wrap:wrap;margin-left:auto}";
  (document.head || document.documentElement).appendChild(s);
})();

/* ===== Ventas: cuando retira o recibe otra persona (no la que compró) se ve un cartel en el pedido ===== */
(function(){
  if (window.__nvOtraP) return; window.__nvOtraP = 1;
  var CSS = ".nvotra{display:inline-flex;align-items:center;gap:4px;margin:0 6px 5px 0;padding:3px 9px;border-radius:99px;background:#FFF1DC;border:1px solid #F1D3A6;color:#7A4A1E;font-size:11.5px;font-weight:600;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}";
  function txt(v){ return String(v == null ? "" : v).trim(); }
  function otra(r){ var m = String(r && r.datos || "").match(/(RETIRA|RECIBE) OTRA PERSONA:\s*([^\n]+)/); return m ? (m[1] === "RETIRA" ? "👤 Retira: " : "👤 Recibe: ") + m[2].trim() : ""; }
  function datos(){ var S = window.__nv && window.__nv.S, D = S && S.bzData; if (!D) return null; var id = {}, num = {};
    (D.min || []).forEach(function(r){ id[r.id] = r; if (r.num) num[txt(r.num)] = r; }); return { id: id, num: num }; }
  function cartel(t){ var d = document.createElement("div"); d.className = "nvotra"; d.textContent = t; d.title = t; return d; }
  function decorar(root, X){
    if (!root.querySelector("style[data-nvotra]")){ var st = document.createElement("style"); st.setAttribute("data-nvotra", "1"); st.textContent = CSS; root.appendChild(st); }
    root.querySelectorAll("table.grid").forEach(function(tb){
      var hr = Array.prototype.find.call(tb.querySelectorAll("tr"), function(tr){ return tr.querySelector("th"); }); if (!hr) return;
      var ths = Array.prototype.slice.call(hr.children), j = ths.findIndex(function(th){ return /^PRODUCTOS\b/.test(txt(th.textContent)); }); if (j < 0) return;
      tb.querySelectorAll("tr[data-id]").forEach(function(tr){
        var r = X.id[tr.dataset.id], t = r && otra(r); if (!t) return;
        var td = tr.children.length === ths.length ? tr.children[j] : tr.children[j + 1]; if (!td || td.classList.contains("editing") || td.querySelector(".nvotra")) return;
        td.insertBefore(cartel(t), td.firstChild);
      });
    });
    root.querySelectorAll(".kcard,.mcd").forEach(function(c){
      if (c.querySelector(".nvotra")) return; var b = c.querySelector(".kt b, .mct b"); if (!b) return; var k = txt(b.textContent);
      var r = /^#/.test(k) ? X.num[k.slice(1)] : null, t = r && otra(r); if (!t) return;
      var ref = c.firstElementChild; if (ref && ref.nextSibling) c.insertBefore(cartel(t), ref.nextSibling); else c.appendChild(cartel(t));
    });
  }
  var pend = 0;
  function correr(){ pend = 0; var X = datos(); if (!X) return; document.querySelectorAll(".bz-host").forEach(function(h){ if (h.shadowRoot) try { decorar(h.shadowRoot, X); } catch(e){} }); }
  function pedir(){ if (!pend){ pend = 1; setTimeout(correr, 160); } }
  (window.__nvBaseP = window.__nvBaseP || []).push([32, function(sr){ var X = datos(); if (X) decorar(sr, X); }]);
  var vistos = typeof WeakSet === "function" ? new WeakSet() : null;
  function engancharTodo(){
    document.querySelectorAll(".bz-host").forEach(function(h){ var sr = h.shadowRoot; if (!sr || (vistos && vistos.has(sr))) return; if (vistos) vistos.add(sr);
      new MutationObserver(pedir).observe(sr, { childList: true, subtree: true }); pedir(); });
  }
  function ini(){ try { new MutationObserver(engancharTodo).observe(document.body, { childList: true, subtree: true }); engancharTodo(); } catch(e){} }
  if (document.body) ini(); else document.addEventListener("DOMContentLoaded", ini);
})();

/* ===== Envíos y etiquetas: si retira o recibe otra persona, el destinatario es esa persona (y abajo dice quién compró) ===== */
(function(){
  if (window.__nvEnvOtra) return; window.__nvEnvOtra = 1;
  var EK = "nervo-envios-edit";
  function fix(d){
    try {
      var E = null, cambio = false;
      ((d && d.min) || []).forEach(function(o){
        var m = String(o.datos || "").match(/(RETIRA|RECIBE) OTRA PERSONA:\s*([^\n]+)/); if (!m || o.__nvOtra) return; o.__nvOtra = 1;
        var partes = m[2].split(" · Tel:"), nm = partes[0].trim(), tel2 = (partes[1] || "").trim();
        var comp = String(o.cliente || "").split("\n")[0].trim(), dni = ((String(o.datos).match(/^\s*DNI[^:\n]*:\s*([^\n]+)/im) || [])[1] || "").trim();
        o.cliente = nm;
        o.datos = String(o.datos).split("\n").filter(function(l){ return !/^\s*(DNI|Nombre)\b/i.test(l) && !/OTRA PERSONA:/.test(l); }).join("\n");
        if (!E){ try { E = JSON.parse(localStorage.getItem(EK) || "{}") || {}; } catch(e){ E = {}; } }
        var cur = E[o.id] || {};
        if (!cur.extra){ cur.extra = (m[1] === "RETIRA" ? "Retira en lugar de quien compró · " : "Recibe en lugar de quien compró · ") + "Compró: " + comp + (dni ? " · DNI " + dni : "") + (tel2 ? " · Tel. de " + nm.split(" ")[0] + ": " + tel2 : ""); E[o.id] = cur; cambio = true; }
      });
      if (cambio) try { localStorage.setItem(EK, JSON.stringify(E)); } catch(e){}
    } catch(e){}
    return d;
  }
  window.__nvEnvFix = fix;
  function envolver(){
    var L = window.__nvLocal; if (!L || typeof L.envios !== "function") return false; if (L.envios.__nvO) return true;
    var o0 = L.envios, w = function(a, cb){ return Promise.resolve(o0.call(this, a, cb ? function(r){ cb(fix(r)); } : cb)).then(fix); };
    w.__nvO = 1; L.envios = w; return true;
  }
  if (!envolver()){ var t = setInterval(function(){ if (envolver()) clearInterval(t); }, 300); }
})();

/* ===== Luci: la lista de "¿qué pedidos ya tienen la mercadería separada?" en su pantalla, una debajo de la otra ===== */
(function(){
  if (window.__nvLdSep) return; window.__nvLdSep = 1;
  var s = document.createElement("style");
  s.textContent = ".ld .rp{display:flex;flex-direction:column;gap:8px;margin-top:10px}.ld .rpi{background:#FBF8F5;border:1px solid #EFE7E0;border-radius:10px;padding:8px 10px}" +
    ".ld .rpi small,.ld .sp small{display:block;color:#9A8A82;font-size:12px;margin-top:2px;line-height:1.35}.ld .rpr{display:flex;align-items:center;gap:10px;margin-top:6px;font-size:13px;flex-wrap:wrap}" +
    ".ld .rpr input{width:64px;font-size:16px;border:1px solid #E3DCD5;border-radius:8px;padding:4px 8px;margin-left:6px}" +
    ".ld .sp{display:flex;gap:10px;align-items:flex-start;background:#FBF8F5;border:1px solid #EFE7E0;border-radius:10px;padding:9px 11px;cursor:pointer}" +
    ".ld .sp b{font-weight:600}.ld .sp input{width:20px;height:20px;margin-top:1px;flex:none;accent-color:#8A4F65}.ld .bt{margin-top:10px}";
  (document.head || document.documentElement).appendChild(s);
})();

/* ===== Menú: el numerito de Luci va a la derecha, como los demás (antes empujaba el ícono y el nombre) ===== */
(function(){
  if (window.__nvLuBadgeCss) return; window.__nvLuBadgeCss = 1;
  var s = document.createElement("style"); s.textContent = "#nluNav .g-lb{order:3}";
  (document.head || document.documentElement).appendChild(s);
})();

/* aviso: entró un pedido mayorista nuevo */
(function(){
  if (window.__nvMayAviso) return; window.__nvMayAviso = 1;
  var VISTOS = null, KEY = "nvMayVistos";
  function sb(){ return window.__sb; }
  function plata(n){ return "$ " + Math.round(Number(n) || 0).toLocaleString("es-AR"); }
  function esc(x){ return String(x == null ? "" : x).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function tarjeta(p){
    var w = document.getElementById("nvMayAv"); if (!w){ w = document.createElement("div"); w.id = "nvMayAv"; w.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:100001;display:flex;flex-direction:column;gap:8px;max-width:calc(100vw - 32px)"; document.body.appendChild(w); }
    var c = document.createElement("div");
    c.style.cssText = "background:#fff;border:1px solid #E3D9CF;border-left:4px solid #8A4F65;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.15);padding:12px 14px;font:14px system-ui,sans-serif;color:#3a2e27;width:300px;max-width:100%";
    c.innerHTML = '<div style="font-weight:600;margin-bottom:2px">🧺 Nuevo pedido mayorista</div><div>' + esc(p.nombre || "Sin nombre") + ' · ' + plata(p.total) + '</div><div style="display:flex;gap:8px;margin-top:10px"><button data-k="ver" style="flex:1;padding:7px;border:0;border-radius:8px;background:#5A4334;color:#fff;cursor:pointer">Ver</button><button data-k="x" style="padding:7px 12px;border:1px solid #D9D0C7;border-radius:8px;background:#fff;cursor:pointer">Cerrar</button></div>';
    c.addEventListener("click", function(e){ var b = e.target.closest("[data-k]"); if (!b) return; if (b.dataset.k === "ver"){ try { var n = window.__nv || {}; if (n.setTab) n.setTab("mayoristas"); window.scrollTo(0, 0); } catch(x){} } c.remove(); });
    w.appendChild(c);
    try { if (window.Notification && Notification.permission === "granted" && document.hidden) new Notification("🧺 Nuevo pedido mayorista", { body: (p.nombre || "") + " · " + plata(p.total), tag: "may-" + p.id }); } catch(x){}
  }
  function push(p){
    var id = "maypush-" + p.id, now = new Date().toISOString();
    try {
      sb().from("registros").upsert({ tabla: "luci_ok", id: id, data: { id: id, fecha: now }, borrado: false, actualizado: now, por: "luci" }, { onConflict: "tabla,id", ignoreDuplicates: true }).select("id").then(function(r){
        if (r && !r.error && r.data && r.data.length) sb().functions.invoke("avisos", { body: { accion: "luci", texto: "🧺 Nuevo pedido mayorista: " + (p.nombre || "Sin nombre") + " · " + plata(p.total), tag: id } }).then(function(){}, function(){});
      }, function(){});
    } catch(x){}
  }
  function revisar(){
    if (!sb() || document.hidden && VISTOS) return;
    if (VISTOS && window.__nvHay && !window.__nvHay("may_pedidos", "aviso", 5 * 60e3)) return;
    sb().from("registros").select("id,data,borrado").eq("tabla", "may_pedidos").order("actualizado", { ascending: false }).limit(200).then(function(r){
      if (!r || r.error) return;
      var rows = (r.data || []).filter(function(x){ return !x.borrado; });
      if (VISTOS === null){
        try { VISTOS = JSON.parse(localStorage.getItem(KEY) || "null"); } catch(x){}
        if (!VISTOS || typeof VISTOS !== "object"){ VISTOS = {}; rows.forEach(function(x){ VISTOS[x.id] = 1; }); try { localStorage.setItem(KEY, JSON.stringify(VISTOS)); } catch(x){} return; }
      }
      var nuevos = rows.filter(function(x){ return !VISTOS[x.id]; });
      if (!nuevos.length) return;
      nuevos.forEach(function(x){
        VISTOS[x.id] = 1; var p = x.data || {}; p.id = x.id;
        var est = p.estado || "nuevo", viejo = p.fecha && Date.now() - p.fecha > 2 * 864e5;
        if (est === "nuevo" && !viejo){ tarjeta(p); push(p); }
      });
      try { localStorage.setItem(KEY, JSON.stringify(VISTOS)); } catch(x){}
    }, function(){});
  }
  setTimeout(revisar, 4000);
  setInterval(revisar, 60000);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) revisar(); });
})();

/* ===== Nervo 2026: todos los retoques de estilo se aplican juntos, antes de que la pantalla se vea (así no titila) ===== */
(function(){
  if (window.__nvBaseYa) return; window.__nvBaseYa = 1;
  var P = window.__nvBaseP = window.__nvBaseP || [], enCurso = false, vistos = new WeakSet();
  function escribiendo(sr){ var a = sr.activeElement; return !!(a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)); }
  function pasar(sr, o){
    if (enCurso) return; enCurso = true;
    var q = document.createElement("style"); q.textContent = "*,*::before,*::after{transition:none!important}";
    try {
      sr.appendChild(q);
      P.slice().sort(function(a, b){ return a[0] - b[0]; }).forEach(function(x){ try { x[1](sr); } catch(e){} });
      void sr.host.offsetWidth;
    } catch(e){}
    q.remove(); o.takeRecords(); enCurso = false;
  }
  function mirar(){
    var h = document.querySelector(".bz-host"), sr = h && h.shadowRoot; if (!sr || vistos.has(sr)) return;
    vistos.add(sr);
    var o = new MutationObserver(function(ms){
      if (!sr.host.isConnected || escribiendo(sr)) return; /* mientras se escribe, quedan los tiempos de siempre */
      for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length){ pasar(sr, o); return; }
    });
    o.observe(sr, { childList: true, subtree: true }); pasar(sr, o);
  }
  function ini(){ new MutationObserver(mirar).observe(document.body, { childList: true, subtree: true }); mirar(); }
  if (document.body) ini(); else document.addEventListener("DOMContentLoaded", ini);
})();

/* ================= Stock: de dónde salió cada unidad (registro, cartelito e historial) ================= */
(function(){
  var M = [], ID = {}, CH = false, DES = "", T = 0, COLA = "nvStkMovCola";
  function sb(){ return window.__sb; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function S(){ return (window.__nv && window.__nv.S) || {}; }
  function mete(d){ if (!d || !d.id || ID[d.id]) return false; ID[d.id] = 1; M.push(d); return true; }
  function cola(){ try { return JSON.parse(localStorage.getItem(COLA) || "[]"); } catch(e){ return []; } }
  function guardaCola(L){ try { localStorage.setItem(COLA, JSON.stringify(L.slice(-300))); } catch(e){} }
  var SUB = false;
  /* primero queda en el dispositivo y después sube: si se corta internet, no se pierde */
  function subir(){
    var L = cola(); if (!L.length || SUB || !sb()) return; SUB = true;
    sb().from("registros").upsert(L.map(function(d){ return { tabla: "stk_mov", id: d.id, data: d, borrado: false, actualizado: new Date().toISOString(), por: d.por || "nervo" }; }), { onConflict: "tabla,id", ignoreDuplicates: true }).then(function(r){
      SUB = false; if (r.error) return; var ya = {}; L.forEach(function(d){ ya[d.id] = 1; }); guardaCola(cola().filter(function(d){ return !ya[d.id]; }));
    }, function(){ SUB = false; });
  }
  window.__nvStkAnota = function(o){
    try {
      var n = (+o.q || 0) - (+o.a || 0); if (!n) return;
      var d = { id: "sm-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), sid: String(o.sid), prod: o.prod || "", n: n, a: +o.a || 0, q: +o.q || 0, mot: o.mot || "a mano", por: o.por || "", at: Date.now() };
      mete(d); guardaCola(cola().concat([d])); subir();
    } catch(e){ console.error(e); }
  };
  function leer(){
    if (!sb() || (CH && Date.now() - T < 60e3)) return; T = Date.now(); subir();
    var q = sb().from("registros").select("data,actualizado").eq("tabla", "stk_mov"); if (DES) q = q.gt("actualizado", DES);
    var a = q.order("actualizado", { ascending: false }).limit(1000), b = CH ? null : sb().from("registros").select("data").eq("tabla", "chat").like("id", "luci-st%").order("actualizado", { ascending: false }).limit(300);
    Promise.all([a, b]).then(function(R){
      if (R[0].error) return; var h = 0;
      (R[0].data || []).forEach(function(x){ if (mete(x.data)) h++; }); if ((R[0].data || []).length) DES = new Date(new Date(R[0].data[0].actualizado).getTime() - 3 * 60e3).toISOString();
      /* lo de antes del registro: lo que ya habían confirmado en Luci */
      ((R[1] && R[1].data) || []).forEach(function(x){ var m = x.data || {}, c = m.acc || {}, b = c.b || {}; if (c.cmd !== "stkmov" || m.est !== "ok" || !m.resAt) return;
        (Array.isArray(b.items) ? b.items : []).forEach(function(i, k){ if (M.some(function(z){ return !z.viejo && z.sid === i.sid && Math.abs(z.at - m.resAt) < 10 * 60e3; })) return; if (mete({ id: "ch-" + m.id + "-" + k, sid: i.sid, n: +i.n || 0, q: null, mot: b.motivo || "", por: m.porResp || "", at: +m.resAt, viejo: 1 })) h++; }); });
      cola().forEach(mete); CH = true; if (h && S().tab === "stock" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) try { window.__nv.render(); } catch(e){}
    }, function(){});
  }
  setInterval(function(){ if (S().tab === "stock" && !document.hidden) leer(); }, 1500);
  setInterval(subir, 30000);
  function de(sid){
    var L = M.filter(function(d){ return d.sid === String(sid); }).sort(function(a, b){ return b.at - a.at; }), O = [];
    /* varios toques seguidos de + o − son un solo movimiento */
    L.forEach(function(d){ var u = O[O.length - 1]; if (u && !d.viejo && !u.viejo && u.mot === d.mot && u.por === d.por && u.min - d.at < 10 * 60e3 && /a mano|QR/.test(d.mot)){ u.n += d.n; u.min = d.at; return; } O.push(Object.assign({ min: d.at }, d)); });
    return O.filter(function(d){ return d.n; });
  }
  function dia(t){ var d = new Date(t); return d.getDate() + "/" + (d.getMonth() + 1); }
  function motivo(d){
    var t = String(d.mot || ""), g = t.match(/^Gabriel\s*(\d+\/\d+)?/), v = t.match(/^venta (.+)/i), p = t.match(/^(.+?) (\d+\/\d+)$/);
    if (g) return ["Trajo Gabriel", g[1] ? "Herrero · pedido del " + g[1] : "Herrero"];
    if (v) return ["Venta " + v[1], "Se descontó del stock"];
    if (/^separado para /.test(t)) return ["Venta " + t.slice(14), "Se separó para ese pedido"];
    if (t === "se borró la venta") return ["Se borró una venta", "Volvió al stock"];
    if (t === "conteo de stock") return ["Conteo de stock", ""];
    if (t === "a mano") return ["Corregido a mano", ""];
    if (t === "con el QR") return [d.n > 0 ? "Entró con el QR" : "Salió con el QR", ""];
    if (/^(entregó|se lo llevó) /.test(t)) return [t.charAt(0).toUpperCase() + t.slice(1), "Equipo"];
    if (p) return ["Llegó de " + p[1], "Pedido del " + p[2]];
    if (!t || t === "cargado con Luci") return ["Cargado con Luci", ""];
    return [d.n > 0 ? "Llegó de " + t : t, ""];
  }
  function sg(n){ return (n > 0 ? "+" : "−") + Math.abs(n); }
  window.__nvStkChip = function(x){
    var d = de(x.id)[0]; if (!d) return null; var b = document.createElement("span"); b.setAttribute("role", "button"); b.tabIndex = 0; b.className = "nvmv" + (d.n < 0 ? " sale" : "");
    b.innerHTML = "<b>" + sg(d.n) + "</b> " + esc(motivo(d)[0]) + " · " + dia(d.at); b.setAttribute("aria-label", "Ver movimientos de " + x.producto);
    b.onclick = function(e){ e.preventDefault(); e.stopPropagation(); abrir(x); }; b.onkeydown = function(e){ if (e.key === "Enter" || e.key === " ") b.onclick(e); }; return b;
  };
  function abrir(x){
    var L = de(x.id), sh = document.createElement("div"), hj = document.createElement("div"); sh.className = "npl-shade"; hj.className = "npl-sheet nfi-modal nvmv-h"; hj.setAttribute("role", "dialog");
    hj.innerHTML = '<h5 class="nfi-sh-t">' + esc(x.producto) + '</h5><p class="nvmv-s">Hay <b>' + (+x.cantidad || 0) + '</b> en stock</p><div class="nvmv-l">' + L.slice(0, 60).map(function(d){ var m = motivo(d), h = new Date(d.at), q = d.por === "pau" ? "Pau" : d.por === "euge" ? "Euge" : "";
      return '<div class="nvmv-r' + (d.n < 0 ? " sale" : "") + '"><b>' + sg(d.n) + '</b><div>' + esc(m[0]) + '<small>' + (m[1] ? esc(m[1]) + " · " : "") + dia(d.at) + " a las " + h.getHours() + ":" + String(h.getMinutes()).padStart(2, "0") + (q ? " · lo cargó " + q : "") + '</small></div><span>' + (d.q == null ? "" : "quedaron " + d.q) + '</span></div>'; }).join("") + '</div>' +
      (L.some(function(d){ return d.viejo; }) ? '<p class="nvmv-s">Los que no dicen cuántos quedaron son de antes de este registro: salen de lo que confirmaron en Luci.</p>' : "") + '<div class="nfi-sh-btns"><button class="npl-btn">Cerrar</button></div>';
    function c(){ sh.remove(); hj.remove(); document.removeEventListener("keydown", k); } function k(e){ if (e.key === "Escape") c(); }
    sh.onclick = c; hj.querySelector(".npl-btn").onclick = c; document.addEventListener("keydown", k); document.body.appendChild(sh); document.body.appendChild(hj); hj.querySelector(".npl-btn").focus();
  }
  window.__nvStkMovs = de;
  var st = document.createElement("style"); st.textContent = "main#list .stk2 .sb .nvmv{display:inline-block;align-self:flex-start;justify-self:start;width:auto;max-width:100%;margin:5px 0 0;padding:3px 9px;border:0;border-radius:var(--nvmv-r,11px);background:#EDF4EC;color:#3F5F43;font:inherit;font-size:12px;line-height:1.35;font-weight:400;cursor:pointer;text-align:left}main#list .stk2 .sb .nvmv.sale{background:#FBEDF1;color:#8A4F65}main#list .stk2 .sb .nvmv b{display:inline;font-weight:600;font-size:12px;white-space:nowrap;margin:0;color:inherit}" +
    ".nvmv-s{margin:0 0 10px;font-size:13.5px;color:#6E625B}.nvmv-l{max-height:52vh;overflow:auto;margin-bottom:10px}.nvmv-r{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid #F1EBE5;font-size:14.5px}.npl-sheet .nvmv-r>b{width:38px;flex:none;font-size:16px;font-weight:600;color:#3F7D4A}.npl-sheet .nvmv-r.sale>b{color:#B0506C}.nvmv-r>div{flex:1;min-width:0}.nvmv-r small{display:block;font-size:12.5px;color:#7A6D64;margin-top:1px}.nvmv-r>span{font-size:12.5px;color:#7A6D64;white-space:nowrap}"; document.head.appendChild(st);
})();

/* ================= Sueldo cobrado en dólares directo de una venta: va aparte de Finanzas, ningún saldo lo suma ================= */
(function(){
  var L = [], T = 0, OK = false, VIVAS = [], CSS = "", MN = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  function sb(){ return window.__sb; }
  function S(){ return (window.__nv && window.__nv.S) || {}; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function usd(n){ return "US$ " + (+n || 0).toLocaleString("es-AR", { maximumFractionDigits: 2 }); }
  function pesos(n){ return "$ " + Math.round(+n || 0).toLocaleString("es-AR"); }
  function num(v){ v = String(v || "").replace(/[^\d.,]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", "."); return Math.max(0, Math.round((+v || 0) * 100) / 100); }
  function hoy(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function pinta(){ OK = true; VIVAS.splice(0).filter(function(c){ return c.isConnected; }).forEach(function(c){ var n = window.__nvSuUsd(c.dataset.k, c.dataset.per, +c.dataset.pesos); c.replaceWith(n); }); }
  function leer(ya){
    if (!sb() || (!ya && Date.now() - T < 60e3)) return; T = Date.now();
    sb().from("registros").select("data").eq("tabla", "sueldo_usd").eq("borrado", false).limit(500).then(function(r){ if (r.error) return; var n = (r.data || []).map(function(x){ return x.data; }).filter(Boolean); if (OK && JSON.stringify(n) === JSON.stringify(L)) return; L = n; pinta(); }, function(){});
  }
  function guardar(d, borrar){ return sb().from("registros").upsert({ tabla: "sueldo_usd", id: d.id, data: d, borrado: !!borrar, actualizado: new Date().toISOString(), por: d.por || "" }, { onConflict: "tabla,id" }).then(function(r){ if (r.error) throw r.error; L = L.filter(function(x){ return x.id !== d.id; }); if (!borrar) L.push(d); pinta(); }); }
  window.__nvSuUsd = function(k, per, ps){
    setTimeout(leer, 0);
    var c = document.createElement("div"), M = L.filter(function(d){ return String(d.fecha || "").slice(0, per.length) === per && +d[k] > 0; }).sort(function(a, b){ return a.fecha < b.fecha ? 1 : -1; }), t = M.reduce(function(a, d){ return a + (+d[k] || 0); }, 0);
    c.className = "nvsu"; c.dataset.k = k; c.dataset.per = per; c.dataset.pesos = ps;
    c.innerHTML = '<div class="nvsu-t"><span>Sueldo de ' + (k === "pau" ? "Pau" : "Euge") + " · " + (per.length > 4 ? MN[+per.slice(5, 7) - 1] : per) + '</span><b>' + pesos(ps) + (t ? " + " + usd(t) : "") + '</b></div>' +
      M.map(function(d){ return '<button type="button" class="nvsu-r" data-id="' + esc(d.id) + '"><span>' + esc(d.venta || "Cobro en dólares") + '<small>' + (+d.fecha.slice(8)) + "/" + (+d.fecha.slice(5, 7)) + ' · cobrado directo, no suma a la plata de Nervo</small></span><b>' + usd(d[k]) + '</b></button>'; }).join("") +
      '<button type="button" class="nvsu-m">+ Cobro en dólares que se repartieron</button>';
    /* Finanzas está en un recuadro aislado: el estilo tiene que ir con la tarjeta */
    var e = document.createElement("style"); e.textContent = CSS; c.appendChild(e); VIVAS = VIVAS.filter(function(x){ return x.isConnected; }).concat([c]);
    c.querySelector(".nvsu-m").onclick = function(){ abrir(null, per); };
    c.querySelectorAll(".nvsu-r").forEach(function(b){ b.onclick = function(){ abrir(L.find(function(d){ return d.id === b.dataset.id; }), per); }; });
    return c;
  };
  function abrir(d, per){
    var n = !d, h = hoy(), f = d ? d.fecha : per.length === 7 && per !== h.slice(0, 7) ? per + "-01" : h, sh = document.createElement("div"), m = document.createElement("div"); d = d || {};
    sh.className = "npl-shade"; m.className = "npl-sheet nfi-modal nvsu-f"; m.setAttribute("role", "dialog");
    m.innerHTML = '<h5 class="nfi-sh-t">Cobro en dólares repartido</h5><p>Figura en el sueldo del mes de cada una. No cambia la plata de Nervo ni lo que tiene cada una.</p>' +
      '<label>¿De qué venta es?<input data-f="venta" value="' + esc(d.venta || "") + '" placeholder="Cliente o número de venta"></label><label>Fecha<input type="date" data-f="fecha" value="' + esc(f) + '"></label>' +
      '<div class="nvsu-2"><label>Euge (US$)<input inputmode="decimal" data-f="euge" value="' + esc(n ? "" : String(d.euge || 0).replace(".", ",")) + '"></label><label>Pau (US$)<input inputmode="decimal" data-f="pau" value="' + esc(n ? "" : String(d.pau || 0).replace(".", ",")) + '"></label></div><div class="nvsu-e" role="alert"></div>' +
      '<div class="nfi-sh-btns">' + (n ? "" : '<button class="npl-btn" data-a="b">Borrar</button>') + '<button class="npl-btn" data-a="c">Cancelar</button><button class="npl-btn dk" data-a="g">Guardar</button></div>';
    function v(x){ return m.querySelector('[data-f="' + x + '"]').value.trim(); } function dice(t){ m.querySelector(".nvsu-e").textContent = t; }
    function cerrar(){ sh.remove(); m.remove(); document.removeEventListener("keydown", tk); } function tk(e){ if (e.key === "Escape") cerrar(); }
    function manda(x, b){ var B = m.querySelectorAll("button"); B.forEach(function(z){ z.disabled = true; }); dice("Guardando…"); guardar(x, b).then(cerrar, function(){ B.forEach(function(z){ z.disabled = false; }); dice("No se pudo guardar. Revisá la conexión y probá de nuevo."); }); }
    sh.onclick = cerrar; document.addEventListener("keydown", tk);
    m.onclick = function(e){ var a = (e.target.closest("[data-a]") || { dataset: {} }).dataset.a; if (a === "c") cerrar();
      if (a === "b" && window.confirm("¿Borro este cobro en dólares de los sueldos?")) manda(d, true);
      if (a === "g"){ var E = num(v("euge")), U = num(v("pau")); if (!/^\d{4}-\d\d-\d\d$/.test(v("fecha"))) return dice("Falta la fecha."); if (!E && !U) return dice("Poné cuántos dólares cobró cada una."); if (!v("venta")) return dice("Decime de qué venta es, así después se puede verificar.");
        manda(Object.assign({}, d, { id: d.id || "su-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), venta: v("venta"), fecha: v("fecha"), euge: E, pau: U, por: S().soy || d.por || "", at: Date.now() })); } };
    document.body.appendChild(sh); document.body.appendChild(m);
  }
  var st = document.createElement("style"); CSS = ".nvsu{flex:1 1 100%;grid-column:1/-1;width:100%;box-sizing:border-box;background:#fff;border:1px solid #EFE6E0;border-radius:var(--nvsu-r,14px);padding:12px 14px;margin-top:8px;color:#2A211C}.nvsu-t{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;font-size:14px}.nvsu-t b{font-size:16px;font-weight:600}.nvsu-r{display:flex;width:100%;justify-content:space-between;align-items:center;gap:12px;border:0;border-top:1px solid #F1EBE5;background:none;padding:9px 0;margin-top:9px;font:inherit;font-size:14px;color:inherit;text-align:left;cursor:pointer}.nvsu-r b{white-space:nowrap;font-weight:600}.nvsu-r small{display:block;font-size:12.5px;color:#7A6D64}.nvsu-m{border:0;background:none;padding:9px 0 0;font:inherit;font-size:13.5px;color:#8A4F65;cursor:pointer}" +
    ".nvsu-f p{margin:0 0 12px;font-size:14px;color:#6E625B}.nvsu-f label{display:block;font-size:13px;color:#6E625B;margin-bottom:10px}.nvsu-f input{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;border:1px solid #D9CEC7;border-radius:var(--nvsu-i,10px);background:#fff;font:inherit;font-size:16px;color:#2A211C}.nvsu-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nvsu-e{min-height:20px;font-size:13.5px;color:#A03A4E}"; st.textContent = CSS; document.head.appendChild(st);
})();
