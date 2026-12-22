/* Chat nuevo: lista + conversación, como WhatsApp en el celu y Slack en la compu.
   Usa los mismos mensajes, canales y funciones de siempre (window.__nvChA); acá solo está la pantalla.
   Cada mensaje se dibuja una vez y se vuelve a tocar solamente si cambió: por eso no titila. */
(function(){
  if (window.__nvCN || !window.__nvChA) return;
  var A = window.__nvChA, S = A.S, U = null, R = document.documentElement;
  var F = { filtro: "todos", q: "", cita: null, edita: null, desde: null, n: 80, panel: "", abajo: true, escribe: {} };
  function celu(){ return innerWidth <= 900; }
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (t === "button") e.type = "button"; return e; }
  function pon(e, x){ if (e.textContent !== x) e.textContent = x; }
  var IC = {
    mov: '<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>', min: '<path d="M6 8h12l1 12H5L6 8zM9 8a3 3 0 0 1 6 0"/>', may: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M10 20v-6h4v6"/>',
    recl: '<path d="M12 4l9 16H3L12 4zM12 10v4M12 17v.01"/>', prov: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.500h18M7 15h3"/>', env: '<path d="M2 7h12v10H2zM14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    mej: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100"/><circle cx="12" cy="12" r="3.500"/>', fac: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9.500 8h5M9.500 12h5"/>', dm: '<path d="M4 5h16v11H9l-5 4V5z"/>',
    lupa: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>', atras: '<path d="M15 5l-7 7 7 7"/>', info: '<path d="M4 6h10M4 12h16M4 18h12M18 4.500v3"/>', mas: '<path d="M12 5v14M5 12h14"/>', cara: '<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14.500a4.200 4.200 0 0 0 7 0M9 10v.01M15 10v.01"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>', envia: '<path d="M12 19V5M6 11l6-6 6 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', resp: '<path d="M9 7l-5 5 5 5M4 12h10a6 6 0 0 1 6 6"/>', puntos: '<path d="M6 12v.01M12 12v.01M18 12v.01"/>',
    pin: '<path d="M9 4h6l-1 6 3 3v2H7v-2l3-3-1-6zM12 15v5"/>', tarea: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 12l2.500 2.500 4.500-5"/>', hilo: '<path d="M4 5h16v10H9l-5 4V5zM8 9h8M8 12h5"/>', copia: '<rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M16 8V4H4v12h4"/>', lapiz: '<path d="M4 20l1-4L16 5l3 3L8 19l-4 1z"/>', tacho: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>', baja: '<path d="M6 9l6 6 6-6"/>', campana: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2zM10 20.500h4"/>'
  };
  function ico(k, t){ var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", t || 20); s.setAttribute("height", t || 20); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "cn-ic"); s.innerHTML = IC[k] || IC.dm; return s; }
  function btn(c, k, titulo, fn, t){ var b = h("button", c); b.append(ico(k, t)); b.title = titulo; b.setAttribute("aria-label", titulo); b.onclick = fn; return b; }
  var TINTA = { mov: ["#E9F0EA", "#4E6B52"], min: ["#FCE7EC", "#B14D69"], may: ["#E6EEF2", "#48697A"], recl: ["#FBE9E4", "#A9533D"], prov: ["#EFE8F4", "#6E5489"], env: ["#EAF0E4", "#5C7349"], mej: ["#F1ECE7", "#6B5047"], fac: ["#F7EDDF", "#8A6433"], dm: ["#FCE7EC", "#B14D69"] };
  function canal(k){ return A.CH_CANALES.find(function(c){ return c[0] === k; }) || A.CH_CANALES[0]; }
  function otra(){ return S.soy === "euge" ? "pau" : "euge"; }
  function nombreCanal(k){ return k === "dm" ? (A.NAMES[otra()] || "Directo") : canal(k)[1]; }
  function sub(k){ return { mov: "Pagos, cobros y ventas para cargar", min: "Ventas minoristas", may: "Pedidos mayoristas", recl: "Reclamos y devoluciones", prov: "Pedidos y pagos a proveedores", env: "Envíos y etiquetas", mej: "Ideas para el tablero", fac: "Facturación" }[k] || ""; }
  function gente(por){ return window.__nvGente ? window.__nvGente(A.NAMES[por] || por) : null; }
  function autor(por){ return por === "web" ? "Tienda Nube" : por === "luci" ? "Luci" : por === "catalogo" ? "Web mayorista" : (A.NAMES[por] || por || "—"); }
  function avatar(por, c){
    var a = h("span", "cn-av " + (c || "")), g = gente(por), f = por === "web" ? "img/tiendanube.svg" : por === "luci" ? window.__nvLuciImg : g && g.foto;
    if (f){ var im = h("img"); im.alt = ""; im.src = f; a.append(im); a.classList.add("foto"); if (por === "luci") a.classList.add("luci"); }
    else { a.textContent = por === "grass" ? "🌿" : por === "catalogo" ? "🧺" : autor(por).slice(0, 1).toUpperCase(); a.style.setProperty("background", (g && g.color) || A.CH_P[por] || "#EFE6DD", "important"); if (por === "grass" || por === "catalogo") a.style.setProperty("background", "#EEF3EA", "important"); }
    if (g && g.linea) a.classList.add("on");
    return a;
  }
  function limpio(t){ return String(t || "").replace(/^(>.*\n?)+/, "").replace(/\*\*|__|~~|`/g, "").replace(/\s+/g, " ").trim(); }
  function previa(x){ return limpio(x.texto) || ((x.adj || []).length ? (/^image/.test(x.adj[0].t || "") ? "📷 Foto" : /^audio/.test(x.adj[0].t || "") ? "🎤 Audio" : "📎 " + (x.adj[0].n || "Archivo")) : ""); }
  function vivos(k){ return S.chat.m.filter(function(x){ return !x.borrado && (!k || x.canal === k); }); }
  function cuando(t){ var d = A.chDia(t); return d === "Hoy" ? A.chHora(t) : d.replace(/^([^\d]+) (\d+\/\d+)$/, function(m, a, b){ return Date.now() - t < 6 * 864e5 ? a : b; }); }

  /* pone, cambia o saca solo lo que hace falta */
  function acomodar(caja, L){
    var hay = {}, i, e = caja.firstChild, sig;
    while (e){ if (e.__k) hay[e.__k] = e; e = e.nextSibling; }
    var pos = caja.firstChild;
    for (i = 0; i < L.length; i++){
      var q = L[i], v = hay[q.k];
      if (v && v.__s === q.s){ delete hay[q.k]; if (v === pos) pos = pos.nextSibling; else caja.insertBefore(v, pos); continue; }
      var n = q.f(v); n.__k = q.k; n.__s = q.s; delete hay[q.k];
      if (v){ if (v === pos) pos = v.nextSibling; if (v !== n) caja.replaceChild(n, v); if (n.nextSibling !== pos) caja.insertBefore(n, pos); }
      else { if (caja.__lista) n.classList.add("cn-entra"); caja.insertBefore(n, pos); }
    }
    while (pos){ sig = pos.nextSibling; pos.remove(); pos = sig; }
    caja.__lista = 1;
  }

  /* ---------- lista de conversaciones ---------- */
  function filas(){
    var L = A.CH_CANALES.filter(function(c){ return c[0] !== "luci"; }).map(function(c){ var m = vivos(c[0]), u = m[m.length - 1]; return { k: c[0], n: nombreCanal(c[0]), u: u, t: u ? u.creado : 0, no: enCanal(c[0]) ? 0 : A.chNoLeidos(c[0]) }; });
    var top = { mov: 3, dm: 1 };
    L.sort(function(a, b){ return (top[b.k] || 0) - (top[a.k] || 0) || b.t - a.t; });
    var lu = window.__nvLuciInfo && window.__nvLuciInfo();
    if (lu) L.splice(L[0] && L[0].k === "mov" ? 1 : 0, 0, { k: "luci", n: "Luci", t: lu.t, tx: lu.tx || "Tu compañera para compras, pagos y stock", no: lu.n });
    return L;
  }
  function enCanal(k){ return S.chat.canal === k && !F.luci && (S.chat.mv === "canal" || !celu()); }
  function pintarLista(){
    var L = filas(), sin = L.reduce(function(a, x){ return a + (x.no ? 1 : 0); }, 0), P = A.chPendResp().filter(function(x){ return Date.now() - x.creado < 30 * 864e5; }), q = F.q.trim().toLowerCase(), out = [];
    pon(U.fNo, "No leídos" + (sin ? " " + sin : "")); pon(U.fRe, "Para responder" + (P.length ? " " + P.length : ""));
    [["todos", U.fTo], ["no", U.fNo], ["resp", U.fRe]].forEach(function(z){ z[1].classList.toggle("on", F.filtro === z[0]); });
    U.filtros.hidden = !!q; U.limpia.hidden = !q;
    if (!q && F.filtro === "resp"){
      if (!P.length) out.push(vacio("Estás al día. No hay mensajes para responder."));
      P.forEach(function(x){ out.push({ k: "r" + x.id, s: x.texto + x.creado, f: function(){ var b = fila(avatar(x.por), autor(x.por), cuando(x.creado), previa(x) || "Archivo", 0), ok = h("span", "cn-listo", "Listo"); ok.setAttribute("role", "button"); ok.title = "Marcar como respondido"; ok.onclick = function(e){ e.stopPropagation(); A.chReac(x, "✅"); }; b.querySelector(".cn-f2").append(ok); b.querySelector("b").append(h("i", null, " · " + nombreCanal(x.canal))); b.onclick = function(){ ir(x); }; return b; } }); });
    } else {
      L.filter(function(x){ return (!q || x.n.toLowerCase().indexOf(q) >= 0) && (q || F.filtro !== "no" || x.no || enCanal(x.k)); }).forEach(function(x){
        var tx = x.tx || (x.u ? (x.k === "dm" && x.u.por !== S.soy ? "" : (x.u.por === S.soy ? "Vos" : autor(x.u.por)) + ": ") + previa(x.u) : "Sin mensajes todavía"), on = x.k === "luci" ? !!F.luci && !celu() : enCanal(x.k) && !celu(), g = x.k === "dm" ? gente(otra()) : null, es = escribiendo(x.k);
        out.push({ k: "c" + x.k, s: [tx, x.t && cuando(x.t), x.no, on, es, g && g.foto, g && g.linea].join("|"), f: function(){
          var av; if (x.k === "luci") av = avatar("luci"); else if (x.k === "dm") av = avatar(otra()); else { av = h("span", "cn-av ca"); av.append(ico(x.k, 21)); var c = TINTA[x.k] || TINTA.mej; av.style.setProperty("background", c[0], "important"); av.style.setProperty("color", c[1], "important"); }
          var b = fila(av, x.n, x.t ? cuando(x.t) : "", es || tx, x.no); if (on) b.classList.add("on"); if (es) b.classList.add("esc"); b.dataset.canal = x.k;
          b.onclick = function(){ x.k === "luci" ? abrirLuci() : abrir(x.k); }; return b; } });
      });
      if (q){
        var M = vivos().filter(function(m){ return String(m.texto || "").toLowerCase().indexOf(q) >= 0; }).sort(function(a, b){ return b.creado - a.creado; }).slice(0, 40);
        out.push({ k: "tit", s: M.length ? "m" : "n", f: function(){ return h("div", "cn-tit", M.length ? "Mensajes" : "No encontré mensajes con eso"); } });
        M.forEach(function(m){ out.push({ k: "b" + m.id, s: q + m.texto, f: function(){ var t = limpio(m.texto), i = Math.max(0, t.toLowerCase().indexOf(q) - 28), b = fila(avatar(m.por), nombreCanal(m.canal), cuando(m.creado), "", 0), p = b.querySelector(".cn-pv"); p.textContent = ""; var s = (i ? "…" : "") + t.slice(i, i + 110), j = s.toLowerCase().indexOf(q); if (j < 0) p.textContent = s; else p.append(s.slice(0, j), h("mark", null, s.slice(j, j + q.length)), s.slice(j + q.length)); b.onclick = function(){ ir(m); }; return b; } }); });
      } else if (F.filtro === "no" && !out.length) out.push(vacio("No tenés mensajes sin leer."));
    }
    acomodar(U.filas, out);
  }
  function vacio(t){ return { k: "vacio", s: t, f: function(){ return h("p", "cn-vac", t); } }; }
  function fila(av, n, t, p, no){
    var b = h("button", "cn-fila"), x = h("span", "cn-ftx"), a = h("span", "cn-f1"), c = h("span", "cn-f2");
    a.append(h("b", null, n), h("time", null, t)); c.append(h("span", "cn-pv", p)); if (no){ c.append(h("em", "cn-num", no > 99 ? "99+" : no)); b.classList.add("nuevo"); }
    x.append(a, c); b.append(av, x); return b;
  }

  /* ---------- mensajes ---------- */
  function escribiendo(k){ var n = F.escribe[k]; return n ? (k === "dm" ? "Escribiendo…" : n + " está escribiendo…") : ""; }
  function texto(x){ var b = A.chTexto(x.texto); b.className = "cn-tx"; if (window.__nvFormato) window.__nvFormato(b); return b; }
  function reacs(x){ return Object.keys(x.reac || {}).filter(function(k){ return k.slice(0, 2) !== "__" && Array.isArray(x.reac[k]) && x.reac[k].length; }); }
  function soloEmoji(t){ try { return /^(?:\p{Extended_Pictographic}|\uFE0F|\u200D|[\u{1F3FB}-\u{1F3FF}]|\s){1,12}$/u.test(t || "") && !/\d/.test(t); } catch(e){ return false; } }
  function mensaje(x, o){
    var mio = x.por === S.soy, w = h("div", "cn-m" + (mio ? " mio" : "") + (o.pri ? " pri" : "") + (o.ult ? " ult" : "") + (/^\s*✅\s*TODO ACTUALIZADO/i.test(x.texto || "") ? " fin" : "")); w.dataset.id = x.id;
    if (!mio) w.append(o.ult ? avatar(x.por, "ch") : h("span", "cn-av ch no"));
    var g = h("div", "cn-g"), s = h("div", "cn-glo"); g.append(s); w.append(g);
    if (o.pri && !mio && x.canal !== "dm"){ var nb = h("b", "cn-au" + (x.por === "web" ? " tn" : ""), autor(x.por)); s.append(nb); }
    var tx = String(x.texto || "").trim(), ad = (x.adj || []).filter(function(a){ return a && a.id; });
    if (tx) s.append(texto(x)); if (ad.length){ var aw = A.chAdj(ad); aw.className = "cn-adj"; s.append(aw); }
    if (!tx && ad.length && ad.every(function(a){ return /^image/.test(a.t || ""); })) s.classList.add("solo");
    if (tx && !ad.length && soloEmoji(tx)) s.classList.add("emo");
    if (o.chip){ var c = h("button", "cn-chip " + o.chip[1], o.chip[0].replace(/^[●✓✖]\s*/, "")); c.onclick = function(e){ e.stopPropagation(); var b = document.getElementById("tab-mov"); if (b) b.click(); }; c.title = "Ver en Movimientos"; s.append(h("div", "cn-br"), c); }
    var p = h("span", "cn-pie"); if (x.reac && x.reac.__pin) p.append(ico("pin", 12)); if (x.editado) p.append(h("i", null, "editado")); p.append(h("time", null, A.chHora(x.creado)));
    if (mio && !o.hilo){ var v = h("span", "cn-vis" + (o.visto ? " si" : "")); v.innerHTML = '<svg viewBox="0 0 18 12" width="16" height="11"><path d="M1 6.500l3.500 3.500L11 3"/>' + (o.visto ? '<path d="M7.500 9.500l.7.700L15.500 3"/>' : "") + '</svg>'; v.title = o.visto ? "Visto por " + (A.NAMES[otra()] || "") : "Enviado"; p.append(v); }
    s.append(p);
    var rs = reacs(x); if (rs.length){ var rw = h("div", "cn-rs"); rs.forEach(function(e){ var b = h("button", x.reac[e].indexOf(S.soy) >= 0 ? "mia" : "", e + (x.reac[e].length > 1 ? " " + x.reac[e].length : "")); b.title = x.reac[e].map(function(z){ return A.NAMES[z] || z; }).join(", "); b.onclick = function(ev){ ev.stopPropagation(); A.chReac(x, e); }; rw.append(b); }); g.append(rw); }
    if (o.nr){ var hb = h("button", "cn-hb"); hb.append(ico("hilo", 15), h("span", null, o.nr + (o.nr === 1 ? " respuesta" : " respuestas"))); hb.onclick = function(){ hilo(x); }; g.append(hb); }
    if (!o.hilo){ var ac = h("div", "cn-ac"); ac.append(btn("", "cara", "Reaccionar", function(e){ e.stopPropagation(); emojis(ac, x); }, 18), btn("", "resp", "Responder", function(e){ e.stopPropagation(); citar(x); }, 18), btn("", "puntos", "Más opciones", function(e){ e.stopPropagation(); menu(x, ac); }, 18)); s.append(ac); }
    return w;
  }
  function pintarMensajes(){
    var c = S.chat.canal, T = vivos(c).filter(function(x){ return !A.chP(x); }), L = T.slice(-F.n), out = [], dia = "", ant = null, vt = +(((S.chat.vistos || {})[otra()] || {})[c]) || 0, yaNuevo = false;
    if (!T.length) out.push({ k: "v", s: c + S.chat.ok + S.chat.err, f: function(){ var v = h("div", "cn-cero"); v.append(h("b", null, S.chat.ok ? "Todavía no hay mensajes" : S.chat.err ? "No pude abrir el chat" : "Cargando mensajes…")); if (S.chat.ok) v.append(h("span", null, "Escribí el primero acá abajo.")); return v; } });
    if (T.length > L.length) out.push({ k: "mas", s: "" + (T.length - L.length), f: function(){ var b = h("button", "cn-ant", "Ver mensajes anteriores"); b.onclick = masViejos; return b; } });
    L.forEach(function(x, i){
      var d = A.chDia(x.creado), sg = L[i + 1], corte = false;
      if (d !== dia){ dia = d; corte = true; out.push({ k: "d" + new Date(x.creado).toDateString(), s: d, f: function(){ var e = h("div", "cn-dia"); e.append(h("span", null, d)); return e; } }); }
      if (!yaNuevo && F.desde != null && x.creado > F.desde && x.por !== S.soy){ yaNuevo = true; corte = true; out.push({ k: "nuevos", s: "1", f: function(){ var e = h("div", "cn-nue"); e.append(h("span", null, "Mensajes nuevos")); return e; } }); }
      var o = { pri: corte || !ant || ant.por !== x.por || x.creado - ant.creado > 3e5, ult: !sg || sg.por !== x.por || sg.creado - x.creado > 3e5 || A.chDia(sg.creado) !== d, visto: vt >= x.creado, nr: A.chRespuestas(x.id).length, chip: c === "mov" && window.__nvMovChip ? window.__nvMovChip(x.id) : null };
      ant = x; var g = gente(x.por);
      out.push({ k: x.id, s: JSON.stringify([x.texto, x.editado, x.reac, (x.adj || []).length, o, g && g.linea, g && (g.foto || "").length]), f: function(){ return mensaje(x, o); } });
    });
    var B = U.lista, cerca = F.abajo || B.scrollHeight - B.scrollTop - B.clientHeight < 90;
    acomodar(B, out);
    if (cerca) bajar(); boton();
  }
  function masViejos(){ var B = U.lista, a = B.scrollHeight - B.scrollTop; F.n += 120; F.abajo = false; B.__lista = 0; pintarMensajes(); B.scrollTop = B.scrollHeight - a; }
  function bajar(){ var B = U.lista; B.scrollTop = B.scrollHeight; F.abajo = true; }
  function boton(){ var B = U.lista, l = B.scrollHeight - B.scrollTop - B.clientHeight > 260; U.baja.classList.toggle("si", l); }

  function pintarCabeza(){
    var c = S.chat.canal, g = c === "dm" ? gente(otra()) : null, es = escribiendo(c), s = es || (g ? (g.estado || (g.linea ? "En línea" : "Mensaje directo")) : sub(c)), k = c + "|" + (g && g.foto || "").length + (g && g.linea);
    if (U.cab.dataset.k !== k){ U.cab.dataset.k = k; var av; if (c === "dm") av = avatar(otra()); else { av = h("span", "cn-av ca"); av.append(ico(c, 19)); var t = TINTA[c] || TINTA.mej; av.style.setProperty("background", t[0], "important"); av.style.setProperty("color", t[1], "important"); } U.cAv.replaceChildren(av); }
    pon(U.cN, nombreCanal(c)); pon(U.cS, s); U.cS.classList.toggle("esc", !!es);
    var n = A.tkPend(c), P = vivos(c).filter(function(x){ return x.reac && x.reac.__pin; }).sort(function(a, b){ return (b.reac.__pin[1] || 0) - (a.reac.__pin[1] || 0); }), p = P[0];
    pon(U.cT, n ? String(n) : ""); U.cT.hidden = !n;
    U.fijo.hidden = !p; if (p){ pon(U.fijoT, autor(p.por) + ": " + previa(p)); U.fijo.onclick = function(){ P.length > 1 ? panel("info") : saltar(p.id); }; pon(U.fijoN, P.length > 1 ? "+" + (P.length - 1) : ""); }
  }
  var PEDIDO = 0;
  function pintar(){ if (!U || !U.w.isConnected) return; S.chat.ui = U.ui;
    if (U.canal !== S.chat.canal) entrar(S.chat.canal);
    R.classList.toggle("cn-dentro", S.chat.mv === "canal" && celu()); U.w.classList.toggle("dentro", S.chat.mv === "canal");
    pintarLista(); pintarCabeza();
    if (S.chat.mv === "canal" || !celu()){ pintarMensajes(); if (!document.hidden && !F.luci) leido(S.chat.canal); }
    pintarPanel(); A.chBadge();
  }
  function pronto(){ if (PEDIDO) return; PEDIDO = requestAnimationFrame(function(){ PEDIDO = 0; try { pintar(); } catch(e){ console.warn("chat:", e); } }); }
  function leido(k){ if (A.chNoLeidos(k)) A.chSetVisto(k); A.chVistoServer(k); }

  /* ---------- moverse ---------- */
  function entrar(k){ U.canal = k; F.desde = A.chNoLeidos(k) ? (+A.chVisto()[k] || 0) : null; F.n = 80; F.abajo = true; F.cita = F.edita = null; U.lista.replaceChildren(); U.lista.__lista = 0; U.ta.value = (S.chat.draft && S.chat.draft[k]) || ""; pie(); crecer(); cerrarPop(); if (F.panel === "hilo") F.panel = ""; }
  function abrir(k){ luciFuera(); S.chat.canal = k; S.chat.mv = "canal"; try { localStorage.setItem("ch_canal", k); } catch(e){} U.canal = null; pintar(); bajar(); if (!celu()) U.ta.focus(); else window.scrollTo(0, 0); }
  function volver(){ S.chat.mv = "lista"; F.panel = ""; U.ta.blur(); pintar(); }
  function abrirLuci(){ F.luci = !celu(); if (window.__nvLuciChat) window.__nvLuciChat(); pintar(); }
  function luciFuera(){ if (F.luci){ F.luci = false; if (window.__nvLuciCerrar) window.__nvLuciCerrar(); } }
  function ir(x){ var p = A.chP(x), id = p || x.id; if (S.chat.canal !== x.canal || !(S.chat.mv === "canal" || !celu()) || F.luci) abrir(x.canal); if (p){ var par = S.chat.m.find(function(z){ return z.id === p; }); if (par) hilo(par); } saltar(id); }
  function saltar(id){
    var T = vivos(S.chat.canal).filter(function(x){ return !A.chP(x); }), i = T.findIndex(function(x){ return x.id === id; }); if (i < 0) return;
    F.abajo = false; if (T.length - i > F.n - 5){ F.n = T.length - i + 20; } pintarMensajes();
    var e = U.lista.querySelector('[data-id="' + CSS.escape(id) + '"]'); if (!e) return; if (celu() && F.panel){ F.panel = ""; pintarPanel(); }
    e.scrollIntoView({ block: "center" }); F.abajo = false; e.classList.remove("cn-luz"); void e.offsetWidth; e.classList.add("cn-luz"); setTimeout(function(){ e.classList.remove("cn-luz"); }, 1800); boton();
  }

  /* ---------- acciones de un mensaje ---------- */
  var POP = null;
  function cerrarPop(){ if (POP){ POP.remove(); POP = null; } }
  function flotar(p, ancla){ cerrarPop(); POP = p; document.body.append(p); if (celu()) return; var r = ancla.getBoundingClientRect(), w = p.offsetWidth, a = p.offsetHeight; p.style.left = Math.max(10, Math.min(r.right - w, innerWidth - w - 10)) + "px"; p.style.top = (r.bottom + 6 + a > innerHeight - 10 ? Math.max(10, r.top - a - 6) : r.bottom + 6) + "px"; }
  function filaEmo(x){ var e = h("div", "cn-emos"); ["👍", "❤️", "😂", "🙌", "🙏", "👀", "✅"].forEach(function(k){ var b = h("button", ((x.reac || {})[k] || []).indexOf(S.soy) >= 0 ? "mia" : "", k); b.onclick = function(){ cerrarPop(); A.chReac(x, k); }; e.append(b); }); return e; }
  function emojis(an, x){ var p = h("div", "cn cn-pop chico"); p.append(filaEmo(x)); flotar(p, an); }
  function menu(x, an){
    var p = h("div", "cn cn-pop"), c = h("div", "cn-hoja"), mio = x.por === S.soy, pin = !!(x.reac && x.reac.__pin);
    function op(k, t, fn, cl){ var b = h("button", "cn-op " + (cl || "")); b.append(ico(k, 19), h("span", null, t)); b.onclick = function(){ if (fn(b) !== false) cerrarPop(); }; c.append(b); }
    c.append(filaEmo(x));
    op("resp", "Responder", function(){ citar(x); }); op("hilo", "Responder en un hilo", function(){ hilo(x); });
    if (String(x.texto || "").trim()) op("copia", "Copiar", function(){ var t = String(x.texto); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function(){ A.toast("Copiado ✓"); }, function(){ A.toast("No se pudo copiar."); }); });
    op("pin", pin ? "Desfijar" : "Fijar arriba", function(){ A.chFijar(x, !pin); }); op("tarea", "Pasar a Tareas", function(){ A.tkDeMsg(x); });
    if (mio){ op("lapiz", "Editar", function(){ editar(x); }); op("tacho", "Borrar", function(b){ if (!b.dataset.ok){ b.dataset.ok = 1; b.lastChild.textContent = "¿Seguro? Tocá de nuevo para borrar"; return false; } borrar(x); }, "rojo"); }
    p.append(c); p.onclick = function(e){ if (e.target === p) cerrarPop(); }; flotar(p, an);
  }
  function borrar(x){ if (x.canal === "mov" && window.__nvMovBorrarMsg) window.__nvMovBorrarMsg(x.id); x.borrado = true; pintar(); A.call("chatBorrar", x.id).catch(function(){ x.borrado = false; pintar(); A.toast("No se pudo borrar. El mensaje sigue."); }); }
  function citar(x){ F.edita = null; F.cita = x; pie(); U.ta.focus(); }
  function editar(x){ F.cita = null; F.edita = x; U.ta.value = x.texto || ""; pie(); crecer(); U.ta.focus(); }
  function pie(){
    var x = F.edita || F.cita; U.cita.hidden = !x; if (x){ pon(U.citaN, F.edita ? "Editar mensaje" : "Responder a " + (x.por === S.soy ? "vos" : autor(x.por))); pon(U.citaT, previa(x)); }
    var hay = !!U.ta.value.trim() || (S.chat.pend || []).length; U.env.classList.toggle("si", !!hay); U.mic.hidden = !!hay || celu(); U.env.hidden = !hay && !celu(); U.cmd.hidden = S.chat.canal !== "mov";
  }
  function crecer(){ var t = U.ta; t.style.setProperty("height", "auto", "important"); t.style.setProperty("height", Math.min(150, Math.max(24, t.scrollHeight)) + "px", "important"); }

  /* ---------- escribir y mandar ---------- */
  function adjuntos(){ var P = S.chat.pend || []; U.pend.hidden = !P.length; U.pend.replaceChildren(); P.forEach(function(f, i){ var c = h("span", "cn-pa"); if (/^image\//.test(f.type)){ var im = h("img"); im.src = URL.createObjectURL(f); im.onload = function(){ URL.revokeObjectURL(im.src); }; c.append(im); } else c.append(h("i", null, /^audio/.test(f.type) ? "🎤" : "📎")); c.append(h("small", null, f.name)); c.append(btn("", "x", "Quitar", function(){ S.chat.pend.splice(i, 1); adjuntos(); }, 13)); U.pend.append(c); }); pie(); }
  var MANDANDO = false;
  async function mandar(){
    if (MANDANDO) return; var ta = U.ta, t = ta.value.trim(), P = (S.chat.pend || []).slice(), k = S.chat.canal, x = F.edita;
    if (x){ if (!t){ A.toast("Escribí algo, o borrá el mensaje desde sus opciones."); return; } F.edita = null; ta.value = S.chat.draft[k] || ""; crecer(); if (t !== String(x.texto || "").trim()){ var t0 = x.texto, e0 = x.editado; x.texto = t; x.editado = Date.now(); A.call("chatEditar", x.id, t).catch(function(){ x.texto = t0; x.editado = e0; pintar(); A.toast("No se pudo editar. Quedó como estaba."); }); } pie(); pintar(); return; }
    if (!t && !P.length) return;
    if (!(await A.ensureMe())) return;
    var ci = F.cita, tx = t; if (ci) tx = "> " + autor(ci.por) + ": " + (previa(ci).replace(/@/g, "").slice(0, 140) || "archivo") + "\n" + t;
    MANDANDO = true; var adj = [];
    if (P.length){ U.w.classList.add("sube"); A.toast(P.length === 1 ? "Subiendo archivo…" : "Subiendo " + P.length + " archivos…"); try { for (var i = 0; i < P.length; i++){ var p = await A.chPrep(P[i]), r = await A.call("chatSubir", p.n, p.t, p.b); if (r) adj.push(r); } } catch(e){ MANDANDO = false; U.w.classList.remove("sube"); A.toast(String(e && e.message) === "grande" ? "El archivo es muy grande (máx. 15 MB)." : "No se pudo subir. Probá de nuevo."); return; } U.w.classList.remove("sube"); }
    MANDANDO = false; S.chat.pend = []; var now = Date.now(), m = { id: "c" + now + Math.random().toString(36).slice(2, 6), canal: k, texto: tx, por: S.soy, creado: now, cambiado: now, borrado: false, adj: adj };
    A.chMerge([m]); S.chat.draft[k] = ""; if (S.chat.canal === k){ ta.value = ""; F.cita = null; } F.desde = null; F.abajo = true; adjuntos(); crecer(); pintar(); bajar(); ta.focus();
    A.call("chatEnviar", m).then(function(r){ if (r) A.chMerge([r]); pronto(); }).catch(function(){ A.toast("No se pudo enviar. Tu mensaje quedó escrito para probar de nuevo."); S.chat.m = S.chat.m.filter(function(y){ return y.id !== m.id; }); S.chat.draft[k] = t + (S.chat.draft[k] ? "\n" + S.chat.draft[k] : ""); if (S.chat.canal === k){ U.ta.value = S.chat.draft[k]; F.cita = ci; if (P.length && !S.chat.pend.length) S.chat.pend = P; adjuntos(); crecer(); } pintar(); });
  }
  function meter(ta, t){ var s = ta.selectionStart, e = ta.selectionEnd, v = ta.value; ta.value = v.slice(0, s) + t + v.slice(e); ta.selectionStart = ta.selectionEnd = s + t.length; ta.focus(); ta.dispatchEvent(new Event("input", { bubbles: true })); }
  function marcar(ta, a){ var s = ta.selectionStart, e = ta.selectionEnd, v = ta.value; ta.value = v.slice(0, s) + a + v.slice(s, e) + a + v.slice(e); ta.selectionStart = s + a.length; ta.selectionEnd = e + a.length; ta.dispatchEvent(new Event("input", { bubbles: true })); }
  function caritas(an){ if (POP){ cerrarPop(); return; } var p = h("div", "cn cn-pop"), g = h("div", "cn-hoja cn-caras"); "😀 😂 🥰 😍 😅 😉 🤔 😮 😢 😡 🙏 👍 👎 👏 🙌 💪 👀 🎉 ✨ 🔥 ❤️ 🤎 ✅ ❌ ⚠️ 📦 🚚 💸 🛍️ 💡 📌 ⏰".split(" ").forEach(function(k){ var b = h("button", "", k); b.onclick = function(){ cerrarPop(); meter(U.ta, k); }; g.append(b); }); p.append(g); p.onclick = function(e){ if (e.target === p) cerrarPop(); }; flotar(p, an); }
  /* @ para nombrar a alguien */
  function arroba(ta, caja){
    var v = ta.value.slice(0, ta.selectionStart || 0), m = /(^|\s)@(\w*)$/.exec(v), O = m ? ["Euge", "Pau", "Luci", "todas"].filter(function(n){ return n.toLowerCase().indexOf(m[2].toLowerCase()) === 0 && n.toLowerCase() !== m[2].toLowerCase(); }) : [];
    caja.hidden = !O.length; caja.replaceChildren(); O.forEach(function(n, i){ var b = h("button", i ? "" : "sel"); b.append(h("b", null, "@" + n)); b.onpointerdown = function(e){ e.preventDefault(); }; b.onclick = function(){ var p = ta.selectionStart, ini = p - m[2].length - 1; ta.value = ta.value.slice(0, ini) + "@" + n + " " + ta.value.slice(p); ta.selectionStart = ta.selectionEnd = ini + n.length + 2; ta.focus(); caja.hidden = true; ta.dispatchEvent(new Event("input", { bubbles: true })); }; caja.append(b); });
  }
  var REC = null;
  async function grabar(){
    if (REC){ REC.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder){ A.toast("Este navegador no deja grabar audios."); return; }
    try { var st = await navigator.mediaDevices.getUserMedia({ audio: true }), tp = ["audio/webm", "audio/mp4", "audio/ogg"].find(function(x){ return MediaRecorder.isTypeSupported(x); }) || "", ch = [], t0 = Date.now(), tm;
      REC = new MediaRecorder(st, tp ? { mimeType: tp } : undefined); REC.ondataavailable = function(e){ if (e.data && e.data.size) ch.push(e.data); };
      REC.onstop = function(){ st.getTracks().forEach(function(x){ x.stop(); }); clearInterval(tm); var ty = (REC.mimeType || tp || "audio/webm").split(";")[0]; REC = null; U.mic.classList.remove("on"); U.mic.replaceChildren(ico("mic")); if (!ch.length) return; S.chat.pend = (S.chat.pend || []).concat(new File(ch, "audio." + (/mp4/.test(ty) ? "m4a" : /ogg/.test(ty) ? "ogg" : "webm"), { type: ty })); adjuntos(); };
      REC.start(); U.mic.classList.add("on"); var up = function(){ var s = Math.round((Date.now() - t0) / 1000); U.mic.textContent = "■ " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }; up(); tm = setInterval(up, 500);
    } catch(e){ REC = null; A.toast("No se pudo usar el micrófono. Revisá el permiso del navegador."); }
  }

  /* ---------- panel del costado: hilo, o tareas + fijados + archivos ---------- */
  function hilo(x){ S.chat.hilo = x.id; panel("hilo"); if (!celu()) setTimeout(function(){ var t = U.pan.querySelector("textarea"); if (t) t.focus(); }, 60); }
  function panel(k){ F.panel = F.panel === k && k === "info" ? "" : k; U.pan.dataset.k = ""; pintarPanel(); }
  function pintarPanel(){
    var P = U.pan, k = F.panel; U.w.classList.toggle("conpan", !!k); P.hidden = !k; U.bInfo.classList.toggle("on", k === "info"); if (!k){ P.dataset.k = ""; return; }
    var c = S.chat.canal, par = k === "hilo" ? S.chat.m.find(function(z){ return z.id === S.chat.hilo && !z.borrado; }) : null; if (k === "hilo" && !par){ F.panel = ""; return pintarPanel(); }
    var id = k + "|" + (par ? par.id : c);
    if (P.dataset.k !== id){ P.dataset.k = id; P.replaceChildren(); var hd = h("div", "cn-ph"), t = h("div"); t.append(h("b", null, par ? "Hilo" : "Detalles"), h("small", null, nombreCanal(c))); hd.append(t, btn("cn-bt", "x", "Cerrar", function(){ F.panel = ""; S.chat.hilo = null; pintar(); })); P.append(hd); var b = h("div", "cn-pb"); P.append(b); P.__b = b;
      if (par){ var f = h("form", "cn-pf"), ta = h("textarea"), at = h("div", "cn-arr"); at.hidden = true; ta.rows = 1; ta.placeholder = "Responder en el hilo…"; ta.value = S.chat.hiloDraft || ""; ta.oninput = function(){ S.chat.hiloDraft = ta.value; arroba(ta, at); }; var en = btn("cn-env si", "envia", "Responder", null, 18); en.type = "submit"; f.onsubmit = function(e){ e.preventDefault(); var v = ta.value.trim(); if (!v) return; A.chEnviarHilo(par, ta, en); pintar(); b.scrollTop = b.scrollHeight; }; ta.onkeydown = function(e){ if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !celu()){ e.preventDefault(); f.requestSubmit(); } }; var cj = h("div", "cn-caj"); cj.append(ta); f.append(at, cj, en); P.append(f); } }
    var B = P.__b, out = [];
    if (par){ var L = [par].concat(A.chRespuestas(par.id)); L.forEach(function(x, i){ out.push({ k: x.id, s: JSON.stringify([x.texto, x.editado, x.reac]), f: function(){ return mensaje(x, { pri: true, ult: true, hilo: true }); } }); if (!i) out.push({ k: "n", s: "" + L.length, f: function(){ return h("div", "cn-tit", L.length > 1 ? (L.length - 1) + (L.length === 2 ? " respuesta" : " respuestas") : "Todavía sin respuestas"); } }); }); acomodar(B, out); return; }
    var T = (S.chat.tk || []).filter(function(t){ return !t.borrado && !t.hecha && t.canal === c; }), M = vivos(c), Q = M.filter(function(x){ return x.reac && x.reac.__pin; }).reverse(), D = []; M.slice().reverse().forEach(function(x){ (x.adj || []).forEach(function(a){ if (a && a.id && D.length < 12) D.push(a); }); });
    function tit(k2, t, n){ out.push({ k: k2, s: t + n, f: function(){ var e = h("div", "cn-tit", t); if (n) e.append(h("em", null, n)); return e; } }); }
    tit("t1", "Tareas de este chat", T.length); T.slice(0, 8).forEach(function(t){ out.push({ k: "t" + t.id, s: t.texto + t.quien, f: function(){ return A.tkRowMini(t); } }); }); out.push({ k: "t2", s: "1", f: function(){ var b = h("button", "cn-lk", T.length ? "Ver y agregar tareas" : "Agregar una tarea"); b.onclick = function(){ S.chat.tkF = S.chat.canal; A.tkOpen(); }; return b; } });
    tit("f1", "Fijados", Q.length); if (!Q.length) out.push({ k: "f0", s: "0", f: function(){ return h("p", "cn-nada", "Lo que fijes de este chat queda a mano acá."); } }); Q.forEach(function(x){ out.push({ k: "f" + x.id, s: x.texto || "", f: function(){ var b = h("button", "cn-res"); b.append(h("small", null, autor(x.por) + " · " + A.chDia(x.creado)), h("span", null, previa(x))); b.onclick = function(){ saltar(x.id); }; return b; } }); });
    tit("a1", "Fotos y archivos", D.length); if (!D.length) out.push({ k: "a0", s: "0", f: function(){ return h("p", "cn-nada", "Las fotos y archivos que manden aparecen acá."); } }); else out.push({ k: "a2", s: D.map(function(a){ return a.id; }).join(), f: function(){ var w = A.chAdj(D); w.className = "cn-adj gal"; return w; } });
    if ("Notification" in window && Notification.permission !== "granted") out.push({ k: "av", s: Notification.permission, f: function(){ var b = h("button", "cn-avi"); b.append(ico("campana"), h("span", null, Notification.permission === "denied" ? "Avisos bloqueados en este navegador" : "Activar avisos de mensajes")); b.disabled = Notification.permission === "denied"; b.onclick = function(){ Notification.requestPermission().then(pronto); }; return b; } });
    acomodar(B, out);
  }

  /* ---------- armar la pantalla (una sola vez) ---------- */
  function armar(){
    var w = h("div", "cn cn-app"), la = h("aside", "cn-lado"), ma = h("section", "cn-main"), pa = h("aside", "cn-pan");
    U = { w: w, pan: pa };
    var bh = h("div", "cn-lh"), bu = h("label", "cn-bus"), q = h("input"); q.type = "search"; q.placeholder = "Buscar mensajes o chats"; q.oninput = function(){ F.q = q.value; pintarLista(); };
    U.limpia = btn("cn-lim", "x", "Borrar búsqueda", function(){ q.value = F.q = ""; pintarLista(); }, 15); bu.append(ico("lupa", 18), q, U.limpia);
    U.filtros = h("div", "cn-fil"); [["todos", "fTo", "Todos"], ["no", "fNo", "No leídos"], ["resp", "fRe", "Para responder"]].forEach(function(z){ var b = U[z[1]] = h("button", "", z[2]); b.onclick = function(){ F.filtro = z[0]; pintarLista(); }; U.filtros.append(b); });
    bh.append(h("h2", null, "Chat"), bu, U.filtros); U.filas = h("div", "cn-filas"); la.append(bh, U.filas);
    U.cab = h("header", "cn-cab"); U.cAv = h("span", "cn-cav"); var ct = h("button", "cn-ct"); U.cN = h("b"); U.cS = h("small"); ct.append(U.cN, U.cS); ct.onclick = function(){ panel("info"); };
    U.bInfo = btn("cn-bt", "tarea", "Tareas, fijados y archivos", function(){ panel("info"); }); U.cT = h("em", "cn-num"); U.bInfo.append(U.cT);
    U.cab.append(btn("cn-bt cn-back", "atras", "Volver", volver, 24), U.cAv, ct, U.bInfo);
    U.fijo = h("button", "cn-fijo"); U.fijoT = h("span"); U.fijoN = h("em"); U.fijo.append(ico("pin", 16), U.fijoT, U.fijoN);
    var li = h("div", "cn-lis"); U.lista = h("div", "cn-ms"); U.baja = btn("cn-baja", "baja", "Ir a lo último", bajar); li.append(U.lista, U.baja);
    U.lista.addEventListener("scroll", function(){ var B = U.lista; F.abajo = B.scrollHeight - B.scrollTop - B.clientHeight < 60; boton(); }, { passive: true });
    U.lista.addEventListener("load", function(){ if (F.abajo) bajar(); }, true);
    var f = h("form", "cn-f"); U.cita = h("div", "cn-ci"); U.citaN = h("b"); U.citaT = h("span"); var cx = h("div"); cx.append(U.citaN, U.citaT); U.cita.append(cx, btn("cn-bt", "x", "Cancelar", function(){ if (F.edita) U.ta.value = S.chat.draft[S.chat.canal] || ""; F.cita = F.edita = null; pie(); crecer(); }, 17));
    U.pend = h("div", "cn-pe"); U.arr = h("div", "cn-arr"); U.arr.hidden = true;
    var re = h("div", "cn-ren"), cj = h("div", "cn-caj"), fi = h("input"), ta = U.ta = h("textarea", "cn-ta"); fi.type = "file"; fi.multiple = true; fi.hidden = true; fi.onchange = function(){ S.chat.pend = (S.chat.pend || []).concat([].slice.call(fi.files)); fi.value = ""; adjuntos(); ta.focus(); };
    ta.rows = 1; ta.placeholder = "Escribí un mensaje"; ta.setAttribute("aria-label", "Mensaje");
    ta.addEventListener("input", function(){ if (!F.edita) S.chat.draft[S.chat.canal] = ta.value; crecer(); pie(); arroba(ta, U.arr); });
    ta.addEventListener("keydown", function(e){ if (e.isComposing || e.defaultPrevented) return;
      if (!U.arr.hidden && (e.key === "Enter" || e.key === "Tab")){ e.preventDefault(); U.arr.firstChild.click(); return; }
      if (e.key === "Escape"){ U.arr.hidden = true; if (F.cita || F.edita){ if (F.edita) ta.value = S.chat.draft[S.chat.canal] || ""; F.cita = F.edita = null; pie(); crecer(); } return; }
      if (e.key === "ArrowUp" && !ta.value && !F.edita){ var u = vivos(S.chat.canal).filter(function(x){ return x.por === S.soy && !A.chP(x) && String(x.texto || "").trim(); }).pop(); if (u && Date.now() - u.creado < 36e5){ e.preventDefault(); editar(u); } return; }
      if ((e.metaKey || e.ctrlKey) && /^[biu]$/i.test(e.key)){ e.preventDefault(); marcar(ta, { b: "**", i: "_", u: "__" }[e.key.toLowerCase()]); return; }
      if (e.key === "Enter" && !e.shiftKey && !celu()){ e.preventDefault(); mandar(); } });
    ta.addEventListener("blur", function(){ setTimeout(function(){ U.arr.hidden = true; }, 180); });
    ta.addEventListener("paste", function(e){ var fs = [].slice.call((e.clipboardData && e.clipboardData.files) || []); if (fs.length){ e.preventDefault(); S.chat.pend = (S.chat.pend || []).concat(fs); adjuntos(); } });
    U.cmd = h("button", "cn-bt cn-cmd", "/"); U.cmd.title = "Ver los comandos"; U.cmd.onpointerdown = function(e){ e.preventDefault(); }; U.cmd.onclick = function(){ ta.value = "/"; ta.focus(); ta.dispatchEvent(new Event("input", { bubbles: true })); };
    var ca = btn("cn-bt cn-cara", "cara", "Emojis", function(e){ e.stopPropagation(); caritas(ca); }, 22);
    U.mic = btn("cn-env cn-mic", "mic", "Grabar audio", grabar); U.env = btn("cn-env", "envia", "Enviar", null); U.env.type = "submit"; U.env.onpointerdown = function(e){ e.preventDefault(); };
    cj.append(btn("cn-bt", "mas", "Adjuntar fotos o archivos", function(){ fi.click(); }, 22), ta, U.cmd, ca); re.append(cj, U.mic, U.env); f.append(U.arr, U.cita, U.pend, fi, re); f.onsubmit = function(e){ e.preventDefault(); mandar(); };
    ma.append(U.cab, U.fijo, li, f); w.append(la, ma, pa); gestos(U.lista);
    w.addEventListener("dragover", function(e){ if (e.dataTransfer && [].indexOf.call(e.dataTransfer.types, "Files") >= 0){ e.preventDefault(); w.classList.add("suelta"); } }); w.addEventListener("dragleave", function(e){ if (!w.contains(e.relatedTarget)) w.classList.remove("suelta"); });
    w.addEventListener("drop", function(e){ w.classList.remove("suelta"); var fs = [].slice.call((e.dataTransfer && e.dataTransfer.files) || []); if (fs.length){ e.preventDefault(); S.chat.pend = (S.chat.pend || []).concat(fs); adjuntos(); } });
    /* lo que otras partes del tablero esperan encontrar */
    U.ui = { cn: 1, w: w, main: ma, chl: U.lista, ta: ta, title: U.cab, first: false, get chans(){ return [].map.call(U.filas.querySelectorAll("[data-canal]"), function(b){ return [b, b.dataset.canal]; }); } };
  }
  function msgDe(e){ var m = e.target.closest && e.target.closest(".cn-m"); return m && { el: m, x: S.chat.m.find(function(z){ return z.id === m.dataset.id; }) }; }
  function gestos(B){
    var T = null, t = 0;
    B.addEventListener("contextmenu", function(e){ if (e.target.closest("a,img")) return; if (String(getSelection())) return; var m = msgDe(e); if (m && m.x){ e.preventDefault(); if (!celu()) menu(m.x, { getBoundingClientRect: function(){ return { left: e.clientX, right: e.clientX + 200, top: e.clientY, bottom: e.clientY }; } }); } });
    B.addEventListener("touchstart", function(e){ var m = msgDe(e); T = null; clearTimeout(t); if (!m || !m.x || e.touches.length > 1) return; var p = e.touches[0]; T = { x: p.clientX, y: p.clientY, m: m, d: 0, g: m.el.querySelector(".cn-g") };
      t = setTimeout(function(){ if (!T) return; var z = T.m.x; T = null; if (navigator.vibrate) try { navigator.vibrate(10); } catch(x){} menu(z, B); B.__largo = Date.now(); }, 420); }, { passive: true });
    B.addEventListener("touchmove", function(e){ if (!T) return; var p = e.touches[0], dx = p.clientX - T.x, dy = Math.abs(p.clientY - T.y); if (Math.abs(dx) > 8 || dy > 8) clearTimeout(t); if (dy > 26 && T.d < 20){ T.g.style.transform = ""; T = null; return; } if (dx > 12){ T.d = Math.min(dx - 12, 64); T.g.style.transform = "translateX(" + T.d + "px)"; } }, { passive: true });
    function fin(){ clearTimeout(t); if (!T) return; var z = T; T = null; z.g.style.transition = "transform .2s"; z.g.style.transform = ""; setTimeout(function(){ z.g.style.transition = ""; }, 220); if (z.d > 46){ if (navigator.vibrate) try { navigator.vibrate(10); } catch(x){} citar(z.m.x); } }
    B.addEventListener("touchend", function(e){ if (B.__largo && Date.now() - B.__largo < 900){ if (e.cancelable) e.preventDefault(); B.__largo = 0; } fin(); }); B.addEventListener("touchcancel", fin);
  }
  document.addEventListener("pointerdown", function(e){ if (POP && !POP.contains(e.target) && !(e.target.closest && e.target.closest(".cn-cara,.cn-ac"))) cerrarPop(); }, true);
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") cerrarPop(); });

  function medida(){ if (!U || !U.w.isConnected) return; var vv = window.visualViewport, a = vv ? vv.height : innerHeight, pr = document.getElementById("nv-prueba"), b = pr ? pr.offsetHeight : 0;
    R.style.setProperty("--cnt", (vv ? vv.offsetTop : 0) + "px"); R.style.setProperty("--cnh", Math.round(a - (a < innerHeight - 90 ? 0 : b)) + "px"); R.classList.toggle("cn-tecla", a < innerHeight - 90);
    if (!celu()) R.style.setProperty("--cnd", Math.max(320, Math.round(innerHeight - (U.w.getBoundingClientRect().top + scrollY) - 14 - b)) + "px"); if (F.abajo) bajar(); }
  addEventListener("resize", function(){ medida(); pronto(); }); if (window.visualViewport){ visualViewport.addEventListener("resize", medida); visualViewport.addEventListener("scroll", medida); }
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) pronto(); });
  /* al salir del chat se devuelve la barra de abajo del celu */
  function fuera(){ var on = !!(U && U.w.isConnected); R.classList.toggle("cn-on", on); if (!on){ R.classList.remove("cn-dentro"); cerrarPop(); } }
  new MutationObserver(fuera).observe(document.getElementById("list"), { childList: true });

  window.__nvCN = {
    viva: function(L){ return !!(U && U.w.isConnected && L && L.contains(U.w)); },
    montar: function(L){ S.chat.draft = S.chat.draft || {}; S.chat.pend = S.chat.pend || []; if (!U) armar(); L.append(U.w); U.canal = null; F.luci = false; U.pan.dataset.k = ""; fuera(); medida(); pintar(); adjuntos(); bajar(); A.chLoad(); A.tkLoad(); setTimeout(function(){ medida(); if (F.abajo) bajar(); if (!celu() && U.w.isConnected) U.ta.focus({ preventScroll: true }); }, 60); },
    pintar: pintar, pronto: pronto,
    escribe: function(Q){ var a = JSON.stringify(F.escribe); F.escribe = Q || {}; if (a !== JSON.stringify(F.escribe)) pronto(); },
    luciCerro: function(){ if (F.luci){ F.luci = false; pronto(); } }
  };
  if (S.tab === "chat" && window.__nv) window.__nv.render();
})();
