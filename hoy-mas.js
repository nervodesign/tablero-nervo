/* Hoy: meta del mes, falta cobrar, más vendido y el estilo de tarjetas (dic 2026).
   Lee los datos que el tablero ya tiene cargados. Lo único que guarda es la meta, en fact_config (fila "metas"). */
(function(){
  if (window.__nvHoyMas) return;
  var MES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var METAS = null, creceMeta = false, creceTop = false;
  function el(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function pon(e, t){ if (e.textContent !== t) e.textContent = t; }
  function p2(n){ return String(n).padStart(2, "0"); }
  function dia(d){ return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); }
  function St(){ return window.__nv && window.__nv.S; }
  function J(v){ return Array.isArray(v) ? v.join(" ") : String(v == null ? "" : v); }
  function pesos(n){ return "$\u00a0" + Math.round(n || 0).toLocaleString("es-AR"); }
  function corto(n){ return n >= 1e6 ? "$\u00a0" + (n / 1e6).toLocaleString("es-AR", { maximumFractionDigits: 1 }) + "M" : n >= 1e3 ? "$\u00a0" + Math.round(n / 1e3) + "k" : pesos(n); }

  /* ---------- cuentas ---------- */
  function vendido(S, mm){
    if (!S || !S.ven || !S.ven.ord) return null;
    return (S.ven.ord || []).concat(S.ven.may || []).reduce(function(a, x){ return a + (String(x.f || "").slice(0, 7) === mm ? Number(x.t) || 0 : 0); }, 0);
  }
  function porCobrar(S){
    var B = S && S.bzData && S.bzData.may; if (!B) return null;
    return B.filter(function(r){
      var p = J(r.pago).toUpperCase();
      return !r.borrado && Number(r.saldo) > 0 && /NO ABONADO|SE[ÑN]A/.test(p) && !/COMPLETO/.test(p) && !/CANCEL/i.test(J(r.estado));
    }).map(function(r){ return { c: String(r.cliente || "Sin nombre").split("|")[0].replace(/\(.*$/, "").trim(), s: Number(r.saldo) }; })
      .sort(function(a, b){ return b.s - a.s; });
  }
  /* "Colgante Liguria 50X25cm · rattan" → "Colgante Liguria": suma todas las medidas y colores */
  function producto(t){ return String(t || "").split(/\s[·—–-]\s/)[0].replace(/\s+\d+([.,]\d+)?\s*(x|cm).*$/i, "").replace(/\s+/g, " ").trim(); }
  function masVendido(S){
    var B = S && S.bzData && S.bzData.min; if (!B) return null;
    var d = new Date(); d.setDate(d.getDate() - 30); var desde = dia(d), hasta = dia(new Date()), n = {}, nom = {};
    B.forEach(function(r){
      var f = String(r.fecha || "").slice(0, 10); if (r.borrado || f < desde || f > hasta || /CANCEL|DEVOLUC/i.test(J(r.env))) return;
      var ya = {};
      (Array.isArray(r.prods) ? r.prods : [r.prods]).forEach(function(x){
        var p = producto(x), k = p.toLowerCase(); if (!p || ya[k] || /^(kit |metro de cable|cable )/i.test(p)) return;
        ya[k] = 1; n[k] = (n[k] || 0) + 1; nom[k] = nom[k] || p;
      });
    });
    return Object.keys(n).sort(function(a, b){ return n[b] - n[a] || a.localeCompare(b); }).slice(0, 5).map(function(k){ return [nom[k], n[k]]; });
  }

  /* ---------- meta del mes ---------- */
  function leerMetas(){
    if (!window.__sb) return;
    window.__sb.from("fact_config").select("datos").eq("id", "metas").maybeSingle().then(function(r){ if (!r || r.error) return; METAS = window.__nvMetas = (r.data && r.data.datos) || {}; repintar(); }, function(){});
  }
  function repintar(){ var L = document.getElementById("list"), H = document.getElementById("nvHoy"); if (L && H) try { pintar(H, L); } catch(e){} }
  function guardarMeta(mm, v){
    return window.__sb.from("fact_config").select("datos").eq("id", "metas").maybeSingle().then(function(r){
      if (r.error) throw r.error;
      var d = Object.assign({}, (r.data && r.data.datos) || {}); if (v) d[mm] = v; else delete d[mm];
      return window.__sb.from("fact_config").upsert({ id: "metas", datos: d, cambiado: new Date().toISOString(), por: (St() && St().soy) || "" }).then(function(z){ if (z.error) throw z.error; METAS = window.__nvMetas = d; repintar(); });
    });
  }
  function editarMeta(){
    if (document.querySelector(".nvmt-cap")) return;
    var hoy = new Date(), mm = dia(hoy).slice(0, 7), act = METAS && METAS[mm], vuelve = document.activeElement;
    var cap = el("div", "nvmt-cap"), f = el("form", "nvmt"), t = el("h2", null, "Meta de " + MES[hoy.getMonth()]); t.id = "nvmt-t";
    f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-labelledby", "nvmt-t");
    var lab = el("label", null, "¿Cuánto quieren vender este mes?"), i = el("input"); i.inputMode = "numeric"; i.autocomplete = "off"; i.placeholder = "$ 20.000.000"; i.value = act ? pesos(act) : ""; lab.append(i);
    i.addEventListener("input", function(){ var n = i.value.replace(/\D/g, "").slice(0, 12); i.value = n ? pesos(+n) : ""; });
    var nota = el("p", null, "La ven las dos. Vacío = sin meta."), pie = el("div"), no = el("button", "no", "Cancelar"), si = el("button", "si", "Guardar"); no.type = "button"; si.type = "submit"; pie.append(no, si);
    function cerrar(){ cap.remove(); document.removeEventListener("keydown", tecla, true); if (vuelve && vuelve.isConnected) vuelve.focus(); }
    function tecla(e){ if (e.key === "Escape"){ e.stopPropagation(); cerrar(); } }
    no.onclick = cerrar; cap.addEventListener("pointerdown", function(e){ if (e.target === cap) cerrar(); }); document.addEventListener("keydown", tecla, true);
    f.onsubmit = function(e){
      e.preventDefault(); si.disabled = true; pon(si, "Guardando…");
      guardarMeta(mm, +i.value.replace(/\D/g, "") || 0).then(cerrar, function(){ si.disabled = false; pon(si, "Guardar"); pon(nota, "No se pudo guardar. Revisá internet y probá de nuevo."); nota.className = "mal"; });
    };
    f.append(t, lab, nota, pie); cap.append(f); document.body.append(cap); i.focus();
  }

  /* ---------- pintado (solo toca lo que cambió, para que no titile) ---------- */
  function pintar(H, list){
    var S = St(), K = H.querySelector(".nvh3-kpis"), R = H.querySelector(".nvh3-r"), k3 = K && K.querySelector(".k3"); if (!K || !k3) return;
    var hoy = new Date(), mm = dia(hoy).slice(0, 7);
    var W = K.querySelector(".nvh-main");
    if (!W){
      W = el("div", "nvh-main"); K.insertBefore(W, K.firstChild); W.append(k3);
      var m = el("button", "nvh-meta"); m.type = "button"; m.innerHTML = "<i><u></u></i><span></span><em></em>"; m.onclick = editarMeta; W.append(m);
    }
    var M = W.querySelector(".nvh-meta"), v = vendido(S, mm), meta = METAS && Number(METAS[mm]) || 0, u = M.querySelector("u"), rara = meta > 0 && meta < 1e5, pc = meta && !rara && v !== null ? v / meta : 0;
    M.classList.toggle("sin", !meta); M.style.visibility = METAS ? "" : "hidden";
    var an = (Math.min(1, pc) * 100).toFixed(1) + "%"; if (u.style.width !== an) u.style.width = an;
    if (pc && !creceMeta){ creceMeta = true; u.classList.add("crece"); }
    var faltan = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate() - hoy.getDate();
    pon(M.querySelector("span"), !meta ? "Poner la meta de " + MES[hoy.getMonth()] : rara ? "Revisá la meta: quedó en " + pesos(meta) + ". Tocá para corregirla" : v === null ? "…" : pc >= 1 ? "¡Meta cumplida! " + Math.round(pc * 100) + "%" : Math.floor(pc * 100) + "% · faltan " + corto(meta - v) + (faltan ? " y " + faltan + (faltan === 1 ? " día" : " días") : ""));
    pon(M.querySelector("em"), meta && !rara ? "Meta " + corto(meta) : "");

    var C = K.querySelector(".k5");
    if (!C){ C = el("button", "nvk k5"); C.type = "button"; C.append(el("small", null, "Falta cobrar"), el("b"), el("span")); C.onclick = function(){ var s = St(); if (!s) return; if (s.bzUI) s.bzUI.tab = "may"; else s.bzWant = "may"; window.__nv.setTab("base"); }; K.insertBefore(C, K.querySelector(".k2")); }
    var D = porCobrar(S);
    pon(C.children[1], D ? pesos(D.reduce(function(a, x){ return a + x.s; }, 0)) : "…");
    pon(C.children[2], !D ? "mayoristas" : !D.length ? "Mayoristas al día" : D.length === 1 ? D[0].c : D.length === 2 ? D[0].c + " y " + D[1].c : D[0].c + " y " + (D.length - 1) + " mayoristas más");

    if (!R) return;
    var V = R.querySelector(":scope > .nvh3-top5");
    if (!V){ V = el("section", "nvh3-top5"); V.innerHTML = '<div class="nvp-h"><b>más vendido</b><span>últimos 30 días</span></div><ol></ol>'; }
    var pag = R.querySelector(":scope > .nvh3-pag"); if (V.parentNode !== R || (pag && V.nextSibling !== pag)) R.insertBefore(V, pag || null);
    var T = masVendido(S), key = JSON.stringify(T);
    if (V.__k !== key){
      V.__k = key; var ol = V.querySelector("ol"); ol.replaceChildren();
      if (!T || !T.length) ol.append(el("li", "vacio", T ? "Todavía no hay ventas en estos días." : "Cargando ventas…"));
      else T.forEach(function(x, i){ var li = el("li"), b = el("i"), z = el("u"); z.style.width = (x[1] / T[0][1] * 100).toFixed(1) + "%"; if (!creceTop) z.className = "crece"; b.append(z); li.append(el("span", null, x[0]), el("b", null, x[1] + (i ? "" : x[1] === 1 ? " venta" : " ventas")), b); ol.append(li); });
      if (T && T.length) creceTop = true;
    }
  }
  window.__nvHoyMas = pintar;

  /* ---------- estilo y movimiento ---------- */
  var X = "html:not(#k1):not(#k2):not(#k3):not(#k4):not(#k5):not(#k6):not(#k7):not(#k8) body ", N = X + "#nvHoy ";
  var TARJ = [".nvh-main", ".nvk:not(.k3)", ".hp-card", ".nvh3-ped", ".pz-cal", ".nvh3-pag", ".nvh3-top5", ".nvlb"];
  function T(suf){ return TARJ.map(function(t){ return N + t + (suf || ""); }).join(","); }
  /* con variables, porque shim.js pasa a 6px todos los bordes escritos en números */
  var css = [
    ":root{--nv-r:18px;--nv-rs:13px}",
    N + "{font-variant-numeric:tabular-nums}",
    T() + "{background:#fff!important;border:1px solid #F0EAE5!important;border-radius:var(--nv-r)!important;box-shadow:0 1px 2px rgba(59,36,24,.04),0 10px 24px -20px rgba(59,36,24,.3)!important;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s ease!important}",
    N + ".nvh3-top," + N + ".nvh3-top *{background:transparent!important}",
    N + ".nvh3-kpis{display:grid!important;grid-template-columns:1.7fr 1fr 1fr!important;gap:14px!important}",
    N + ".nvh3-kpis .nvk small{font-size:14px!important;color:#5F524A!important}",
    N + ".nvh3-kpis .nvk span{font-size:13px!important;color:#6E625B!important}",
    N + ".nvh3-kpis .nvk:not(.k3) b{font-size:26px!important;font-weight:500!important;letter-spacing:-.03em!important;white-space:nowrap}",
    N + ".nvh3-kpis .nvk.k5 small::before{background:#B4553A!important}",
    /* la tarjeta principal */
    N + ".nvh-main{grid-row:span 2;background:linear-gradient(140deg,#FCE7EC 0%,#FFF6F6 58%,#fff 100%)!important;border-color:#F7DFE5!important;display:flex;flex-direction:column;overflow:hidden;min-width:0}",
    N + ".nvh-main .k3{flex:1;display:flex!important;flex-direction:column!important;align-items:stretch!important;text-align:left!important;background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;transform:none!important;padding:24px 26px 6px!important;width:100%!important;min-height:0!important}",
    N + ".nvh-main .k3 b{font-size:54px!important;font-weight:400!important;letter-spacing:-.04em!important;line-height:1.1!important;margin:6px 0 4px!important}",
    N + ".nvh-main .k3 em{font-size:14px!important;color:#5F524A!important}",
    N + ".nvh-main .k3 svg{height:70px!important;width:100%!important;margin-top:auto!important;overflow:visible}",
    N + ".k3 .nvh-ln{stroke:#CF6A84!important;stroke-width:2.5px!important;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}", N + ".k3 .nvh-ar{fill:#F6C9D3!important;opacity:.32!important}", N + ".k3 .nvh-pt{display:none!important}",
    N + ".nvh-meta{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:1fr auto;gap:9px 12px;padding:10px 26px 22px;width:100%;font:400 14px/1.3 Outfit,system-ui,sans-serif;color:#5F524A}",
    N + ".nvh-meta i{grid-column:1/3;height:8px;border-radius:99px;background:#fff;box-shadow:inset 0 0 0 1px #F3DBE1;overflow:hidden}", N + ".nvh-meta em{font-style:normal}",
    N + ".nvh-meta u{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#E9A3B3,#CF6A84);transform-origin:left;transition:width .8s cubic-bezier(.2,.8,.2,1)}",
    N + ".nvh-meta.sin i{display:none}", N + ".nvh-meta.sin span{text-decoration:underline;text-underline-offset:4px;text-decoration-color:#D9A9B5}",
    /* más vendido */
    N + ".nvh3-top5{padding:18px 22px 16px!important;margin:0 0 14px!important}", N + ".nvh3-top5 ol{list-style:none;margin:8px 0 0;padding:0}",
    N + ".nvh3-top5 li{display:grid;grid-template-columns:1fr auto;gap:6px 12px;padding:7px 0;font:400 14.5px/1.3 Outfit,system-ui,sans-serif;color:#2B201C}", N + ".nvh3-top5 li b{font-weight:500}", N + ".nvh3-top5 li.vacio{color:#6E625B}",
    N + ".nvh3-top5 li i{grid-column:1/3;height:6px;border-radius:99px;background:#F6F1ED;overflow:hidden}", N + ".nvh3-top5 li u{display:block;height:100%;border-radius:99px;background:#E08DA0;transform-origin:left}",
    N + ".hp-sub .hp-calgo{border:1px solid #E9E0D9!important;background:#fff!important;color:#3B2418!important;border-radius:var(--nv-r)!important;padding:8px 15px!important;white-space:nowrap;cursor:pointer}",
    /* textos que se lean */
    [".nvh3-eb", ".nvlb small", ".nvp-h span", ".nvp-r small:not(.tarde)", ".nvg-r small", ".hp-h span"].map(function(s){ return N + s; }).join(",") + "{color:#6E625B!important}",
    [".nvp-r small", ".nvg-r small", ".nvp-r em", ".nvp-leg", ".nvlb small"].map(function(s){ return N + s; }).join(",") + "{font-size:12.5px!important}",
    /* movimiento: apenas se levanta con el mouse, apenas se hunde al tocar */
    "@media (hover:hover) and (pointer:fine){" + T(":hover") + "{transform:translateY(-2px)!important;box-shadow:0 2px 5px rgba(59,36,24,.05),0 20px 34px -22px rgba(59,36,24,.38)!important}}",
    [".nvh-main:active", ".nvk:not(.k3):active", ".nvlb:active"].map(function(s){ return N + s; }).join(",") + "{transform:scale(.985)!important;transition-duration:.12s!important}",
    "@keyframes nvcrece{from{transform:scaleX(0)}to{transform:scaleX(1)}}", N + "u.crece{animation:nvcrece .9s cubic-bezier(.2,.8,.2,1) both}",
    N + "button:focus-visible{outline:2px solid #B04A64!important;outline-offset:3px!important}",
    /* ventana de la meta */
    X + ".nvmt-cap{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:18px;background:rgba(43,32,28,.32);animation:nvap .18s ease both}", "@keyframes nvap{from{opacity:0}to{opacity:1}}",
    X + ".nvmt{box-sizing:border-box;width:min(400px,100%);background:#fff;border-radius:var(--nv-r);padding:26px;box-shadow:0 30px 70px -20px rgba(43,32,28,.45);font:400 15px/1.4 Outfit,system-ui,sans-serif;color:#2B201C}",
    X + ".nvmt h2{margin:0 0 16px;font:500 24px/1.15 Outfit,system-ui,sans-serif;letter-spacing:-.03em}", X + ".nvmt label{display:grid;gap:8px;color:#5F524A}",
    X + ".nvmt input{box-sizing:border-box;width:100%;border:1px solid #E3D9D2;border-radius:var(--nv-rs);padding:14px 16px;font:400 26px/1.2 Outfit,system-ui,sans-serif;letter-spacing:-.02em;color:#2B201C;background:#fff}", X + ".nvmt input:focus{outline:2px solid #CF6A84;outline-offset:1px}",
    X + ".nvmt p{margin:10px 0 20px;font-size:13.5px;color:#6E625B}", X + ".nvmt p.mal{color:#A03A22}", X + ".nvmt div{display:flex;gap:10px;justify-content:flex-end}",
    X + ".nvmt button{min-height:46px;padding:0 20px;border-radius:var(--nv-rs);font:500 15px Outfit,system-ui,sans-serif;cursor:pointer;border:1px solid #E3D9D2;background:#fff;color:#3B2418}", X + ".nvmt button.si{background:#6F4E37;border-color:#6F4E37;color:#fff}",
    /* al pasar de Stock a otra pantalla no quedan pegados sus botones */
    ["nvf-on", "nh-on", "nvmov-on", "nmw-on", "nfi-on", "npl-on"].map(function(c, k){ return ["#stockTools", "#nvstTabs"].concat(k < 2 ? ["#fab"] : []).map(function(i){ return X.replace(/body $/, "body." + c + " ") + i + ":not(#z1):not(#z2)"; }).join(","); }).join(",") + "{display:none!important}",
    /* celu */
    "@media(max-width:760px){" + N + ".nvh3-kpis{grid-template-columns:1fr 1fr!important;gap:10px!important}" + N + ".nvh-main{grid-column:1/3;grid-row:auto}" + N + ".nvh-main .k3{padding:20px 20px 4px!important}" + N + ".nvh-main .k3 b{font-size:46px!important}" + N + ".nvh-meta{padding:10px 20px 20px}" + N + ".nvh3-kpis .nvk:not(.k3){padding:15px!important}" + N + ".nvh3-kpis .nvk:not(.k3) b{font-size:clamp(18px,6vw,23px)!important}" + N + ".nvh3-top5{margin:0!important}" +
      X + "#fab{transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .2s ease!important}" + X.replace(/body $/, "body.nv-baja ") + "#fab{transform:translateY(90px) scale(.9)!important;opacity:0!important;pointer-events:none!important;transition:none!important}" +
      X.replace(/body $/, "body.nv-arriba:has(#list.nvhoy-on) ") + "#fab{top:9px!important;bottom:auto!important;right:62px!important;width:42px!important;height:42px!important;min-width:0!important;min-height:0!important;padding:0!important;box-shadow:none!important}" + X.replace(/body $/, "body.nv-arriba:has(#list.nvhoy-on) ") + ".fabmenu{top:62px!important;bottom:auto!important;right:16px!important}}",
    "@media (prefers-reduced-motion:reduce){" + T() + "," + T(":hover") + "," + N + "u.crece," + N + ".nvh-meta u," + X + ".nvmt-cap{animation:none!important;transition:none!important;transform:none!important}}"
  ].join("\n");
  var st = el("style"); st.id = "nvtema-keep"; st.textContent = css; document.head.appendChild(st);

  /* en el iPhone, sin esto las tarjetas no responden al toque */
  document.addEventListener("touchstart", function(){}, { passive: true });
  /* en el celu el botón + no tapa números: arriba de todo va al lado de la foto, al bajar se corre y al subir vuelve */
  var y0 = 0;
  window.addEventListener("scroll", function(){ var y = Math.max(0, window.scrollY); if (Math.abs(y - y0) < 8) return; document.body.classList.toggle("nv-baja", y > y0 && y > 60); document.body.classList.toggle("nv-arriba", y <= 60); y0 = y; }, { passive: true });
  if (window.scrollY <= 60) document.body.classList.add("nv-arriba");

  var n = 0, t = setInterval(function(){ if (window.__sb || ++n > 60){ clearInterval(t); leerMetas(); } }, 250);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) leerMetas(); });
  repintar();
})();
