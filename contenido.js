/* Contenido con Luci: el Cerebro de Nervo (cómo hablan, qué es cierto, fichas de productos) y "Armar la semana".
   Luci propone y ellas aprueban: nada se publica solo y nada se guarda hasta tocar "Guardar en el calendario". */
(function(){
  if (window.__nvCont) return;
  function N(){ return window.__nv || {}; }
  function ST(){ return N().S || {}; }
  function sb(){ return window.__sb; }
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function btn(t, c, f){ var b = h("button", c, t); b.type = "button"; b.onclick = f; return b; }
  function nrm(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function soy(){ return String(ST().soy || "").toLowerCase(); }
  function iso(d){ return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function mas(f, n){ var d = new Date(f + "T12:00:00"); d.setDate(d.getDate() + n); return iso(d); }
  function lunes(f){ var d = new Date((f || iso(new Date())) + "T12:00:00"); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return iso(d); }
  var DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  function dia(f){ var d = new Date(f + "T12:00:00"); return DIAS[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1); }
  function aviso(t){ var v = document.querySelector(".nvc-av"); if (v) v.remove(); var a = h("div", "nvc-av", t); a.setAttribute("role", "status"); document.body.append(a); setTimeout(function(){ a.remove(); }, 3600); }
  var TIPO = { post: "Post", carrusel: "Carrusel", reel: "Reel", historia: "Historia" };

  /* ---------- el Cerebro ---------- */
  var BASE = {
    marca: "Nervo Design es una marca de iluminación y deco de Córdoba, Argentina. La llevan dos hermanas, Pau y Euge. La idea central es «tu casa, tu refugio». Lo tejido se hace a mano en su taller de Córdoba; también hay lámparas y objetos de rattan, seagrass, rafia y otros materiales naturales. Ya están en más de 1000 hogares. Venden en nervodesign.com y por WhatsApp.",
    voz: "De vos, con frases cortas. Cálidas y simples, como una amiga con buen gusto que te da un consejo. Muestran algo concreto: la trama, la sombra en la pared, la medida, dónde va. Mayúscula solo donde corresponde. Un emoji como mucho, o ninguno.",
    nunca: "Frases de publicidad como «transformá tu hogar», «el toque perfecto», «elevá tu espacio» o «pieza única». Apurar a comprar. Apelar a regalos. Decir «hecho a mano» de un producto que no lo es. Decir «envío gratis» solo: es «envío gratis a sucursal». Inventar medidas, precios, descuentos o historias de clientas.",
    datos: "Los foquitos no vienen incluidos: recomiendan LED de luz cálida (2700 a 3000K).\nSobre la mesa del comedor, el colgante va a unos 70 u 80 cm de la tapa (esa altura vale solo para el comedor).\nLos materiales naturales pueden variar un poco de tono."
  };
  var CAMPOS = [["voz", "Cómo hablamos", 4], ["nunca", "Lo que nunca decimos", 4], ["marca", "Quiénes somos", 5], ["datos", "Datos que siempre valen", 4]];
  var CER = null, FICHAS = null, PF = null, PC = null;
  function cerebro(){ return Object.assign({}, BASE, CER || {}); }
  function leerCerebro(){
    if (PC) return PC;
    PC = sb().from("registros").select("data").eq("tabla", "cerebro").eq("id", "nervo").then(function(r){ if (r.error) throw r.error; CER = ((r.data || [])[0] || {}).data || {}; });
    return PC = PC.then(null, function(){ PC = null; });
  }
  function guardarCerebro(d){
    var c = Object.assign({}, CER || {}, d, { id: "nervo", por: soy(), fecha: iso(new Date()) });
    return sb().from("registros").upsert({ tabla: "cerebro", id: "nervo", data: c, borrado: false, actualizado: new Date().toISOString(), por: soy() || "luci" }, { onConflict: "tabla,id" }).then(function(r){ if (r.error) throw r.error; CER = c; });
  }
  var V = (/[?&]v=(\d+)/.exec((document.currentScript || {}).src || "") || [])[1] || "";
  function fichas(){
    if (FICHAS) return Promise.resolve(FICHAS);
    return PF = PF || fetch("cerebro-fichas.json" + (V ? "?v=" + V : "")).then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(function(L){ return FICHAS = L; }).catch(function(){ PF = null; return []; });
  }
  function preparar(){ return Promise.all([leerCerebro(), fichas()]); }
  var MUDAS = { colgante: 1, lampara: 1, aplique: 1, velador: 1, de: 1, en: 1, la: 1, el: 1, con: 1, para: 1, y: 1, x: 1, cm: 1, xl: 1, mini: 1, set: 1, alfombra: 1, canasto: 1, espejo: 1, papel: 1, negro: 1, natural: 1, rattan: 1, yute: 1, kraft: 1, mesa: 1, pie: 1, luz: 1, kit: 1, redondo: 1, redonda: 1, por: 1, mano: 1, hecho: 1, tejida: 1, banqueta: 1, perchero: 1, cuadro: 1, algodon: 1 };
  /* fichas de los productos que se nombran en un texto */
  function fichasPara(t, max){
    var TW = nrm(t).split(" "), W = TW.filter(function(w){ return w.length > 2 && !MUDAS[w]; }); if (!W.length || !FICHAS) return [];
    return FICHAS.map(function(f){ var P = nrm(f.n).split(" "), s = W.filter(function(w){ return P.indexOf(w) >= 0 && !/^\d+$/.test(w); }).length; if (s) s += TW.filter(function(w){ return MUDAS[w] && w.length > 2 && P.indexOf(w) >= 0; }).length / 10; return { f: f, s: s, l: P.length }; })
      .filter(function(x){ return x.s; }).sort(function(a, b){ return b.s - a.s || a.l - b.l; }).slice(0, max || 3).map(function(x){ return x.f; });
  }
  function textoCerebro(){
    var c = cerebro(), ej = (c.ej || []).slice(-5);
    return "QUIÉNES SON: " + c.marca + "\nCÓMO HABLAN: " + c.voz + "\nNUNCA: " + c.nunca + "\nDATOS QUE SIEMPRE VALEN: " + c.datos + (ej.length ? "\nTEXTOS QUE ELLAS CORRIGIERON (imitá este tono): " + ej.map(function(x){ return "«" + x + "»"; }).join(" ") : "");
  }

  /* ---------- la IA que ya usa el tablero ---------- */
  /* el servidor corta la pregunta a los 4000 caracteres: lo largo va en el contexto */
  function ia(q, ctx){
    return new Promise(function(ok, no){
      var run = window.google && google.script && google.script.run; if (!run) return no(new Error("sin conexión"));
      var t = setTimeout(function(){ no(new Error("tarda")); }, 45000);
      run.withSuccessHandler(function(r){ clearTimeout(t); r && r.t ? ok(String(r.t)) : no(new Error("vacío")); }).withFailureHandler(function(e){ clearTimeout(t); no(e instanceof Error ? e : new Error(String(e && e.message || e))); }).luciIA(q, ctx ? JSON.stringify(ctx) : "{}", []);
    });
  }
  function porque(e){ var m = String(e && e.message || e); return /429|quota/i.test(m) ? "Hoy ya usamos todas las consultas de IA. Mañana se puede de nuevo." : /apagado/i.test(m) ? "En el tablero de prueba la IA está apagada." : "No pude conectarme. Probá otra vez en un ratito."; }
  function leerJson(t){
    var a = t.indexOf("["), o = t.indexOf("{"), i = a >= 0 && (o < 0 || a < o) ? a : o, j = Math.max(t.lastIndexOf("]"), t.lastIndexOf("}"));
    if (i < 0 || j <= i) throw new Error("vacío"); var x = JSON.parse(t.slice(i, j + 1)); return Array.isArray(x) ? x : [x];
  }

  /* ---------- qué va cada día ---------- */
  var ANG = {
    carrusel: ["qué medida elegir según el ambiente o la mesa, con los datos de la ficha", "a qué altura colgarla y dónde ubicarla", "los materiales y colores en los que viene y cómo cambia el clima con cada uno", "tres cosas para mirar antes de elegir esta lámpara o este objeto"],
    reel: ["apagada y encendida en el mismo rincón", "la trama o el material muy de cerca, sin hablar", "un rincón de la casa antes y después de sumarla", "cómo se prepara y se embala un pedido de este producto"],
    post: ["un detalle concreto del producto que casi nadie nota", "dónde queda bien y por qué", "cómo es la luz que da", "cómo es el material y qué textura suma"],
    historia: ["encuesta para elegir entre dos ambientes o dos colores", "una duda frecuente respondida en una frase", "una pregunta para que cuenten cómo es su rincón", "detrás de escena de hoy en el taller"]
  };
  var RITMO = { tranqui: [["post", 1], ["historia", 2], ["reel", 3], ["historia", 4]], normal: [["carrusel", 0], ["historia", 1], ["reel", 2], ["historia", 3], ["post", 4], ["historia", 5]] };
  function usados(){ var d = mas(iso(new Date()), -35); return nrm((ST().contenido || []).filter(function(x){ return !x.fecha || x.fecha >= d; }).map(function(x){ return (x.titulo || "") + " " + (x.copy || ""); }).join(" ")); }
  function vendidos(){
    var V = ST().ven, o = {}, d = mas(iso(new Date()), -100).slice(0, 7); ((V && V.items) || []).forEach(function(x){ if (x.m >= d) o[x.p] = (o[x.p] || 0) + (+x.q || 0); });
    return Object.keys(o).sort(function(a, b){ return o[b] - o[a]; });
  }
  function azar(L){ return L[Math.floor(Math.random() * L.length)]; }
  function esLuz(f){ return /colgante|aplique|velador|lampara|pie de/.test(nrm(f.n)); }
  /* un enfoque que tenga sentido para ese producto */
  function enfoque(tipo, f, no){
    var x = nrm(f.d), n = nrm(f.n), med = (f.d.match(/\d+\s*(?:cm)?\s*(?:de (?:di[aá]metro|alto|largo))?\s*x\s*\d+/gi) || []).length > 1 || /60 cm de diametro.*70 cm/.test(x), L = ANG[tipo].filter(function(a){
      if (/qué medida/.test(a)) return med; if (/qué altura/.test(a)) return /colgante/.test(n) && esLuz(f); if (/materiales y colores/.test(a)) return /tostado|habano|colores/.test(x);
      if (/apagada y encendida|cómo es la luz/.test(a)) return esLuz(f); if (/taller/.test(a)) return /taller de cordoba/.test(x); if (/dos ambientes/.test(a)) return true; return true; });
    var M = L.filter(function(a){ return (no || []).indexOf(a) < 0; }); return azar(M.length ? M : L);
  }
  /* primero lo que más se vende, sin repetir lo del último mes, y uno menos visto para que rote */
  function elegir(n, tema){
    var ya = usados(), L = [], tiene = {};
    function clave(f){ return nrm(f.n).split(" ").filter(function(w){ return !MUDAS[w] && !/^\d/.test(w) && w.length > 2; })[0] || nrm(f.n); }
    function suma(f){ var k = clave(f); if (!f || tiene[k] || L.length >= n || f.d.length < 120 || /kit electrico|metro de cable|foco/.test(nrm(f.n))) return; if (ya.split(" ").indexOf(k) >= 0) return; tiene[k] = 1; L.push(f); }
    if (tema){ fichasPara(tema, 12).forEach(suma); var T = nrm(tema).split(" ").filter(function(w){ return w.length > 3; }).map(function(w){ return w.replace(/s$/, ""); });
      FICHAS.filter(function(f){ var x = nrm(f.n); return T.some(function(w){ return x.indexOf(w) >= 0; }); }).sort(function(){ return Math.random() - .5; }).forEach(suma); }
    var top = vendidos(), tope = Math.max(1, n - 1);
    top.slice(0, 30).forEach(function(p){ if (L.length < tope) fichasPara(p, 1).forEach(suma); });
    var LUZ = FICHAS.filter(esLuz); for (var i = 0; i < 80 && L.length < n; i++) suma(azar(i % 3 === 2 ? FICHAS : LUZ));
    if (L.length < n){ ya = ""; for (i = 0; i < 80 && L.length < n; i++) suma(azar(FICHAS)); }
    return L;
  }
  function lugares(lun, ritmo){
    var hoy = iso(new Date()), R = RITMO[ritmo] || RITMO.normal;
    return R.map(function(x){ return { tipo: x[0], fecha: mas(lun, x[1]), hora: x[0] === "historia" ? "" : "19:00" }; }).filter(function(x){ return x.fecha > hoy; });
  }
  function estacion(f){ var m = +f.slice(5, 7); return m === 12 || m <= 2 ? "verano" : m <= 5 ? "otoño" : m <= 8 ? "invierno" : "primavera"; }
  var EJEMPLOS = "\n\nEJEMPLOS DEL TONO (no copies las frases, copiá la forma):\n«De día es una lámpara. De noche te dibuja toda la pared. La trama de la Parma deja pasar la luz de a poquito, y el comedor queda otro. ¿La pondrías en tostado o en negro?»\n«Si la mesa es larga, una sola queda perdida. Con dos Firenze en línea se ilumina pareja, y nadie come a oscuras en la punta. Mandanos la medida de tu mesa y te decimos cuántas van.»\n«Ese pasillo que siempre queda oscuro tiene arreglo.»";
  function nombre(f){ return f.n.replace(/\s*\d+(?:[.,]\d+)?\s*(?:cm)?\s*x\s*\d.*$/i, "").trim() || f.n; }
  function pedido(S, tema){
    return { c: { cerebro: textoCerebro() + EJEMPLOS, fichas: S.map(function(s, i){ return { numero: i + 1, producto: nombre(s.f), ficha: s.f.d.slice(0, 750) }; }) }, q: "Escribís el Instagram de Nervo Design. En los datos tenés «cerebro» (cómo hablan y ejemplos del tono) y «fichas» (una por contenido, con su número). No saludes ni te presentes.\n\nES " + estacion(S[0].fecha).toUpperCase() + " en Argentina." + (tema ? " TEMA DE LA SEMANA: " + tema + "." : "") +
      "\n\nEscribí " + S.length + (S.length === 1 ? " contenido" : " contenidos") + ", uno por cada pedido y en este orden:\n" +
      S.map(function(s, i){ return (i + 1) + ") " + TIPO[s.tipo].toUpperCase() + " sobre " + nombre(s.f) + ". Enfoque: " + s.ang + "."; }).join("\n") +
      "\n\nREGLAS: escribí como en los ejemplos: una escena o un problema real de la casa, no una ficha técnica. No enumeres medidas ni materiales; como mucho una medida por texto, con números (1,80 m, 50 cm) y solo si ayuda a decidir. Lo que digas del producto tiene que salir de SU ficha, nunca de la de otro; si algo no está, no lo digas. No prometas duración, garantía, precios, promociones ni plazos. Cada contenido arranca distinto y cumple su enfoque. Copy de post, carrusel y reel: 2 a 4 frases cortas y cerrá con una pregunta o invitación suave, distinta cada vez. Copy de historia: una sola frase de menos de 10 palabras. «pasos»: en carrusel, el texto exacto de 4 o 5 placas de menos de 12 palabras, que se lean seguidas como una charla; en reel, 3 o 4 tomas simples para filmar con el celu; en post, qué foto usar; en historia, el sticker y sus opciones. «titulo»: 3 a 6 palabras, solo para que ellas lo reconozcan." +
      "\nRespondé SOLO un JSON, sin nada antes ni después: [{\"titulo\":\"\",\"copy\":\"\",\"pasos\":[\"\"]}]" };
  }
  /* segundo repaso: compara cada texto con su ficha y saca lo que no está */
  function repaso(S, otra){
    function fallo(){ if (!otra) return repaso(S, 1); aviso("Esta vez no llegué a repasar los textos: leelos con atención"); return S; }
    return ia("Sos quien corrige los textos de Nervo Design antes de publicar. En los datos tenés «textos»: cada uno con su ficha. Compará cada texto SOLO con su propia ficha.\nSacá o cambiá cualquier afirmación sobre el producto que su ficha no diga: material, pieza, medida, altura para colgarlo, color, uso o cómo es. Las escenas de la casa y las preguntas están bien. Si un texto ya está bien, devolvelo igual. Mantené el tono, el largo y la cantidad de pasos. Español de Argentina con vos (preferís, tenés, imaginás), nunca tú. También valen los «datos_generales».\nRespondé SOLO un JSON con los " + S.length + " textos en el mismo orden: [{\"titulo\":\"\",\"copy\":\"\",\"pasos\":[\"\"]}]", { datos_generales: cerebro().datos, textos: S.map(function(s, i){ return { numero: i + 1, producto: nombre(s.f), ficha: s.f.d.slice(0, 750), texto: { titulo: s.titulo, copy: s.copy, pasos: s.pasos } }; }) }).then(function(t){
      var L = leerJson(t); if (L.length !== S.length) return fallo();
      S.forEach(function(s, i){ var c = limpio(L[i].copy), p = [].concat(L[i].pasos || []).map(paso).filter(Boolean); if (c.length > s.copy.length * .35) s.copy = c; if (p.length) s.pasos = p; if (limpio(L[i].titulo)) s.titulo = limpio(L[i].titulo); });
      return S;
    }, null).catch(function(){ return fallo(); });
  }
  var MAT = "madera|metal|hierro|rattan|ratan|yute|kraft|algodon|lienzo|lino|seagrass|rafia|bamboo|bambu|mimbre|esterilla|ceramica|vidrio|cuero|terciopelo|cordon".split("|");
  /* control: un número o un «hecho a mano» que no está en la ficha se avisa, no se deja pasar callado */
  function dudas(s){
    var t = s.copy + " " + s.pasos.join(" "), base = s.f.d + " " + s.f.n + " " + cerebro().datos + " " + cerebro().marca, D = [], B = base.match(/\d+(?:[.,]\d+)?/g) || [];
    (t.match(/\d+(?:[.,]\d+)?/g) || []).forEach(function(n){ if (+n.replace(",", ".") <= 5 && n.indexOf(",") < 0) return; if (B.indexOf(n) < 0 && B.indexOf(n.replace(".", ",")) < 0 && B.indexOf(n.replace(",", ".")) < 0 && D.indexOf(n) < 0) D.push(n); });
    if (/(hech|tejid)[oa]s? a mano|artesan/i.test(t) && !/a mano|artesan/i.test(s.f.d + s.f.n)) D.push("«hecho a mano»");
    if (/\$|descuento|% off|cuotas/i.test(t)) D.push("precio o promo");
    var nt = " " + nrm(t) + " ", nf = nrm(s.f.d + " " + s.f.n).replace(/ratan/g, "rattan"); MAT.forEach(function(m){ if (nt.indexOf(" " + m + " ") >= 0 && nf.indexOf(m === "ratan" ? "rattan" : m) < 0) D.push("«" + m + "»"); });
    return D;
  }
  var VOS = { prefieres: "preferís", imaginas: "imaginás", puedes: "podés", tienes: "tenés", quieres: "querés", sabes: "sabés", eliges: "elegís", necesitas: "necesitás", buscas: "buscás", "olvídate": "olvidate", "cuéntanos": "contanos", "escríbenos": "escribinos", "mándanos": "mandanos", pones: "ponés", usas: "usás" };
  function paso(t){ return limpio(t).replace(/^(placa|toma|foto|sticker|paso)\s*\d*\s*[:.\-]\s*/i, "").replace(/^./, function(x){ return x.toUpperCase(); }); }
  function limpio(t){ return String(t || "").replace(/[a-záéíóúñ]+/gi, function(w){ var v = VOS[w.toLowerCase()]; return v ? (w[0] !== w[0].toLowerCase() ? v[0].toUpperCase() + v.slice(1) : v) : w; }).replace(/\*\*/g, "").replace(/^\s*["«]|["»]\s*$/g, "").replace(/([!?])\1+/g, "$1").trim(); }
  function escribir(S, tema, vez){
    var P = pedido(S, tema); return ia(P.q, P.c).then(function(t){
      var L = leerJson(t); if (L.length < S.length) throw new Error("vacío");
      S.forEach(function(s, i){ var x = L[i] || {}; s.titulo = limpio(x.titulo) || s.f.n; s.copy = limpio(x.copy); s.pasos = [].concat(x.pasos || []).map(paso).filter(Boolean); s.foto = s.foto || 0; });
      if (S.some(function(s){ return !s.copy; })) throw new Error("vacío");
      return repaso(S);
    }).then(function(){
      S.forEach(function(s){ s.de = s.copy; s.duda = dudas(s); });
      /* si inventó algo, se lo pide de nuevo una vez solo para ese */
      var M = S.filter(function(s){ return s.duda.length; }); if (!M.length || vez) return S;
      return escribir(M, tema, 1).then(function(){ return S; }, function(){ return S; });
    }).catch(function(e){ if (vez || /429|quota|apagado|sin conexi/i.test(String(e && e.message))) throw e; return escribir(S, tema, 1); });
  }

  /* ---------- pantalla ---------- */
  var css = "#nvc-f{position:fixed;inset:0;z-index:9990;background:rgba(53,38,30,.34);display:flex;align-items:center;justify-content:center;padding:20px;animation:nvcO .18s ease}" +
    "#nvc-f *{box-sizing:border-box;font-family:Outfit,system-ui,sans-serif}" +
    "#nvc-p{background:#fff;color:#35261E;width:min(860px,100%);max-height:calc(100dvh - 40px);border-radius:18px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 70px rgba(53,38,30,.22);animation:nvcS .24s cubic-bezier(.2,.8,.2,1)}" +
    "@keyframes nvcO{from{opacity:0}}@keyframes nvcS{from{transform:translateY(14px);opacity:0}}@media(prefers-reduced-motion:reduce){#nvc-f,#nvc-p,.nvc-c{animation:none!important}}" +
    ".nvc-h{display:flex;align-items:center;gap:12px;padding:18px 20px 12px}.nvc-h h2{margin:0;font-size:20px;font-weight:500;letter-spacing:-.02em;flex:1}.nvc-h p{margin:2px 0 0;font-size:13.5px;color:#7C6A5E;font-weight:400;letter-spacing:0}" +
    ".nvc-x{width:44px;height:44px;margin:-8px -10px -8px 0;border:0;background:none;font-size:24px;line-height:1;color:#7C6A5E;cursor:pointer;border-radius:50%}" +
    ".nvc-b{overflow:auto;-webkit-overflow-scrolling:touch;padding:4px 20px 20px;flex:1}" +
    ".nvc-pie{display:flex;gap:10px;align-items:center;justify-content:flex-end;padding:12px 20px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid #EFE7E0;background:#fff}" +
    ".nvc-1,.nvc-2{min-height:44px;border-radius:11px;padding:0 16px;font-size:14.5px;font-weight:500;cursor:pointer;border:1px solid transparent;white-space:nowrap}.nvc-1{background:#6A4531;color:#fff}.nvc-2{background:#fff;color:#35261E;border-color:#E3D8CE}.nvc-1:disabled,.nvc-2:disabled{opacity:.5;cursor:default}" +
    ".nvc-c{display:grid;grid-template-columns:148px 1fr;gap:16px;padding:16px 0;border-top:1px solid #F0E8E1;animation:nvcS .3s ease}.nvc-c:first-child{border-top:0}" +
    "#nvc-f .nvc-ft{position:relative;align-self:start}.nvc-ft img{width:148px;height:185px;object-fit:cover;border-radius:12px;background:#F5F0E9;display:block}#nvc-f#nvc-f .nvc-ft button{position:absolute;right:6px;bottom:6px;width:auto;margin:0;min-height:36px;padding:0 11px;border:0;border-radius:10px;background:rgba(255,255,255,.94);color:#35261E;font-size:12.5px;font-weight:500;cursor:pointer}" +
    ".nvc-m{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:13px;color:#7C6A5E;margin-bottom:4px}.nvc-m b{background:#FBE6EC;color:#A33E5C;font-weight:500;border-radius:7px;padding:2px 8px;font-size:12.5px}" +
    ".nvc-c h3{margin:0 0 6px;font-size:16.5px;font-weight:500;letter-spacing:-.01em}" +
    ".nvc-ta{width:100%;border:1px solid #E9DFD6;border-radius:11px;padding:10px 12px;font-size:16px;line-height:1.42;color:#35261E;background:#fff;resize:none;overflow:hidden;font-weight:400;display:block}.nvc-ta:focus{outline:2px solid #E7A9BA;outline-offset:0;border-color:transparent}" +
    ".nvc-ps{margin:10px 0 0;padding:0 0 0 18px;font-size:14px;line-height:1.45;color:#5D4B40}.nvc-pt{margin:10px 0 0;font-size:13px;color:#7C6A5E;font-weight:500}.nvc-pt+.nvc-ps{margin-top:4px}" +
    ".nvc-du{margin:8px 0 0;font-size:13px;color:#8A4B17;background:#FDF1E3;border-radius:9px;padding:7px 10px}" +
    ".nvc-ac{display:flex;gap:4px;margin:8px 0 0 -10px}.nvc-ac button{border:0;background:none;color:#A33E5C;font-size:14px;font-weight:500;min-height:40px;padding:0 10px;cursor:pointer;border-radius:9px}.nvc-ac button:last-child{color:#7C6A5E}.nvc-ac button:disabled{opacity:.5}" +
    ".nvc-w{padding:54px 10px 60px;text-align:center;color:#7C6A5E;font-size:15px}.nvc-w img{width:74px;height:74px;border-radius:50%;display:block;margin:0 auto 14px;animation:nvcL 1.8s ease-in-out infinite alternate}@keyframes nvcL{to{transform:translateY(-5px)}}" +
    ".nvc-l{display:block;font-size:14px;font-weight:500;margin:16px 0 6px}.nvc-l:first-child{margin-top:4px}.nvc-hi{font-size:13.5px;color:#7C6A5E;margin:0 0 4px;line-height:1.45}" +
    ".nvc-bar{display:flex;align-items:center;gap:14px;background:#FDEFF3;border:1px solid #F7DCE4;border-radius:14px;padding:12px 14px;margin:0 0 12px;color:#35261E;font-family:Outfit,system-ui,sans-serif}.nvc-bar img{width:42px;height:42px;border-radius:50%;flex:0 0 auto}.nvc-bar div{flex:1;min-width:0}.nvc-bar b{display:block;font-weight:500;font-size:15.5px}.nvc-bar span{font-size:13.5px;color:#7C6A5E}" +
    ".nvc-bar .nvc-2{background:transparent;border-color:transparent;padding:0 8px;color:#A33E5C}" +
    ".nvc-r{display:flex;gap:8px;margin:0 0 6px}.nvc-r button{flex:1;text-align:left;border:1px solid #E9DFD6;background:#fff;border-radius:12px;padding:11px 13px;cursor:pointer;color:#35261E;font-size:15px;font-weight:500;min-height:44px}.nvc-r button small{display:block;font-size:13px;color:#7C6A5E;font-weight:400;margin-top:1px}.nvc-r button[aria-pressed=true]{border-color:#CF6A84;background:#FDEFF3}" +
    ".nvc-in{width:100%;min-height:44px;border:1px solid #E9DFD6;border-radius:11px;padding:0 12px;font-size:16px;color:#35261E;background:#fff}" +
    ".nvc-av{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:9999;background:#35261E;color:#fff;font:400 14.5px/1.35 Outfit,system-ui,sans-serif;padding:11px 16px;border-radius:12px;max-width:min(88vw,420px);text-align:center}" +
    "@media(max-width:640px){#nvc-f{padding:0;align-items:flex-end}#nvc-p{max-height:calc(100dvh - 28px - env(safe-area-inset-top,0px));border-radius:18px 18px 0 0}.nvc-h{padding:16px 16px 10px}.nvc-b{padding:4px 16px 16px}.nvc-pie{padding-left:16px;padding-right:16px}.nvc-pie .nvc-1{flex:1}.nvc-c{grid-template-columns:84px 1fr;gap:12px}.nvc-ft img{width:84px;height:105px;border-radius:10px}#nvc-f#nvc-f .nvc-ft button{position:static;width:84px;margin-top:4px;padding:0;background:none;color:#A33E5C;min-height:36px}.nvc-bar{flex-wrap:wrap}.nvc-bar div{flex:1 1 calc(100% - 60px)}.nvc-bar .nvc-1{flex:1}}";
  var st = h("style"); st.id = "nvc-css"; st.textContent = css; document.head.append(st);
  function cara(){ var i = h("img"); i.alt = ""; i.src = window.__nvLuciImg || "img/icon-n-192.png"; return i; }
  function crece(t){ t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; }
  function hoja(tit, sub, cerrarOk){
    var ant = document.getElementById("nvc-f"); if (ant) ant.remove(); var foco = document.activeElement;
    var f = h("div"), p = h("div"), hd = h("div", "nvc-h"), t = h("div"), b = h("div", "nvc-b"), pie = h("div", "nvc-pie"); f.id = "nvc-f"; p.id = "nvc-p"; p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true"); p.setAttribute("aria-label", tit); t.style.flex = "1";
    var h2 = h("h2", "", tit), s = h("p", "", sub || ""); t.append(h2, s);
    function chau(){ f.remove(); document.removeEventListener("keydown", esc, true); try { foco && foco.focus(); } catch(e){} }
    function cerrar(){ if (cerrarOk && !cerrarOk()) return; chau(); }
    function esc(e){ if (e.key === "Escape" && document.contains(f)){ e.stopPropagation(); cerrar(); } }
    var x = btn("×", "nvc-x", cerrar); x.setAttribute("aria-label", "Cerrar"); hd.append(t, x); p.append(hd, b, pie); f.append(p); document.body.append(f); document.addEventListener("keydown", esc, true);
    f.onclick = function(e){ if (e.target === f) cerrar(); };
    return { b: b, pie: pie, sub: s, chau: chau, viva: function(){ return document.contains(f); } };
  }

  function abrirCerebro(){
    var H = hoja("Cerebro de Nervo", "Con esto escribe Luci. Lo que cambien acá vale para todo lo que escriba después.");
    H.b.append(h("p", "nvc-w", "Abriendo…"));
    leerCerebro().then(function(){
      if (!H.viva()) return; H.b.replaceChildren(); if (!CER){ H.b.append(h("p", "nvc-w", "No pude abrirlo. Revisá la conexión y probá de nuevo.")); return; }
      var c = cerebro(), T = {};
      CAMPOS.forEach(function(k){ var l = h("label", "nvc-l", k[1]), a = h("textarea", "nvc-ta"); a.id = "nvc-" + k[0]; l.htmlFor = a.id; a.rows = k[2]; a.value = c[k[0]]; a.oninput = function(){ crece(a); }; T[k[0]] = a; H.b.append(l, a); crece(a); });
      H.b.append(h("p", "nvc-hi", "Además conoce las fichas de los productos de la tienda, y aprende de los textos que ustedes le corrigen."));
      H.b.lastChild.style.marginTop = "14px";
      requestAnimationFrame(function(){ CAMPOS.forEach(function(k){ crece(T[k[0]]); }); });
      var g = btn("Guardar", "nvc-1", function(){ var d = {}; CAMPOS.forEach(function(k){ d[k[0]] = T[k[0]].value.trim() || BASE[k[0]]; }); g.disabled = true; guardarCerebro(d).then(function(){ H.chau(); aviso("Guardado ✓ Luci ya escribe con esto"); }, function(){ g.disabled = false; aviso("No se pudo guardar. Probá de nuevo."); }); }); H.pie.append(g);
    });
  }

  function armar(lun){
    var hoy = iso(new Date()), L = lun || lunes(); if (lugares(L, "normal").length < 3) L = L < lunes(hoy) ? lunes(hoy) : L; while (lugares(L, "normal").length < 3) L = mas(L, 7);
    var S = null, ritmo = "normal", tocado = false, ocupada = false;
    var H = hoja("Armar la semana", "Del " + dia(L).replace(/^\S+ /, "") + " al " + dia(mas(L, 6)).replace(/^\S+ /, ""), function(){ return !(S && S.length) || confirm("¿Cerrar sin guardar la semana?"); });
    var tema = String((((ST().config || []).filter(function(x){ return x.id === "ig"; })[0] || {}).datos || {}).semanas && ST().config.filter(function(x){ return x.id === "ig"; })[0].datos.semanas[L] || "");
    function inicio(msg){
      S = null; H.b.replaceChildren(); H.pie.replaceChildren();
      if (msg) H.b.append(h("p", "nvc-du", msg));
      var r = h("div", "nvc-r"); [["tranqui", "Tranqui", "2 publicaciones y 2 historias"], ["normal", "Completa", "3 publicaciones y 3 historias"]].forEach(function(o){ var b = btn(o[1], "", function(){ ritmo = o[0]; [].forEach.call(r.children, function(x){ x.setAttribute("aria-pressed", x === b); }); }); b.append(h("small", "", o[2])); b.setAttribute("aria-pressed", ritmo === o[0]); r.append(b); });
      var l = h("label", "nvc-l", "¿Algún tema? (opcional)"), i = h("input", "nvc-in"); i.id = "nvc-tema"; l.htmlFor = i.id; i.value = tema; i.placeholder = "Ej: dormitorios, apliques, Firenze"; i.oninput = function(){ tema = i.value.trim(); }; i.onkeydown = function(e){ if (e.key === "Enter") ir(); };
      H.b.append(h("span", "nvc-l", "¿Cuánto quieren publicar?"), r, l, i, h("p", "nvc-hi", "Si lo dejan vacío, elijo entre lo que más se vende y lo que no mostraron en el último mes.")); H.b.lastChild.style.marginTop = "8px";
      H.pie.append(btn("Escribir la semana", "nvc-1", ir));
    }
    function ir(){
      H.pie.replaceChildren(); H.b.replaceChildren(); var w = h("div", "nvc-w"); w.append(cara(), h("span", "", "Estoy eligiendo productos, escribiendo y revisando que todo sea cierto. Tardo unos segundos.")); H.b.append(w);
      preparar().then(function(){
        if (!FICHAS || !FICHAS.length) throw new Error("sin fichas");
        var lu = lugares(L, ritmo), P = elegir(lu.length, tema); var ya = []; lu.forEach(function(s, i){ s.f = P[i % P.length]; s.ang = enfoque(s.tipo, s.f, ya); ya.push(s.ang); }); return escribir(lu, tema);
      }).then(function(R){ if (!H.viva()) return; S = R; lista(); }, function(e){ if (H.viva()) inicio(porque(e)); });
    }
    function tarjeta(s){
      var c = h("div", "nvc-c"), ft = h("div", "nvc-ft"), im = h("img"), d = h("div"); im.alt = s.f.n; im.src = s.f.f[s.foto] || ""; im.loading = "lazy"; ft.append(im);
      if (s.f.f.length > 1) ft.append(btn("Otra foto", "", function(){ s.foto = (s.foto + 1) % s.f.f.length; im.src = s.f.f[s.foto]; }));
      var m = h("div", "nvc-m"); m.append(h("b", "", TIPO[s.tipo]), document.createTextNode(dia(s.fecha) + (s.hora ? " · " + s.hora : "") + " · " + s.f.n));
      var a = h("textarea", "nvc-ta"); a.value = s.copy; a.setAttribute("aria-label", "Texto: " + s.titulo); a.rows = 2; a.oninput = function(){ s.copy = a.value; crece(a); };
      d.append(m, h("h3", "", s.titulo), a);
      if (s.pasos.length){ d.append(h("p", "nvc-pt", s.tipo === "carrusel" ? "Placas" : s.tipo === "reel" ? "Qué filmar" : s.tipo === "historia" ? "Sticker" : "Foto")); var o = h("ol", "nvc-ps"); if (s.tipo === "post" || s.tipo === "historia") o.style.cssText = "list-style:none;padding:0"; s.pasos.forEach(function(x){ o.append(h("li", "", x)); }); d.append(o); }
      if (s.duda.length) d.append(h("p", "nvc-du", "Revisen esto antes de publicar, no está en la ficha: " + s.duda.join(", ")));
      var ac = h("div", "nvc-ac"), otra = btn("Otra idea", "", function(){
        if (ocupada) return; ocupada = true; otra.disabled = true; otra.textContent = "Escribiendo…"; var va = S.map(function(x){ return x.f; }), n = null; for (var i = 0; i < 40 && !n; i++){ var z = elegir(S.length + 3, tema).filter(function(f){ return va.indexOf(f) < 0; }); n = z.length ? azar(z) : null; }
        var x = { tipo: s.tipo, fecha: s.fecha, hora: s.hora, f: n || s.f }; x.ang = enfoque(x.tipo, x.f, [s.ang]);
        escribir([x], tema).then(function(){ var k = S.indexOf(s); if (k >= 0){ S[k] = x; c.replaceWith(tarjeta(x)); alto(); } }, function(e){ otra.disabled = false; otra.textContent = "Otra idea"; aviso(porque(e)); }).then(function(){ ocupada = false; }); });
      ac.append(otra, btn("Sacar", "", function(){ S = S.filter(function(x){ return x !== s; }); c.remove(); if (!S.length) inicio(); else pie(); })); d.append(ac); c.append(ft, d); return c;
    }
    function alto(){ [].forEach.call(H.b.querySelectorAll(".nvc-ta"), crece); }
    function pie(){ H.pie.replaceChildren(btn("Descartar", "nvc-2", function(){ if (confirm("¿Descartar estos textos y empezar de nuevo?")) inicio(); }), btn("Guardar en el calendario", "nvc-1", guardar)); }
    function lista(){ H.b.replaceChildren.apply(H.b, S.map(tarjeta)); H.b.scrollTop = 0; alto(); pie(); }
    function guardar(e){
      if (tocado || ocupada) return; tocado = true; var b = e.currentTarget, now = Date.now(); b.disabled = true; b.textContent = "Guardando…";
      var F = S.map(function(s, i){ return { id: "lu" + now.toString(36) + i, fecha: s.fecha, hora: s.hora, tipo: s.tipo, estado: "armando", titulo: s.titulo, copy: s.copy.trim(), media: s.f.f.slice(s.foto).concat(s.f.f.slice(0, s.foto)).slice(0, s.tipo === "carrusel" ? 5 : 1).map(function(u){ return { id: u, tipo: "img", nombre: s.f.n }; }), nota: s.pasos.length ? (s.tipo === "carrusel" ? "Placas:\n" : s.tipo === "reel" ? "Qué filmar:\n" : "") + s.pasos.map(function(x, k){ return s.tipo === "carrusel" || s.tipo === "reel" ? (k + 1) + ". " + x : x; }).join("\n") : "", resp: "ambas", creado: now + i, cambiado: now, por: soy() }; });
      window.__nvLocal.guardarVarios(["contenido", F.map(function(x){ return Object.assign({}, x, { media: JSON.stringify(x.media) }); })]).then(function(){
        var C = ST().contenido = ST().contenido || []; F.forEach(function(x){ if (!C.some(function(y){ return y.id === x.id; })) C.push(x); });
        var ej = S.filter(function(s){ return s.copy.trim() && s.copy.trim() !== s.de; }).map(function(s){ return s.copy.trim().slice(0, 400); });
        if (ej.length && CER) guardarCerebro({ ej: (CER.ej || []).concat(ej).slice(-8) }).then(null, function(){});
        ST().ctWeek = L; ST().ctView = "semana"; H.chau(); try { N().render(); } catch(x){} aviso("Listo ✓ La semana quedó en el calendario");
      }, function(){ tocado = false; b.disabled = false; b.textContent = "Guardar en el calendario"; aviso("No se pudo guardar. No se perdió nada: probá de nuevo."); });
    }
    inicio();
  }
  /* tarjeta de arriba en Contenido: la llama la pantalla al dibujarse, así no aparece después */
  function barra(list, lun){
    var L = lun || lunes(), n = (ST().contenido || []).filter(function(x){ return x.fecha >= L && x.fecha <= mas(L, 6) && x.tipo !== "mail"; }).length, b = h("div", "nvc-bar"), t = h("div");
    t.append(h("b", "", n ? "Esta semana tiene " + n + (n === 1 ? " contenido" : " contenidos") : "¿Les armo la semana?"), h("span", "", n ? "Puedo sumar más ideas ya escritas." : "Elijo productos, fotos y escribo los textos. Ustedes aprueban."));
    b.append(cara(), t, btn("Cerebro", "nvc-2", abrirCerebro), btn(n ? "Sumar ideas" : "Armar la semana", "nvc-1", function(){ armar(L); })); list.append(b);
  }
  window.__nvCont = { barra: barra, armar: armar, cerebro: abrirCerebro };
  window.__nvCerebro = { preparar: preparar, texto: textoCerebro, fichas: fichasPara, _pedido: pedido, _escribir: escribir, _elegir: elegir, _dudas: dudas };
})();
