/* Nervo · Clientes: lista y ficha con todo lo que compró cada persona (todos los años). Solo lee las ventas: nunca las cambia ni las borra. */
(function(){
  if (window.__nvCliFicha) return;

  /* ---------- lectura de los datos tal como están cargados ---------- */
  function J(v){ if (Array.isArray(v)) return v; try { var x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : []; } catch(e){ return v ? [String(v)] : []; } }
  function md(s){ return String(s || "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\\([_*~-])/g, "$1").replace(/\*\*|~~/g, "").trim(); }
  function N(s){ return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function num(v){ if (typeof v === "number") return v; v = Number(String(v == null ? "" : v).replace(/[^\d.,-]/g, "").replace(/,(?=\d{1,2}$)/, ".").replace(/,/g, "")); return isFinite(v) ? v : 0; }
  function fecha(v){ v = String(v || "").trim(); if (/^\d{8}$/.test(v)) return v.slice(0,4) + "-" + v.slice(4,6) + "-" + v.slice(6,8); return /^\d{4}-\d\d-\d\d/.test(v) ? v.slice(0, 10) : ""; }
  function lindo(s){ s = String(s || "").replace(/\s+/g, " ").trim(); if (s && (s === s.toUpperCase() || s === s.toLowerCase())) s = s.toLowerCase().replace(/(^|[\s\-(.])\S/g, function(x){ return x.toUpperCase(); }); return s.replace(/[A-Za-zÀ-ÿ]+/g, function(w, i){ return i && /^(de|del|la|las|los|y|e|en|x|cm|mts?|con|para|por|al|a|o|u)$/i.test(w) && w !== w.toUpperCase() ? w.toLowerCase() : /[a-zà-ÿ][A-ZÀ-Ý]/.test(w) && !/^(Mc|Di|De|La)[A-Z]/.test(w) ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w; }).replace(/^[a-zà-ÿ]/, function(x){ return x.toUpperCase(); }); }
  function nombreDe(r){ var n = md(r.cliente).split("\n")[0].replace(/[*_#>]/g, "").trim().replace(/^(Cliente|Contacto|Comprador|Nombre)\s*:?\s*(?=[A-ZÁÉÍÓÚÑ])/, "");
    if (!n || /^datos del cliente/i.test(n) || /@/.test(n)){ var L = md(r.datos).split("\n").map(function(x){ return x.trim(); }), e = L.map(function(x){ var m = /^(?:cliente|nombre|contacto)\s*:?\s*([^\d@:]{5,60})$/i.exec(x); return m && m[1].trim(); }).filter(Boolean)[0];
      n = e || L.filter(function(x){ return x.length < 50 && /^[^\d@:\/]+$/.test(x) && x.split(/\s+/).length > 1 && !/consumidor|entrega|env[ií]o|pago|direcci/i.test(x); })[0] || (/^datos del/i.test(n) ? "" : n); }
    return lindo(n).replace(/(^|\s)([a-zà-ÿ])(?=[a-zà-ÿ]{2,})/g, function(x, e, l, i, t){ return /^(del|las|los)\b/.test(t.slice(i).trim()) ? x : e + l.toUpperCase(); }); }
  /* celular: 10 números, sin 54, 9, 0 ni 15. No confunde DNI ni CUIT. */
  function tel10(t){
    t = String(t || "").replace(/\D/g, ""); if (t.length >= 12 && t.indexOf("54") === 0) t = t.slice(2);
    if (t.length === 11 && t[0] === "9") t = t.slice(1); if (t.length === 11 && t[0] === "0") t = t.slice(1);
    if (t.length === 12){ var m = /^(\d{2,4})15(\d{6,8})$/.exec(t); if (m && (m[1] + m[2]).length === 10) t = m[1] + m[2]; }
    return t.length === 10 && !/^(\d)\1+$/.test(t) ? t : "";
  }
  function telDe(crudo){
    var s = String(crudo || ""), m = /wa\.me\/(\d{8,})/.exec(s), t = m && tel10(m[1]); if (t) return t;
    s = md(s); m = /(?:tel[eé]fono|tel|cel(?:ular)?|whats?app)[^:\n\d]*:\s*([+\d][\d ()\-]{7,})/i.exec(s); t = m && tel10(m[1]); if (t) return t;
    var L = s.match(/\+?\d[\d ()]*(?:-\d+)*\d/g) || [];
    for (var i = 0; i < L.length; i++){ var c = L[i], d = c.replace(/\D/g, ""); if (d.length === 11 && /^(20|23|24|27|30|33|34)/.test(d) && c[0] !== "+") continue; t = tel10(d); if (t) return t; }
    return "";
  }
  function mailDe(crudo){ var m = /[a-z0-9][a-z0-9._%+\-]*@[a-z0-9.\-]+\.[a-z]{2,}/i.exec(md(crudo)); return m ? m[0].toLowerCase() : ""; }
  function ciudadDe(r){ var m = /(?:localidad|ciudad)\s*:\s*([^,\n]+)/i.exec(md(r.datos) + "\n" + md(r.suc)); return m ? lindo(m[1].replace(/\s*\d{4}\s*$/, "")) : ""; }
  function prodsDe(r){
    var Q = String(r.cant || "").split("\n").map(function(l){ var x = /^\s*\[[ xX]?\]\s*(\d+)\s*(.*)$/.exec(l); return x ? { q: +x[1], v: md(x[2]).replace(/^[-–·:\s]+/, "").trim() } : null; }).filter(Boolean);
    return J(r.prods).map(function(p, i){ return (Q[i] ? Q[i].q : 1) + " " + lindo(md(p)) + (Q[i] && Q[i].v ? " · " + lindo(Q[i].v) : ""); });
  }
  function pedidoDe(t){ return md(t).split("\n").map(function(l){ return l.replace(/^\s*\*?\s*\[[ xX]?\]\s*/, "").replace(/^\s*\*\s*/, "").trim(); }).filter(function(l){ return l && !/^total\b/i.test(l); }); }

  /* mayoristas: lo cobrado sale de la columna PAGO (completo = todo, solo seña = la seña, no abonado = 0); null = sin cargar */
  function cobMay(r){ var p = N(J(r.pago).join(" ") || String(r.pago || "")), t = num(r.sena) + num(r.saldo) || num(r.total); return /no abonado/.test(p) ? 0 : /completo/.test(p) ? t || null : /sena/.test(p) ? num(r.sena) || null : null; }
  /* ---------- junta todas las compras de cada persona ---------- */
  function armar(o){
    var V = [], vistoId = {};
    function una(r, tipo, viejo){
      var id = String(r.id || ""); if (id){ if (vistoId[tipo + id]) return; vistoId[tipo + id] = 1; }
      if (tipo === "min"){
        var datos = String(r.datos || "") + "\n" + String(r.cliente || "");
        V.push({ id: id, tipo: tipo, viejo: viejo, f: fecha(r.fecha), num: String(r.num || r.venta || "").trim(), nom: nombreDe(r), tel: telDe(datos), mail: mailDe(datos), ciu: ciudadDe(r), prods: prodsDe(r), t: num(r.facturar) || num(r.cobrado), cob: num(r.cobrado) || null, est: lindo(String(r.env || "")), fuera: /ARCHIVADO|CANCEL|DEVOLUCION/i.test(r.env || "") });
      } else {
        var est = J(r.estado)[0] || "";
        V.push({ id: id, tipo: tipo, viejo: viejo, f: fecha(r.fecha), num: String(r.orden || "").trim(), nom: nombreDe(r), tel: tel10(r.tel), mail: mailDe(r.mail), ciu: "", prods: pedidoDe(r.pedido), t: num(r.sena) + num(r.saldo) || num(r.total), cob: cobMay(r), est: lindo(est), fuera: /CANCEL|NUNCA/i.test(JSON.stringify(r.estado || "")) });
      }
    }
    (o.min || []).forEach(function(r){ una(r, "min"); }); (o.hmin || []).forEach(function(r){ una(r, "min", 1); });
    (o.may || []).forEach(function(r){ una(r, "may"); }); (o.hmay || []).forEach(function(r){ una(r, "may", 1); });
    /* la misma venta cargada dos veces: se muestra, pero no suma */
    var ya = {}; V.forEach(function(v){ if (!v.f || !v.t) return; var k = v.tipo + "|" + v.f + "|" + N(v.nom) + "|" + Math.round(v.t) + "|" + v.prods.map(N).sort().join("+"); if (ya[k]) v.rep = 1; else ya[k] = 1; });

    /* un celular o mail usado por muchos nombres distintos no identifica a nadie (por ejemplo, el nuestro) */
    var usos = {}; V.forEach(function(v){ [v.tel && "t" + v.tel, v.mail && "e" + v.mail].forEach(function(k){ if (k) (usos[k] = usos[k] || {})[N(v.nom).split(" ")[0]] = 1; }); });
    function sirve(k){ return !usos[k] || Object.keys(usos[k]).length <= 3; }

    var P = V.map(function(_, i){ return i; });
    function raiz(i){ while (P[i] !== i){ P[i] = P[P[i]]; i = P[i]; } return i; }
    function unir(a, b){ a = raiz(a); b = raiz(b); if (a !== b) P[Math.max(a, b)] = Math.min(a, b); }
    var porId = {}; V.forEach(function(v, i){ if (v.id) porId[v.tipo + v.id] = i; });
    var FI = (o.fichas || []).map(function(x){ return { x: x, i: porId[x.v] }; }).filter(function(x){ return x.i != null; }).sort(function(a, b){ return (a.x.cambiado || 0) - (b.x.cambiado || 0); });
    var clave = {};
    function junta(tipo, k, i){ if (!k || !sirve(k)) return; k = tipo + k; if (clave[k] == null) clave[k] = i; else unir(clave[k], i); }
    V.forEach(function(v, i){ junta(v.tipo, v.tel && "t" + v.tel, i); junta(v.tipo, v.mail && "e" + v.mail, i); });
    FI.forEach(function(f){ var v = V[f.i]; junta(v.tipo, tel10(f.x.tel) && "t" + tel10(f.x.tel), f.i); junta(v.tipo, mailDe(f.x.mail) && "e" + mailDe(f.x.mail), f.i); });

    /* mayoristas: se juntan por la ficha de Mayoristas (nombre y otros nombres) */
    var MC = (o.mayclientes || []).map(function(c){ return { c: c, n: [N(c.nombre)].concat(J(c.alias).map(N)).filter(Boolean) }; });
    function fichaMay(nom){ var n = N(nom); if (!n) return null; var e = MC.filter(function(m){ return m.n.indexOf(n) >= 0; })[0]; if (e) return e; var p = MC.filter(function(m){ return m.n.some(function(a){ return a.length >= 6 && n.length >= 6 && ((n + " ").indexOf(a + " ") === 0 || (a + " ").indexOf(n + " ") === 0); }); }); return p.length === 1 ? p[0] : null; }
    var mcDe = {}, primMC = {};
    V.forEach(function(v, i){ if (v.tipo !== "may") return; var m = fichaMay(v.nom), k = m ? "f" + m.c.id : N(v.nom) ? "n" + N(v.nom) : ""; if (!k) return; if (m) mcDe[i] = m; if (primMC[k] == null) primMC[k] = i; else unir(primMC[k], i); });

    /* minoristas: mismo nombre y apellido. Si tienen celular y mail distintos, quedan como dos personas. */
    function contactos(){ var G = {}; V.forEach(function(v, i){ var g = G[raiz(i)] = G[raiz(i)] || { t: {}, e: {}, i: raiz(i) }; if (v.tel && sirve("t" + v.tel)) g.t[v.tel] = 1; if (v.mail && sirve("e" + v.mail)) g.e[v.mail] = 1; }); return G; }
    var G0 = contactos(), porNom = {};
    V.forEach(function(v, i){ if (v.tipo !== "min") return; var n = N(v.nom); if (n.split(" ").length < 2 || n.length < 7) return; var L = porNom[n] = porNom[n] || []; var r = raiz(i); if (L.indexOf(r) < 0) L.push(r); });
    Object.keys(porNom).forEach(function(n){ var L = porNom[n]; if (L.length < 2) return;
      var con = L.filter(function(r){ return Object.keys(G0[r].t).length || Object.keys(G0[r].e).length; }), sin = L.filter(function(r){ return con.indexOf(r) < 0; });
      var claros = []; con.forEach(function(r){ var a = G0[r], q = claros.filter(function(z){ var b = G0[z]; return !(Object.keys(a.t).length && Object.keys(b.t).length && Object.keys(a.e).length && Object.keys(b.e).length); })[0]; if (q != null) unir(q, r); else claros.push(r); });
      if (claros.length === 1) sin.forEach(function(r){ unir(claros[0], r); }); else sin.slice(1).forEach(function(r){ unir(sin[0], r); });
    });

    var C = {}; V.forEach(function(v, i){ var r = raiz(i); (C[r] = C[r] || { tipo: v.tipo, C: [], mc: null, fi: [] }).C.push(v); if (mcDe[i] && !C[r].mc) C[r].mc = mcDe[i]; });
    FI.forEach(function(f){ C[raiz(f.i)].fi.push(f.x); });
    var out = Object.keys(C).map(function(k){ return cerrar(C[k]); });
    var usadas = {}; out.forEach(function(c){ if (c.mc) usadas[c.mc.id] = 1; });
    MC.forEach(function(m){ if (!usadas[m.c.id]) out.push(cerrar({ tipo: "may", C: [], mc: m, fi: [] })); });
    return out;
  }
  function cerrar(g){
    var L = g.C.sort(function(a, b){ return a.f < b.f ? 1 : a.f > b.f ? -1 : 0; }), c = { tipo: g.tipo, C: L, mc: g.mc && g.mc.c };
    function ult(k){ for (var i = 0; i < L.length; i++) if (L[i][k]) return L[i][k]; return ""; }
    var largos = L.map(function(v){ return v.nom; }).filter(Boolean);
    c.nombre = largos.filter(function(n){ return n.split(" ").length > 1; })[0] || largos[0] || ""; c.tel = ult("tel"); c.mail = ult("mail"); c.ciu = ult("ciu"); c.nota = "";
    if (c.mc){ var m = c.mc; c.nombre = lindo(m.nombre) || c.nombre; c.tel = String(m.tel || "").replace(/\D/g, "") || telDe(m.datos) || c.tel; c.mail = mailDe(m.email) || mailDe(m.datos) || c.mail; c.ciu = lindo(m.ciu) || c.ciu; c.nota = String(m.notas || ""); }
    /* compras viejas anotadas solo en la ficha de Mayoristas */
    if (c.mc) J(c.mc.hist).forEach(function(x, i){ var f = fecha(x[0]), t = num(x[1]); if (!f || L.some(function(v){ return Math.abs(v.t - t) < 2 && Math.abs(Date.parse(v.f) - Date.parse(f)) < 4 * 864e5; })) return; L.push({ id: "hist" + i, tipo: "may", viejo: 2, f: f, num: "", nom: "", tel: "", mail: "", ciu: "", prods: md(x[2]).split(/\s+·\s+/).filter(Boolean), t: t, est: "", fuera: false }); });
    L.sort(function(a, b){ return a.f < b.f ? 1 : a.f > b.f ? -1 : 0; });
    g.fi.forEach(function(x){ ["nombre", "tel", "mail", "ciu", "nota"].forEach(function(k){ if (x[k] != null) c[k] = x[k]; }); });
    var vis = {}; vis[N(c.nombre)] = 1; c.otros = largos.filter(function(n){ var k = N(n); if (vis[k]) return false; vis[k] = 1; return true; });
    var cu = L.filter(function(v){ return !v.fuera && !v.rep; });
    c.n = cu.length; c.t = cu.reduce(function(a, v){ return a + v.t; }, 0);
    var F = (cu.length ? cu : L).filter(function(v){ return v.f; }); c.ult = F.length ? F[0].f : ""; c.pri = F.length ? F[F.length - 1].f : "";
    var A = L.filter(function(v){ return v.viejo !== 2; }); c.ancla = A.length ? A[A.length - 1].tipo + A[A.length - 1].id : ""; c.id = c.mc ? "mc" + c.mc.id : c.ancla;
    c.busca = N([c.nombre, c.otros.join(" "), c.ciu, L.map(function(v){ return v.prods.join(" ") + " " + v.num; }).join(" ")].join(" ")) + " " + String(c.mail).toLowerCase() + " " + String(c.tel).replace(/\D/g, "");
    return c;
  }

  /* ---------- pantalla ---------- */
  var V = { q: "", f: "todos", y: "", o: "ult", id: null, ver: false, lim: 60, y0: 0 }, HP = null, PIDE = null, FALLO = false, L = [], X = null, CAJA = null;
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function bt(c, x, fn){ var b = h("button", c, x); b.type = "button"; b.onclick = fn; return b; }
  function plata(n){ n = Math.round(Number(n) || 0); return "$ " + n.toLocaleString("es-AR"); }
  function fc(f){ return f ? f.slice(8, 10) + "/" + f.slice(5, 7) + "/" + f.slice(2, 4) : "—"; }
  function telLindo(t){ var d = tel10(t); return d ? (/^11/.test(d) ? d.slice(0, 2) + " " + d.slice(2, 6) + "-" + d.slice(6) : d.slice(0, 3) + " " + d.slice(3, 6) + "-" + d.slice(6)) : String(t || ""); }
  function waNum(t){ var d = tel10(t); if (d) return "549" + d; d = String(t || "").replace(/\D/g, ""); return d.length >= 11 ? d : ""; }
  function dias(f){ if (!f) return null; var p = f.split("-").map(Number), t = new Date(); return Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - new Date(p[0], p[1] - 1, p[2])) / 864e5); }

  var CSS = [
    ".ncl{--fr:#D8708C;--frt:#F9E6EB;--frk:#7A2B41;--fm:#5F4C47;color:var(--ink)}",
    ".ncl *{box-sizing:border-box}.ncl-g{display:grid;grid-template-columns:minmax(300px,380px) minmax(0,1fr);gap:12px;align-items:start}",
    ".ncl-c{background:var(--surface,#fff);border:1px solid var(--line);border-radius:6px;padding:18px 20px;min-width:0}",
    ".ncl-q{width:100%;border:1px solid var(--line);background:var(--surface,#fff);color:inherit;border-radius:6px;padding:11px 13px;min-height:44px;font:inherit;font-size:16px;margin:0 0 10px}",
    ".ncl-fil{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.ncl-b{border:1px solid var(--line)!important;background:var(--surface,#fff)!important;color:var(--ink)!important;border-radius:6px!important;padding:8px 12px!important;min-height:40px;font:inherit;font-size:13.5px!important;font-weight:500!important;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;box-shadow:none!important}",
    ".ncl-b.on{background:var(--fm)!important;border-color:var(--fm)!important;color:#fff!important}.ncl-b:focus-visible,.ncl-q:focus-visible,.ncl-it:focus-visible{outline:2px solid var(--fr);outline-offset:2px}",
    ".ncl-ss{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px}.ncl-ss select{width:100%;border:1px solid var(--line);background:var(--surface,#fff);color:inherit;border-radius:6px;padding:9px 10px;min-height:40px;font:inherit;font-size:13.5px}",
    ".ncl-n{font-size:13px;color:var(--muted);margin:0 0 6px}",
    ".ncl-it{width:100%;text-align:left;background:none!important;border:0!important;border-top:1px solid var(--line)!important;border-radius:0!important;padding:12px 10px!important;display:flex;justify-content:space-between;gap:10px;align-items:center;font:inherit;font-size:14.5px!important;color:inherit;cursor:pointer;min-height:56px;box-shadow:none!important}.ncl-it>span{min-width:0;overflow-wrap:anywhere}.ncl-it small{display:block;color:var(--muted);font-size:13px}.ncl-it b{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}",
    ".ncl-it.on{background:var(--frt)!important}.ncl-it.on,.ncl-it.on small{color:var(--frk)!important}",
    ".ncl-h{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.ncl-h h2{font-size:24px;font-weight:600;letter-spacing:-.02em;margin:0;overflow-wrap:anywhere}.ncl-h p{margin:2px 0 0;color:var(--muted);font-size:14px}",
    ".ncl-tag{display:inline-block;border-radius:4px;padding:3px 8px;font-size:12.5px;background:var(--frt);color:var(--frk);white-space:nowrap}.ncl-tag.m{background:#E4EEF6;color:#1F4F78}.ncl-tag.g{background:#EFEAE2;color:#5F4C47}",
    ".ncl-ac{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 18px}",
    ".ncl-d{display:grid;grid-template-columns:repeat(4,auto);gap:12px;padding:14px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:14px}.ncl-d small{display:block;color:var(--muted);font-size:13px}.ncl-d b{font-weight:600;font-size:18px;font-variant-numeric:tabular-nums}",
    ".ncl-k{font-size:14.5px;margin:0 0 16px;display:grid;gap:3px;overflow-wrap:anywhere}.ncl-k span{color:var(--muted)}",
    ".ncl h3{font-size:18px;font-weight:600;letter-spacing:-.02em;margin:8px 0 4px}",
    ".ncl-r{display:grid;grid-template-columns:minmax(0,1fr) 128px 112px;gap:14px;padding:11px 0;border-top:1px solid var(--line);font-size:14.5px}.ncl-r>div:first-child{min-width:0;overflow-wrap:anywhere}.ncl-r small{display:block;color:var(--muted);font-size:13px}.ncl-m{text-align:right}.ncl-r b{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}.ncl-r.no b{text-decoration:line-through;color:var(--muted);font-weight:400}.ncl-sc{color:var(--muted);font-size:13px}.ncl-r .ncl-et{display:none}",
    ".ncl-cab{border-top:0;padding:4px 0 6px;font-size:13px;color:var(--muted)}",
    ".ncl-a{font-size:13.5px;font-weight:600;background:#F6F2EC;padding:8px 0;font-variant-numeric:tabular-nums}.ncl-a>div:first-child{padding-left:10px}html[data-theme=dark] .ncl-a{background:#342E2A}",
    ".ncl-x{margin-top:16px;border-top:1px solid var(--line);padding-top:10px}.ncl-x summary{cursor:pointer;font-weight:600;padding:8px 0;min-height:40px}",
    ".ncl-v{display:none!important}",
    "html[data-theme=dark] .ncl{--frt:#43282F;--frk:#F3C6D2;--fm:#8A6F67}html[data-theme=dark] .ncl-tag.m{background:#20364A;color:#BBD8F0}html[data-theme=dark] .ncl-tag.g{background:#3D3632;color:#E4D9CC}",
    "@media(min-width:861px){.ncl-lis{position:sticky;top:12px;max-height:calc(100vh - 24px);overflow:auto}}",
    "@media(max-width:860px){.ncl-g{grid-template-columns:minmax(0,1fr)}.ncl-g.ver .ncl-lis{display:none}.ncl-g:not(.ver) .ncl-fic{display:none}.ncl-c{padding:14px}.ncl-v{display:inline-flex!important;margin-bottom:12px}.ncl-ac .ncl-b{flex:1 1 45%;min-height:44px}.ncl-fil{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}.ncl-fil .ncl-b{flex:none;min-height:44px}.ncl-ss select{min-height:44px;font-size:16px}.ncl-d{grid-template-columns:1fr 1fr;gap:12px}.ncl-d b{font-size:16px}.ncl-r{grid-template-columns:1fr 1fr;gap:6px 12px}.ncl-r>div:first-child{grid-column:1/-1}.ncl-m{text-align:left}.ncl-r .ncl-et{display:block}.ncl-cab{display:none}.ncl-a{grid-template-columns:auto 1fr 1fr;padding:8px 10px}.ncl-a>div:first-child{grid-column:auto;padding:0}.ncl-a .ncl-m{text-align:right}}"
  ].join("\n");
  function estilos(){ if (document.getElementById("ncl-css")) return; var s = h("style"); s.id = "ncl-css"; s.textContent = CSS; document.head.append(s); }

  /* los años anteriores se bajan una sola vez y quedan guardados en el aparato (los mismos que usa Historial) */
  function traer(){
    if (HP || PIDE) return; if (!window.__nvHist || !window.__nvHist.archivo || !window.__sb){ setTimeout(function(){ if (CAJA && CAJA.isConnected && !HP) traer(); }, 800); return; }
    FALLO = false; PIDE = window.__nvHist.archivo().then(function(p){ HP = p; PIDE = null; redibujar(); }, function(){ PIDE = null; FALLO = true; redibujar(); });
  }
  function redibujar(){ if (CAJA && CAJA.isConnected && X) dibujar(); }
  function fichasGuardadas(){ return (X.S.config || []).filter(function(r){ return /^cli_/.test(String(r.id)); }).map(function(r){ var d = r.datos; if (typeof d === "string") try { d = JSON.parse(d); } catch(e){ d = null; } return d && Object.assign({}, d, { cambiado: +r.cambiado || 0 }); }).filter(Boolean); }
  function calcular(){
    var B = X.S.bzData || {};
    L = armar({ min: B.min, may: B.may, hmin: HP && HP.min, hmay: HP && HP.may, mayclientes: X.S.mayclientes, fichas: fichasGuardadas() });
    var porVenta = {}; X.D.forEach(function(d){ d.compras.forEach(function(v){ if (v.id) porVenta[v.id] = d; }); });
    L.forEach(function(c){ c.res = null; if (c.tipo === "min") for (var i = 0; i < c.C.length && !c.res; i++) c.res = porVenta[c.C[i].id] || null; c.st = c.res ? X.cliEstado(X.cfg, c.res.key, c.res) : {}; });
  }
  var FIL = [["todos","Todos"],["min","Minoristas"],["may","Mayoristas"],["dos","Compraron 2 o más"],["sin","Sin celular"],["dor","Hace +3 meses"],["cup","Con cupón para usar"],["rec","Reclamaron"]];
  function pasa(c){
    if (V.f === "min" && c.tipo !== "min" || V.f === "may" && c.tipo !== "may" || V.f === "dos" && c.n < 2 || V.f === "sin" && waNum(c.tel)) return false;
    if (V.f === "dor" && !(c.ult && dias(c.ult) > 90) || V.f === "cup" && !((c.st.f || c.st.r) && !c.st.u) || V.f === "rec" && !c.st.x) return false;
    if (V.y && !c.C.some(function(v){ return v.f.slice(0, 4) === V.y; })) return false;
    var q = N(V.q); if (!q) return true; var d = V.q.replace(/\D/g, "");
    if (/@/.test(V.q)) return c.busca.indexOf(V.q.trim().toLowerCase()) >= 0;
    if (d.length >= 6 && !/[a-z]/i.test(V.q)) return String(c.tel).replace(/\D/g, "").indexOf(tel10(d) || d) >= 0;
    return q.split(" ").every(function(w){ return c.busca.indexOf(w) >= 0; });
  }
  function lista(caja){
    var R = L.filter(pasa); caja.replaceChildren();
    R.sort(V.o === "mas" ? function(a, b){ return b.t - a.t; } : V.o === "nom" ? function(a, b){ return (a.nombre || "zzz").localeCompare(b.nombre || "zzz"); } : function(a, b){ return a.ult < b.ult ? 1 : a.ult > b.ult ? -1 : 0; });
    caja.append(h("p", "ncl-n", R.length.toLocaleString("es-AR") + (R.length === 1 ? " cliente" : " clientes") + (HP ? "" : FALLO ? " de 2026 en adelante" : " · trayendo los años anteriores…")));
    if (FALLO && !HP) caja.append(bt("ncl-b", "Reintentar traer los años anteriores", function(){ FALLO = false; traer(); redibujar(); }));
    if (!R.length) caja.append(h("p", "ncl-n", "Nadie coincide con esa búsqueda."));
    R.slice(0, V.lim).forEach(function(c){
      var b = bt("ncl-it" + (c.id === V.id ? " on" : ""), null, function(){ V.id = c.id; V.y0 = window.scrollY; V.ver = true; dibujar(); if (window.innerWidth <= 860) CAJA.scrollIntoView({ block: "start" }); });
      var s = h("span", null, c.nombre || "Sin nombre"); s.append(h("small", null, (c.n ? c.n + (c.n > 1 ? " compras" : " compra") + " · última " + fc(c.ult) : c.C.length ? (c.C[0].est || "No suma") + " · " + fc(c.C[0].f) : "Sin compras cargadas") + (c.tipo === "may" ? " · mayorista" : "")));
      b.append(s, h("b", null, plata(c.t))); caja.append(b);
    });
    if (R.length > V.lim) caja.append(bt("ncl-b", "Ver más (" + (R.length - V.lim).toLocaleString("es-AR") + ")", function(){ V.lim += 100; lista(caja); }));
    return R;
  }
  /* suma lo cobrado; si a alguna compra le falta el dato, lo dice */
  function cobrado(C){ var S = C.filter(function(v){ return !v.fuera && !v.rep; }), K = S.filter(function(v){ return v.cob != null; }); return !K.length ? "Sin cargar" : plata(K.reduce(function(a, v){ return a + v.cob; }, 0)) + (K.length < S.length ? " *" : ""); }
  function ficha(c){
    var f = h("div", "ncl-c ncl-fic"); f.append(bt("ncl-b ncl-v", "← Todos los clientes", function(){ V.ver = false; dibujar(); window.scrollTo(0, V.y0); }));
    if (!c){ f.append(h("p", "ncl-n", "Elegí un cliente de la lista para ver sus datos y todo lo que compró.")); return f; }
    var hd = h("div", "ncl-h"), t = h("div"); t.append(h("h2", null, c.nombre || "Sin nombre"), h("p", null, [c.ciu, c.pri ? "cliente desde " + fc(c.pri) : ""].filter(Boolean).join(" · ")));
    if (c.otros.length) t.append(h("p", null, "También compró como " + c.otros.slice(0, 4).join(", ")));
    hd.append(t, h("span", "ncl-tag" + (c.tipo === "may" ? " m" : ""), c.tipo === "may" ? "Mayorista" : "Minorista")); f.append(hd);
    var a = h("div", "ncl-ac"), w = waNum(c.tel);
    if (w){ var l = h("a", "ncl-b on", "Escribir por WhatsApp"); l.href = "https://wa.me/" + w; l.target = "_blank"; l.rel = "noopener"; a.append(l, bt("ncl-b", "Copiar celular", function(){ X.evCopy(tel10(c.tel) || String(c.tel)); })); }
    else a.append(bt("ncl-b on", "Agregar celular", function(){ editar(c, "tel"); }));
    if (c.mail){ var m = h("a", "ncl-b", "Mandar mail"); m.href = "mailto:" + c.mail; a.append(m); }
    a.append(bt("ncl-b", "Editar datos", function(){ editar(c); })); f.append(a);
    var d = h("div", "ncl-d"); [["Total de ventas", plata(c.t)], ["Cobrado", cobrado(c.C)], ["Compras", String(c.n)], ["Última", fc(c.ult)]].forEach(function(x){ var e = h("div"); e.append(h("small", null, x[0]), h("b", null, x[1])); d.append(e); }); f.append(d);
    var k = h("div", "ncl-k"); k.append(h("div", null, w ? telLindo(c.tel) : "Falta el celular"), h("div", null, c.mail || "Falta el mail")); if (c.nota) k.append(h("span", null, c.nota)); f.append(k);
    f.append(h("h3", null, "qué compró")); if (/\*$/.test(cobrado(c.C))) f.append(h("p", "ncl-n", "* A alguna compra le falta cargar lo cobrado.")); if (c.C.length){ var cab = h("div", "ncl-r ncl-cab"); cab.append(h("div", null, "Compra"), h("div", "ncl-m", "Total de la venta"), h("div", "ncl-m", "Cobrado")); f.append(cab); } if (!c.C.length) f.append(h("p", "ncl-n", "Todavía no tiene compras cargadas."));
    var anio = ""; c.C.forEach(function(v){
      var y = v.f.slice(0, 4); if (y !== anio){ anio = y; var T = c.C.filter(function(z){ return z.f.slice(0, 4) === y && !z.fuera && !z.rep; }); var ay = h("div", "ncl-r ncl-a"); ay.append(h("div", null, y || "Sin fecha"), h("div", "ncl-m", plata(T.reduce(function(s, z){ return s + z.t; }, 0))), h("div", "ncl-m", cobrado(T))); f.append(ay); }
      var r = h("div", "ncl-r" + (v.fuera || v.rep ? " no" : "")), i = h("div"); (v.prods.length ? v.prods : ["Sin productos cargados"]).forEach(function(p){ i.append(h("div", null, p)); });
var nota = v.rep ? "Parece repetida · no suma" : v.fuera ? v.est + " · no suma" : /^\d*$/.test(v.est) ? "" : v.est;
      i.append(h("small", null, [fc(v.f), v.num && v.num !== "x" ? v.num : "", nota].filter(Boolean).join(" · ")));
      var tt = h("div", "ncl-m"), cc = h("div", "ncl-m"); tt.append(h("small", "ncl-et", "Total"), h("b", null, v.t ? plata(v.t) : "Sin monto")); cc.append(h("small", "ncl-et", "Cobrado"), h(v.cob == null ? "span" : "b", v.cob == null ? "ncl-sc" : null, v.cob == null ? "Sin cargar" : plata(v.cob))); r.append(i, tt, cc); f.append(r);
    });
    if (c.res){ var x = h("details", "ncl-x"); x.open = !!V.res; x.ontoggle = function(){ V.res = x.open; }; x.append(h("summary", null, "Reseña, foto y cupón")); var ch = X.cliChip(c.st); if (ch) x.append(h("span", ch[0], ch[1])); var u = (c.res.compras[0] && c.res.compras[0].prods) || [], fila = h("div"); fila.append(X.cliExtra(c.res, X.cfg, c.st), X.cliAcc(c.res, X.cfg, u)); x.append(fila); f.append(x); }
    return f;
  }
  /* Editar guarda los datos de contacto aparte: la venta original queda como está */
  function editar(c, foco){
    X.ensureMe().then(function(ok){
      if (!ok) return; var P = X.sheetShell("Datos de " + (c.nombre || "este cliente")), I = {};
      var C = [["nombre","Nombre","text"],["tel","Celular","tel"],["mail","Mail","email"],["ciu","Ciudad","text"],["nota","Nota","text"]]; if (c.mc) C.shift();
      C.forEach(function(x){ I[x[0]] = X.inp("f-fc" + x[0], x[2], x[0] === "tel" ? telLindo(c.tel) : c[x[0]] || "", ""); P.sh.append(X.fld(x[1], I[x[0]])); });
      var a = h("div", "actions"), g = h("button", "btn primary", "Guardar"); g.type = "submit"; a.append(bt("btn ghost", "Cancelar", P.close), g); P.sh.append(a);
      P.sh.addEventListener("submit", function(ev){
        ev.preventDefault(); var n = {}, cambio = false; Object.keys(I).forEach(function(k){ var v = I[k].value.trim(), antes = k === "tel" ? telLindo(c.tel) : String(c[k] || ""); if (v !== antes.trim()){ n[k] = v; cambio = true; } });
        if (n.tel && !waNum(n.tel)){ X.toast("Revisá el celular: tiene que tener la característica, por ejemplo 351 555-1234."); I.tel.focus(); return; }
        if (n.mail && !mailDe(n.mail)){ X.toast("Revisá el mail."); I.mail.focus(); return; }
        if (n.tel) n.tel = waNum(n.tel); P.close(); if (!cambio) return;
        var p;
        if (c.mc){ var it = { id: c.mc.id, cambiado: Date.now(), por: X.S.soy }; if (n.tel != null) it.tel = n.tel; if (n.mail != null) it.email = n.mail; if (n.ciu != null) it.ciu = n.ciu; if (n.nota != null) it.notas = n.nota; p = X.write("mayclientes", it); }
        else { var id = "cli_" + c.ancla, v0 = fichasGuardadas().filter(function(x){ return x.v === c.ancla; })[0] || {}; delete v0.cambiado; p = X.write("config", { id: id, datos: Object.assign({}, v0, n, { v: c.ancla }), cambiado: Date.now(), por: X.S.soy }); }
        Promise.resolve(p).then(function(r){ if (r !== false) X.toast("Datos guardados."); });
      });
      setTimeout(function(){ (I[foco] || I.nombre || I.tel).focus(); }, 50);
    });
  }
  function dibujar(){
    calcular(); var vieja = CAJA.querySelector(".ncl-lis"), st = vieja ? vieja.scrollTop : V.st || 0;
    var g = h("div", "ncl-g" + (V.ver ? " ver" : "")), li = h("div", "ncl-c ncl-lis"), box = h("div");
    var q = h("input", "ncl-q"); q.type = "search"; q.placeholder = "Nombre, celular, mail o producto"; q.setAttribute("aria-label", "Buscar cliente"); q.autocomplete = "off"; q.value = V.q; var tq = 0; q.oninput = function(){ clearTimeout(tq); tq = setTimeout(function(){ V.q = q.value; V.lim = 60; lista(box); }, 120); };
    var fi = h("div", "ncl-fil"); FIL.forEach(function(x){ var b = bt("ncl-b" + (V.f === x[0] ? " on" : ""), x[1], function(){ V.f = x[0]; V.lim = 60; fi.querySelectorAll(".ncl-b").forEach(function(z){ z.classList.toggle("on", z === b); z.setAttribute("aria-pressed", z === b); }); lista(box); }); b.setAttribute("aria-pressed", V.f === x[0]); fi.append(b); });
    var ss = h("div", "ncl-ss"), A = {}; L.forEach(function(c){ c.C.forEach(function(v){ if (v.f) A[v.f.slice(0, 4)] = 1; }); });
    function sel(n, O, k){ var s = h("select"); s.setAttribute("aria-label", n); O.forEach(function(x){ var o = h("option", null, x[1]); o.value = x[0]; s.append(o); }); s.value = V[k]; s.onchange = function(){ V[k] = s.value; V.lim = 60; lista(box); }; ss.append(s); }
    sel("Año", [["", "Todos los años"]].concat(Object.keys(A).sort().reverse().map(function(y){ return [y, "Compraron en " + y]; })), "y"); sel("Orden", [["ult", "Última compra"], ["mas", "Los que más compraron"], ["nom", "Por nombre"]], "o");
    li.append(q, fi, ss, box); var R = lista(box), c = L.filter(function(x){ return x.id === V.id; })[0] || (V.id = R[0] && R[0].id, R[0]);
    if (!V.ver && c) box.querySelectorAll(".ncl-it").forEach(function(b, i){ if (R[i] && R[i].id === c.id) b.classList.add("on"); });
    g.append(li, ficha(c)); CAJA.replaceChildren(g); li.scrollTop = st; li.onscroll = function(){ V.st = li.scrollTop; };
  }
  function pintar(list, ctx){ estilos(); X = ctx; CAJA = h("div", "ncl"); list.append(CAJA); traer(); dibujar(); }
  window.__nvCliFicha = { pintar: pintar, _armar: armar, _tel10: tel10, _lista: function(){ return L; } };
})();
