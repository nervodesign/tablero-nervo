/* Tablero más quieto (dic 2026):
   1) no reescribe clases ni atributos que ya tienen ese mismo valor (eso hacía recalcular toda la pantalla varias veces por segundo)
   2) las actualizaciones que llegan "por atrás" (Google, otro dispositivo) esperan a que no estés escribiendo, tocando o scrolleando, y si no cambió nada no redibujan
   3) si la lista se vuelve a armar, queda en el mismo lugar de la pantalla (no salta para arriba) */
(function(){
  if (window.__nvQuieto) return; window.__nvQuieto = 1;
  try {
    var T = DOMTokenList.prototype, oT = T.toggle, oA = T.add, oR = T.remove;
    T.toggle = function(t, f){ if (f === true && this.contains(t)) return true; if (f === false && !this.contains(t)) return false; return oT.apply(this, arguments); };
    T.add = function(){ for (var i = 0; i < arguments.length; i++) if (!this.contains(arguments[i])) return oA.apply(this, arguments); };
    T.remove = function(){ for (var i = 0; i < arguments.length; i++) if (this.contains(arguments[i])) return oR.apply(this, arguments); };
    var E = Element.prototype, oS = E.setAttribute;
    E.setAttribute = function(n, v){ if (!/^(src|href|value)$/i.test(n) && this.getAttribute(n) === String(v)) return; return oS.apply(this, arguments); };
  } catch(e){}
  var TOQUE = 0;
  ["keydown", "pointerdown", "input", "wheel", "touchstart", "touchmove"].forEach(function(ev){ document.addEventListener(ev, function(){ TOQUE = Date.now(); }, { capture: true, passive: true }); });
  window.addEventListener("scroll", function(){ TOQUE = Math.max(TOQUE, Date.now() - 800); }, { passive: true });
  function enCalma(){
    var a = document.activeElement;
    if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return false;
    var h = document.querySelector(".bz-host"), sa = h && h.shadowRoot && h.shadowRoot.activeElement;
    if (sa && (/^(INPUT|TEXTAREA|SELECT)$/.test(sa.tagName) || sa.isContentEditable)) return false;
    if (Date.now() - TOQUE < 1800) return false;
    if (document.querySelector(".sheet,.modal,[role=dialog]")) return false;
    return true;
  }
  var VISTO = {}, PEND = {}, tick = null;
  function huella(d){ try { return JSON.stringify(d); } catch(e){ return null; } }
  window.__nvCalmaVisto = function(n, d){ var h = huella(d); if (h) VISTO[n] = h; };
  window.__nvCalma = function(n, fn, d){
    var h = huella(d); if (h && VISTO[n] === h) return; /* llegó lo mismo que ya se ve: no se redibuja */
    PEND[n] = function(){ if (h) VISTO[n] = h; fn(); };
    if (!tick) tick = setInterval(function(){
      if (!enCalma()) return;
      var ks = Object.keys(PEND); if (!ks.length){ clearInterval(tick); tick = null; return; }
      ks.forEach(function(k){ var f = PEND[k]; delete PEND[k]; try { f(); } catch(e){} });
    }, 500);
  };
  /* la lista no salta cuando se vuelve a armar */
  function cuidar(L){
    if (!L || L.__nvCuida) return; L.__nvCuida = 1;
    var o = L.replaceChildren;
    L.replaceChildren = function(){
      var y = window.scrollY, r = o.apply(this, arguments);
      if (y > 0){ var vuelve = function(){ if (Math.abs(window.scrollY - y) > 2 && document.documentElement.scrollHeight - innerHeight >= y - 2) window.scrollTo(0, y); };
        requestAnimationFrame(function(){ requestAnimationFrame(vuelve); }); setTimeout(vuelve, 250); setTimeout(vuelve, 700); }
      return r;
    };
  }
  var esp = setInterval(function(){ var L = document.getElementById("list"); if (L){ cuidar(L); clearInterval(esp); } }, 50);
  setTimeout(function(){ clearInterval(esp); }, 20000);
})();

/* Puente: el tablero de siempre, servido desde GitHub. Login con Supabase y llamadas al servidor de Google. */
(function(){
  var API = "https://script.google.com/macros/s/AKfycbzsq8e0UgrugGzbZy1xCSicQPfHu2d9Ui5Nb5fUnXEO_Jds-2y2SJfckSsZuj1yz4S7/exec";
  var SB = window.supabase.createClient("https://ymraduqedgmvstmlqevx.supabase.co", "sb_publishable_s-fvStpdSozLEcaZ-tuRNw_Zk70WObS",
    { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: "nervo-sesion" } });
  window.__sb = SB;
  /* menos consultas: 1) un aviso de Luci que ya existe no se vuelve a preguntar */
  (function(){
    var K = "nv-ya-avisado", YA = {}, t = null, f0 = SB.rest && SB.rest.fetch; if (!f0) return;
    try { YA = JSON.parse(localStorage.getItem(K) || "{}") || {}; } catch(e){ YA = {}; }
    function guardar(){ clearTimeout(t); t = setTimeout(function(){ var k = Object.keys(YA); if (k.length > 1500) k.sort(function(a, b){ return YA[a] - YA[b]; }).slice(0, k.length - 1200).forEach(function(x){ delete YA[x]; }); try { localStorage.setItem(K, JSON.stringify(YA)); } catch(e){} }, 1500); }
    SB.rest.fetch = function(u, o){
      var id = "";
      try { if (!o || !o.method || o.method === "GET"){ var m = /\/rest\/v1\/registros\?select=id&tabla=eq\.chat&id=eq\.(luci-[^&]+)$/.exec(String((u && u.url) || u)); if (m) id = decodeURIComponent(m[1].replace(/\+/g, " ")); } } catch(e){}
      if (!id) return f0.apply(this, arguments);
      if (YA[id]) return Promise.resolve(new Response(JSON.stringify([{ id: id }]), { status: 200, headers: { "Content-Type": "application/json" } }));
      return f0.apply(this, arguments).then(function(res){
        if (res && res.ok) res.clone().json().then(function(d){ if (Array.isArray(d) && d.length){ YA[id] = Date.now(); guardar(); } }, function(){});
        return res;
      });
    };
  })();
  /* 2) con el aviso en vivo andando se lee cuando algo cambió; si se corta, se lee como siempre */
  (function(){
    var T = {}, V = {}, ON = {}, GEN = 0, oc = 0;
    window.__nvHubo = function(tabla){ T[tabla] = Date.now(); };
    window.__nvVivo = function(canal, on){ if (on && !ON[canal]) GEN = Date.now(); ON[canal] = !!on; };
    window.__nvHay = function(tabla, quien, max, canal){
      var k = tabla + "|" + quien, u = V[k] || 0, n = Date.now();
      if (u && ON[canal || "registros"] && n - u < max && (T[tabla] || 0) < u && GEN < u) return false;
      V[k] = n; return true;
    };
    document.addEventListener("visibilitychange", function(){ if (document.hidden) oc = Date.now(); else if (oc && Date.now() - oc > 30e3) GEN = Date.now(); });
  })();
  var espera = null;
  function token(){
    return SB.auth.getSession().then(function(r){
      var s = r && r.data && r.data.session;
      if (s && s.expires_at && s.expires_at * 1000 < Date.now() + 60000) return SB.auth.refreshSession().then(function(x){ var n = x && x.data && x.data.session; return n ? n.access_token : s.access_token; }, function(){ return s.access_token; });
      if (s) return s.access_token;
      if (!espera) espera = new Promise(function(ok){
        var sub = SB.auth.onAuthStateChange(function(ev, ses){ if (ses && ses.access_token){ quitarLogin(); ok(ses.access_token); } });
        mostrarLogin();
      });
      return espera;
    });
  }
  function rawCall(name, args){
    return token().then(function(t){ return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ fn: name, args: args || [], token: t }) }); })
      .then(function(r){ return r.json(); }).then(function(j){ if (j.ok) return j.r; throw new Error(j.e); });
  }
  window.__nvGRun = rawCall; window.__nvTok = token;
  function runner(ok, fail){
    return new Proxy({}, { get: function(_, name){
      if (name === "withSuccessHandler") return function(f){ return runner(f, fail); };
      if (name === "withFailureHandler") return function(f){ return runner(ok, f); };
      if (name === "withUserObject") return function(){ return runner(ok, fail); };
      return function(){
        var args = Array.prototype.slice.call(arguments);
        var LOC = window.__nvLocal; var usarGoogle = false; try { usarGoogle = localStorage.getItem("nv-google") === "1"; } catch(e){}
        if (LOC && LOC[name] && !usarGoogle){
          LOC[name](args, function(r2){ var f = function(){ try { if (ok) ok(r2); } catch(e3){} }; if (window.__nvCalma) window.__nvCalma(name + JSON.stringify(args).slice(0, 60), f, r2); else f(); }).then(function(r){ try { if (window.__nvCalmaVisto) window.__nvCalmaVisto(name + JSON.stringify(args).slice(0, 60), r); } catch(e4){} if (ok) ok(r); }, function(e){
            if (name === "leerTodo") { rawCall(name, args).then(function(r){ if (ok) ok(r); }, function(e2){ if (fail) fail(e2); else console.error(e2); }); return; }
            if (fail) fail(e); else console.error(e);
          });
          return;
        }
        token().then(function(t){
          return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ fn: name, args: args, token: t }) });
        }).then(function(r){ return r.json(); }).then(function(j){
          if (j.ok) { if (/^base(Guardar|Borrar)/.test(name) && window.__nvBaseCambio) { try { window.__nvBaseCambio(); } catch(e){} } if (ok) ok(j.r); }
          else { if (/Sin acceso/.test(j.e)) { SB.auth.signOut(); } if (fail) fail(new Error(j.e)); else console.error(j.e); }
        }).catch(function(e){ if (fail) fail(e); else console.error(e); });
      };
    }});
  }
  window.google = { script: { run: runner(null, null), host: { close: function(){}, setHeight: function(){} },
    url: { getLocation: function(cb){ cb({ parameter: {}, parameters: {}, hash: "" }); } } } };

  /* ---------- pantalla de entrada ---------- */
  var caja = null, modo = "entrar";
  var LOGO = '<svg viewBox="0 0 462.6 103.5" width="118"><path fill="#35261E" fill-rule="evenodd" d="M462.60 50.34L462.46 47.91L462.20 45.50L461.82 43.10L461.32 40.72L460.48 37.59L459.71 35.28L458.83 33.00L457.84 30.76L456.74 28.57L455.53 26.44L454.22 24.36L452.80 22.34L450.77 19.76L449.13 17.90L447.41 16.12L445.59 14.41L443.69 12.79L441.72 11.26L439.67 9.82L437.56 8.47L434.64 6.83L432.38 5.71L430.07 4.69L427.72 3.78L425.31 2.97L422.87 2.28L420.40 1.69L417.91 1.22L414.55 0.76L412.02 0.55L409.48 0.46L406.93 0.48L404.39 0.61L401.86 0.86L399.34 1.22L396.84 1.69L394.38 2.28L391.94 2.97L389.54 3.78L386.41 5.01L384.11 6.06L381.87 7.22L379.69 8.47L377.57 9.82L375.53 11.26L373.55 12.79L371.66 14.41L369.26 16.70L367.57 18.50L365.96 20.39L364.45 22.34L363.03 24.36L361.72 26.44L360.51 28.57L359.41 30.76L358.11 33.75L357.27 36.03L356.54 38.36L355.93 40.71L355.43 43.10L355.05 45.50L354.79 47.91L354.63 51.14L354.65 53.57L354.79 55.99L355.05 58.41L355.43 60.81L355.92 63.19L356.77 66.32L357.53 68.63L358.41 70.91L359.41 73.14L360.51 75.33L361.72 77.47L363.03 79.55L364.44 81.57L366.48 84.15L368.12 86.01L369.84 87.79L371.66 89.49L373.55 91.11L375.53 92.65L377.57 94.09L379.69 95.44L382.61 97.08L384.86 98.20L387.17 99.22L389.53 100.13L391.94 100.93L394.38 101.63L396.84 102.21L399.34 102.69L402.69 103.14L405.23 103.35L407.77 103.45L410.32 103.43L412.86 103.29L415.39 103.05L417.90 102.69L420.40 102.21L422.87 101.63L425.31 100.93L427.71 100.13L430.84 98.89L433.14 97.84L435.38 96.69L437.56 95.44L439.67 94.09L441.72 92.65L443.69 91.11L445.59 89.49L447.99 87.21L449.68 85.40L451.29 83.52L452.80 81.57L454.22 79.55L455.53 77.47L456.74 75.33L457.84 73.15L459.14 70.16L459.98 67.87L460.71 65.55L461.32 63.19L461.82 60.81L462.20 58.41L462.52 55.19L462.62 52.77ZM443.99 33.26L445.02 35.25L445.98 37.28L446.84 39.34L447.86 42.13L448.53 44.25L449.11 46.38L449.59 48.53L449.99 50.69L450.29 52.85L450.51 55.01L450.63 57.16L450.64 60.00L450.54 62.12L450.35 64.21L450.06 66.28L449.54 68.98L449.04 70.96L448.45 72.91L447.78 74.81L446.74 77.25L445.87 79.02L444.91 80.73L443.87 82.38L442.75 83.97L441.56 85.48L440.29 86.91L438.95 88.27L437.07 89.94L435.58 91.11L434.03 92.19L432.42 93.18L430.76 94.07L428.48 95.12L426.72 95.80L424.90 96.38L423.06 96.86L420.56 97.34L418.65 97.58L416.71 97.73L414.76 97.77L412.79 97.71L410.81 97.55L408.83 97.29L406.85 96.93L404.23 96.29L402.26 95.70L400.31 95.00L398.38 94.22L395.84 93.02L393.97 92.02L392.13 90.93L390.32 89.75L387.99 88.05L386.29 86.68L384.63 85.23L383.04 83.71L381.49 82.12L380.01 80.46L378.59 78.74L377.24 76.96L375.55 74.50L374.36 72.60L373.25 70.65L372.22 68.66L371.27 66.63L370.41 64.57L369.63 62.48L368.93 60.36L368.32 58.23L367.81 56.09L367.38 53.93L366.95 51.06L366.74 48.90L366.62 46.75L366.60 44.62L366.67 42.49L366.83 40.39L367.08 38.32L367.43 36.27L367.86 34.25L368.39 32.28L369.01 30.36L369.71 28.48L370.51 26.65L371.38 24.88L372.34 23.17L373.38 21.52L374.88 19.43L376.10 17.95L377.39 16.54L378.75 15.21L380.18 13.96L381.67 12.80L383.22 11.72L384.82 10.73L386.49 9.83L388.77 8.79L390.53 8.11L392.34 7.53L394.18 7.05L396.07 6.67L397.97 6.39L399.90 6.21L401.84 6.14L404.45 6.19L406.43 6.35L408.41 6.62L410.39 6.98L412.36 7.44L414.33 8.00L416.29 8.66L418.23 9.42L420.15 10.27L422.04 11.21L423.90 12.24L425.73 13.36L427.52 14.57L429.26 15.86L430.97 17.23L432.62 18.67L434.73 20.71L436.26 22.33L437.72 24.01L439.11 25.75L440.44 27.55L441.70 29.40L442.89 31.31ZM277.93 1.95L277.80 1.99L277.71 2.08L277.68 2.20L277.70 2.37L278.78 3.89L280.27 6.19L281.79 8.69L283.34 11.37L284.81 14.05L286.34 16.99L287.54 19.42L288.70 21.91L323.61 103.18L323.70 103.28L323.84 103.32L329.38 103.30L329.50 103.17L351.13 53.62L351.15 50.23L351.30 47.63L351.70 44.21L352.14 41.64L352.93 38.28L353.67 35.78L354.84 32.51L355.85 30.11L356.99 27.75L358.24 25.45L359.60 23.21L361.07 21.04L362.64 18.93L364.90 16.23L367.33 13.68L369.89 11.30L371.18 8.93L372.73 6.32L374.29 3.98L375.58 2.39L375.62 2.26L375.60 2.09L375.50 1.99L375.37 1.95L358.30 1.95L358.17 1.99L358.08 2.08L358.05 2.32L358.23 2.75L358.40 3.33L358.59 4.45L358.63 5.95L358.55 7.47L358.38 8.99L358.10 10.51L357.62 12.38L357.11 13.89L353.85 22.17L330.45 76.41L330.35 76.52L330.22 76.56L330.08 76.52L329.99 76.41L306.88 21.39L305.33 17.38L304.53 15.02L303.91 12.91L303.47 11.00L303.11 8.90L302.93 7.19L302.87 5.36L303.00 3.49L303.11 2.86L303.26 2.32L303.22 2.06L303.01 1.95ZM207.51 101.70L207.58 101.88L207.76 101.95L229.82 101.95L229.97 101.90L230.06 101.77L230.06 101.55L229.53 99.38L229.08 97.00L228.74 94.81L228.43 92.26L228.11 88.97L227.89 86.07L227.54 78.81L227.40 73.10L227.34 66.59L227.33 31.54L227.39 27.95L227.51 25.64L227.56 25.37L230.94 22.60L234.76 19.74L238.03 17.54L241.30 15.61L242.78 14.83L244.25 14.14L245.71 13.52L247.17 12.99L248.61 12.53L250.01 12.18L251.13 11.96L252.49 11.79L253.82 11.72L255.04 11.74L256.39 11.84L257.67 12.03L258.87 12.31L259.99 12.68L261.03 13.13L261.69 13.49L262.59 14.08L263.43 14.77L264.42 15.77L265.09 16.60L265.86 17.77L266.37 18.73L266.80 19.75L267.29 21.15L267.42 21.23L268.69 21.53L268.87 21.50L268.99 21.34L273.66 3.14L273.65 2.98L273.56 2.87L270.60 1.63L268.58 0.97L266.40 0.47L264.05 0.15L262.50 0.05L260.79 0.00L259.59 0.01L258.10 0.09L256.98 0.21L255.50 0.44L254.02 0.75L252.90 1.03L251.43 1.49L249.96 2.00L247.04 3.19L244.16 4.60L241.32 6.20L238.87 7.74L236.12 9.65L232.10 12.72L228.35 15.75L228.20 15.80L228.01 15.71L227.95 15.53L228.18 12.42L228.48 9.62L228.79 7.54L229.15 5.69L229.55 4.02L230.06 2.35L230.06 2.14L229.95 2.00L229.82 1.95L207.76 1.95L207.55 2.06L207.51 2.36L208.11 4.75L208.63 7.42L209.14 10.98L209.60 16.14L209.98 23.02L210.21 29.01L210.32 35.95L210.34 63.77L210.29 70.59L210.15 76.62L209.89 82.86L209.54 88.57L209.21 92.26L208.81 95.39L208.25 98.47L207.51 101.55ZM149.98 54.19L150.10 54.11L150.20 53.93L150.31 53.86L199.11 38.94L199.23 38.86L199.28 38.71L198.76 36.81L198.00 34.51L197.43 32.99L196.49 30.76L195.81 29.30L194.71 27.15L193.50 25.05L192.64 23.68L191.27 21.69L190.31 20.39L188.79 18.51L187.73 17.29L186.08 15.54L184.92 14.41L183.14 12.79L181.27 11.26L179.99 10.29L178.02 8.91L175.98 7.63L174.58 6.82L172.45 5.71L171.00 5.02L168.79 4.07L166.54 3.23L165.01 2.73L162.70 2.07L161.14 1.69L158.78 1.22L157.20 0.97L154.82 0.68L152.42 0.51L150.81 0.46L147.61 0.51L145.22 0.68L142.83 0.97L140.46 1.36L138.11 1.88L135.78 2.50L133.49 3.23L131.24 4.07L128.30 5.35L126.15 6.44L124.05 7.62L122.01 8.91L120.03 10.29L118.12 11.76L116.28 13.32L114.52 14.97L112.29 17.29L110.72 19.12L109.23 21.03L107.83 23.00L106.53 25.04L105.32 27.14L104.21 29.30L103.21 31.50L102.03 34.50L101.27 36.81L100.61 39.14L100.07 41.51L99.64 43.90L99.32 46.30L99.11 48.72L99.02 51.14L99.04 53.57L99.11 55.19L99.32 57.60L99.64 60.01L99.92 61.60L100.42 63.97L101.04 66.32L101.51 67.87L102.30 70.15L102.89 71.66L103.86 73.88L104.94 76.05L105.71 77.47L106.95 79.54L108.28 81.56L109.23 82.87L110.71 84.78L111.76 86.01L113.38 87.79L115.10 89.49L116.28 90.58L118.12 92.14L120.03 93.62L121.35 94.55L123.36 95.86L124.74 96.69L126.85 97.84L129.02 98.89L131.23 99.84L132.74 100.41L135.01 101.18L137.32 101.83L139.67 102.38L141.24 102.69L143.62 103.05L146.01 103.29L148.41 103.43L150.01 103.45L152.41 103.40L154.01 103.29L156.40 103.05L158.78 102.69L160.35 102.38L162.69 101.84L164.24 101.41L166.53 100.68L168.78 99.84L170.27 99.22L172.45 98.20L174.58 97.08L175.97 96.28L178.01 95.00L179.34 94.09L181.27 92.65L183.13 91.12L184.34 90.04L186.07 88.37L187.73 86.62L188.79 85.40L190.31 83.52L191.27 82.22L192.64 80.23L193.91 78.17L194.98 76.24L195.00 76.11L194.96 75.99L194.84 75.90L194.72 75.89L187.35 77.57L187.27 77.67L186.60 79.20L185.76 80.88L184.85 82.50L183.85 84.05L182.78 85.53L181.64 86.93L180.42 88.26L179.57 89.11L178.25 90.29L176.86 91.40L175.42 92.42L173.91 93.35L172.88 93.92L171.29 94.69L169.65 95.37L167.97 95.96L166.25 96.44L164.50 96.83L163.30 97.03L161.49 97.25L159.66 97.37L157.81 97.39L156.56 97.35L154.68 97.20L152.79 96.95L150.89 96.60L149.62 96.31L147.72 95.80L145.83 95.19L143.95 94.48L142.70 93.96L140.84 93.10L139.00 92.14L137.18 91.09L134.81 89.57L133.06 88.33L130.80 86.55L129.15 85.12L127.03 83.10L125.49 81.51L124.01 79.85L122.59 78.13L120.79 75.75L119.51 73.89L117.92 71.35L116.80 69.39L115.43 66.72L114.75 65.26L114.73 65.10L114.79 64.98L114.91 64.91ZM184.96 37.97L184.97 38.18L184.81 38.31L112.99 60.27L112.83 60.24L112.72 60.12L111.94 57.70L111.18 54.86L110.71 52.72L110.33 50.58L110.04 48.44L109.75 44.89L109.69 42.79L109.72 40.71L109.85 38.64L110.06 36.61L110.36 34.61L110.61 33.30L111.05 31.37L111.59 29.49L112.20 27.65L112.91 25.87L113.69 24.15L114.26 23.02L115.18 21.41L116.17 19.86L117.24 18.38L118.00 17.43L119.19 16.08L120.45 14.81L121.77 13.61L123.16 12.51L124.61 11.49L126.11 10.56L127.15 9.99L128.74 9.21L130.37 8.53L132.05 7.95L133.78 7.46L135.52 7.08L136.72 6.87L138.53 6.65L140.36 6.53L142.22 6.51L144.09 6.60L145.97 6.78L147.24 6.96L149.13 7.30L151.03 7.75L152.93 8.30L154.82 8.94L156.70 9.68L157.95 10.23L159.80 11.12L161.63 12.11L163.44 13.18L165.22 14.34L166.96 15.58L168.66 16.90L170.32 18.30L173.00 20.81L174.53 22.40L176.01 24.06L178.35 26.96L179.67 28.78L180.92 30.64L182.11 32.56L183.22 34.51L184.26 36.51ZM0.00 101.70L0.07 101.88L0.25 101.95L22.31 101.95L22.43 101.92L22.53 101.83L22.55 101.55L22.02 99.38L21.57 97.00L21.24 94.81L20.93 92.26L20.61 88.97L20.39 86.07L20.04 78.81L19.88 71.86L19.82 63.77L19.82 40.14L20.03 27.38L20.10 27.27L21.29 26.20L23.59 24.26L25.63 22.65L27.74 21.09L29.88 19.61L32.02 18.24L34.16 16.96L36.29 15.78L38.42 14.71L40.51 13.76L42.58 12.94L44.62 12.23L46.25 11.77L47.81 11.43L49.30 11.22L50.97 11.13L52.47 11.18L54.58 11.42L55.95 11.70L57.86 12.27L59.10 12.78L60.81 13.70L61.91 14.45L63.43 15.71L64.84 17.18L65.70 18.29L66.49 19.51L67.19 20.82L68.10 22.97L68.61 24.54L69.04 26.21L69.39 27.99L69.78 30.86L69.93 32.89L70.01 35.03L70.02 65.90L69.87 75.48L69.71 79.86L69.47 84.74L69.19 88.96L68.93 91.91L68.66 94.20L68.36 96.22L67.79 99.16L67.19 101.55L67.21 101.80L67.30 101.91L67.44 101.95L89.50 101.95L89.69 101.86L89.74 101.74L89.74 101.55L89.21 99.38L88.71 96.75L88.15 92.59L87.63 86.93L87.28 80.38L87.11 74.30L87.02 67.28L87.01 30.08L86.91 27.62L86.67 25.18L86.37 23.24L86.09 21.79L85.36 18.91L84.58 16.59L84.03 15.26L83.42 13.96L82.74 12.71L81.99 11.50L80.62 9.57L79.70 8.48L78.73 7.44L76.95 5.84L75.39 4.67L74.15 3.86L72.83 3.11L71.46 2.41L70.49 1.99L68.99 1.44L67.40 0.98L65.75 0.60L64.01 0.32L62.19 0.12L60.30 0.02L58.55 0.00L57.25 0.05L55.50 0.19L53.73 0.44L51.96 0.78L50.18 1.22L48.38 1.75L46.59 2.36L44.37 3.20L40.85 4.73L39.11 5.59L36.95 6.73L34.83 7.95L33.15 8.97L29.86 11.15L25.90 14.03L23.27 16.05L20.87 17.98L20.70 18.04L20.52 17.95L20.46 17.77L21.22 9.57L21.50 7.28L21.78 5.52L22.12 3.95L22.55 2.35L22.55 2.14L22.46 2.00L22.31 1.95L1.21 1.95L1.02 2.06L0.89 2.40L0.73 2.64L0.27 2.96L0.22 3.16L0.74 5.43L1.22 7.96L1.51 10.01L1.74 11.99L2.20 17.83L2.57 25.10L2.74 30.81L2.82 36.63L2.83 65.20L2.78 71.23L2.63 77.18L2.36 83.34L2.00 88.96L1.67 92.59L1.26 95.67L0.70 98.70L0.01 101.55Z"/></svg>';
  var MAILS = { euge: "eugeabdon@gmail.com", pau: "mpauabdon@gmail.com", nervo: "nervodesigncordoba@gmail.com" };
  var PERMITIDOS = [MAILS.euge, MAILS.pau, MAILS.nervo];
  var GSVG = "<svg width=\"18\" height=\"18\" viewBox=\"0 0 48 48\"><path fill=\"#EA4335\" d=\"M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.6 9.5 24 9.5z\"/><path fill=\"#4285F4\" d=\"M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.2 7-17.6z\"/><path fill=\"#FBBC05\" d=\"M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.3.8-4.7l-7.8-6.1C1 16.5 0 20.1 0 24s1 7.5 2.6 10.8l7.8-6.1z\"/><path fill=\"#34A853\" d=\"M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.4 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z\"/></svg>";
  var CSSG = "#nv-login .gg{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;border:1px solid var(--line);background:rgba(255,255,255,.85);color:var(--ink);border-radius:14px;padding:12px;font:inherit;font-size:15px;font-weight:500;cursor:pointer;box-shadow:0 4px 14px rgba(58,36,28,.08);margin-bottom:6px}#nv-login .gg:hover{background:#fff}#nv-login.noche .gg{background:rgba(255,245,235,.08)}#nv-login .sep{display:flex;align-items:center;gap:10px;margin:12px 0 14px;color:var(--sub);font-size:12px}#nv-login .sep::before,#nv-login .sep::after{content:'';flex:1;height:1px;background:var(--line)}";
  function temaGuardado(){ try { return localStorage.getItem("nv-tema") || ""; } catch(e){ return ""; } }
  function mostrarLogin(){
    if (caja) return;
    var st = document.createElement("style");
    st.textContent = "#nv-login{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Outfit,system-ui,sans-serif;color:#3A241C;overflow:hidden;background:#FBF8F4;--ink:#3A241C;--sub:#8E7869;--card:rgba(255,253,251,.78);--line:rgba(120,90,70,.14)}\n#nv-login .esc{position:absolute;inset:0;pointer-events:none;overflow:hidden}\n#nv-login .cielo{position:absolute;inset:0;background:linear-gradient(180deg,#E6EEF4 0%,#F1F3F2 38%,#FAF6F1 62%,#F4EDE5 100%);transition:background 1.2s}\n#nv-login .nube{position:absolute;border-radius:50%;background:#fff;filter:blur(28px);opacity:.85;animation:nvNube 70s linear infinite}\n#nv-login .nube.a{width:520px;height:150px;top:6%;left:-10%}\n#nv-login .nube.b{width:420px;height:120px;top:16%;left:40%;animation-duration:95s;animation-delay:-30s;opacity:.7}\n#nv-login .nube.c{width:360px;height:110px;top:3%;left:75%;animation-duration:120s;animation-delay:-60s;opacity:.6}\n@keyframes nvNube{from{transform:translateX(-30vw)}to{transform:translateX(70vw)}}\n#nv-login .mar{position:absolute;left:0;right:0;top:44%;height:20%;background:linear-gradient(180deg,#C9DAE6 0%,#B4CCDD 55%,#C7D8E3 100%);transition:background 1.2s}\n#nv-login .mar::before,#nv-login .mar .b2{content:\"\";position:absolute;inset:0;background-image:radial-gradient(1.6px 1px at 10px 8px,rgba(255,255,255,.95),transparent 70%),radial-gradient(2.2px 1px at 70px 22px,rgba(255,255,255,.85),transparent 70%),radial-gradient(1.4px .8px at 120px 14px,rgba(255,255,255,.9),transparent 70%),radial-gradient(3px 1px at 160px 30px,rgba(255,255,255,.7),transparent 70%);background-size:190px 38px;animation:nvBrillo 14s linear infinite,nvTit2 2.6s ease-in-out infinite alternate}\n#nv-login .mar::before{background-image:linear-gradient(180deg,rgba(255,255,255,.25),transparent 30%),radial-gradient(1.6px 1px at 10px 8px,rgba(255,255,255,.95),transparent 70%),radial-gradient(2.2px 1px at 70px 22px,rgba(255,255,255,.85),transparent 70%),radial-gradient(1.4px .8px at 120px 14px,rgba(255,255,255,.9),transparent 70%),radial-gradient(3px 1px at 160px 30px,rgba(255,255,255,.7),transparent 70%);background-size:100% 100%,190px 38px,190px 38px,190px 38px,190px 38px}\n@keyframes nvBrillo{from{background-position:0 0,0 0,0 0,0 0,0 0}to{background-position:0 0,190px 0,190px 0,190px 0,190px 0}}\n@keyframes nvTit2{from{opacity:.55}to{opacity:1}}\n#nv-login .mar::after{content:\"\";position:absolute;left:0;right:0;top:0;height:1px;background:rgba(255,255,255,.7)}\n#nv-login .isla{position:absolute;left:8%;top:calc(44% - 34px);width:280px;height:40px;background:#BDCCD7;border-radius:60% 70% 0 0/100% 100% 0 0;filter:blur(1px);opacity:.75;transition:background 1.2s}\n#nv-login .piso{position:absolute;left:0;right:0;bottom:0;height:36%;background:linear-gradient(180deg,#EFE7DE 0%,#F4EEE7 100%);transition:background 1.2s}\n#nv-login .pared{position:absolute;right:0;top:0;bottom:36%;width:38%;background:#FAF6F0;box-shadow:-30px 0 60px rgba(120,95,75,.10) inset;transition:background 1.2s}\n#nv-login .arco{position:absolute;right:22%;bottom:0;width:34%;max-width:190px;height:62%;border-radius:999px 999px 0 0;background:linear-gradient(180deg,#B9CEDF,#9EB9CF);box-shadow:inset 0 0 0 10px #F4EEE6,inset 0 0 0 11px rgba(120,95,75,.12);transition:background 1.2s}\n#nv-login .sombra{position:absolute;top:-8%;right:-6%;width:70vw;max-width:820px;height:auto;opacity:.16;filter:blur(7px);transform-origin:92% 4%;animation:nvPalma 8s ease-in-out infinite alternate;mix-blend-mode:multiply}\n#nv-login .sombra.dos{top:auto;bottom:-18%;left:-10%;right:auto;width:60vw;opacity:.10;filter:blur(10px);transform-origin:10% 100%;animation-duration:11s;animation-delay:-4s}\n@keyframes nvPalma{0%{transform:rotate(-2.5deg) translateY(0)}50%{transform:rotate(1.5deg) translateY(6px)}100%{transform:rotate(3deg) translateY(-4px)}}\n#nv-login .luz{position:absolute;inset:0;background:radial-gradient(circle at 80% 8%,rgba(255,244,225,.55),transparent 40%);transition:opacity 1.2s}\n#nv-login .luna{position:absolute;top:9%;left:14%;width:70px;height:70px;border-radius:50%;background:#F3EAD8;box-shadow:0 0 60px 20px rgba(243,234,216,.25);opacity:0;transition:opacity 1.2s}\n#nv-login .est{position:absolute;inset:0 0 56% 0;opacity:0;transition:opacity 1.2s;background-image:radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 60% 12%,#fff,transparent),radial-gradient(1.5px 1.5px at 75% 40%,#fff,transparent),radial-gradient(1px 1px at 40% 55%,#fff,transparent),radial-gradient(1px 1px at 88% 20%,#fff,transparent),radial-gradient(1px 1px at 8% 50%,#fff,transparent);animation:nvTit 4s ease-in-out infinite alternate}\n@keyframes nvTit{from{filter:brightness(.7)}to{filter:brightness(1.3)}}\n#nv-login .c{position:relative;width:100%;max-width:390px;background:var(--card);-webkit-backdrop-filter:blur(18px) saturate(1.2);backdrop-filter:blur(18px) saturate(1.2);border:1px solid rgba(255,255,255,.7);border-radius:28px;padding:30px 28px;box-shadow:0 24px 60px rgba(58,36,28,.14),0 2px 6px rgba(58,36,28,.05);transition:background .8s,border-color .8s}\n#nv-login .c svg.logo{display:block;width:112px;height:26px;border:0;border-radius:0;box-shadow:none}#nv-login .c svg.logo path{fill:var(--ink)}\n#nv-login small{display:block;font-size:10px;letter-spacing:.24em;color:var(--sub);margin:8px 0 22px}\n#nv-login h1{font-size:26px;font-weight:500;margin:0 0 4px;letter-spacing:-.02em}\n#nv-login p{color:var(--sub);font-size:14px;margin:0 0 16px;font-weight:300}\n#nv-login label{display:block;font-size:12px;color:var(--sub);margin:0 0 12px}\n#nv-login input{display:block;width:100%;box-sizing:border-box;margin-top:5px;border:1px solid var(--line);background:rgba(255,255,255,.75);color:var(--ink);border-radius:14px;padding:12px 14px;font:inherit;font-size:15px;outline:0}\n#nv-login input:focus{border-color:#DFB9B6;background:#fff}\n#nv-login .quien{display:flex;gap:8px;margin:-4px 0 14px}\n#nv-login .quien button{flex:1;border:1px solid var(--line);background:rgba(255,255,255,.6);color:var(--ink);border-radius:999px;padding:7px 0;font:inherit;font-size:13px;cursor:pointer;transition:all .2s}\n#nv-login .quien button.on{background:#59392D;color:#fff;border-color:#59392D}\n#nv-login button.p{width:100%;border:0;border-radius:14px;padding:13px;background:#59392D;color:#fff;font:inherit;font-weight:500;font-size:15px;cursor:pointer;margin-top:4px;box-shadow:0 8px 20px rgba(89,57,45,.25)}\n#nv-login .alt{display:flex;justify-content:space-between;margin-top:14px}\n#nv-login .alt button{border:0;background:none;color:var(--sub);font:inherit;font-size:13px;cursor:pointer;padding:0}\n#nv-login .m{font-size:13px;margin-top:12px;padding:10px 12px;border-radius:12px;background:#F7ECEC;color:#9A5F5A}\n#nv-login .m.ok{background:#EEF3EC;color:#5B6E57}\n#nv-login .tema{position:absolute;top:18px;right:18px;z-index:2;width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,.7);background:rgba(255,253,251,.7);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 18px rgba(58,36,28,.12);transition:transform .3s}\n#nv-login .tema:hover{transform:rotate(-12deg) scale(1.05)}\n#nv-login .tema svg{width:28px;height:28px;stroke:#6C4D38;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}\n#nv-login .tema .sol{display:block}#nv-login .tema .lun{display:none}\n#nv-login.noche{--ink:#F3EAE0;--sub:#B9A99C;--card:rgba(42,34,31,.62);--line:rgba(255,240,225,.14);background:#1C1F27;color:var(--ink)}\n#nv-login.noche .cielo{background:linear-gradient(180deg,#141A26 0%,#232838 40%,#2B2A33 62%,#2A2521 100%)}\n#nv-login.noche .nube{opacity:.08}\n#nv-login.noche .mar{background:linear-gradient(180deg,#2A3B4C 0%,#22313F 60%,#2C3A46 100%)}\n#nv-login.noche .mar::before{opacity:.3}\n#nv-login.noche .isla{background:#2D3744}\n#nv-login.noche .piso{background:linear-gradient(180deg,#2E2925 0%,#26221F 100%)}\n#nv-login.noche .pared{background:#36302B}\n#nv-login.noche .arco{background:linear-gradient(180deg,#3E5568,#2F4456);box-shadow:inset 0 0 0 10px #3B342F,inset 0 0 0 11px rgba(255,240,225,.08)}\n#nv-login.noche .sombra{opacity:.22;mix-blend-mode:normal}\n#nv-login.noche .luz{opacity:0}\n#nv-login.noche .luna,#nv-login.noche .est{opacity:1}\n#nv-login.noche .c{border-color:rgba(255,240,225,.12);box-shadow:0 24px 60px rgba(0,0,0,.35)}\n#nv-login.noche input{background:rgba(255,245,235,.06);color:var(--ink)}\n#nv-login.noche input:focus{background:rgba(255,245,235,.1)}\n#nv-login.noche .quien button{background:rgba(255,245,235,.05)}\n#nv-login.noche .quien button.on,#nv-login.noche button.p{background:#E8D3C3;color:#2A1E18;border-color:#E8D3C3}\n#nv-login.noche .tema{background:rgba(42,34,31,.6);border-color:rgba(255,240,225,.15)}\n#nv-login.noche .tema svg{stroke:#F0E2D3}\n#nv-login.noche .tema .sol{display:none}#nv-login.noche .tema .lun{display:block}\n#nv-login.noche .m{background:rgba(220,150,160,.15);color:#F0C7CD}#nv-login.noche .m.ok{background:rgba(150,200,160,.15);color:#C8E3CD}\n@media (max-width:640px){#nv-login .pared{width:46%}#nv-login .arco{right:14%;width:46%}#nv-login .sombra{width:130vw}}\n@media (prefers-reduced-motion:reduce){#nv-login *{animation:none!important}}\n";
    document.head.appendChild(st);
    var st2 = document.createElement("style"); st2.textContent = CSSG; document.head.appendChild(st2);
    caja = document.createElement("div"); caja.id = "nv-login";
    if (temaGuardado() === "oscuro") caja.classList.add("noche");
    (document.body || document.documentElement).appendChild(caja); pintar();
  }
  function hoja(x0,y0,ang,L,n,lw){ var cx=x0+Math.cos(ang)*L*.5+30, cy=y0+Math.sin(ang)*L*.5+40, ex=x0+Math.cos(ang)*L, ey=y0+Math.sin(ang)*L+60, s='<path d="M'+x0+' '+y0+' Q'+cx+' '+cy+' '+ex+' '+ey+'" stroke="#000" stroke-width="5" fill="none"/>'; for (var i=2;i<n;i++){ var t=i/n, bx=(1-t)*(1-t)*x0+2*(1-t)*t*cx+t*t*ex, by=(1-t)*(1-t)*y0+2*(1-t)*t*cy+t*t*ey, dx=2*(1-t)*(cx-x0)+2*t*(ex-cx), dy=2*(1-t)*(cy-y0)+2*t*(ey-cy), a=Math.atan2(dy,dx), ll=lw*(1-Math.abs(t-.45)*1.2); [1,-1].forEach(function(sg){ var la=a+sg*(1.05+((i*7%5)-2)*.04)+.35, tx=bx+Math.cos(la)*ll, ty=by+Math.sin(la)*ll, mx=(bx+tx)/2+Math.cos(la+sg*1.57)*ll*.09, my=(by+ty)/2+Math.sin(la+sg*1.57)*ll*.09, m2=(bx+tx)/2-Math.cos(la+sg*1.57)*ll*.03, n2=(by+ty)/2-Math.sin(la+sg*1.57)*ll*.03; s+='<path d="M'+bx.toFixed(0)+' '+by.toFixed(0)+' Q'+mx.toFixed(0)+' '+my.toFixed(0)+' '+tx.toFixed(0)+' '+ty.toFixed(0)+' Q'+m2.toFixed(0)+' '+n2.toFixed(0)+' '+bx.toFixed(0)+' '+by.toFixed(0)+'Z"/>'; }); } return s; }
  var R = Math.PI/180;
  var ESCENA = '<div class="esc"><div class="cielo"></div><div class="est"></div><div class="luna"></div><div class="nube a"></div><div class="nube b"></div><div class="nube c"></div><div class="isla"></div><div class="mar"></div><div class="piso"></div><div class="pared"><div class="arco"></div></div><div class="luz"></div>'+
    '<svg class="sombra" viewBox="0 0 820 700"><g fill="#3B2418">'+hoja(800,0,150*R,620,26,190)+hoja(800,0,115*R,520,22,150)+hoja(800,0,175*R,480,20,140)+'</g></svg>'+
    '<svg class="sombra dos" viewBox="0 0 820 700"><g fill="#3B2418">'+hoja(0,700,-40*R,520,22,160)+hoja(0,700,-70*R,430,18,130)+'</g></svg></div>';
  var BTEMA = '<button class="tema" id="nv-t" type="button" title="Modo claro / oscuro"><svg class="sol" viewBox="0 0 32 32"><path d="M16.2 10.1c3.4-.2 6 2.6 5.8 5.9-.1 3.3-2.9 5.9-6.1 5.8-3.3-.1-5.8-2.8-5.7-6 .1-3 2.8-5.6 6-5.7"/><path d="M15.6 10.6c3 .1 5.5 2.4 5.6 5.3"/><path d="M16 3.2v3.1M16.3 25.8l-.2 3M3.3 16.2h3M25.9 15.8h2.9M6.9 6.7l2.1 2.2M23.1 23l2 2.1M6.8 25.2 9 23.1M23.2 8.9l2.1-2.1"/></svg><svg class="lun" viewBox="0 0 32 32"><path d="M20.5 5.2c-5.6.9-9.4 6.3-8.4 11.8.9 5.2 5.9 8.8 11.2 8.1-2.1 2.2-5.1 3.5-8.3 3.4C9 28.3 4.1 23.1 4.4 16.9 4.6 10.6 9.9 5.6 16.2 5.8c1.5 0 2.9.3 4.3-.6"/><path d="M19.8 6c-4.4 1.6-7 6.2-6.1 10.9"/><path d="M24.3 9.6l.6 1.7 1.7.5-1.7.6-.6 1.7-.5-1.7-1.7-.6 1.7-.5zM27.6 4.6l.3.9.9.3-.9.3-.3.9-.3-.9-.9-.3.9-.3z"/></svg></button>';
  function pintar(msg, ok){
    var t = { entrar: ["Hola de nuevo","Entrá con tu mail. La sesión queda abierta en este dispositivo.","Entrar"],
              crear: ["Crear tu acceso","Elegí quién sos y una contraseña.","Crear acceso"],
              olvide: ["Recuperar contraseña","Te mandamos un mail para elegir una nueva.","Mandar mail"] }[modo];
    var mv = (document.getElementById("nv-m") || {}).value || "";
    caja.innerHTML = ESCENA + BTEMA + '<div class="c">'+LOGO.replace('<svg ','<svg class="logo" ')+'<small>ILUMINACIÓN &amp; DECO</small><h1>'+t[0]+'</h1><p>'+t[1]+'</p>'+
      (modo!=="olvide" ? '<button class="gg" id="nv-g" type="button">'+GSVG+'<span>Entrar con Google</span></button><div class="sep"><span>o con tu mail</span></div>' : '')+'<label>Mail<input id="nv-m" type="email" autocomplete="email" placeholder="Tocá quién sos o escribí tu mail"></label>'+
      '<div class="quien"><button type="button" data-q="euge">Euge</button><button type="button" data-q="pau">Pau</button><button type="button" data-q="nervo">Nervo</button></div>'+
      (modo!=="olvide" ? '<label>Contraseña<input id="nv-p" type="password" autocomplete="'+(modo==="crear"?"new-password":"current-password")+'"></label>' : '')+
      '<button class="p" id="nv-go">'+t[2]+'</button><div class="alt"><button id="nv-a">'+(modo==="crear"?"Ya tengo acceso":"Es mi primera vez")+'</button>'+
      (modo==="entrar" ? '<button id="nv-o">Olvidé la contraseña</button>' : '<button id="nv-v">Volver</button>')+'</div>'+
      (msg ? '<div class="m'+(ok?' ok':'')+'">'+msg+'</div>' : '')+'</div>';
    var me = document.getElementById("nv-m"); me.value = mv;
    function marcar(){ var v = me.value.trim().toLowerCase(); caja.querySelectorAll(".quien button").forEach(function(b){ b.classList.toggle("on", MAILS[b.dataset.q] === v); }); }
    caja.querySelectorAll(".quien button").forEach(function(b){ b.onclick = function(){ me.value = MAILS[b.dataset.q]; marcar(); var p = document.getElementById("nv-p"); if (p) p.focus(); }; });
    me.oninput = marcar; marcar();
    document.getElementById("nv-t").onclick = function(){ var n = !caja.classList.contains("noche"); caja.classList.toggle("noche", n); try { localStorage.setItem("nv-tema", n ? "oscuro" : "claro"); } catch(e){} };
    document.getElementById("nv-go").onclick = enviar;
    var gb = document.getElementById("nv-g"); if (gb) gb.onclick = function(){ SB.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } }).then(function(r){ if (r && r.error) pintar("No se pudo entrar con Google: " + r.error.message); }); };
    var p = document.getElementById("nv-p"); if (p) p.onkeydown = function(e){ if (e.key === "Enter") enviar(); };
    document.getElementById("nv-a").onclick = function(){ modo = modo==="crear" ? "entrar" : "crear"; pintar(); };
    var o = document.getElementById("nv-o"); if (o) o.onclick = function(){ modo = "olvide"; pintar(); };
    var v = document.getElementById("nv-v"); if (v) v.onclick = function(){ modo = "entrar"; pintar(); };
  }
  function enviar(){
    var m = (document.getElementById("nv-m").value || "").trim().toLowerCase(), pe = document.getElementById("nv-p"), p = pe ? pe.value : "";
    if (PERMITIDOS.indexOf(m) < 0){ pintar("Ese mail no tiene acceso. Solo entran Euge, Pau y Nervo."); return; }
    var aqui = location.origin + location.pathname, pr;
    if (modo === "entrar") pr = SB.auth.signInWithPassword({ email: m, password: p });
    else if (modo === "crear") pr = SB.auth.signUp({ email: m, password: p, options: { emailRedirectTo: aqui } });
    else pr = SB.auth.resetPasswordForEmail(m, { redirectTo: aqui });
    pr.then(function(r){
      if (r.error) throw r.error;
      if (modo === "crear" && !(r.data && r.data.session)) pintar("Te mandamos un mail para confirmar. Abrilo y volvé acá.", true);
      if (modo === "olvide") pintar("Listo, revisá tu mail.", true);
    }).catch(function(e){
      var s = String(e && e.message || e);
      pintar(/Invalid login/i.test(s) ? "Mail o contraseña incorrectos." : /confirm/i.test(s) ? "Falta confirmar el mail: revisá tu casilla." : /at least/i.test(s) ? "La contraseña tiene que tener al menos 6 caracteres." : /registered/i.test(s) ? "Ese mail ya tiene acceso: tocá “Ya tengo acceso”." : s);
    });
  }
  function quitarLogin(){ if (caja) { caja.remove(); caja = null; } }
  SB.auth.onAuthStateChange(function(ev){ if (ev === "PASSWORD_RECOVERY") { var n = prompt("Elegí tu nueva contraseña"); if (n) SB.auth.updateUser({ password: n }); } });
  if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistrations().then(function(rs){ rs.forEach(function(r){ var u = ((r.active || r.installing || r.waiting) || {}).scriptURL || ""; if (!/avisos-sw\.js/.test(u)) r.unregister(); }); }).catch(function(){});
})();

/* tema visual, chat y Hoy: se cargan de entrada para que no aparezca el diseño viejo */
(function(){
  var cs = document.currentScript, m = cs && /[?&]v=(\d+)/.exec(cs.src), V = m ? m[1] : String(Date.now());
  var h = document.documentElement;
  /* quién soy, según el mail con el que entré */
  var QUIEN = { "eugeabdon@gmail.com": "euge", "mpauabdon@gmail.com": "pau" };
  function fijarYo(email){
    var k = QUIEN[String(email || "").toLowerCase()]; if (!k) return;
    try { var me = JSON.parse(localStorage.getItem("nervo-me") || "{}"); if (me.soy !== k){ me.soy = k; if (!me.visto) me.visto = Date.now(); localStorage.setItem("nervo-me", JSON.stringify(me)); }
      var S = window.__nv && window.__nv.S; if (S && S.soy !== k){ S.soy = k; try { window.__nv.render(); } catch(e){} } } catch(e){}
  }
  try { var ses = JSON.parse(localStorage.getItem("nervo-sesion") || "null"); fijarYo(ses && ses.user && ses.user.email); } catch(e){}
  try { window.__sb.auth.onAuthStateChange(function(ev, s){ if (s && s.user) fijarYo(s.user.email); }); } catch(e){}
  /* si hay una versión más nueva publicada, abrirla (una sola vez) */
  try { fetch("version.txt?z=" + Date.now(), { cache: "no-store" }).then(function(r){ return r.ok ? r.text() : ""; }).then(function(t){
    t = String(t || "").trim(); if (!/^\d+$/.test(t) || !m || t === V || +t < +V) return;
    var k = "nv-rl-" + t; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1");
    location.replace(location.pathname + "?v=" + t + location.hash);
  }).catch(function(){}); } catch(e){}
  try{ localStorage.setItem("hub_theme","light"); }catch(e){}
  function L(){ if (h.getAttribute("data-theme") !== "light") h.setAttribute("data-theme","light"); }
  L(); new MutationObserver(L).observe(h, { attributes: true, attributeFilter: ["data-theme"] });
  /* Tapa de carga: no se muestra nada hasta que el estilo nuevo está puesto y la pantalla dejó de acomodarse (así no titila la versión anterior) */
  var tapa = document.createElement("style"); tapa.id = "nv-tapa";
  tapa.textContent = "html{background:#F1E4E6 url(img/n-nuevo.svg) center 46%/48px auto no-repeat}body{opacity:0!important}@keyframes nvTapaIn{from{opacity:0}to{opacity:1}}";
  document.head.appendChild(tapa);
  var destapado = false;
  function destapar(){ if (destapado) return; destapado = true; var t = document.getElementById("nv-tapa"); if (t) t.remove();
    if (document.body) document.body.style.animation = "nvTapaIn .35s ease"; }
  setTimeout(destapar, 6000);
  var pend = 0;
  function quieto(){ /* espera a que la pantalla deje de cambiar 350 ms (máximo 1,8 s) */
    var tq = null, tope = setTimeout(fin, 1800), mo = new MutationObserver(function(){ clearTimeout(tq); tq = setTimeout(fin, 350); });
    function fin(){ clearTimeout(tq); clearTimeout(tope); mo.disconnect(); destapar(); }
    mo.observe(document.body, { childList: true, subtree: true }); tq = setTimeout(fin, 350); }
  var vigia = setInterval(function(){
    var login = document.getElementById("nv-login");
    if (login && getComputedStyle(login).display !== "none"){ clearInterval(vigia); destapar(); return; }
    if (pend <= 0 && window.__nvEstilo && document.body){ clearInterval(vigia); quieto(); }
  }, 80);
  function css(id, href){ var l = document.createElement("link"); l.id = id; l.rel = "stylesheet"; l.href = href + "?v=" + V; pend++;
    l.onload = l.onerror = function(){ pend--; }; document.head.appendChild(l); }
  css("nv-tema-l", "tema.css"); css("nv-chat-l", "chat.css"); css("nv-hoy-l", "hoy.css"); css("nv-perfil-l", "perfil.css"); css("nv-mov-l", "movs.css");
  function js(){ ["sin-titileo.js","hoy-mas.js","estilo.js","chat-plus.js","hoy-plus.js","perfil.js","movs.js","mayflow.js","dolar.js","historial.js","resumen.js","servicios.js","fichas.js","chat-nuevo-estilo.js","chat-nuevo.js","tamano.js","buscar-nervo.js","nervo-pro.js"].forEach(function(f){ var s = document.createElement("script"); s.async = false; /* en orden: si no, Hoy a veces quedaba a medio armar */ pend++; s.onload = s.onerror = function(){ pend--; }; s.src = f + "?v=" + V; document.body.appendChild(s); });
    var b = document.getElementById("themeBtn"); if (b) b.style.display = "none"; }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", js); else js();
})();

/* ---------- Inicio de sesión: video real de playa de fondo ---------- */
(function(){
  if (window.__nvLgVideo) return; window.__nvLgVideo = 1;
  var SRC = "https://videos.pexels.com/video-files/3575062/3575062-hd_1920_1080_30fps.mp4";
  var POSTER = "https://images.pexels.com/videos/3575062/free-video-3575062.jpg?auto=compress&w=1600";
  var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function poner(){
    var L = document.getElementById("nv-login"); if (!L || L.querySelector("#nvlg-v")) return;
    var esc = L.querySelector(".esc"); if (esc) esc.style.visibility = "hidden";
    var w = document.createElement("div"); w.id = "nvlg-v";
    w.style.cssText = "position:absolute;inset:0;overflow:hidden;z-index:0;pointer-events:none;background:#E6E1DB url(" + POSTER + ") center/cover no-repeat";
    if (!quieto){
      var v = document.createElement("video");
      v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto"; v.poster = POSTER;
      v.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:" + (innerWidth < 700 ? "78% center" : "center") + ";filter:saturate(.75) brightness(1.06)";
      v.src = SRC; w.appendChild(v);
      v.addEventListener("error", function(){ v.remove(); });
    }
    var velo = document.createElement("div"); velo.style.cssText = "position:absolute;inset:0;background:rgba(230,225,219,.22)"; w.appendChild(velo);
    L.insertBefore(w, L.firstChild);
    var c = L.querySelector(".c"); if (c){ c.style.position = "relative"; c.style.zIndex = 1; }
    var t = L.querySelector(".tema"); if (t){ t.style.position = t.style.position || "absolute"; t.style.zIndex = 2; }
  }
  poner(); var n = 0, iv = setInterval(function(){ poner(); if (++n > 40) clearInterval(iv); }, 250);
  new MutationObserver(poner).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ---------- tareas que se repiten ciertos días (lo usan los ganchos de publicarApp) ---------- */
window.__nvRR = function(t){ var r = (t && t.rep) || ""; return r === "diaria" || /^dias:/.test(r); };
window.__nvRH = function(t){ var r = (t && t.rep) || ""; if (r === "diaria") return true; var m = /^dias:([\d,]*)/.exec(r); return !!m && m[1].split(",").indexOf(String(new Date().getDay())) >= 0; };
window.__nvRTxt = function(t){ var r = (t && t.rep) || ""; if (r === "diaria") return "todos los días"; var m = /^dias:([\d,]*)/.exec(r); if (!m) return ""; var D = ["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"], L = m[1].split(",").filter(Boolean).map(Number).sort(function(a, b){ return ((a + 6) % 7) - ((b + 6) % 7); }); if (L.length === 7) return "todos los días"; if (L.join() === "1,2,3,4,5") return "lun a vie"; return L.map(function(d){ return D[d]; }).join(" · "); };

/* ================= Datos en Supabase: el tablero lee y guarda acá (rápido); Google queda de copia ================= */
/* ===== Nervo 2026 · Pedir a la base SOLO lo que cambió (en vez de bajar todo cada vez) =====
   Devuelve las filas (también las borradas) con fecha de cambio posterior a "hasta" menos 10 minutos de margen.
   Si algo falla devuelve null y quien llama baja todo completo, como antes. */
/* guarda datos grandes en el aparato (IndexedDB). Si el navegador no deja, devuelve null y se baja todo como siempre */
window.__nvGuarda = (function(){
  var P = null;
  function db(){ return P || (P = new Promise(function(ok, mal){ var r = indexedDB.open("nervo-guardado", 1); r.onupgradeneeded = function(){ r.result.createObjectStore("k"); }; r.onsuccess = function(){ ok(r.result); }; r.onerror = r.onblocked = function(){ mal(r.error); }; })); }
  function op(modo, fn){ return Promise.race([db().then(function(d){ return new Promise(function(ok, mal){ var t = d.transaction("k", modo), q = fn(t.objectStore("k")); t.oncomplete = function(){ ok(q.result); }; t.onerror = t.onabort = function(){ mal(t.error); }; }); }), new Promise(function(ok, mal){ setTimeout(function(){ mal(new Error("tarda")); }, 4000); })]); }
  return {
    leer: function(k){ return op("readonly", function(s){ return s.get(k); }).then(function(v){ return v == null ? null : v; }, function(){ return null; }); },
    poner: function(k, v){ return op("readwrite", function(s){ return s.put(v, k); }).then(function(){ return true; }, function(){ return false; }); }
  };
})();
window.__nvCambios = async function(tablas, hasta){
  try {
    var sb = window.__sb; if (!sb || !hasta) return null;
    var desde = new Date(new Date(hasta).getTime() - 10 * 60e3).toISOString(), all = [], from = 0;
    while (true){
      var q = await sb.from("registros").select("tabla,id,data,borrado,actualizado").in("tabla", tablas).gt("actualizado", desde).order("actualizado").order("id").range(from, from + 999);
      if (q.error) return null;
      all = all.concat(q.data || []); if ((q.data || []).length < 1000) break; from += 1000; if (from > 20000) return null;
    }
    return all;
  } catch(e){ return null; }
};
(function(){
  if (window.__nvLocal) return;
  var TABLAS = ["presupuestos","catalogo","config","mayoristas","campanas","contenido","seguimiento","costos","preciosweb","ganancias","tareas","proveedores","notas","links","recordatorios","stock","tejedoras","mayclientes","objetivos"];
  var LS = "nv-datos-v1", MEM = null, DEL = {}, CARGANDO = null, ULT = 0, VACIO_D = 0;
  var HASTA = "", FULL = 0; /* fecha del último cambio que ya tiene este aparato, y cuándo bajó todo completo */
  try { var c = JSON.parse(localStorage.getItem(LS) || "null"); if (c && c.d){ MEM = c.d; HASTA = c.h || ""; FULL = c.f || 0; } } catch(e){}
  function SB(){ return window.__sb; }
  function tok(){ return window.__nvTok ? window.__nvTok() : Promise.resolve(); }
  function g(name, args){ return window.__nvGRun ? window.__nvGRun(name, args) : Promise.reject(new Error("sin Google")); }
  function s(v){ return v == null ? "" : String(v); }
  function limpio(d){ var o = {}; Object.keys(d || {}).forEach(function(k){ if (k !== "_n") o[k] = s(d[k]); }); return o; }
  var VISTO = {};
  function salida(){ var o = {}; TABLAS.forEach(function(t){ var M = (MEM && MEM[t]) || []; VISTO[t] = M.slice(); o[t] = M.map(limpio); }); return o; }
  function visto(t, id){ return (VISTO[t] || []).find(function(x){ return s(x.id) === s(id); }) || null; }
  function guardarLS(){ try { localStorage.setItem(LS, JSON.stringify({ d: MEM, t: Date.now(), h: HASTA, f: FULL })); } catch(e){} }
  function ordenar(L){ L.sort(function(a, b){ return (Number(a._n) || 0) - (Number(b._n) || 0); }); }

  function traer(){
    if (CARGANDO) return CARGANDO;
    CARGANDO = (async function(){
      /* Ya tiene los datos guardados: baja SOLO lo que cambió desde la última vez (con 10 min de margen) */
      if (MEM && HASTA && Date.now() - FULL < 12 * 3600e3){
        var nuevos = await window.__nvCambios(TABLAS, HASTA);
        if (nuevos){
          var toc = {};
          nuevos.forEach(function(r){
            if (TABLAS.indexOf(r.tabla) < 0) return; var A = MEM[r.tabla] || (MEM[r.tabla] = []), i = fila(r.tabla, r.id);
            if (r.borrado){ if (i >= 0) A.splice(i, 1); DEL[r.tabla + "|" + r.id] = 1; }
            else { var d = r.data || {}; if (d.id == null || d.id === "") d.id = r.id; if (i >= 0) A[i] = d; else A.push(d); delete DEL[r.tabla + "|" + r.id]; toc[r.tabla] = 1; }
            if (r.actualizado > HASTA) HASTA = r.actualizado;
          });
          Object.keys(toc).forEach(function(t){ ordenar(MEM[t]); });
          ULT = Date.now(); guardarLS(); return MEM;
        }
      }
      var all = [], from = 0, h = "";
      while (true){
        var q = await SB().from("registros").select("tabla,id,data,borrado,actualizado").in("tabla", TABLAS).order("tabla").order("id").range(from, from + 999);
        if (q.error) throw q.error;
        all = all.concat(q.data || []); if ((q.data || []).length < 1000) break; from += 1000;
      }
      /* si llega vacío (todavía no terminó de entrar), no pisa nada: espera y vuelve a probar */
      if (!all.length){ VACIO_D++; if (VACIO_D < 8){ await new Promise(function(ok){ setTimeout(ok, 1500); }); CARGANDO = null; return traer(); } if (MEM) return MEM; } else VACIO_D = 0;
      var M = {}, D = {}; TABLAS.forEach(function(t){ M[t] = []; });
      all.forEach(function(r){ if (r.actualizado > h) h = r.actualizado; if (r.borrado){ D[r.tabla + "|" + r.id] = 1; return; } var d = r.data || {}; if (d.id == null || d.id === "") d.id = r.id; M[r.tabla].push(d); });
      TABLAS.forEach(function(t){ ordenar(M[t]); });
      MEM = M; DEL = D; ULT = Date.now(); HASTA = h; FULL = Date.now(); guardarLS(); return M;
    })();
    CARGANDO.then(function(){ CARGANDO = null; }, function(){ CARGANDO = null; });
    return CARGANDO;
  }
  function asegurar(){ return MEM && ULT ? Promise.resolve(MEM) : traer(); }
  function fila(nombre, id){ var L = MEM[nombre] || (MEM[nombre] = []); for (var i = 0; i < L.length; i++) if (s(L[i].id) === s(id)) return i; return -1; }
  function mezclar(nombre, item){
    var L = MEM[nombre] || (MEM[nombre] = []), i = fila(nombre, item.id);
    var prev = i >= 0 ? L[i] : null, base = L[0] || {};
    var n = Object.assign({}, prev || {});
    if (!prev){ Object.keys(base).forEach(function(k){ if (k !== "_n") n[k] = ""; }); n._n = String(Date.now()); }
    Object.keys(item || {}).forEach(function(k){ n[k] = s(item[k]); });
    if (i >= 0) L[i] = n; else L.push(n);
    delete DEL[nombre + "|" + s(item.id)];
    return n;
  }
  function quien(item){ return s((item && item.por) || (window.__nv && window.__nv.S && window.__nv.S.soy) || ""); }
  function subir(nombre, filas){
    var now = new Date().toISOString();
    return SB().from("registros").upsert(filas.map(function(d){ return { tabla: nombre, id: s(d.id), data: d, borrado: false, actualizado: now, por: quien(d) }; }), { onConflict: "tabla,id" })
      .then(function(r){ if (r.error) throw new Error("No se pudo guardar: " + r.error.message); });
  }
  function copiaGoogle(name, args){ g(name, args).catch(function(e){ console.warn("copia en Google pendiente:", name, e && e.message); }); }

  var L = {};
  L.leerTodo = function(){
    return tok().then(function(){
      if (MEM && ULT && Date.now() - ULT < 60000) return salida();
      if (MEM){ var p = traer(); return Promise.race([p.then(salida), new Promise(function(ok){ setTimeout(function(){ ok(salida()); }, 1200); })]); }
      return traer().then(salida);
    });
  };
  /* Antes de guardar, trae lo último del servidor y suma lo que se cargó desde otro celu/compu
     (así un dispositivo con datos viejos no pisa retiros, pagos o cargos que entraron mientras tanto) */
  function fresco(nombre, ids){
    return SB().from("registros").select("id,data,borrado").eq("tabla", nombre).in("id", ids.map(s))
      .then(function(r){ if (r.error) throw new Error("No se pudo guardar: " + r.error.message); var o = {}; (r.data || []).forEach(function(x){ if (!x.borrado && x.data) o[s(x.id)] = x.data; }); return o; });
  }
  function lista(v){ try { var x = JSON.parse(v); return Array.isArray(x) ? x : null; } catch(e){ return null; } }
  function clave(x){ return x && typeof x === "object" && x.id != null && x.id !== "" ? "id:" + x.id : "j:" + plano(x); }
  function plano(x){ return JSON.stringify(x, function(k, v){ return typeof v === "string" && v !== "" && String(+v) === v ? +v : v; }); }
  function igualV(a, b){ return (a && typeof a === "object") || (b && typeof b === "object") ? plano(a) === plano(b) : s(a) === s(b); }
  function esObj(v){ return !!v && typeof v === "object" && !Array.isArray(v); }
  /* une dos cambios sobre lo mismo: p = como estaba al abrir, l = lo mío, v = lo último guardado. exacto = lo que la otra borró queda borrado */
  function unirV(p, l, v, exacto){
    if (igualV(v, l)) return l; if (igualV(l, p)) return v; if (igualV(v, p)) return l;
    if (Array.isArray(l) && Array.isArray(v)) return unirLista(Array.isArray(p) ? p : [], l, v, exacto);
    if (esObj(l) && esObj(v)){ var o = {}, P = esObj(p) ? p : {}; Object.keys(Object.assign({}, v, l)).forEach(function(k){ var x = unirV(P[k], l[k], v[k], exacto); if (x !== undefined) o[k] = x; }); return o; }
    return l;
  }
  function unirLista(P, Lc, Sv, exacto){
    var mp = {}, ms = {}, ml = {}, out = [], borro = exacto || Lc.length < P.length;
    P.forEach(function(x){ mp[clave(x)] = x; }); Sv.forEach(function(x){ ms[clave(x)] = x; }); Lc.forEach(function(x){ ml[clave(x)] = 1; });
    Lc.forEach(function(x){ var k = clave(x), enP = k in mp, enS = k in ms;
      if (enP && igualV(mp[k], x)){ if (enS) out.push(ms[k]); else if (!borro) out.push(x); }
      else out.push(enS ? unirV(mp[k], x, ms[k], exacto) : x); });
    Sv.forEach(function(x){ var k = clave(x); if (ml[k]) return; if (!(k in mp) || !borro) out.push(x); });
    return out;
  }
  window.__nvUnir = { v: unirV, igual: igualV };
  function objeto(v){ try { var x = JSON.parse(v); return esObj(x) ? x : null; } catch(e){ return null; } }
  function unir3(pv, lv, sv, exacto){
    pv = s(pv); lv = s(lv); sv = s(sv);
    if (sv === lv) return lv;
    if (lv === pv) return sv;
    var Lo = objeto(lv), So = objeto(sv); if (Lo && So) return JSON.stringify(unirV(objeto(pv) || {}, Lo, So, exacto));
    var P = lista(pv), Lc = lista(lv), Sv = lista(sv); if (!P || !Lc || !Sv) return lv;
    return JSON.stringify(unirLista(P, Lc, Sv, exacto));
  }
  function conServidor(nombre, items, base){
    if (!items.length) return Promise.resolve(items);
    return fresco(nombre, items.map(function(it){ return it.id; })).then(function(SV){
      return items.map(function(it){
        var sv = SV[s(it.id)], i = fila(nombre, it.id), pr = visto(nombre, it.id) || (i >= 0 ? MEM[nombre][i] : null); if (!sv || !pr) return it;
        var o = {}; Object.keys(it).forEach(function(k){ o[k] = base && k in base ? unir3(base[k], it[k], sv[k], true) : unir3(pr[k], it[k], sv[k]); });
        var mm = i >= 0 ? MEM[nombre][i] : {}; Object.keys(sv).forEach(function(k){ if (!(k in it) && s(sv[k]) !== s(mm[k])) o[k] = sv[k]; });
        if ("cambiado" in it) o.cambiado = it.cambiado; if ("por" in it) o.por = it.por;
        return o;
      });
    });
  }
  L.guardar = function(a){
    var nombre = a[0], item = a[1] || {};
    if (TABLAS.indexOf(nombre) < 0) return g("guardar", a.slice(0, 2));
    if (item.id == null || item.id === "") return g("guardar", a.slice(0, 2));
    var fin = item, stA = null, stM = window.__nvStkMot || "a mano";
    return tok().then(asegurar).then(function(){ return conServidor(nombre, [item], a[2]); }).then(function(F){ fin = F[0]; if (nombre === "stock" && item.cantidad != null){ var pi = fila(nombre, item.id); stA = pi >= 0 ? Number(MEM.stock[pi].cantidad) || 0 : 0; } var n = mezclar(nombre, fin); return subir(nombre, [n]).then(function(){ if (stA != null && window.__nvStkAnota) window.__nvStkAnota({ sid: s(n.id), prod: n.producto, a: stA, q: Number(n.cantidad) || 0, mot: stM, por: s(n.por) }); }); })
      .then(function(){ guardarLS(); copiaGoogle("guardar", [nombre, fin]); return salida(); });
  };
  L.guardarVarios = function(a){
    var nombre = a[0], items = (a[1] || []).filter(function(x){ return x && x.id != null && x.id !== ""; }), fin = items;
    if (TABLAS.indexOf(nombre) < 0) return g("guardarVarios", a);
    return tok().then(asegurar).then(function(){ return conServidor(nombre, items); }).then(function(F2){ fin = F2; var F = F2.map(function(it){ return mezclar(nombre, it); }); return F.length ? subir(nombre, F) : null; })
      .then(function(){ guardarLS(); copiaGoogle("guardarVarios", [nombre, fin]); return salida(); });
  };
  L.borrar = function(a){
    var nombre = a[0], id = s(a[1]);
    if (TABLAS.indexOf(nombre) < 0) return g("borrar", a);
    return tok().then(asegurar).then(function(){
      var i = fila(nombre, id); if (i >= 0) MEM[nombre].splice(i, 1); DEL[nombre + "|" + id] = 1;
      return SB().from("registros").update({ borrado: true, actualizado: new Date().toISOString(), por: quien({}) }).eq("tabla", nombre).eq("id", id)
        .then(function(r){ if (r.error) throw new Error("No se pudo borrar: " + r.error.message); });
    }).then(function(){ guardarLS(); copiaGoogle("borrar", a); return salida(); });
  };
  /* stock: suma o resta sobre lo último guardado. Si otro lo cambió en el medio, vuelve a leer y prueba de nuevo */
  var FILA_ST = {};
  L.ajustarStock = function(a){
    var id = s(a[0]), delta = Number(a[1]) || 0, por = s(a[2] || ""), cambiado = s(a[3] || Date.now());
    function intento(n){
      return SB().from("registros").select("data,actualizado,borrado").eq("tabla", "stock").eq("id", id).maybeSingle().then(function(r){
        if (r.error) throw new Error("No se pudo guardar: " + r.error.message);
        if (!r.data || r.data.borrado || !r.data.data) throw new Error("Ese producto ya no está en el stock");
        var d = Object.assign({}, r.data.data, { cantidad: String(Math.max(0, (Number(r.data.data.cantidad) || 0) + delta)), cambiado: cambiado, por: por });
        var q = SB().from("registros").update({ data: d, actualizado: new Date().toISOString(), por: por }).eq("tabla", "stock").eq("id", id);
        q = r.data.actualizado ? q.eq("actualizado", r.data.actualizado) : q.is("actualizado", null);
        return q.select("id").then(function(z){
          if (z.error) throw new Error("No se pudo guardar: " + z.error.message);
          if (!(z.data || []).length){ if (n >= 7) throw new Error("No se pudo guardar, probá de nuevo"); return new Promise(function(ok){ setTimeout(ok, 80 + Math.random() * 160 * (n + 1)); }).then(function(){ return intento(n + 1); }); }
          var i = fila("stock", id); if (i >= 0) MEM.stock[i] = d; else MEM.stock.push(d);
          guardarLS(); copiaGoogle("ajustarStock", a.slice(0, 4)); if (window.__nvStkAnota) window.__nvStkAnota({ sid: id, prod: d.producto, a: Number(r.data.data.cantidad) || 0, q: Number(d.cantidad) || 0, mot: a[4] || "a mano", por: por }); return salida();
        });
      });
    }
    function ir(){ return tok().then(asegurar).then(function(){ return intento(0); }); }
    var p = (FILA_ST[id] || Promise.resolve()).then(ir, ir); FILA_ST[id] = p; p.then(null, function(){}); return p;
  };
  window.__nvLocal = L;

  /* ---------- lo que se cargue por otro lado (la app vieja, procesos de Google) entra solo ---------- */
  var SYNC = false, REENVIADOS = {};
  async function desdeGoogle(){
    if (SYNC || document.hidden || !window.__nvGRun) return; SYNC = true;
    try {
      await tok(); await asegurar();
      var G = await g("leerTodo", []); if (!G) return;
      var cambios = {};
      TABLAS.forEach(function(t){
        (G[t] || []).forEach(function(o, idx){
          if (!o || o.id == null || o.id === "") return;
          var k = t + "|" + s(o.id); if (DEL[k]) return;
          var i = fila(t, o.id), cur = i >= 0 ? MEM[t][i] : null;
          var nuevo = !cur, masNuevo = cur && o.cambiado && (Number(o.cambiado) || 0) > (Number(cur.cambiado) || 0);
          if (!nuevo && !masNuevo) return;
          var d = {}; Object.keys(o).forEach(function(x){ d[x] = s(o[x]); });
          d._n = cur ? cur._n : String(Date.now() + idx);
          if (cur) MEM[t][i] = d; else MEM[t].push(d);
          (cambios[t] = cambios[t] || []).push(d);
        });
      });
      for (var t in cambios) await subir(t, cambios[t]);
      if (Object.keys(cambios).length){ TABLAS.forEach(function(t){ ordenar(MEM[t]); }); guardarLS(); }
    } catch(e){ console.warn("sync Google:", e && e.message); }
    finally { SYNC = false; }
  }
  /* app nueva manda: Google es solo copia de respaldo (no se lee de vuelta) */

  /* ---------- cambios de la otra persona: llegan al toque ---------- */
  setTimeout(function(){
    try {
      SB().channel("nervo-registros").on("postgres_changes", { event: "*", schema: "public", table: "registros" }, function(p){
        var r = p.new || {}; if (r.tabla) window.__nvHubo(r.tabla); if (!MEM || TABLAS.indexOf(r.tabla) < 0) return;
        var i = fila(r.tabla, r.id);
        if (r.borrado){ if (i >= 0) MEM[r.tabla].splice(i, 1); DEL[r.tabla + "|" + r.id] = 1; }
        else { var d = r.data || {}; if (i >= 0) MEM[r.tabla][i] = d; else { MEM[r.tabla].push(d); ordenar(MEM[r.tabla]); } }
        ULT = Date.now(); guardarLS();
      }).subscribe(function(est){ window.__nvVivo("registros", est === "SUBSCRIBED"); });
    } catch(e){}
  }, 3000);
})();

/* ================= Finanzas y ventas: la base vive en Supabase; lo que calcula Google se muestra al instante (último guardado) y se actualiza solo ================= */
(function(){
  if (!window.__nvLocal || window.__nvLocal.baseLeer) return;
  var L = window.__nvLocal;
  var BT = ["base_min","base_may","fin_euge","fin_pau","fin_usd"];
  var LS = "nv-base-v1", MEM = null, ON = true, ULT = 0, CARG = null, RECIENTES = {}, ON_PEDIDO = false;
  var HASTA = "", FULL = 0;
  try { var c = JSON.parse(localStorage.getItem(LS) || "null"); if (c && c.d){ MEM = c.d; ON = c.on !== false; HASTA = c.h || ""; FULL = c.f || 0; } } catch(e){}
  function SB(){ return window.__sb; }
  function tok(){ return window.__nvTok ? window.__nvTok() : Promise.resolve(); }
  function g(n, a){ return window.__nvGRun(n, a); }
  function s(v){ return v == null ? "" : (typeof v === "object" ? JSON.stringify(v) : String(v)); }
  function gls(){ try { localStorage.setItem(LS, JSON.stringify({ d: MEM, on: ON, t: Date.now(), h: HASTA, f: FULL })); } catch(e){} }
  function ord(A){ A.sort(function(a, b){ return (Number(a._n) || 0) - (Number(b._n) || 0); }); }
  function limpio(d){ var o = {}; Object.keys(d || {}).forEach(function(k){ if (k !== "_n") o[k] = s(d[k]); }); return o; }
  function salida(){ var o = {}; BT.forEach(function(t){ o[t] = ((MEM && MEM[t]) || []).map(limpio); }); o.on = ON;
    /* lo que todavía no se pudo subir se sigue viendo, aunque se recargue la página */
    COLA.forEach(function(c){ var A = o[c.t], x; if (!A) return; for (var i = 0; i < A.length; i++) if (String(A[i].id) === String(c.item.id)) { x = A[i]; break; } if (!x){ x = {}; A.push(x); } Object.keys(c.item).forEach(function(k){ x[k] = s(c.item[k]); }); });
    return o; }

  /* ---------- lo que no se pudo guardar (sin internet) queda anotado en este equipo y se sube solo ---------- */
  var CK = "nv-cola-v1", COLA = [], DREN = false;
  try { COLA = JSON.parse(localStorage.getItem(CK) || "[]") || []; } catch(e){ COLA = []; }
  function colaLS(){ try { localStorage.setItem(CK, JSON.stringify(COLA)); } catch(e){} colaPintar(); }
  function colaDe(t, id){ for (var i = 0; i < COLA.length; i++) if (COLA[i].t === t && String(COLA[i].item.id) === String(id)) return COLA[i]; return null; }
  function colaSacar(t, id, v){ COLA = COLA.filter(function(c){ return !(c.t === t && String(c.item.id) === String(id) && (v == null || c.v === v)); }); }
  function colaPintar(){
    var b = document.getElementById("nv-cola"); if (!COLA.length){ if (b) b.remove(); return; } if (!document.body) return;
    if (!b){ b = document.createElement("div"); b.id = "nv-cola"; b.setAttribute("role", "status"); b.style.cssText = "position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);z-index:100006;display:flex;gap:10px;align-items:center;width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;background:#FFF6E5;color:#5F4C47;border:1px solid #E5C98F;border-radius:6px;padding:8px 8px 8px 14px;font:14px/1.35 Outfit,system-ui,sans-serif;box-shadow:0 6px 20px rgba(60,40,30,.16)";
      var tx = document.createElement("span"), bt = document.createElement("button"); bt.type = "button"; bt.textContent = "Reintentar"; bt.style.cssText = "border:0;border-radius:6px;background:#5F4C47;color:#fff;min-height:40px;padding:0 14px;font:inherit;font-weight:500;cursor:pointer"; bt.onclick = function(){ colaSubir(); }; b.append(tx, bt); document.body.appendChild(b); }
    b.firstChild.textContent = (COLA.length === 1 ? "1 cambio sin subir." : COLA.length + " cambios sin subir.") + " Quedó en este equipo y se sube solo cuando vuelva internet.";
  }
  function colaSubir(){
    if (DREN || !COLA.length) return Promise.resolve(); DREN = true;
    var p = Promise.resolve(), mal = false;
    BT.forEach(function(t){ p = p.then(function(){ if (mal) return; var I = COLA.filter(function(c){ return c.t === t; }).map(function(c){ return { id: c.item.id }; }); return I.length ? L.baseGuardarVarios([t, I]) : null; }).catch(function(){ mal = true; }); });
    return p.then(function(){ DREN = false; colaPintar(); });
  }
  window.__nvCola = { agregar: function(t, items){ (items || []).forEach(function(it){ if (!it || it.id == null) return; var c = colaDe(t, it.id); if (c){ Object.assign(c.item, it); c.v++; } else COLA.push({ t: t, item: Object.assign({}, it), v: 1 }); }); colaLS(); }, subir: colaSubir, _ver: function(){ return COLA; } };
  window.addEventListener("online", function(){ setTimeout(colaSubir, 800); });
  setInterval(function(){ if (COLA.length && navigator.onLine !== false) colaSubir(); }, 15000);
  setTimeout(function(){ colaPintar(); colaSubir(); }, 6000);

  /* ---------- antes de guardar se lee la venta como está ahora en la base: lo que cargó la otra persona se respeta ---------- */
  function frescos(t, ids){
    var p = Promise.resolve(); for (var i = 0; i < ids.length; i += 100) (function(G){ p = p.then(function(){ return SB().from("registros").select("id,data,borrado").eq("tabla", t).in("id", G); }).then(function(q){
      if (q.error) throw new Error("No se pudo guardar: " + q.error.message);
      (q.data || []).forEach(function(r){ if (r.borrado) return; var d = r.data || {}; if (d.id == null || d.id === "") d.id = r.id; var j = idx(t, r.id); if (j >= 0) MEM[t][j] = d; else MEM[t].push(d); });
    }); })(ids.slice(i, i + 100)); return p;
  }
  var CADENA = Promise.resolve();
  function enFila(f){ var p = CADENA.then(f); CADENA = p.then(function(){}, function(){}); return p; }
  function conTope(p){ return new Promise(function(ok, no){ var t = setTimeout(function(){ no(new Error("La conexión no responde")); }, 20000); p.then(function(r){ clearTimeout(t); ok(r); }, function(e){ clearTimeout(t); no(e); }); }); }
  function avisarOtras(){ try { if (window.__nvBaseCambio) window.__nvBaseCambio(); } catch(e){} }
  function traer(){
    if (CARG) return CARG;
    CARG = (async function(){
      /* Ya tiene las ventas guardadas: baja SOLO lo que cambió desde la última vez */
      if (MEM && HASTA && Date.now() - FULL < 12 * 3600e3 && BT.some(function(t){ return (MEM[t] || []).length; })){
        var nuevos = await window.__nvCambios(BT, HASTA);
        if (nuevos){
          var toc = {};
          nuevos.forEach(function(r){
            if (BT.indexOf(r.tabla) < 0) return; var A = MEM[r.tabla] || (MEM[r.tabla] = []), i = idx(r.tabla, r.id);
            if (r.borrado){ if (i >= 0) A.splice(i, 1); }
            else { var d = r.data || {}; if (d.id == null || d.id === "") d.id = r.id; if (i >= 0) A[i] = d; else A.push(d); toc[r.tabla] = 1; }
            if (r.actualizado > HASTA) HASTA = r.actualizado;
          });
          Object.keys(toc).forEach(function(t){ ord(MEM[t]); });
          ULT = Date.now(); gls(); return MEM;
        }
      }
      var all = [], from = 0, h = "";
      while (true){ var q = await SB().from("registros").select("tabla,id,data,actualizado").in("tabla", BT).eq("borrado", false).order("tabla").order("id").range(from, from + 999); if (q.error) throw q.error; all = all.concat(q.data || []); if ((q.data || []).length < 1000) break; from += 1000; }
      var M = {}; BT.forEach(function(t){ M[t] = []; });
      all.forEach(function(r){ if (r.actualizado > h) h = r.actualizado; var d = r.data || {}; if (d.id == null || d.id === "") d.id = r.id; M[r.tabla].push(d); });
      if (!all.length){ VACIOS++; if (VACIOS < 6) setTimeout(function(){ traer().then(avisarBase, function(){}); }, 2500); if (MEM && BT.some(function(t){ return (MEM[t] || []).length; })) return MEM; }
      else VACIOS = 0;
      BT.forEach(function(t){ ord(M[t]); }); MEM = M; if (all.length){ ULT = Date.now(); HASTA = h; FULL = Date.now(); gls(); } return M;
    })();
    CARG.then(function(){ CARG = null; }, function(){ CARG = null; });
    return CARG;
  }
  function aseg(){ return MEM && ULT ? Promise.resolve(MEM) : traer(); }
  function idx(t, id){ var A = MEM[t] || (MEM[t] = []); for (var i = 0; i < A.length; i++) if (String(A[i].id) === String(id)) return i; return -1; }
  function mezclar(t, item){
    var A = MEM[t] || (MEM[t] = []), i = idx(t, item.id), prev = i >= 0 ? A[i] : null, n = Object.assign({}, prev || {});
    if (!prev){ Object.keys(A[0] || {}).forEach(function(k){ if (k !== "_n") n[k] = ""; }); n._n = String(Date.now()); }
    Object.keys(item || {}).forEach(function(k){ n[k] = s(item[k]); });
    if (i >= 0) A[i] = n; else A.push(n); RECIENTES[t + "|" + item.id] = Date.now(); return n;
  }
  function quien(){ return String((window.__nv && window.__nv.S && window.__nv.S.soy) || ""); }
  function subir(t, F){ var now = new Date().toISOString(); return SB().from("registros").upsert(F.map(function(d){ return { tabla: t, id: String(d.id), data: d, borrado: false, actualizado: now, por: quien() }; }), { onConflict: "tabla,id" }).then(function(r){ if (r.error) throw new Error("No se pudo guardar: " + r.error.message); }); }
  function copia(n, a){ ventasLocalOtraVez(); g(n, a).then(function(){ refrescarVentas(); }, function(e){ console.warn("copia en Google pendiente:", n, e && e.message); }); }

  var VACIOS = 0, BCB = null;
  function avisarBase(){ try { if (typeof ventasLocalOtraVez === "function") ventasLocalOtraVez(); } catch(e){} if (BCB && MEM) { try { BCB(salida()); } catch(e){} } }
  L.baseLeer = function(a, otraVez){
    if (otraVez) BCB = otraVez;
    return tok().then(function(){
      if (false && !ON_PEDIDO){ ON_PEDIDO = true; g("baseLeer", []).then(function(r){ if (r && typeof r.on === "boolean" && r.on !== ON){ ON = r.on; gls(); } }, function(){}); }
      if (MEM && ULT && Date.now() - ULT < 20000) return salida();
      if (MEM){ var p = traer(), tarde = false; p.then(function(){ if (tarde) avisarBase(); }, function(){}); return Promise.race([p.then(salida), new Promise(function(ok){ setTimeout(function(){ tarde = true; ok(salida()); }, 1200); })]); }
      return traer().then(salida);
    });
  };
  L.baseGuardarVarios = function(a){
    var t = a[0], items = (a[1] || []).filter(function(x){ return x && x.id != null && x.id !== ""; });
    if (BT.indexOf(t) < 0) return g("baseGuardarVarios", a);
    if (!items.length) return Promise.resolve(true);
    var V = {}, E = [];
    return enFila(function(){ return conTope(tok().then(aseg).then(function(){ return frescos(t, items.map(function(it){ return String(it.id); })); }).then(function(){
        E = items.map(function(it){ var c = colaDe(t, it.id); if (c) V[it.id] = c.v; return c ? Object.assign({}, c.item, it) : it; });
        return subir(t, E.map(function(it){ return mezclar(t, it); }));
      })); })
      .then(function(){ var h = COLA.length; Object.keys(V).forEach(function(id){ colaSacar(t, id, V[id]); }); if (COLA.length !== h) colaLS(); gls(); avisarOtras(); copia("baseGuardarVarios", [t, E]); return true; });
  };
  L.baseGuardar = function(a){ return L.baseGuardarVarios([a[0], [a[1]]]); };
  L.baseBorrar = function(a){
    var t = a[0], id = String(a[1]);
    if (BT.indexOf(t) < 0) return g("baseBorrar", a);
    return enFila(function(){ return conTope(tok().then(aseg).then(function(){
      return SB().from("registros").update({ borrado: true, actualizado: new Date().toISOString(), por: quien() }).eq("tabla", t).eq("id", id).then(function(r){ if (r.error) throw new Error("No se pudo borrar: " + r.error.message); });
    })); }).then(function(){ var i = idx(t, id); if (i >= 0) MEM[t].splice(i, 1); if (colaDe(t, id)){ colaSacar(t, id); colaLS(); } gls(); avisarOtras(); copia("baseBorrar", a); return true; });
  };

  /* ---------- lo que calcula Google (ventas, envíos, clima…): se muestra lo último al instante y se actualiza atrás ---------- */
  var SWR = ["envios","clima"]; /* Ganancias ya no se pide a Google/Airtable: la arma plan.js con la base del tablero */
  /* Airtable ya no se usa: mayoristas, reseñas e historial salen de la copia guardada en el tablero */
  ["mayoristasAT","resenasAT","mayHistAT"].forEach(function(n){
    L[n] = function(a){
      return SB().from("registros").select("data").eq("tabla", "at_copia").eq("id", n).then(function(q){
        var d = (q.data || [])[0]; if (d && d.data && d.data.r != null) return d.data.r;
        throw new Error("Sin copia de " + n);
      });
    };
  });
  var VIVOS = {};
  function clave(n, a){ return "nv-swr-" + n + "-" + JSON.stringify(a || []).slice(0, 80); }
  function leerC(k){ try { return JSON.parse(localStorage.getItem(k) || "null"); } catch(e){ return null; } }
  function guardarC(k, r){ try { localStorage.setItem(k, JSON.stringify({ r: r, t: Date.now() })); } catch(e){} }
  SWR.forEach(function(n){
    L[n] = function(a, otraVez){
      var k = clave(n, a), c = leerC(k);
      var fresco = g(n, a).then(function(r){ guardarC(k, r); return r; });
      if (c && c.r != null){
        VIVOS[n] = { a: a, cb: otraVez };
        fresco.then(function(r){ if (otraVez && JSON.stringify(r) !== JSON.stringify(c.r)) { try { otraVez(r); } catch(e){} } }, function(){});
        return Promise.resolve(c.r);
      }
      return fresco;
    };
  });
  /* ---------- resumen de ventas: se calcula acá mismo con la base (ya no se le pide a Google) ---------- */
  var VCB = null, tVL = null;
  function ventasArmar(b){
    b = b || {};
    var J = function(v){ try { var x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : []; } catch(e){ return []; } };
    var N = function(t){ return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); };
    var porF = function(x, y){ return x.f < y.f ? -1 : x.f > y.f ? 1 : 0; };
    var ord = [], agg = {}, items = [];
    (b.base_min || []).forEach(function(r){
      var fac0 = Number(r.facturar) || 0, cob = Number(r.cobrado) || 0, fac = fac0 || cob;
      var cli = String(r.cliente || "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").split("\n")[0].trim();
      ord.push({ f: String(r.fecha || ""), t: fac, fac: fac, cob: cob, v: String(r.venta || r.num || ""), c: cli });
      var m = String(r.fecha || "").slice(0, 7); if (!m) return;
      var Q = String(r.cant || "").split("\n").map(function(l){ var x = /^\s*\[[ xX]?\]\s*(\d+)/.exec(l); return x ? Number(x[1]) : null; }).filter(function(x){ return x != null; });
      J(r.prods).forEach(function(p, i){ var nm = String(p).split(" · ")[0].trim(), k = m + "|" + N(nm); if (!agg[k]){ agg[k] = { p: nm, q: 0, m: m }; items.push(agg[k]); } agg[k].q += Q[i] != null ? Q[i] : 1; });
    });
    var may = (b.base_may || []).map(function(r){ return { f: String(r.fecha || ""), t: (Number(r.sena) || 0) + (Number(r.saldo) || 0) }; });
    var fin = (b.fin_euge || []).concat(b.fin_pau || []).map(function(r){ return { f: String(r.fecha || ""), k: String(r.cat || ""), t: Number(r.total) || 0, c: String(r.concepto || "") }; });
    ord.sort(porF); may.sort(porF); fin.sort(porF);
    return { ord: ord, items: items, may: may, fin: fin, sinAcceso: [], at: Date.now(), base: true };
  }
  L.ventas = function(a, otraVez){ if (otraVez) VCB = otraVez; return L.baseLeer([]).then(ventasArmar); };
  function ventasLocalOtraVez(){ clearTimeout(tVL); tVL = setTimeout(function(){ if (!VCB || !MEM) return; try { VCB(ventasArmar(salida())); } catch(e){} }, 400); }

  var tRef = null;
  function refrescarVentas(){
    clearTimeout(tRef);
    tRef = setTimeout(function(){
      ["ventas"].forEach(function(n){
        var v = VIVOS[n]; if (!v || !v.cb) return;
        g(n, v.a).then(function(r){ guardarC(clave(n, v.a), r); try { v.cb(r); } catch(e){} }, function(){});
      });
    }, 2500);
  }

  setTimeout(function(){
    try {
      SB().channel("nervo-base").on("postgres_changes", { event: "*", schema: "public", table: "registros" }, function(p){
        var r = p.new || {}; if (!MEM || BT.indexOf(r.tabla) < 0) return;
        var i = idx(r.tabla, r.id), otro = r.borrado ? i >= 0 : true;
        if (r.borrado){ if (i >= 0) MEM[r.tabla].splice(i, 1); }
        else { var d = r.data || {}; if (i >= 0){ var v = MEM[r.tabla][i]; otro = Object.keys(d).some(function(k){ return s(d[k]) !== s(v[k]); }); MEM[r.tabla][i] = d; } else { MEM[r.tabla].push(d); ord(MEM[r.tabla]); } }
        ULT = Date.now(); gls(); ventasLocalOtraVez();
        if (otro && window.__nvBaseNueva) { try { window.__nvBaseNueva(); } catch(e){} }
      }).subscribe();
    } catch(e){}
  }, 3500);

  /* ---------- solo las ventas NUEVAS que entran por Tienda Nube (llegan a Google) se suman; nada más se lee de Google ---------- */
  async function desdeGoogle(){
    if (document.hidden) return;
    try {
      await tok(); await aseg();
      var G = await g("baseLeer", []); if (!G) return; if (typeof G.on === "boolean") ON = G.on;
      var cambios = {};
      ["base_min","base_may"].forEach(function(t){ (G[t] || []).forEach(function(o, j){
        if (!o || o.id == null || o.id === "") return;
        if (Date.now() - (RECIENTES[t + "|" + o.id] || 0) < 10 * 60000) return;
        var i = idx(t, o.id), cur = i >= 0 ? MEM[t][i] : null;
        var d = {}; Object.keys(o).forEach(function(x){ d[x] = s(o[x]); });
        if (cur) return; if (cur){ var igual = true; for (var x in d){ if (s(cur[x]) !== d[x]) { igual = false; break; } } if (igual) return; if (cur.cambiado && d.cambiado && Number(d.cambiado) <= Number(cur.cambiado)) return; d._n = cur._n; MEM[t][i] = d; }
        else { d._n = String(Date.now() + j); MEM[t].push(d); }
        (cambios[t] = cambios[t] || []).push(d);
      }); });
      for (var t in cambios) await subir(t, cambios[t]);
      gls();
    } catch(e){ console.warn("sync base:", e && e.message); }
  }
  /* Tienda Nube entra directo a Supabase (función "tiendanube", cada 5 min); al abrir la app se revisa una vez más */
  setTimeout(function(){ try { SB().functions.invoke("tiendanube", { body: {} }); } catch(e){} }, 4000);
})();

/* ================= Chat en Supabase: los mensajes llegan al toque; Google queda de copia ================= */
(function(){
  if (!window.__nvLocal || window.__nvLocal.chatLeer) return;
  var L = window.__nvLocal;
  function SB(){ return window.__sb; }
  function tok(){ return window.__nvTok ? window.__nvTok() : Promise.resolve(); }
  function g(n, a){ return window.__nvGRun(n, a); }
  function copia(n, a){ g(n, a).catch(function(e){ console.warn("copia chat en Google pendiente:", n, e && e.message); }); }
  function msg(d){ return { id: String(d.id), canal: String(d.canal || ""), texto: String(d.texto || ""), por: String(d.por || ""), creado: Number(d.creado) || 0, cambiado: Number(d.cambiado) || 0, borrado: !!d.borrado, reac: d.reac || {}, adj: d.adj || [] }; }
  function subir(d){ return SB().from("registros").upsert({ tabla: "chat", id: String(d.id), data: d, borrado: false, actualizado: new Date(Number(d.cambiado) || Date.now()).toISOString(), por: String(d.por || "") }, { onConflict: "tabla,id" }).then(function(r){ if (r.error) throw new Error("No se pudo mandar: " + r.error.message); }); }
  function uno(id){ return SB().from("registros").select("data").eq("tabla", "chat").eq("id", String(id)).maybeSingle().then(function(r){ return r.data ? r.data.data : null; }); }
  var VISTO = null;
  function vistos(){ return SB().from("registros").select("data").eq("tabla", "chatvisto").eq("id", "v").maybeSingle().then(function(r){ VISTO = (r.data && r.data.data) || VISTO || {}; return VISTO; }); }

  /* aviso al celu/compu de las demás cuando alguien escribe (sale desde acá, no depende de la pantalla) */
  window.__nvChatAvisoDatos = 1;
  function avisoChat(d){
    try {
      if (!d || /^mov/i.test(d.canal)) return;
      var nom = d.canal; try { (window.__nv.getCH() || []).forEach(function(c){ if (String(c[0]) === String(d.canal)) nom = c[1]; }); } catch(e){}
      SB().functions.invoke("avisos", { body: { accion: "chat", canal: d.canal, canalNombre: nom, texto: d.texto || "" } }).catch(function(){});
    } catch(e){}
  }
  L.chatLeer = function(a){
    var desde = Number(a[0]) || 0;
    return tok().then(function(){
      var q = SB().from("registros").select("data,actualizado").eq("tabla", "chat");
      if (desde) q = q.gt("actualizado", new Date(desde - 3000).toISOString());
      return Promise.all([q.order("actualizado", { ascending: false }).limit(1500), vistos()]);
    }).then(function(R){
      if (R[0].error) throw R[0].error;
      /* h = hasta dónde se leyó, con la hora de la base (no la del celu ni la compu de quien escribió) */
      var h = desde; (R[0].data || []).forEach(function(r){ h = Math.max(h, Date.parse(r.actualizado) || 0); });
      var m = (R[0].data || []).map(function(r){ return msg(r.data || {}); });
      m.sort(function(x, y){ return x.creado - y.creado; });
      return { v: R[1] || {}, m: m, h: h };
    });
  };
  /* si el chat llega vacío al abrir (todavía entrando), vuelve a probar en vez de quedar vacío */
  (function(){ var base = L.chatLeer; L.chatLeer = function(a){ var desde = Number(a && a[0]) || 0, n = 0;
    function prueba(){ return base(a).then(function(r){ if (!desde && (!r || !r.m || !r.m.length) && n++ < 6) return new Promise(function(ok){ setTimeout(ok, 1500); }).then(prueba); return r; }); }
    return prueba(); }; })();
  /* el chat completo se guarda en el aparato: al abrir solo se piden los mensajes nuevos o cambiados */
  (function(){ var base = L.chatLeer, CK = "nv-chat-v2", C = null; try { localStorage.removeItem("nv-chat-v1"); } catch(e){} /* v2: se vuelve a bajar entero una vez, así aparecen los que faltaban */
    try { C = JSON.parse(localStorage.getItem(CK) || "null"); } catch(e){}
    function guardar(){ try { C.m.sort(function(x, y){ return x.creado - y.creado; }); if (C.m.length > 1500) C.m = C.m.slice(-1500); localStorage.setItem(CK, JSON.stringify(C)); } catch(e){} }
    function sumar(M){ var pos = {}; C.m.forEach(function(x, i){ pos[x.id] = i; }); M = (M || []).filter(function(x){ return pos[x.id] == null || C.m[pos[x.id]].cambiado !== x.cambiado; }); if (!M.length) return; (M || []).forEach(function(x){ if (pos[x.id] != null) C.m[pos[x.id]] = x; else { pos[x.id] = C.m.length; C.m.push(x); } }); guardar(); }
    L.chatLeer = function(a){
      var desde = Number(a && a[0]) || 0;
      var sirve = C && C.m && C.m.length && Date.now() - (C.f || 0) < 12 * 3600e3;
      if (desde || !sirve) return base(a).then(function(r){
        if (r && r.m){ if (!desde && r.m.length){ C = { m: r.m.slice(), f: Date.now(), h: r.h }; guardar(); } else if (desde && sirve){ C.h = Math.max(C.h || 0, r.h || 0); if (r.m.length) sumar(r.m); } }
        return r;
      });
      var mx = C.h || 0; if (!mx) C.m.forEach(function(x){ if (x.cambiado > mx) mx = x.cambiado; });
      return base([mx - 10 * 60e3]).then(function(r){ C.h = Math.max(mx, (r && r.h) || 0); sumar(r && r.m); return { v: (r && r.v) || {}, m: C.m.slice(), h: C.h }; });
    };
  })();
  L.chatEnviar = function(a){
    var m = a[0] || {}, now = Date.now();
    var d = { id: String(m.id || ("c" + now + Math.random().toString(36).slice(2, 6))), canal: String(m.canal || ""), texto: String(m.texto || "").slice(0, 4000), por: String(m.por || ""), creado: Number(m.creado) || now, cambiado: now, borrado: false, reac: m.padre ? { __p: String(m.padre) } : {}, adj: Array.isArray(m.adj) ? m.adj.slice(0, 10) : [] };
    return tok().then(function(){ return subir(d); }).then(function(){ avisoChat(d); copia("chatEnviar", [Object.assign({}, m, { id: d.id, creado: d.creado })]); return msg(d); });
  };
  function cambiar(id, fn, nombre, args){
    return tok().then(function(){ return uno(id); }).then(function(d){
      if (!d) return g(nombre, args);
      fn(d); d.cambiado = Date.now();
      return subir(d).then(function(){ copia(nombre, args); return msg(d); });
    });
  }
  L.chatBorrar = function(a){ return cambiar(a[0], function(d){ d.borrado = true; }, "chatBorrar", a).then(function(r){ return !!r; }); };
  L.chatEditar = function(a){ return cambiar(a[0], function(d){ d.texto = String(a[1] || "").slice(0, 4000); d.editado = Date.now(); }, "chatEditar", a).then(function(r){ try { if (window.__nvMovReleer) window.__nvMovReleer(String(a[0]), String(a[1] || "")); } catch(e){} return r; }); };
  L.chatReaccionar = function(a){
    var emo = a[1], por = a[2];
    return cambiar(a[0], function(d){ var re = d.reac || {}; var X = re[emo] || []; re[emo] = X.indexOf(por) >= 0 ? X.filter(function(p){ return p !== por; }) : X.concat([por]); if (!re[emo].length) delete re[emo]; d.reac = re; }, "chatReaccionar", a);
  };
  L.chatFijar = function(a){
    var on = a[1], por = a[2];
    return cambiar(a[0], function(d){ var re = d.reac || {}; if (on) re.__pin = [String(por || ""), Date.now()]; else delete re.__pin; d.reac = re; }, "chatFijar", a);
  };
  L.chatVisto = function(a){
    var por = a[0], canal = a[1];
    return tok().then(vistos).then(function(v){
      v = v || {}; v[por] = v[por] || {}; v[por][canal] = Date.now(); VISTO = v;
      return SB().from("registros").upsert({ tabla: "chatvisto", id: "v", data: v, borrado: false, actualizado: new Date().toISOString(), por: String(por || "") }, { onConflict: "tabla,id" })
        .then(function(){ copia("chatVisto", a); return v; });
    });
  };

  /* ---------- lo que escriba Google en el chat (avisos automáticos, la app vieja) entra solo ---------- */
  var ULTG = 0, OCUP = false;
  async function desdeGoogle(){
    if (OCUP || document.hidden) return; OCUP = true;
    try {
      await tok();
      var r = await g("chatLeer", [ULTG]); var M = (r && r.m) || []; if (!M.length) return;
      var ids = M.map(function(x){ return String(x.id); });
      var q = await SB().from("registros").select("id,data").eq("tabla", "chat").in("id", ids);
      var cur = {}; (q.data || []).forEach(function(x){ cur[x.id] = x.data || {}; });
      for (var i = 0; i < M.length; i++){
        var x = M[i], c = cur[String(x.id)];
        if (!c || (Number(x.cambiado) || 0) > (Number(c.cambiado) || 0)) await subir({ id: String(x.id), canal: x.canal, texto: x.texto, por: x.por, creado: Number(x.creado) || 0, cambiado: Number(x.cambiado) || Date.now(), borrado: !!x.borrado, reac: x.reac || {}, adj: x.adj || [] });
        ULTG = Math.max(ULTG, Number(x.cambiado) || 0);
      }
    } catch(e){ console.warn("sync chat:", e && e.message); }
    finally { OCUP = false; }
  }
  /* chat: Google es solo copia de respaldo (no se lee de vuelta) */
})();

/* ---------- más lecturas de Google que se muestran al instante (lo último guardado) y se actualizan atrás ---------- */
(function(){
  var L = window.__nvLocal; if (!L || L.tareasLeer) return;
  ["tareasLeer","mayCatalogo","historialLeer","widgetClave","tnWeb"].forEach(function(n){
    L[n] = function(a, otraVez){
      var k = "nv-swr-" + n + "-" + JSON.stringify(a || []).slice(0, 80), c = null;
      try { c = JSON.parse(localStorage.getItem(k) || "null"); } catch(e){}
      var fresco = window.__nvGRun(n, a).then(function(r){ try { localStorage.setItem(k, JSON.stringify({ r: r, t: Date.now() })); } catch(e){} return r; });
      if (c && c.r != null){ fresco.then(function(r){ if (otraVez && JSON.stringify(r) !== JSON.stringify(c.r)) { try { otraVez(r); } catch(e){} } }, function(){}); return Promise.resolve(c.r); }
      return fresco;
    };
  });
})();


/* ================= aviso de versión nueva: un toque y queda actualizada (sirve también en la app instalada) ================= */
(function(){
  if (window.__nvActualiza) return; window.__nvActualiza = 1;
  var cs = [].slice.call(document.scripts).find(function(x){ return /shim\.js\?v=\d+/.test(x.src); });
  var cur = cs ? Number(/v=(\d+)/.exec(cs.src)[1]) : 0; if (!cur) return;
  var mostrado = false;
  function mirar(){
    if (mostrado || document.hidden) return;
    fetch("version.txt?x=" + Date.now(), { cache: "no-store" }).then(function(r){ return r.ok ? r.text() : ""; }).then(function(t){
      var v = Number(String(t).trim()); if (!v || v <= cur) return; mostrado = true;
      var b = document.createElement("div");
      b.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top, 0px) + 12px);z-index:99999;background:#4A3F37;color:#fff;border-radius:999px;padding:8px 8px 8px 18px;display:flex;align-items:center;gap:12px;box-shadow:0 10px 30px rgba(0,0,0,.2);font-family:inherit;font-size:14px;max-width:calc(100vw - 24px);white-space:nowrap";
      var tx = document.createElement("span"); tx.textContent = "Hay una actualización";
      var bt = document.createElement("button"); bt.textContent = "Actualizar"; bt.style.cssText = "border:0;border-radius:999px;background:#E6E1DB;color:#4A3F37;padding:8px 14px;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer";
      bt.onclick = function(){ bt.textContent = "Actualizando…"; location.replace(location.pathname + "?r=" + Date.now() + location.hash); };
      b.appendChild(tx); b.appendChild(bt); document.body.appendChild(b);
    }).catch(function(){});
  }
  setTimeout(mirar, 5000); setInterval(mirar, 2 * 60000);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) mirar(); });
  window.addEventListener("focus", mirar);
})();


/* ================= celu: el chat se ve completo y los menús se cierran (botón × y gesto de volver) ================= */
(function(){
  if (window.__nvMovilFix) return; window.__nvMovilFix = 1;
  var st = document.createElement("style");
  st.textContent = "@media (max-width:760px){html:not(#a):not(#b) body .chw .chrp{display:none!important} html:not(#a):not(#b) body .chw.vl .chc{max-height:none!important;height:auto!important;flex:1 1 auto!important;overflow:auto!important}}" +
    "html:not(#a):not(#b) body .chmsg .chh{display:flex!important;align-items:center!important;gap:6px!important;flex-wrap:nowrap!important}html:not(#a):not(#b) body .chmsg .chh .chav{position:static!important;flex:0 0 18px!important;width:18px!important;height:18px!important;margin:0!important;transform:none!important}html:not(#a):not(#b) body .chmsg .chh>b{width:auto!important;flex:0 0 auto!important;white-space:nowrap!important;overflow:visible!important}" +
    ".nvsh-x{position:sticky;top:0;float:right;margin:-6px -4px 0 8px;z-index:5;width:36px;height:36px;border-radius:50%;border:0;background:#ECE6DF;color:#6B5B50;font-size:20px;line-height:36px;cursor:pointer;box-shadow:inset 2px 2px 5px rgba(120,100,85,.16),inset -2px -2px 5px rgba(255,255,255,.8)}";
  document.head.appendChild(st);
  var abierto = false;
  function scrim(){ var h = document.getElementById("sheetHost"); return h && h.querySelector(".scrim"); }
  function cerrar(){ var s = scrim(); if (s) s.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
  function revisar(){
    var s = scrim();
    if (s){
      var sh = s.querySelector(".sheet");
      if (sh && !sh.querySelector(".nvsh-x")){ var b = document.createElement("button"); b.type = "button"; b.className = "nvsh-x"; b.textContent = "×"; b.title = "Cerrar"; b.onclick = function(e){ e.preventDefault(); e.stopPropagation(); cerrar(); }; sh.insertBefore(b, sh.firstChild); }
      if (!abierto){ abierto = true; try { history.pushState({ nvSheet: 1 }, ""); } catch(e){} }
    } else if (abierto){
      abierto = false; try { if (history.state && history.state.nvSheet) history.replaceState(null, ""); } catch(e){}
    }
  }
  window.addEventListener("popstate", function(){ if (abierto && scrim()){ abierto = false; cerrar(); } });
  function vigilar(){ var h = document.getElementById("sheetHost"); if (!h) return setTimeout(vigilar, 1000); new MutationObserver(revisar).observe(h, { childList: true, subtree: true }); }
  vigilar();
})();


/* ================= venta nueva de la web: suena la caja registradora y aparece un festejo (con la app abierta) ================= */
(function(){
  if (window.__nvCaja) return; window.__nvCaja = 1;
  var ctx = null;
  function audio(){ try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); } catch(e){} return ctx; }
  ["pointerdown", "keydown", "touchstart"].forEach(function(ev){ document.addEventListener(ev, function(){ audio(); }, { once: true, passive: true }); });
  function campana(c, t, f, dur, vol){ var o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.05); }
  function cajon(c, t){ var n = Math.floor(c.sampleRate * 0.12), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); f.type = "bandpass"; f.frequency.value = 2500; g.gain.value = 0.5; s.buffer = b; s.connect(f); f.connect(g); g.connect(c.destination); s.start(t); }
  function chaChing(){ var c = audio(); if (!c) return; var t = c.currentTime + 0.05; cajon(c, t); campana(c, t + 0.12, 1568, 0.9, 0.35); campana(c, t + 0.12, 3136, 0.6, 0.12); campana(c, t + 0.24, 2093, 1.2, 0.35); campana(c, t + 0.24, 4186, 0.8, 0.1); }
  function plata(n){ n = Math.round(Number(n) || 0); return n ? "$ " + n.toLocaleString("es-AR") : ""; }
  function festejo(d){
    var b = document.createElement("div");
    b.style.cssText = "position:fixed;left:50%;top:calc(env(safe-area-inset-top, 0px) + 70px);transform:translate(-50%,-20px);opacity:0;transition:all .35s ease;z-index:99998;background:#F6F2ED;color:#4A3F37;border:1px solid #E2DAD1;border-radius:22px;padding:14px 20px;box-shadow:0 18px 40px rgba(74,63,55,.2);font-family:inherit;text-align:center;max-width:calc(100vw - 32px)";
    b.innerHTML = '<div style="font-size:28px">💰</div><div style="font-weight:600;font-size:16px">¡Venta nueva en la web!</div><div style="font-size:13px;color:#8C7D71;margin-top:2px"></div>';
    b.lastChild.textContent = [d.num, plata(d.facturar || d.cobrado), String(d.cliente || "").split("\n")[0]].filter(Boolean).join(" · ");
    b.onclick = function(){ b.remove(); };
    document.body.appendChild(b); requestAnimationFrame(function(){ b.style.opacity = "1"; b.style.transform = "translate(-50%,0)"; });
    setTimeout(function(){ b.style.opacity = "0"; setTimeout(function(){ b.remove(); }, 400); }, 7000);
  }
  var vistos = {};
  window.__nvProbarCaja = function(){ chaChing(); festejo({ num: "WEB #prueba", facturar: 150000, cliente: "Prueba" }); };
  function iniciar(){
    if (!window.__sb) return setTimeout(iniciar, 2000);
    try {
      window.__sb.channel("nervo-ventas-web").on("postgres_changes", { event: "INSERT", schema: "public", table: "registros", filter: "tabla=eq.base_min" }, function(p){
        var r = p.new || {}, d = r.data || {}; if (r.por !== "web" && d.por !== "web") return; if (vistos[r.id]) return; vistos[r.id] = 1;
        chaChing(); festejo(d);
      }).subscribe();
    } catch(e){}
  }
  setTimeout(iniciar, 3000);
})();

/* Teclado del celu: que la pantalla no salte al escribir. Sin zoom al tocar un casillero, se esconde la barra de abajo mientras escribís y el chat queda fijo como en WhatsApp. */
(function(){
  if (window.__nvKb) return; window.__nvKb = 1;
  /* sin zoom automático del iPhone: la pantalla queda siempre del ancho del celu */
  try { var mv = document.querySelector("meta[name=viewport]"); if (!mv){ mv = document.createElement("meta"); mv.name = "viewport"; document.head.appendChild(mv); } mv.setAttribute("content", "width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover"); } catch(e){}
  var st = document.createElement("style");
  st.textContent = "@media (max-width:760px){input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]),textarea,select{font-size:16px!important}}" +
    "html.nv-kb nav.tabs,html.nv-kb #nvupd{display:none!important}" +
    "html.nv-kb .chw.nvkb-fix{position:fixed!important;left:0!important;right:0!important;top:var(--vvt,0px)!important;height:var(--vvh,100vh)!important;max-height:none!important;z-index:5000;margin:0!important;border-radius:0!important;background:#FBF8F5}" +
    "html.nv-kb body{overscroll-behavior:none}" +
    "@media (max-width:760px){html,body{overflow-x:clip;max-width:100vw}}";
  document.head.appendChild(st);
  var vv = window.visualViewport; if (!vv) return;
  function escribiendo(){ var a = document.activeElement; return !!a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable); }
  function alFondo(chw){ [].forEach.call(chw.querySelectorAll("*"), function(x){ var o = getComputedStyle(x).overflowY; if ((o === "auto" || o === "scroll") && x.scrollHeight > x.clientHeight + 4 && !x.contains(document.activeElement)) x.scrollTop = x.scrollHeight; }); }
  var abierto = false, BASE = 0;
  function upd(){
    if (!escribiendo()) BASE = Math.max(window.innerHeight, vv.height);
    var kb = escribiendo() && innerWidth <= 760 && ((("ontouchstart" in window) || navigator.maxTouchPoints > 0) || vv.height < (BASE || window.innerHeight) - 100);
    var R = document.documentElement;
    R.classList.toggle("nv-kb", kb);
    [].forEach.call(document.querySelectorAll("nav.tabs, .fab, #nvupd"), function(n){ if (kb) n.style.setProperty("display", "none", "important"); else n.style.removeProperty("display"); });
    R.style.setProperty("--vvh", Math.round(vv.height) + "px");
    R.style.setProperty("--vvt", Math.round(vv.offsetTop) + "px");
    var chw = document.querySelector(".chw");
    if (chw){
      var dentro = kb && chw.contains(document.activeElement);
      chw.classList.toggle("nvkb-fix", dentro);
      if (dentro && !abierto){ abierto = true; setTimeout(function(){ alFondo(chw); }, 30); window.scrollTo(0, 0); }
      if (!dentro) abierto = false;
    }
  }
  vv.addEventListener("resize", upd); vv.addEventListener("scroll", upd);
  document.addEventListener("focusin", function(){ setTimeout(upd, 60); setTimeout(upd, 400); });
  document.addEventListener("focusout", function(){ setTimeout(upd, 120); });
})();

/* Chat en el celu como Slack/WhatsApp: pantalla fija, solo se desplazan los mensajes, el casillero queda abajo pegado al teclado. */
(function(){
  if (window.__nvChatFijo) return; window.__nvChatFijo = 2;
  var P = "html.nv-chat:not(#nv1):not(#nv2) ";
  var st = document.createElement("style");
  st.textContent = "@media (max-width:760px){" +
    "html.nv-chat:not(#nv1):not(#nv2),html.nv-chat:not(#nv1):not(#nv2) body{overflow:hidden!important;overscroll-behavior:none!important;height:100%!important;width:100%!important}" +
    "html.nv-chat:not(#nv1):not(#nv2) body{position:fixed!important;left:0;right:0;top:0;bottom:0}" +
    P + ".chw{position:fixed!important;left:0!important;right:0!important;top:var(--chtop,64px)!important;bottom:var(--chbot,70px)!important;height:auto!important;max-height:none!important;width:auto!important;margin:0!important;border-radius:0!important;overflow:hidden!important;z-index:40;box-shadow:none!important}" +
    P + ".chw,html.nv-chat:not(#nv1):not(#nv2) .chw *{overflow-x:hidden;overscroll-behavior:contain}" +
    "html.nv-chat:not(#nv1):not(#nv2).nv-kb .chw{bottom:auto!important;top:var(--vvt,0px)!important;height:var(--vvh,100vh)!important;z-index:5000!important}" +
    P + ".chw.vl .chmain{display:none!important}" +
    P + ".chw.vl{display:block!important}" +
    P + ".chw.vl .chc{height:100%!important;max-height:none!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;border-radius:0!important}" +
    P + ".chw.vl .chc > *{flex-shrink:0!important;max-height:none!important}" +
    P + ".chw.vc .chmain{display:flex!important;flex-direction:column!important;height:100%!important;min-height:0!important}" +
    P + ".chw .chtt{flex:none!important}" +
    P + ".chw .chlist{flex:1 1 auto!important;min-height:0!important;height:auto!important;max-height:none!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;touch-action:pan-y}" +
    P + ".chw .nvmov-res{flex:none!important;display:flex!important;align-items:center;justify-content:space-between;gap:8px;padding:7px 12px!important;margin:6px 10px 0!important;border-radius:14px!important}" +
    P + ".chw .nvmov-res .nvmov-rt small," + P + ".chw .nvmov-chk{display:none!important}" +
    P + ".chw .nvmov-res .nvmov-rt b{font-size:13px!important}" +
    P + ".chw .nvmov-rk{margin:0!important;flex-wrap:nowrap!important;gap:4px!important}" +
    P + ".chw .nvmov-kp{padding:3px 8px!important}" +
    P + ".chw .nvmov-ayuda{display:none!important}" +
    P + ".chw .chf .nvtb{display:none!important}" +
    P + ".chw .chf{flex:none!important;flex-wrap:nowrap!important;align-items:flex-end!important;gap:6px!important;padding:8px 10px 10px!important;margin:0!important}" +
    P + ".chw .chf textarea{flex:1 1 auto!important;width:auto!important;min-width:0!important;min-height:40px!important;height:40px;max-height:120px!important;padding:9px 14px!important;line-height:1.35!important;resize:none!important;overflow-y:auto!important}" +
    P + ".chw .chf > button{flex:none!important;width:38px!important;height:38px!important;min-width:38px!important;margin:0!important}" +
    P + ".chw .chf > button.chsend{width:42px!important;height:42px!important}" +
    "}";
  document.head.appendChild(st);
  function lista(){ return document.querySelector("html.nv-chat .chw .chlist"); }
  function alFondo(){ var L = lista(); if (L) L.scrollTop = L.scrollHeight; }
  var CLAVE = "";
  function medir(){
    var R = document.documentElement, chw = document.querySelector("main#list .chw");
    var on = !!chw && innerWidth <= 760 && chw.getClientRects().length > 0;
    if (on && !R.classList.contains("nv-chat")){
      window.scrollTo(0, 0);
      var top = 0, hd = document.elementFromPoint(innerWidth / 2, 8);
      while (hd && hd !== document.body){ var cs = getComputedStyle(hd); if (cs.position === "fixed" || cs.position === "sticky"){ top = Math.max(top, hd.getBoundingClientRect().bottom); break; } hd = hd.parentElement; }
      if (!top) top = Math.max(0, chw.getBoundingClientRect().top);
      var nav = document.querySelector("nav.tabs"), bot = nav ? Math.max(0, innerHeight - nav.getBoundingClientRect().top) : 0;
      R.style.setProperty("--chtop", Math.round(top) + "px"); R.style.setProperty("--chbot", Math.round(bot) + "px");
      CLAVE = "";
    }
    R.classList.toggle("nv-chat", on);
    if (on){
      var t = chw.querySelector(".chtt b"), k = (t ? t.textContent : "") + "|" + chw.className;
      if (k !== CLAVE){ CLAVE = k; setTimeout(alFondo, 60); setTimeout(alFondo, 400); }
    }
  }
  var LW = innerWidth; setInterval(medir, 400); window.addEventListener("resize", function(){ if (innerWidth === LW) return; LW = innerWidth; document.documentElement.classList.remove("nv-chat"); medir(); });
  // el casillero crece al escribir (hasta 5 renglones) y vuelve a 1 al mandar
  function crecer(ta){ if (!document.documentElement.classList.contains("nv-chat")) return; ta.style.height = "40px"; ta.style.height = Math.min(120, ta.scrollHeight + 2) + "px"; }
  document.addEventListener("input", function(e){ var ta = e.target; if (ta && ta.tagName === "TEXTAREA" && ta.closest && ta.closest(".chw .chf")) crecer(ta); }, true);
  document.addEventListener("submit", function(e){ var f = e.target; if (f && f.classList && f.classList.contains("chf")) setTimeout(function(){ var ta = f.querySelector("textarea"); if (ta) crecer(ta); alFondo(); }, 120); }, true);
  document.addEventListener("focusin", function(e){ if (e.target && e.target.closest && e.target.closest(".chw .chf")) setTimeout(alFondo, 350); });
})();

/* ---------- Chat a pantalla completa en el celu (como WhatsApp / Slack): dentro de un canal solo se ve el chat ---------- */
(function(){
  if (window.__nvChatFull) return; window.__nvChatFull = 1;
  var Q = "html.nv-chat:not(#nv1):not(#nv2) .chw.vc";
  var st = document.createElement("style");
  st.textContent = "@media (max-width:760px){" +
    Q + "{top:0!important;bottom:0!important;z-index:4000!important;background:#FBF8F5!important}" +
    "html.nv-chat:not(#nv1):not(#nv2).nv-kb .chw.vc{top:var(--vvt,0px)!important;height:var(--vvh,100vh)!important;bottom:auto!important;z-index:6000!important}" +
    Q + " .chmain{background:#FBF8F5!important;border:0!important;border-radius:0!important;box-shadow:none!important}" +
    Q + " .chtt{display:flex!important;align-items:center!important;gap:12px!important;padding:calc(env(safe-area-inset-top,0px) + 12px) 12px 12px 6px!important;background:#fff!important;border-bottom:1px solid #EFE7DF!important;margin:0!important;border-radius:0!important;min-height:64px}" +
    Q + " .chtt .chback{width:40px!important;height:40px!important;min-width:40px!important;border:0!important;background:transparent!important;box-shadow:none!important;font-size:34px!important;line-height:1!important;color:#3B2418!important;padding:0 0 4px!important;display:flex!important;align-items:center;justify-content:center}" +
    Q + " .chtt .chi{width:12px!important;height:12px!important;min-width:12px!important;border-radius:50%!important;margin:0 -4px 0 0!important;display:block!important}" +
    Q + " .chtt b{font-size:20px!important;font-weight:600!important;color:#3B2418!important;flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    Q + " .chtt .nvacts{gap:2px!important;flex:none}" +
    Q + " .chtt .nvacts .nvib{border:0!important;background:transparent!important;box-shadow:none!important;padding:6px!important;font-size:16px!important}" +
    Q + " .chtt .nvacts .nvtkb{display:none!important}" +
    Q + " .chtt .nvacts > :not(button){display:none!important}" +
    Q + " .chtt .nvacts .nvib::before," + Q + " .chtt .nvacts .nvib::after{display:none!important}" +
    Q + " .chlist{padding:8px 0 12px!important;background:#FBF8F5!important}" +
    Q + " .chmsg{position:relative!important;background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important;max-width:none!important;width:auto!important;margin:0!important;padding:8px 16px 8px 70px!important;align-self:stretch!important}" +
    Q + " .chmsg .chh{background:transparent!important;display:flex!important;align-items:baseline!important;gap:8px!important;padding:0!important;margin:0 0 2px!important}" +
    Q + " .chmsg .chh .chav{position:absolute!important;left:14px!important;top:8px!important;width:44px!important;height:44px!important;border-radius:50%!important;font-size:17px!important;display:flex!important;align-items:center;justify-content:center;color:#fff!important}" +
    Q + " .chmsg .chh b{font-size:17px!important;font-weight:700!important}" +
    Q + " .chmsg .chh > span:not(.chav){font-size:13px!important;color:#A39385!important}" +
    Q + " .chmsg .chh button{display:none!important;border:0!important;background:transparent!important;box-shadow:none!important;font-size:12px!important;padding:2px 6px!important;color:#8C7D71!important}" +
    Q + " .chmsg:hover .chh button," + Q + " .chmsg:focus-within .chh button{display:inline-block!important}" +
    Q + " .chmsg .chh button::before," + Q + " .chmsg .chh button::after{display:none!important}" +
    Q + " .chmsg .chh button:first-of-type{margin-left:auto!important}" +
    Q + " .chmsg .chx{font-size:17px!important;line-height:1.45!important;color:#2E2119!important}" +
    Q + " .chd{align-self:center!important}" +
    Q + " .nvmov-res{margin:8px 12px 0!important}" +
    Q + " .chf{background:#fff!important;border-top:1px solid #EFE7DF!important;padding:10px 10px calc(env(safe-area-inset-bottom,0px) + 10px)!important}" +
    Q + " .chf textarea{border:1.5px solid #E6DCD2!important;background:#fff!important;border-radius:22px!important;font-size:16px!important;height:44px;min-height:44px!important}" +
    Q + " .chf > button.chsend{width:48px!important;height:48px!important;min-width:48px!important;border-radius:50%!important}" +
    "}";
  document.head.appendChild(st);
  var OC = ["nav.tabs", ".fab", "#nvupd"], ANT = false;
  function tapar(){
    var on = innerWidth <= 760 && document.documentElement.classList.contains("nv-chat") && !!document.querySelector(".chw.vc");
    if (on === ANT) return; ANT = on;
    OC.forEach(function(q){ [].forEach.call(document.querySelectorAll(q), function(e){ if (on) e.style.setProperty("visibility", "hidden", "important"); else e.style.removeProperty("visibility"); }); });
  }
  setInterval(tapar, 250);
})();

/* ---------- Chat: letra más chica en el celu + las ventas web aparecen como "Tienda Nube" con su logo ---------- */
(function(){
  if (window.__nvTnWeb) return; window.__nvTnWeb = 1;
  var Q = "html.nv-chat:not(#nv1):not(#nv2) .chw.vc";
  var LOGO = "img/tiendanube.svg";
  var st = document.createElement("style");
  st.textContent = "@media (max-width:760px){" +
    Q + " .chtt{min-height:54px!important;padding-top:calc(env(safe-area-inset-top,0px) + 8px)!important;padding-bottom:8px!important}" +
    Q + " .chtt b{font-size:17px!important}" +
    Q + " .chtt .chback{font-size:28px!important}" +
    Q + " .chmsg{padding:6px 14px 6px 56px!important}" +
    Q + " .chmsg .chh .chav{left:12px!important;top:7px!important;width:34px!important;height:34px!important;font-size:14px!important}" +
    Q + " .chmsg .chh b{font-size:14.5px!important}" +
    Q + " .chmsg .chh > span:not(.chav){font-size:11.5px!important}" +
    Q + " .chmsg .chx{font-size:15px!important;line-height:1.4!important}" +
    Q + " .nvmovchip{font-size:11.5px!important}" +
    "}" +
    ".chmsg .chh .chav.nvtn,#nvmc .nvtn-av{background:#fff url(" + LOGO + ") center/100% no-repeat!important;color:transparent!important;border-radius:50%!important}" +
    ".chmsg .chh b.nvtn{color:#2E5C9E!important}";
  document.head.appendChild(st);
  function marcar(){
    [].forEach.call(document.querySelectorAll(".chmsg .chh b"), function(b){
      if (b.dataset.nvtn) return;
      if (b.textContent.trim().toLowerCase() !== "web") return;
      b.dataset.nvtn = "1"; b.textContent = "Tienda Nube"; b.classList.add("nvtn");
      var av = b.parentNode.querySelector(".chav"); if (av) av.classList.add("nvtn");
    });
    [].forEach.call(document.querySelectorAll("#nvmc .m .w span"), function(s){
      if (s.textContent.trim().toLowerCase() === "web") s.textContent = "🛒 Tienda Nube";
    });
  }
  var t = 0;
  new MutationObserver(function(){ clearTimeout(t); t = setTimeout(marcar, 80); }).observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(marcar, 500);
})();

/* ---------- Chat en el celu: sin audio y casillero para escribir más grande ---------- */
(function(){
  if (window.__nvChatEsc) return; window.__nvChatEsc = 1;
  var P = "html.nv-chat:not(#nv1):not(#nv2) .chw ";
  var st = document.createElement("style");
  st.textContent = "@media (max-width:760px){" +
    P + ".chf .chmic{display:none!important}" +
    P + ".chf .nvemo," + P + ".chf .chatt{width:34px!important;height:34px!important;min-width:34px!important;padding:0!important}" +
    P + ".chf{gap:6px!important;align-items:flex-end!important}" +
    P + ".chf textarea{min-height:50px!important;max-height:170px!important;font-size:16px!important;padding:13px 16px!important;border-radius:24px!important}" +
    P + ".chf textarea::placeholder{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "}";
  document.head.appendChild(st);
  setInterval(function(){ if (innerWidth > 760) return; [].forEach.call(document.querySelectorAll(".chw .chf textarea"), function(t){ if (t.placeholder && t.placeholder !== "Escribí… ( / comandos)") t.placeholder = "Escribí… ( / comandos)"; }); }, 1000);
})();

/* ---------- Chat en el celu: que el nombre no se corte arriba ---------- */
(function(){
  if (window.__nvChatCorte) return; window.__nvChatCorte = 1;
  var Q = "html.nv-chat:not(#nv1):not(#nv2) .chw.vc ";
  var st = document.createElement("style");
  st.textContent = "@media (max-width:760px){" +
    Q + ".chmsg .chh{overflow:visible!important;line-height:1.35!important;align-items:center!important;min-height:20px;padding-top:1px!important}" +
    Q + ".chmsg .chh b{overflow:visible!important;line-height:1.35!important;display:inline-block!important;padding-top:1px}" +
    Q + ".chmsg{overflow:visible!important}" +
    "}";
  document.head.appendChild(st);
})();

/* ---------- Menú lateral achicable en todas las solapas (en Nervo Design 2026 y Movimientos arranca achicado) ---------- */
(function(){
  if (window.__nvNavMini) return; window.__nvNavMini = 1;
  var M = "html.nv-mini:not(#nv1):not(#nv2) body";
  var st = document.createElement("style");
  st.textContent = "@media(min-width:901px){" +
    M + "{padding-left:84px!important}" +
    M + " nav.tabs{width:84px!important;padding-left:8px!important;padding-right:8px!important;overflow-x:hidden!important}" +
    M + " nav.tabs .lb," + M + " nav.tabs .navsec{display:none!important}" +
    M + " nav.tabs .tab{justify-content:center!important;padding-left:0!important;padding-right:0!important;width:100%!important}" +
    M + " nav.tabs .tab .ic{margin:0!important;position:relative}" +
    M + " nav.tabs .tab .n{position:absolute!important;top:-7px;right:-11px;margin:0!important;transform:scale(.85)}" +
    M + " nav.tabs .nvyo{width:100%!important;padding:6px 0!important;justify-content:center!important}" +
    M + " nav.tabs .nvyo > :not(:first-child){display:none!important}" +
    M + " nav.tabs::before{font-size:0!important;color:transparent!important;margin:0 auto 10px!important;width:60px!important;background-position:center top!important;background-size:auto 36px!important;padding-top:42px!important}" +
    ".nvmini-btn{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin:0 0 8px;border:1px solid #E6D9CE;background:#FBF7F3;color:#7A5E50;border-radius:10px;padding:6px 8px;font:inherit;font-size:12.5px;cursor:pointer}" +
    ".nvmini-btn:hover{background:#F3EAE2;color:#3B2418}" +
    M + " .nvmini-btn{padding:6px 0;font-size:15px}" +
    "}" +
    "@media(max-width:900px){.nvmini-btn{display:none!important}}";
  document.head.appendChild(st);
  var R = document.documentElement, AUTO = { "tab-base": 1, "tab-mov": 1, "tab-chat": 1, "tab-pres": 1 };
  function pref(){ try { return localStorage.getItem("nv-nav-mini") === "1"; } catch(e){ return false; } }
  function poner(on){ R.classList.toggle("nv-mini", !!on); var b = document.querySelector(".nvmini-btn"); if (b){ b.textContent = on ? "»" : "« Achicar menú"; b.title = on ? "Agrandar el menú" : "Achicar el menú"; } }
  var ACT = null;
  function boton(){
    var nav = document.querySelector("nav.tabs"); if (!nav || nav.querySelector(".nvmini-btn")) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "nvmini-btn";
    b.onclick = function(){ var on = !R.classList.contains("nv-mini"); poner(on); if (!AUTO[ACT]){ try { localStorage.setItem("nv-nav-mini", on ? "1" : "0"); } catch(e){} } };
    nav.insertBefore(b, nav.firstChild); poner(R.classList.contains("nv-mini"));
  }
  function revisar(){
    boton();
    var sel = document.querySelector('nav.tabs .tab[aria-selected="true"]'), id = sel ? sel.id : "";
    if (id === ACT) return; ACT = id;
    poner(AUTO[id] ? true : pref());
  }
  setInterval(revisar, 300); revisar();
  (window.__nvBaseP = window.__nvBaseP || []).push([1, revisar]);
  /* el menú se achica o agranda en el mismo momento en que se cambia de sección */
  try { new MutationObserver(function(){ revisar(); }).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] }); } catch(e){}
})();

/* ---------- Solapa Chat en la compu: más grande, sin barra de arriba y con fondos distintos ---------- */
(function(){
  if (window.__nvChatDesk) return; window.__nvChatDesk = 1;
  var C = "html.nv-chatd:not(#nv1):not(#nv2) body";
  var st = document.createElement("style");
  st.textContent = "@media(min-width:901px){" +
    C + " header.top{display:none!important}" +
    C + " .wrap{max-width:none!important;padding-left:14px!important;padding-right:14px!important}" +
    C + " main#list{margin-top:10px!important}" +
    C + " main#list .chw{height:calc(100vh - 22px)!important;max-height:none!important;margin-top:0!important;border-radius:16px!important;border:1px solid #E4D6CA!important;overflow:hidden!important}" +
    C + " .chw .chc{background:#EFE5DA!important;border-right:1px solid #E0D0C2!important}" +
    C + " .chw .chmain{background:#FFFDFB!important}" +
    C + " .chw .chtt{background:#FFFFFF!important;border-bottom:1px solid #EADDD2!important}" +
    C + " .chw .chlist{background:#F6EFE7!important}" +
    C + " .chw .chmsg{background:#FFFFFF!important;border:1px solid #EADDD2!important;box-shadow:0 1px 2px rgba(58,36,28,.05)!important}" +
    C + " .chw .chf{background:#FFFFFF!important;border-top:1px solid #EADDD2!important}" +
    C + " .chw .chrp{background:#FBF7F3!important}" +
    "}";
  document.head.appendChild(st);
  setInterval(function(){
    var sel = document.querySelector('nav.tabs .tab[aria-selected="true"]');
    document.documentElement.classList.toggle("nv-chatd", !!sel && sel.id === "tab-chat");
  }, 300);
})();

/* ---------- Chat: lupa más grande y el chat de la solapa Chat marca el tilde igual que el de Movimientos ---------- */
(function(){
  if (window.__nvChatIgual) return; window.__nvChatIgual = 1;
  var st = document.createElement("style");
  st.textContent = ".chw .chtt .nvacts .nvib{font-size:16px!important;min-width:34px;min-height:34px}" +
    ".chw .chtt .nvacts .nvib[title=\"Buscar en el chat\"]{font-size:21px!important;font-weight:700}" +
    ".chmsg:has(.nvmovchip.ok):not(.nvfin){position:relative!important;background:#F2F8EF!important;border-color:#CFE3C8!important}" +
    ".chmsg:has(.nvmovchip.ok):not(.nvfin)::after{content:\"✓\";position:absolute;right:-8px;top:-8px;width:24px;height:24px;border-radius:50%;background:#4E8A45;color:#fff;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,0,.15);z-index:2}" +
    ".chmsg:has(.nvmovchip.ok):not(.nvfin) .chx::before{content:none!important}";
  document.head.appendChild(st);
})();

/* ---------- Con el menú achicado, la pantalla usa todo el ancho (más columnas de la tabla a la vista) ---------- */
(function(){
  if (window.__nvAncho) return; window.__nvAncho = 1;
  var st = document.createElement("style");
  st.textContent = "@media(min-width:901px){html.nv-mini:not(#nv1):not(#nv2) body .wrap{max-width:none!important;padding-left:18px!important;padding-right:18px!important}}";
  document.head.appendChild(st);
})();

/* ---------- Presupuestos: cuadro de carga más ancho y el menú (Nuevo, Historial…) arriba al lado del título ---------- */
(function(){
  if (window.__nvPresAncho) return; window.__nvPresAncho = 1;
  var P = "html.nv-presd:not(#nv1):not(#nv2) body main#list > .pz-top";
  var st = document.createElement("style");
  st.textContent = "@media(min-width:1300px){html.nv-mini:not(#nv1):not(#nv2) body .p3{grid-template-columns:minmax(440px,42%) minmax(0,1fr) 250px!important}" +
    "html.nv-mini:not(#nv1):not(#nv2) body .p3 .p3-card.p3-l{width:auto!important;max-width:none!important}}" +
    "@media(min-width:1000px){" + P + "{flex-wrap:nowrap!important;gap:10px!important;align-items:center!important;min-height:45px;position:relative;z-index:3;pointer-events:none}" +
    P + " > *{pointer-events:auto}" + P + " .seg button{padding:7px 14px!important}" + P + " .p3-new{white-space:nowrap;padding:8px 14px!important}}";
  document.head.appendChild(st);
  setInterval(function(){ var s = document.querySelector('nav.tabs .tab[aria-selected="true"]'); document.documentElement.classList.toggle("nv-presd", !!s && s.id === "tab-pres"); }, 300);
})();

/* ---------- Nervo Design 2026: encabezado en una línea, menú completo (sin "Más") y tarjeta de Movimientos ---------- */
(function(){
  if (window.__nvBaseUx) return; window.__nvBaseUx = 1;
  var B = "html.nv-based:not(#nv1):not(#nv2) body main#list > .bz-top";
  var st = document.createElement("style");
  st.textContent = "@media(min-width:1000px){" + B + "{margin-top:-66px!important;padding-left:250px!important;padding-right:330px!important;position:relative;z-index:21;pointer-events:none;min-height:28px}" +
    B + " > *{pointer-events:auto}" +
    "html.nv-based:not(#nv1):not(#nv2) body main#list .bz-host{margin-top:14px!important}}";
  document.head.appendChild(st);
  /* "Actualizar" de Ventas: trae los datos nuevos sin dejar la pantalla en blanco mientras carga */
  document.addEventListener("click", function(e){
    var b = e.target && e.target.closest && e.target.closest("main#list > .bz-top .btn-link");
    var S = window.__nv && window.__nv.S;
    if (!b || !/Actualizar/.test(b.textContent || "") || !S || !S.bzData) return;
    e.stopPropagation(); e.preventDefault();
    if (S.bzBusy) return;
    var antes = S.bzAt || 0; S.bzAt = 0; b.textContent = "Actualizando…";
    window.dispatchEvent(new Event("focus"));
    /* si no pudo empezar a cargar así (por ej. hay un aviso abierto), se hace como antes */
    if (!S.bzBusy){ S.bzAt = antes; b.textContent = "Actualizar"; try { if (b.onclick) b.onclick.call(b, e); } catch(e2){} return; }
    var n = 0, t = setInterval(function(){ n++; if ((S.bzAt || 0) > antes || n > 60){ clearInterval(t); if (b.isConnected) b.textContent = "Actualizar"; } }, 250);
  }, true);
  var SCSS = "nav.tabs.nv2 .nv2-mas{display:none!important}nav.tabs.nv2 .nv2-mw{display:contents!important}nav.tabs.nv2 .nv2-menu{display:contents!important}nav.tabs.nv2 .nv2-menu > button{display:inline-flex!important;width:auto!important;margin:0!important}" +
    "nav.tabs.nv2{flex-wrap:wrap!important;row-gap:6px}" +
    ".edash{grid-template-columns:repeat(6,minmax(0,1fr))!important}" +
    ".edt.nvmovcard{cursor:pointer}.edt.nvmovcard span{line-height:1.25}";
  function cuenta(){ var n = document.querySelector("#tab-mov .nvmov-n"); return n ? (parseInt(n.textContent, 10) || 0) : 0; }
  function tick(){
    var sel = document.querySelector('nav.tabs .tab[aria-selected="true"]');
    var on = !!sel && sel.id === "tab-base";
    document.documentElement.classList.toggle("nv-based", on);
    if (!on) return;
    var host = document.querySelector(".bz-host"), sr = host && host.shadowRoot; if (!sr) return;
    if (!sr.querySelector("style.nvbase")){ var s = document.createElement("style"); s.className = "nvbase"; s.textContent = SCSS; sr.appendChild(s); }
    var ed = sr.querySelector(".edash"); if (!ed) return;
    var c = ed.querySelector(".nvmovcard");
    if (!c){
      c = document.createElement("button"); c.type = "button"; c.className = "edt nvmovcard"; c.style.setProperty("--c", "#EADFF0");
      c.innerHTML = "<b></b><span>Para revisar en Movimientos</span>"; c.title = "Ir a Movimientos";
      c.onclick = function(){ var t = document.getElementById("tab-mov"); if (t) t.click(); };
      ed.appendChild(c);
    }
    var n = String(cuenta()); if (c.firstChild.textContent !== n) c.firstChild.textContent = n;
  }
  setInterval(tick, 700); tick();
  (window.__nvBaseP = window.__nvBaseP || []).push([10, tick]);
})();

/* ---------- Presupuestos: carga de datos en color chocolate y la boleta más chica (de referencia, sigue editable) ---------- */
(function(){
  if (window.__nvPresChoco) return; window.__nvPresChoco = 1;
  var L = "html:not(#nv1):not(#nv2) body .p3 .p3-card.p3-l";
  var st = document.createElement("style");
  st.textContent = L + " .p3-h4{color:#6B4330!important;font-weight:700!important}" +
    L + " input," + L + " textarea," + L + " select{color:#3B2418!important;font-weight:500}" +
    L + " input::placeholder," + L + " textarea::placeholder{color:#A88A76!important}" +
    L + " label," + L + " .p3-f span," + L + " small{color:#7A5240!important}" +
    L + " .p3-pick b," + L + " .p3-pick strong{color:#3B2418!important}" +
    "@media(min-width:1300px){html.nv-mini:not(#nv1):not(#nv2) body .p3 .p3-docw .p3-doc{zoom:.82}}";
  document.head.appendChild(st);
})();

/* Tienda web sin solapa Revisar */
;(function(){if(window.__nvWebSinRev)return;window.__nvWebSinRev=1;var st=document.createElement('style');st.textContent='.seg.web-sw > button:first-child{display:none !important}';document.head.appendChild(st);function fix(){var s=document.querySelector('.seg.web-sw');if(!s)return;var b=s.children;if(b[0]&&b[0].getAttribute('aria-pressed')==='true'&&b[1])b[1].click();}new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true});fix();})();

/* Movimientos: cabecera en una fila, boton chico, bloques cuadrados neutros */
;(function(){if(window.__nvMovCab)return;window.__nvMovCab=1;
var P='html body section.nvmovp ';var Q='html:not(#nv):not(#nw) body section.nvmovp > section.nvmov-blq';
var css='@media (min-width:900px){html.nv-movd header.top{display:none !important}html.nv-movd .wrap{padding-top:14px}}'
+P+'.nvmov-cab{align-items:center !important;flex-wrap:wrap !important;row-gap:8px !important}'
+P+'.nvmov-cab>div:first-child{display:flex;align-items:baseline;gap:14px;flex:1 1 100% !important;flex-wrap:nowrap !important;min-width:0}'
+P+'.nvmov-cab h1{margin:0 !important;white-space:nowrap;font-size:26px !important}'
+P+'.nvmov-cab>div:first-child p{margin:0 !important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;font-size:12.5px !important}'
+P+'.nvmov-cab .nvfin-btn{font-size:11px !important;padding:3px 9px !important;min-height:0 !important;border-radius:6px !important;line-height:1.4 !important;font-weight:500 !important}'
+P+'.nvfin-w{display:inline-flex;align-items:center;gap:8px}'+P+'.nvfin-w small{font-size:9.5px;color:#9A7D6B;letter-spacing:.02em;white-space:nowrap}'
+P+'.nvmc-sw{margin-left:auto !important}'
+Q+'{border-radius:6px !important;background:var(--nvb-bg,#FFFDFA) !important;box-shadow:inset 4px 0 0 var(--nvb-ac,#6B4330) !important;border:1px solid #E2D3C6 !important}'
+Q+':nth-of-type(2){--nvb-ac:#6F8F78;--nvb-bg:#FBFCFA}'
+'html:not(#nv):not(#nw) body .nvmov-blqh{border-radius:0 !important;background:transparent !important}'
+'html:not(#nv):not(#nw) body .nvmov-blqh b{color:#3B2418 !important}'
+'html:not(#nv):not(#nw) body .nvmov-blqh em{border-radius:3px !important}'
+'html:not(#nv):not(#nw) body .nvmov-blqh em.pen{background:var(--nvb-ac,#6B4330) !important;color:#fff !important}';
var st=document.createElement('style');st.id='nvmovcab';st.textContent=css;document.head.appendChild(st);
function tick(){var on=!!document.querySelector('#tab-mov[aria-selected="true"]');document.documentElement.classList.toggle('nv-movd',on);
var b=document.querySelector('.nvmov-cab .nvfin-btn');if(b&&!b.parentElement.classList.contains('nvfin-w')){var w=document.createElement('span');w.className='nvfin-w';b.parentElement.insertBefore(w,b);w.appendChild(b);var s=document.createElement('small');s.textContent='al terminar de revisar, marcá acá';w.appendChild(s);b.textContent='✓ Todo actualizado';}}
new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected']});tick();})();
/* Nervo 2026: titulo en la fila del buscador + tarjeta Movimientos primero */
;(function(){if(window.__nvBase2)return;window.__nvBase2=1;var st=document.createElement('style');st.textContent='@media (min-width:900px){html.nv-based header.top h2.sec{margin:-35px 0 0 0 !important;width:max-content !important;max-width:40%;line-height:33px !important}html.nv-based:not(#a):not(#b) body main#list > .bz-top{margin-top:-46px !important}}';document.head.appendChild(st);
function primera(){var h=document.querySelector('.bz-host');if(!h||!h.shadowRoot)return;var c=h.shadowRoot.querySelector('.edash .edt.nvmovcard');if(c&&c.parentElement.firstElementChild!==c)c.parentElement.insertBefore(c,c.parentElement.firstElementChild);}
setInterval(primera,700);(window.__nvBaseP = window.__nvBaseP || []).push([45,primera]);})();

/* Todo cuadrado (formato tabla) + sin aro al escribir */
;(function(){if(window.__nvSq)return;window.__nvSq=1;
var KEEP=/av|avatar|dot|circle|thumb|knob|chk|check|radio|toggle|switch|logo|spinner|range|::-webkit-slider|fab|mic|send|nvib|\.e\b/i;
var PILL=/btn|button|chip|seg|tab|pill|em\b|tag|input|select|textarea|search|badge|blq|card|nvmc|filtro|\.f\b|ban/i;
function fix(rule){var st=rule.style;if(!st)return;var v=st.getPropertyValue('border-radius');if(!v)return;var sel=rule.selectorText||'';if(KEEP.test(sel))return;var imp=st.getPropertyPriority('border-radius');
var n=parseFloat(v);if(/%/.test(v))return;if(/ /.test(v.trim())){st.setProperty('border-radius','6px',imp);return;}
if(n>=5&&n<=40){st.setProperty('border-radius','6px',imp);return;}
if(n>40&&PILL.test(sel)){st.setProperty('border-radius','6px',imp);}}
function walk(rules){for(var i=0;i<rules.length;i++){var r=rules[i];try{if(r.cssRules&&r.cssRules.length)walk(r.cssRules);fix(r);}catch(e){}}}
function sheets(root){var out=[].slice.call(root.styleSheets||[]);if(root.adoptedStyleSheets)out=out.concat([].slice.call(root.adoptedStyleSheets));return out;}
function roots(){var rs=[document];document.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)rs.push(e.shadowRoot);});return rs;}
var seen=new WeakMap();
function hojas(r){sheets(r).forEach(function(s){try{var n=s.cssRules.length;if(seen.get(s)===n)return;seen.set(s,n);walk(s.cssRules);}catch(e){}});}
function run(){roots().forEach(hojas);}
(window.__nvBaseP = window.__nvBaseP || []).push([80,hojas]);
var st=document.createElement('style');st.textContent='input:focus,textarea:focus,select:focus{outline:none !important;box-shadow:none !important}.p3-f:focus-within{box-shadow:none !important;border-color:#C9B3A3 !important}html body .p3-in:focus,html body .p3 input:focus,html body .p3 textarea:focus{border-color:transparent !important;background:transparent !important;box-shadow:none !important;outline:none !important}';document.head.appendChild(st);
var t=0;function soon(){if(t)return;t=setTimeout(function(){t=0;run();},400);}
run();new MutationObserver(soon).observe(document.documentElement,{childList:true,subtree:true});setInterval(run,3000);})();

/* Hoy: fecha + clima + boton en una fila; fondo blanco */
;(function(){if(window.__nvHoyFila)return;window.__nvHoyFila=1;
var st=document.createElement('style');st.textContent='html,body{background:#FFFFFF !important}nav.tabs{background:#FFFFFF !important;border-right:1px solid #EEE6DF !important}.hello p.dt{display:flex !important;align-items:center;gap:22px;flex-wrap:wrap}.hello p.dt .pz-wx{margin:0 0 0 8px !important;display:inline-flex !important;align-items:baseline;gap:16px;width:auto !important;padding:0 !important}.hello p.dt .nvl-btn{margin:0 !important}';document.head.appendChild(st);
function tick(){var p=document.querySelector('.hp-hero .hello p.dt'),w=document.querySelector('.hp-hero > .pz-wx');var b=p&&p.querySelector('.nvl-btn');if(p&&w&&b){p.insertBefore(w,b);}}
new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true});tick();})();

/* Links con vista previa */
;(function(){if(window.__nvLnkPrev)return;window.__nvLnkPrev=1;
var st=document.createElement('style');st.textContent='html.nv-lnkd main#list{display:grid !important;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;align-items:start}html.nv-lnkd main#list > .lnk{display:grid !important;grid-template-columns:auto 1fr auto;align-items:center;gap:10px;padding:0 12px 12px !important;margin:0 !important;overflow:hidden;border:1px solid #EADFD6 !important;border-radius:8px !important;background:#fff !important}.lnk-prev{grid-column:1/-1;display:block;margin:0 -12px 2px;aspect-ratio:16/10;background:#F4EFEA;overflow:hidden;border-bottom:1px solid #EADFD6}.lnk-prev img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;transition:transform .3s}.lnk:hover .lnk-prev img{transform:scale(1.03)}.lnk-ic img{width:20px;height:20px;display:block}';document.head.appendChild(st);
function host(u){try{return new URL(u).hostname}catch(e){return ''}}
function shot(u,n){return 'https://s.wordpress.com/mshots/v1/'+encodeURIComponent(u)+'?w=640&h=400'+(n?'&r='+n:'');}
function tick(){var on=!!document.querySelector('#tab-links[aria-selected="true"]');document.documentElement.classList.toggle('nv-lnkd',on);if(!on)return;
document.querySelectorAll('main#list > .lnk').forEach(function(l){var a=l.querySelector('.lnk-b a');if(!a)return;var u=a.href;if(l.dataset.prev===u)return;l.dataset.prev=u;var old=l.querySelector('.lnk-prev');if(old)old.remove();
var p=document.createElement('a');p.className='lnk-prev';p.href=u;p.target='_blank';p.rel='noopener';var im=document.createElement('img');im.loading='lazy';im.alt='';var tries=0;im.onload=function(){if(im.naturalWidth!==640&&tries<6){tries++;setTimeout(function(){im.src=shot(u,Date.now());},5000);}};im.src=shot(u);p.appendChild(im);l.insertBefore(p,l.firstChild);
var ic=l.querySelector('.lnk-ic');var h=host(u);if(ic&&h&&!ic.querySelector('img')){var f=document.createElement('img');f.src='https://www.google.com/s2/favicons?domain='+h+'&sz=64';f.alt='';f.onerror=function(){f.remove()};ic.textContent='';ic.appendChild(f);}});}
new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected']});tick();})();

/* Links: tarjetas del mismo alto */
;(function(){if(window.__nvLnkEq)return;window.__nvLnkEq=1;var st=document.createElement('style');st.textContent='html.nv-lnkd main#list{align-items:stretch !important}html.nv-lnkd main#list > .lnk{align-content:start;height:100%}html.nv-lnkd .lnk-b{min-width:0}html.nv-lnkd .lnk-b a,html.nv-lnkd .lnk-host{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';document.head.appendChild(st);})();

/* Movimientos: aire bajo la cabecera + boton Todo actualizado que late */
;(function(){if(window.__nvFinLate)return;window.__nvFinLate=1;var P='html:not(#a) body section.nvmovp ';var st=document.createElement('style');st.textContent=P+'.nvmov-cab{margin-bottom:16px !important}'+P+'.nvmov-cab .nvfin-btn{background:#2E9B62 !important;color:#fff !important;border:0 !important;font-size:12.5px !important;font-weight:600 !important;padding:6px 14px !important;border-radius:7px !important;cursor:pointer;box-shadow:0 2px 6px rgba(46,155,98,.35);animation:nvlate 2.2s ease-in-out infinite}'+P+'.nvmov-cab .nvfin-btn:hover{animation:none;transform:translateY(-1px);box-shadow:0 4px 10px rgba(46,155,98,.45)}'+P+'.nvmov-cab .nvfin-btn:active{transform:translateY(1px)}@keyframes nvlate{0%,100%{box-shadow:0 2px 6px rgba(46,155,98,.35),0 0 0 0 rgba(46,155,98,.35)}50%{box-shadow:0 2px 6px rgba(46,155,98,.35),0 0 0 7px rgba(46,155,98,0)}}';document.head.appendChild(st);})();


/* Tema Rosa fresco: blanco + marron cafe (sin naranja) + rosa fresco; tarjeta principal del Home queda marron */
;(function(){if(window.__nvTema)return;window.__nvTema=1;
function hx(n){n=Math.round(Math.max(0,Math.min(255,n))).toString(16);return n.length<2?'0'+n:n}
function parse(c){var m;if(c[0]==='#'){var h=c.slice(1);if(h.length===3||h.length===4)h=h.split('').map(function(x){return x+x}).join('');if(h.length!==6&&h.length!==8)return null;return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),h.length===8?parseInt(h.slice(6,8),16)/255:1]}
m=c.match(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,\/]+([\d.]+%?))?\s*\)/);if(!m)return null;var a=m[4]===undefined?1:(/%/.test(m[4])?parseFloat(m[4])/100:parseFloat(m[4]));return [+m[1],+m[2],+m[3],a]}
function toHsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2;if(mx!==mn){var d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);if(mx===r)h=(g-b)/d+(g<b?6:0);else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60}return [h,s,l]}
function toRgb(h,s,l){h/=360;function f(p,q,t){if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p}if(s===0)return [l*255,l*255,l*255];var q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;return [f(p,q,h+1/3)*255,f(p,q,h)*255,f(p,q,h-1/3)*255]}
var cache={};
function map(c){if(cache[c])return cache[c];var v=parse(c),out=c;if(v&&v[3]>0){var H=toHsl(v[0],v[1],v[2]),h=H[0],s=H[1],l=H[2],n=null;
var warm=(h>=10&&h<=48),pink=(h>=325||h<10);
if(s>=0.05&&(warm||pink)){
 if(pink){ if(l>=0.72) n=[334,0.80,Math.max(l,0.91)]; else n=[334,Math.min(Math.max(s,0.35),0.45),l]; }
 else if(s>0.45&&l>0.3&&l<0.66) n=[342,Math.min(s,0.5),l];
 else if(l>=0.80) n=[24,Math.min(s,0.10),l];
 else if(l>=0.35) n=[16,Math.min(s,0.13),l];
 else n=[12,Math.min(s,0.14),l];}
if(n){var rgb=toRgb(n[0],n[1],n[2]);out=v[3]<1?'rgba('+Math.round(rgb[0])+', '+Math.round(rgb[1])+', '+Math.round(rgb[2])+', '+v[3]+')':'#'+hx(rgb[0])+hx(rgb[1])+hx(rgb[2]);}}
cache[c]=out;return out}
var RX=/rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}\b/g, SKIP=/hp-sage|nvh-hero|p3-doc|nvtn|tiendanube|\.tn\b|whatsapp|wa-|ig-|instagram/i;
function fix(rule){var st=rule.style;if(!st)return;var sel=rule.selectorText||'';if(SKIP.test(sel))return;for(var i=0;i<st.length;i++){var p=st[i],v=st.getPropertyValue(p);if(!v||!RX.test(v)){RX.lastIndex=0;continue}RX.lastIndex=0;var nv=v.replace(RX,map);if(nv!==v)st.setProperty(p,nv,st.getPropertyPriority(p));}}
function walk(rs){for(var i=0;i<rs.length;i++){var r=rs[i];try{if(r.cssRules&&r.cssRules.length)walk(r.cssRules);fix(r)}catch(e){}}}
function sheets(root){var o=[].slice.call(root.styleSheets||[]).filter(function(s){return !(s.ownerNode&&s.ownerNode.id==='nvtema-keep')});if(root.adoptedStyleSheets)o=o.concat([].slice.call(root.adoptedStyleSheets));return o}
function roots(){var rs=[document];document.querySelectorAll('*').forEach(function(e){if(e.shadowRoot)rs.push(e.shadowRoot)});return rs}
var seen=new WeakMap();
(window.__nvDeco=window.__nvDeco||[]).push(function(){inlDe([].slice.call(document.querySelectorAll("main#list [style]")));});function inlDe(els){els.forEach(function(e){if(e.closest('.hp-sage,.nvh-hero,.p3-doc'))return;var s=e.getAttribute('style');if(e.__nvT===s)return;var ns=s.replace(RX,map);if(ns!==s)e.setAttribute('style',ns);e.__nvT=ns;});}
function inl(){var q='[style*="rgb"],[style*="#"]';var els=[].slice.call(document.querySelectorAll('main '+q.split(',').join(',main ')+',nav.tabs '+q.split(',').join(',nav.tabs ')));roots().slice(1).forEach(function(r){els=els.concat([].slice.call(r.querySelectorAll(q)))});inlDe(els);}
function hojas(r){sheets(r).forEach(function(s){try{var n=s.cssRules.length;if(seen.get(s)===n)return;seen.set(s,n);walk(s.cssRules)}catch(e){}})}
function run(){roots().forEach(hojas);inl();}
(window.__nvBaseP = window.__nvBaseP || []).push([81,function(r){hojas(r);inlDe([].slice.call(r.querySelectorAll('[style*="rgb"],[style*="#"]')))}]);
var st=document.createElement('style');st.id='nvtema-keep';st.textContent='html:not(#a) body .hp-k.hp-sage,html:not(#a) body .nvh-hero{background:#9B785F !important;background-image:none !important}';document.head.appendChild(st);
var t=0;function soon(){if(t)return;t=setTimeout(function(){t=0;run()},350)}
run();new MutationObserver(soon).observe(document.documentElement,{childList:true,subtree:true});setInterval(run,2500);})();

/* Aire en Home, carritos en grilla, productos en lila, menus en una fila, tarjetas con color, boleta moka */
;(function(){if(window.__nvAire2)return;window.__nvAire2=1;var st=document.createElement('style');st.id='nvtema-keep';st.textContent="html:not(#a) body .hp-top2{margin-bottom:30px !important}html:not(#a) body .nvh{gap:20px !important;margin-top:26px !important}html:not(#a) body .pz-body{gap:24px !important}html:not(#a) body .pz-left{gap:24px !important}html:not(#a) body .hp-card,html:not(#a) body .hp-row{margin-bottom:0 !important}html:not(#a) body .hp-row{gap:20px !important}html:not(#a) body .hello p.dt{gap:10px 26px !important;align-items:baseline !important}html:not(#a) body .hello p.dt .pz-wx{align-items:baseline !important}html:not(#a) body .hello p.dt .nvl-btn{align-self:center !important}html:not(#a) body .nvl-btn{background:#fff !important;border:1px solid #E6E1DE !important;box-shadow:none !important;padding:6px 14px !important;font-size:13px !important;border-radius:6px !important;color:#5E463D !important;line-height:1.3 !important;margin:0 !important;transform:none !important}html:not(#a) body .nvl-btn:hover{background:#FCE4EE !important;border-color:#F3C9DA !important}html:not(#a) body main .hp-card button:not(.kpi),html:not(#a) body main .nvh-pipe button{box-shadow:none !important}html:not(#a) body main .nvh *:not(.nvh-hero):not(.nvh-hero *){box-shadow:none !important}html:not(#a) body main .nvpk-ver{background:#fff !important;border:1px solid #E6E1DE !important;border-radius:6px !important}html:not(#a) body .hello p.dt .nvl-btn{margin-left:8px !important}html.nv-webd:not(#a) body main#list{display:grid !important;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:18px;align-items:start}html.nv-webd:not(#a) body main#list > :not(.web-card){grid-column:1/-1;margin:0 !important}html.nv-webd:not(#a) body .web-top{display:flex !important;align-items:center;gap:14px}html.nv-webd:not(#a) body .web-sw{width:auto !important;flex:0 0 auto !important;display:inline-flex !important}html.nv-webd:not(#a) body .web-sw button{flex:0 0 auto !important;padding:7px 16px !important;min-width:0 !important}html.nv-webd:not(#a) body .web-rf{margin-left:auto !important}html.nv-webd:not(#a) body .web-kpi{padding:12px 16px !important}html.nv-webd:not(#a) body .web-card{margin:0 !important;padding:16px !important;border:1px solid #ECE8E5 !important;box-shadow:none !important;font-size:13.5px}html.nv-webd:not(#a) body .web-h b{font-size:15px}html.nv-webd:not(#a) body .web-cart{padding:10px !important;margin:10px 0 !important}html.nv-webd:not(#a) body .web-ci img{width:44px !important;height:44px !important}html.nv-webd:not(#a) body .web-two{gap:8px !important}html.nv-webd:not(#a) body .web-two .btn{padding:7px 10px !important;font-size:12.5px !important;min-height:0 !important}html.nv-webd:not(#a) body .web-inf,html.nv-webd:not(#a) body .web-ac{font-size:12.5px !important;flex-wrap:wrap;gap:6px 14px !important}html:not(#a) body .stk-tabs{grid-template-columns:none !important;grid-auto-flow:column !important;grid-auto-columns:minmax(0,1fr) !important}html:not(#a) body .stk-tabs > *{min-width:0 !important}html:not(#a) body .vk.nvk-r{background:#FCE4EE !important;border-color:#F6CFDF !important}html:not(#a) body .vk.nvk-r *{color:#8E3C5E !important}html:not(#a) body .vk.nvk-v{background:#E6F2EA !important;border-color:#D2E8DA !important}html:not(#a) body .vk.nvk-v *{color:#3E6A52 !important}html:not(#a) body .vk.nvk-l{background:#F0E8F7 !important;border-color:#E3D6F0 !important}html:not(#a) body .vk.nvk-l *{color:#5B4777 !important}html:not(#a):not(#b) body .p3-doc{background:#fff !important}html:not(#a):not(#b) body .p3-doc .p3-hd{background:#fff !important;border-bottom:2px solid #6B5047 !important}html:not(#a):not(#b) body .p3-doc .p3-lg,html:not(#a):not(#b) body .p3-doc .p3-lg svg,html:not(#a):not(#b) body .p3-doc .p3-lg path{color:#6B5047 !important;fill:#6B5047 !important}html:not(#a):not(#b) body .p3-doc .p3-lg b{color:#3A2A24 !important}html:not(#a):not(#b) body .p3-doc .p3-num,html:not(#a):not(#b) body .p3-doc .p3-num input,html:not(#a):not(#b) body .p3-doc .p3-num span{color:#6B5047 !important}html:not(#a):not(#b) body .p3-doc .p3-box{background:#F6F1ED !important;border-color:#E8DFD8 !important}html:not(#a):not(#b) body .p3-doc .p3-ith{background:#6B5047 !important;color:#fff !important}html:not(#a):not(#b) body .p3-doc .p3-ith *{color:#fff !important}html:not(#a):not(#b) body .p3-doc .p3-band.ink{background:#6B5047 !important;color:#fff !important}html:not(#a):not(#b) body .p3-doc .p3-band.ink *{color:#fff !important}html:not(#a):not(#b) body .p3-doc .p3-band.car{background:#F6F1ED !important;color:#3A2A24 !important;border:1px solid #E8DFD8 !important}html:not(#a):not(#b) body .p3-doc .p3-band.car *{color:#3A2A24 !important}html:not(#a):not(#b) body .p3-doc .p3-pay{background:#F6F1ED !important;border-left:3px solid #6B5047 !important}html:not(#a):not(#b) body .p3-doc .p3-dt,html:not(#a):not(#b) body .p3-doc .p3-ln,html:not(#a):not(#b) body .p3-doc .p3-ln2{border-color:#E8DFD8 !important}";document.head.appendChild(st);
function tick(){var on=!!document.querySelector('#tab-web[aria-selected="true"]');document.documentElement.classList.toggle('nv-webd',on);document.querySelectorAll('.vk:not([data-nvk])').forEach(function(k){var l=(k.querySelector('.vk-l')||k).textContent.toLowerCase();k.setAttribute('data-nvk','1');if(/rojo|atras|vencid|deuda|a pagar|falta|sin costo|pendiente/.test(l))k.classList.add('nvk-r');else if(/margen|ganancia|cobrad|ingres|al d[ií]a/.test(l))k.classList.add('nvk-v');else if(/productos|pedidos|ventas/.test(l))k.classList.add('nvk-l');});}
new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected']});tick();})();
(function(){if(window.__nvProdCol)return;window.__nvProdCol=1;var C='background:#F0E8F7 !important;color:#5B4777 !important;border-color:#E3D6F0 !important';var st=document.createElement('style');st.id='nvtema-keep';st.textContent='html:not(#a) body .nvmov-chip{'+C+'}';document.head.appendChild(st);function chips(){var h=document.querySelector('.bz-host');if(!h||!h.shadowRoot||h.shadowRoot.querySelector('style.nvprod'))return;var s=document.createElement('style');s.className='nvprod';s.id='nvtema-keep';s.textContent='td.full .chip{'+C+'}';h.shadowRoot.appendChild(s);}
setInterval(chips,800);(window.__nvBaseP = window.__nvBaseP || []).push([22,chips]);})();

/* Boleta: encabezado moka */
;(function(){if(window.__nvBolHd)return;window.__nvBolHd=1;var P='html:not(#a):not(#b):not(#c) body .p3-doc .p3-hd';var st=document.createElement('style');st.id='nvtema-keep';st.textContent=P+'{background:#6B5047 !important;border-bottom:0 !important;color:#fff !important}'+P+' *{color:#fff !important}'+P+' small,'+P+' span,'+P+' em,'+P+' .p3-mini{color:rgba(255,255,255,.78) !important}'+P+' svg,'+P+' path{fill:#fff !important;color:#fff !important}'+P+' input{color:#fff !important;background:transparent !important}'+P+' input::-webkit-calendar-picker-indicator{filter:invert(1)}'+P+' input,'+P+' input::placeholder{-webkit-text-fill-color:#fff !important;color:#fff !important;opacity:1 !important}';document.head.appendChild(st);})();

/* Movimientos: fila de Finanzas alineada al inicio y completa */
;(function(){if(window.__nvSubFin)return;window.__nvSubFin=1;var st=document.createElement('style');st.id='nvtema-keep';st.textContent='html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-sub{padding-left:12px !important;padding-right:12px !important;box-sizing:border-box !important;width:var(--nvtbw,100%) !important;max-width:var(--nvtbw,100%) !important;flex-wrap:wrap !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-sub .nvmov-lfin{flex:1 1 auto !important;min-width:0 !important;width:auto !important;flex-wrap:wrap !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-sub > *{margin-left:0 !important}';document.head.appendChild(st);function fit(){document.querySelectorAll('.nvmov-tb').forEach(function(t){t.style.setProperty('--nvtbw',t.clientWidth+'px')})}setInterval(fit,600);window.addEventListener('resize',fit);fit();})();

/* Movimientos: "pasa a" con el color de cada estado */
;(function(){if(window.__nvDestCol)return;window.__nvDestCol=1;var C={'PARA HACER':['#F8DCE4','#8A2F4C','#EFC3D0'],'EN PROCESO':['#F7E6C4','#74501A','#EBD29C'],'PARA EMBALAR':['#D9E6F3','#2F5577','#BDD2E6'],'LISTO PARA ENVIAR':['#DCEBD3','#3F5630','#C2D9B5']};var css='';for(var k in C){var c=C[k];css+='html:not(#a):not(#b) body select.nvmov-dest[data-v="'+k+'"]{background-color:'+c[0]+' !important;color:'+c[1]+' !important;border-color:'+c[2]+' !important;font-weight:600}html:not(#a) body select.nvmov-dest option[value="'+k+'"]{background:'+c[0]+';color:'+c[1]+'}';}var st=document.createElement('style');st.id='nvtema-keep';st.textContent=css;document.head.appendChild(st);function tick(){document.querySelectorAll('select.nvmov-dest').forEach(function(s){if(s.getAttribute('data-v')!==s.value)s.setAttribute('data-v',s.value);if(!s.__nvd){s.__nvd=1;s.addEventListener('change',function(){s.setAttribute('data-v',s.value)})}})}new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true});setInterval(tick,1000);tick();})();

/* Movimientos: nombre completo de los productos */
;(function(){if(window.__nvProdFull)return;window.__nvProdFull=1;var st=document.createElement('style');st.id='nvtema-keep';st.textContent='html:not(#a):not(#b) body .nvmov-pl{max-width:none !important;width:auto !important;align-items:flex-start !important}html:not(#a):not(#b) body .nvmov-chip{white-space:normal !important;overflow:visible !important;text-overflow:clip !important;max-width:none !important;line-height:1.35 !important;height:auto !important;word-break:normal !important}';document.head.appendChild(st);})();

/* Facturacion: se ve completo, tarjetas lisas, botones livianos */
;(function(){if(window.__nvFactVis)return;window.__nvFactVis=1;var st=document.createElement('style');st.id='nvtema-keep';st.textContent="@media (min-width:900px){html.nv-factd header.top{display:none !important}html.nv-factd .wrap{padding-top:14px !important}}html:not(#a):not(#b) body section.nvfp .nvf-cab{align-items:center !important;margin-bottom:18px !important}html:not(#a):not(#b) body section.nvfp .nvf-topes{gap:18px !important}html:not(#a):not(#b) body section.nvfp .nvf-tope{background:var(--nvp-bg) !important;background-image:none !important;border:1px solid var(--nvp-bd) !important;box-shadow:none !important}html:not(#a):not(#b) body section.nvfp .nvf-tope.euge{--nvp-bg:#FDF1F6;--nvp-bd:#F6D5E3}html:not(#a):not(#b) body section.nvfp .nvf-tope:not(.euge){--nvp-bg:#EEF4FA;--nvp-bd:#D6E4F1}html:not(#a):not(#b) body section.nvfp .nvf-ks{grid-template-columns:repeat(2,minmax(0,1fr)) !important;gap:10px !important}html:not(#a):not(#b) body section.nvfp .nvf-ks > div{background:#fff !important;box-shadow:none !important;border:1px solid rgba(0,0,0,.05) !important;padding:10px 12px !important}html:not(#a):not(#b) body section.nvfp .nvf-ks > div *{white-space:normal !important;overflow:visible !important;text-overflow:clip !important;max-width:none !important}html:not(#a):not(#b) body section.nvfp .nvf-bt.pri.mini{background:#fff !important;color:#3F3330 !important;border:1px solid #E6E1DE !important;box-shadow:none !important;font-weight:500 !important}html:not(#a):not(#b) body section.nvfp .nvf-tr:hover .nvf-bt.pri.mini,html:not(#a):not(#b) body section.nvfp .nvf-bt.pri.mini:hover{background:#3F3330 !important;color:#fff !important;border-color:#3F3330 !important}html:not(#a):not(#b) body section.nvfp .nvf-tr:hover{background:#FAF8F7}";document.head.appendChild(st);function tick(){document.documentElement.classList.toggle('nv-factd',!!document.querySelector('#tab-fact[aria-selected="true"]'))}new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected']});tick();})();

/* Movimientos: Finanzas en una sola fila, titulo arriba */
;(function(){if(window.__nvLfin)return;window.__nvLfin=1;var st=document.createElement('style');st.id='nvtema-keep';st.textContent="html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin > em{display:none !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin{flex-wrap:nowrap !important;width:100% !important;flex:1 1 100% !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin > span{flex:1 1 0 !important;min-width:0 !important;width:auto !important;padding:5px 8px !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin > span.w{flex:1.7 1 0 !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin > span:nth-of-type(3){flex:2.3 1 0 !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin input,html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin select{font-size:12px !important;min-width:0 !important;width:100% !important;padding-top:1px !important;padding-bottom:1px !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin > span{font-size:9.5px !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvfin-as{font-size:12px;color:#8A8380;margin-left:10px;align-self:center}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-sub{row-gap:6px !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin > span:nth-of-type(2){flex:0 0 118px !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin > span:nth-of-type(4){flex:.8 1 0 !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin > span:nth-of-type(5){flex:.9 1 0 !important;white-space:nowrap !important;overflow:hidden !important}html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-lfin > span:nth-of-type(6){flex:1 1 0 !important}";document.head.appendChild(st);function tick(){document.querySelectorAll('.nvmov-sub').forEach(function(s){var em=s.querySelector('.nvmov-lfin > em'),lb=s.querySelector('.nvmov-fin');if(!em||!lb)return;var t=em.textContent.trim();var x=s.querySelector('.nvfin-as');if(!x){x=document.createElement('span');x.className='nvfin-as';lb.insertAdjacentElement('afterend',x);}if(x.textContent!=='| '+t)x.textContent='| '+t;});}new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true});tick();})();

/* Movimientos: productos marron, cuadraditos chicos, fecha sin pisarse */
;(function(){if(window.__nvMovFx)return;window.__nvMovFx=1;var st=document.createElement('style');st.id='nvtema-keep';st.textContent="html:not(#a):not(#b):not(#c):not(#d) body section.nvmovp .nvmov-chip{background:#F4EEEA !important;color:#5A3F35 !important;font-weight:500 !important;border:1px solid #E9DFD8 !important}html:not(#a):not(#b):not(#c):not(#d) body section.nvmovp .nvmov-plc::before{width:11px !important;height:11px !important;border-width:1px !important;border-radius:3px !important;flex:0 0 11px !important;border-color:#CFC4BD !important}html:not(#a):not(#b):not(#c):not(#d) body section.nvmovp .nvmov-it input[type=date].nvmov-in{width:100% !important;min-width:112px !important;font-size:12.5px !important;padding-right:2px !important;box-sizing:border-box !important}";document.head.appendChild(st);})();

/* ---------- __nvChatAbajo: el chat siempre abre en lo último y no salta (solo se mueve si vos subís) ---------- */
(function(){
  if (window.__nvChatAbajo) return; window.__nvChatAbajo = 1;
  var EST = new WeakMap();
  function cerca(L){ return L.scrollHeight - L.scrollTop - L.clientHeight < 90; }
  function preparar(L){
    if (EST.has(L)) return EST.get(L);
    var s = { pin: true, user: 0, h: L.clientHeight };
    EST.set(L, s);
    function abajo(){ if (L.querySelector(".flash")){ s.pin = false; return; } if (s.pin && L.clientHeight > 0) L.scrollTop = L.scrollHeight; }
    s.abajo = abajo;
    ["wheel", "touchstart", "touchmove", "keydown", "mousedown"].forEach(function(ev){ L.addEventListener(ev, function(){ s.user = Date.now(); }, { passive: true }); });
    L.addEventListener("scroll", function(){
      if (L.querySelector(".flash")){ s.pin = false; return; }
      if (Date.now() - s.user < 1200) s.pin = cerca(L);
      else if (s.pin && !cerca(L)) requestAnimationFrame(abajo);
    }, { passive: true });
    new MutationObserver(function(){ if (s.pin) requestAnimationFrame(abajo); }).observe(L, { childList: true, subtree: true, characterData: true });
    L.addEventListener("load", function(){ if (s.pin) abajo(); }, true);
    if (window.ResizeObserver){
      new ResizeObserver(function(){
        if (s.h === 0 && L.clientHeight > 0) s.pin = true; /* al volver a entrar al chat */
        s.h = L.clientHeight; if (s.pin) abajo();
      }).observe(L);
    }
    abajo(); setTimeout(abajo, 300); setTimeout(abajo, 1200);
    return s;
  }
  function revisar(){ [].forEach.call(document.querySelectorAll(".chw .chlist"), preparar); }
  /* al cambiar de canal o tocar el chat desde afuera de la lista: vuelve a lo último */
  document.addEventListener("click", function(e){
    var chw = e.target.closest && e.target.closest(".chw"); if (!chw || e.target.closest(".chlist")) return;
    setTimeout(function(){ [].forEach.call(document.querySelectorAll(".chw .chlist"), function(L){ var s = preparar(L); s.pin = true; s.abajo(); setTimeout(s.abajo, 250); }); }, 60);
  }, true);
  var pendRev = 0; new MutationObserver(function(){ if (pendRev) return; pendRev = 1; setTimeout(function(){ pendRev = 0; revisar(); }, 250); }).observe(document.documentElement, { childList: true, subtree: true });
  revisar();
})();

/* ---------- __nvChatFijo: la pantalla del chat no se corre para arriba + editar mensajes + notas de movimientos visibles ---------- */
(function(){
  if (window.__nvChatFijo) return; window.__nvChatFijo = 1;
  var st = document.createElement("style"); st.id = "nvtema-keep";
  st.textContent = ".chedf{margin:6px 0 4px}.chedf .chedta{width:100%;box-sizing:border-box;border:1px solid #E3DAD4;border-radius:6px;padding:8px 10px;font:inherit;font-size:14px;resize:vertical;background:#fff;color:#2B201C;outline:none}.chedf .chedb{display:flex;gap:6px;justify-content:flex-end;margin-top:6px}.chedf button{border:0;border-radius:6px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer}.chedf .chedno{background:#F1ECE8;color:#5A3F35}.chedf .chedok{background:#4A3630;color:#fff}.chmsg .chedt{font-size:11px;color:#A39890;margin-left:6px;font-style:italic}" +
    "html:not(#a):not(#b):not(#c):not(#d) body section.nvmovp .nvmov-sub{position:sticky !important;left:0 !important;background:transparent !important}html:not(#a):not(#b):not(#c):not(#d) body section.nvmovp .nvmov-sub .nvmov-tx{display:-webkit-box !important;-webkit-line-clamp:2 !important;-webkit-box-orient:vertical !important;overflow:hidden !important;white-space:normal !important}";
  document.head.appendChild(st);
  function chatAbierto(){ var L = document.querySelector(".chw .chlist"); if (!(L && L.offsetParent && L.clientHeight > 0)) return false; var w = L.closest(".chw") || L; return w.getBoundingClientRect().height <= window.innerHeight + 4; }
  function escribiendo(){ var a = document.activeElement; return a && /TEXTAREA|INPUT/.test(a.tagName) && window.innerWidth < 800; }
  function fijar(){
    if (!chatAbierto() || escribiendo()) return;
    var se = document.scrollingElement || document.documentElement;
    if (se.scrollTop !== 0) se.scrollTop = 0;
    var m = document.querySelector("main#list"); if (m && m.scrollTop !== 0 && m.scrollHeight > m.clientHeight && getComputedStyle(m).overflowY !== "visible") m.scrollTop = 0;
  }
  window.addEventListener("scroll", function(){ requestAnimationFrame(fijar); }, { passive: true });
  document.addEventListener("scroll", function(e){ if (e.target && e.target.id === "list") requestAnimationFrame(fijar); }, true);
  setInterval(fijar, 700);
})();

;(function(){if(window.__nvChipFila)return;window.__nvChipFila=1;var st=document.createElement("style");st.id="nvtema-keep";st.textContent="html:not(#a):not(#b):not(#c):not(#d) body .chmsg .nvmovchip{position:static !important;float:none !important;display:table !important;margin:6px 0 0 !important;transform:none !important}";document.head.appendChild(st);})();

;(function(){if(window.__nvBarraArriba)return;window.__nvBarraArriba=1;var st=document.createElement("style");st.id="nvtema-keep";st.textContent=".nvtopsb{overflow-x:auto;overflow-y:hidden;height:14px;margin:0 0 4px;scrollbar-width:auto}.nvtopsb>div{height:1px}";document.head.appendChild(st);function armar(){document.querySelectorAll("section.nvmovp .nvmov-tb").forEach(function(t){var b=t.previousElementSibling;if(!b||!b.classList.contains("nvtopsb")){b=document.createElement("div");b.className="nvtopsb";b.title="Deslizá para ver más columnas";b.appendChild(document.createElement("div"));t.parentNode.insertBefore(b,t);var lock=0;b.addEventListener("scroll",function(){if(lock)return;lock=1;t.scrollLeft=b.scrollLeft;requestAnimationFrame(function(){lock=0;});},{passive:true});t.addEventListener("scroll",function(){if(lock)return;lock=1;b.scrollLeft=t.scrollLeft;requestAnimationFrame(function(){lock=0;});},{passive:true});}var w=t.scrollWidth;if(b.firstChild.style.width!==w+"px")b.firstChild.style.width=w+"px";b.style.display=w>t.clientWidth+4?"":"none";if(Math.abs(b.scrollLeft-t.scrollLeft)>1)b.scrollLeft=t.scrollLeft;});}setInterval(armar,800);armar();})();

;(function(){if(window.__nvSubVisible)return;window.__nvSubVisible=1;var st=document.createElement("style");st.id="nvtema-keep";st.textContent="html:not(#a):not(#b):not(#c):not(#d):not(#e) body section.nvmovp .nvmov-sub{position:relative !important;left:0 !important;background:transparent !important;will-change:transform}";document.head.appendChild(st);function mover(t){var x=t.scrollLeft;t.querySelectorAll(".nvmov-sub").forEach(function(s){var v=x?"translateX("+x+"px)":"";if(s.style.transform!==v)s.style.transform=v;});}function armar(){document.querySelectorAll("section.nvmovp .nvmov-tb").forEach(function(t){if(!t.dataset.nvsub){t.dataset.nvsub="1";t.addEventListener("scroll",function(){mover(t);},{passive:true});}mover(t);});}setInterval(armar,500);armar();})();

;(function(){if(window.__nvFilasColor)return;window.__nvFilasColor=1;var st=document.createElement("style");st.id="nvtema-keep";var P="html:not(#a):not(#b):not(#c):not(#d):not(#e) body section.nvmovp ";st.textContent=P+".nvmov-it{border-left:4px solid #9B785F !important;border-bottom:2px solid #D8C8BD !important;margin-bottom:6px !important}"+P+".nvmov-it:nth-of-type(even){border-left-color:#C9A994 !important}"+P+".nvmov-it:nth-of-type(even) .nvmov-tr:not(.nvmov-th){background:#FAF5F1 !important}";document.head.appendChild(st);})();

;(function(){if(window.__nvFilasColor2)return;window.__nvFilasColor2=1;var st=document.createElement("style");st.id="nvtema-keep";var P="html:not(#a):not(#b):not(#c):not(#d):not(#e):not(#f) body section.nvmovp ";st.textContent=P+".nvmov-it{border-left:0 !important;position:relative !important}"+P+".nvmov-it::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:4px;background:#9B785F;z-index:3;pointer-events:none}"+P+".nvmov-it:nth-of-type(even)::before{background:#C9A994}";document.head.appendChild(st);})();

;(function(){if(window.__nvFilaAncho)return;window.__nvFilaAncho=1;var st=document.createElement("style");st.id="nvtema-keep";var P="html:not(#a):not(#b):not(#c):not(#d):not(#e):not(#f) body section.nvmovp .nvmov-tb ";st.textContent=P+".nvmov-it,"+P+".nvmov-tr{width:max-content !important;min-width:100% !important;box-sizing:border-box !important}";document.head.appendChild(st);})();

/* ---------- __nvStockQR: etiquetas QR 5x4 cm por producto + escanear para sumar o restar stock ---------- */
(function(){
  if (window.__nvStockQR) return; window.__nvStockQR = 1;
  var BASE = "https://nervodesign.github.io/tablero-nervo/?stk=";
  function S(){ return window.__nv && window.__nv.S; }
  function e(t, c, x){ var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function partes(p){ var s = String(p || ""); var i = s.indexOf(" — "); if (i < 0) i = s.indexOf(" - "); return i < 0 ? [s, ""] : [s.slice(0, i).trim(), s.slice(i + 3).trim()]; }
  function qrLib(){ return new Promise(function(ok){ if (window.qrcode) return ok(); var s = document.getElementById("nvqrlib"); if (!s){ s = document.createElement("script"); s.id = "nvqrlib"; s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"; document.head.append(s); } var n = 0; (function esp(){ if (window.qrcode || n++ > 60) ok(); else setTimeout(esp, 100); })(); }); }
  function qrSvg(txt){ var q = window.qrcode(0, "M"); q.addData(txt); q.make(); return q.createSvgTag({ cellSize: 2, margin: 0, scalable: true }); }
  var st = e("style"); st.id = "nvtema-keep";
  st.textContent = ".nvqr-cap{position:fixed;inset:0;background:rgba(43,32,28,.35);z-index:9999;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:30px 12px}" +
    ".nvqr{background:#fff;border-radius:8px;max-width:620px;width:100%;padding:20px 20px 16px;box-shadow:0 10px 40px rgba(0,0,0,.18);color:#2B201C;font-size:14px;position:relative}" +
    ".nvqr h3{margin:0 0 4px;font-size:18px;font-weight:600}.nvqr p.s{margin:0 0 12px;color:#8D827C;font-size:13px}.nvqr .x{position:absolute;right:12px;top:10px;border:0;background:none;font-size:18px;cursor:pointer;color:#8D827C}" +
    ".nvqr input[type=search]{width:100%;box-sizing:border-box;border:1px solid #E3DAD4;border-radius:6px;padding:8px 10px;font:inherit;margin-bottom:8px}" +
    ".nvqr .lst{max-height:52vh;overflow:auto;border:1px solid #F0EAE6;border-radius:6px}.nvqr .cat{background:#F7F2EE;padding:6px 10px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#6B5047;display:flex;justify-content:space-between;position:sticky;top:0}" +
    ".nvqr .it{display:flex;align-items:center;gap:8px;padding:6px 10px;border-top:1px solid #F4EFEC}.nvqr .it span{flex:1;min-width:0}.nvqr .it small{color:#8D827C}.nvqr .it input[type=number]{width:52px;border:1px solid #E3DAD4;border-radius:6px;padding:4px;text-align:center;font:inherit}" +
    ".nvqr .acc{display:flex;gap:8px;justify-content:flex-end;margin-top:12px;align-items:center}.nvqr .acc .tot{margin-right:auto;color:#8D827C;font-size:13px}.nvqr button.b{border:0;border-radius:6px;padding:9px 14px;font:inherit;cursor:pointer;background:#F1ECE8;color:#5A3F35}.nvqr button.p{background:#4A3630;color:#fff}" +
    ".nvqr .big{font-size:40px;font-weight:600;margin:6px 0 2px}.nvqr .cant{display:flex;align-items:center;gap:10px;justify-content:center;margin:14px 0}.nvqr .cant button{width:44px;height:44px;border-radius:8px;border:1px solid #E3DAD4;background:#fff;font-size:22px;cursor:pointer}.nvqr .cant input{width:70px;text-align:center;font-size:22px;border:1px solid #E3DAD4;border-radius:8px;padding:6px}" +
    ".nvqr .dos{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nvqr .dos button{border:0;border-radius:8px;padding:16px;font:inherit;font-size:17px;font-weight:600;cursor:pointer}.nvqr .sale{background:#F3E2DC;color:#9A4B36}.nvqr .entra{background:#E3EEDF;color:#3E6B3A}.nvqr .ok{text-align:center;padding:10px;border-radius:8px;background:#F2F8EF;color:#3E6B3A;margin-top:10px}" +
    "#stockTools .nvqr-btn{white-space:nowrap}";
  document.head.append(st);
  function modal(){ var cap = e("div", "nvqr-cap"), p = e("div", "nvqr"); cap.append(p); var x = e("button", "x", "✕"); x.type = "button"; p.append(x);
    function cerrar(){ cap.remove(); } x.onclick = cerrar; cap.onclick = function(ev){ if (ev.target === cap) cerrar(); }; document.body.append(cap); return { p: p, cerrar: cerrar }; }

  /* ---- 1. elegir productos e imprimir ---- */
  function elegir(){
    var s = S(); if (!s || !s.stock) return;
    var m = modal(), p = m.p, cant = {};
    p.append(e("h3", null, "Imprimir etiquetas QR"), e("p", "s", "Etiquetas de 5 × 4 cm con QR, nombre y medida. Poné cuántas copias querés de cada producto (por ejemplo 1 para la pizarra, o una por unidad)."));
    var q = e("input"); q.type = "search"; q.placeholder = "Buscar producto…"; p.append(q);
    var lst = e("div", "lst"); p.append(lst);
    var acc = e("div", "acc"), tot = e("span", "tot"), todos = e("button", "b", "1 de cada uno"), imp = e("button", "b p", "Imprimir"); todos.type = imp.type = "button"; acc.append(tot, todos, imp); p.append(acc);
    function total(){ var n = 0; Object.keys(cant).forEach(function(k){ n += cant[k]; }); tot.textContent = n ? n + (n === 1 ? " etiqueta" : " etiquetas") + " · " + Math.ceil(n / 28) + (Math.ceil(n / 28) === 1 ? " hoja" : " hojas") : "Elegí productos"; imp.disabled = !n; }
    function pintar(){
      lst.replaceChildren(); var f = q.value.trim().toLowerCase(), by = {};
      s.stock.filter(function(x){ return !f || (x.producto + " " + (x.categoria || "")).toLowerCase().indexOf(f) >= 0; }).forEach(function(x){ (by[x.categoria || "Otros"] = by[x.categoria || "Otros"] || []).push(x); });
      Object.keys(by).sort().forEach(function(c){
        var h = e("div", "cat"); var tc = e("button", null, "todos +1"); tc.type = "button"; tc.style.cssText = "border:0;background:none;color:#6B5047;cursor:pointer;font-size:11px"; h.append(e("span", null, c), tc); lst.append(h);
        var ins = [];
        by[c].sort(function(a, b){ return String(a.producto).localeCompare(String(b.producto)); }).forEach(function(x){
          var r = e("div", "it"), pr = partes(x.producto), t = e("span"); t.append(document.createTextNode(pr[0]), pr[1] ? e("small", null, " · " + pr[1]) : "");
          var n = e("input"); n.type = "number"; n.min = 0; n.value = cant[x.id] || 0; n.oninput = function(){ var v = Math.max(0, Math.min(200, parseInt(n.value, 10) || 0)); if (v) cant[x.id] = v; else delete cant[x.id]; total(); };
          ins.push([x, n]); r.append(t, n); lst.append(r);
        });
        tc.onclick = function(){ ins.forEach(function(z){ var v = (cant[z[0].id] || 0) + 1; cant[z[0].id] = v; z[1].value = v; }); total(); };
      });
    }
    q.oninput = pintar; todos.onclick = function(){ s.stock.forEach(function(x){ cant[x.id] = 1; }); pintar(); total(); };
    imp.onclick = function(){ imprimir(s.stock.filter(function(x){ return cant[x.id]; }).map(function(x){ return [x, cant[x.id]]; })); };
    pintar(); total();
  }
  function imprimir(lista){
    var w = window.open("", "_blank"); if (!w){ alert("Permití ventanas emergentes para imprimir las etiquetas."); return; }
    w.document.write("<p style='font-family:sans-serif'>Armando etiquetas…</p>");
    qrLib().then(function(){
      var html = "";
      lista.forEach(function(z){ var x = z[0], pr = partes(x.producto), svg = qrSvg(BASE + encodeURIComponent(x.id));
        for (var i = 0; i < z[1]; i++) html += "<div class='et'><div class='q'>" + svg + "</div><b>" + esc(pr[0]) + "</b>" + (pr[1] ? "<span>" + esc(pr[1]) + "</span>" : "") + "</div>"; });
      w.document.open();
      w.document.write("<!doctype html><html><head><meta charset='utf-8'><title>Etiquetas QR · Nervo</title><style>@page{size:A4;margin:5mm}*{box-sizing:border-box}body{margin:0;font-family:Helvetica,Arial,sans-serif;color:#2B201C}.g{display:grid;grid-template-columns:repeat(4,50mm);grid-auto-rows:40mm;justify-content:center}.et{width:50mm;height:40mm;border:.2mm dashed #CFC4BD;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2mm;text-align:center;overflow:hidden;break-inside:avoid}.q{width:24mm;height:24mm}.q svg{width:100%;height:100%;display:block}b{font-size:8.5pt;font-weight:600;margin-top:1.5mm;line-height:1.15;max-height:2.3em;overflow:hidden}span{font-size:7.5pt;color:#6B5047;line-height:1.15;max-height:2.3em;overflow:hidden}@media screen{body{padding:10mm;background:#F4EFEC}.g{background:#fff;padding:5mm 0}}</style></head><body><div class='g'>" + html + "</div><script>setTimeout(function(){print()},500)<\/script></body></html>");
      w.document.close();
    });
  }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function boton(){ var t = document.getElementById("stockTools"); if (!t || t.querySelector(".nvqr-btn")) return; var b = e("button", "chipbtn nvqr-btn", "🏷 Imprimir QR"); b.type = "button"; b.onclick = elegir; t.append(b); }

  /* ---- 2. al escanear: sumar o restar ---- */
  var PEND = (new URLSearchParams(location.search)).get("stk");
  function escaneo(id){
    var s = S(); var it = (s.stock || []).filter(function(x){ return String(x.id) === String(id); })[0];
    var m = modal(), p = m.p;
    if (!it){ p.append(e("h3", null, "No encontré ese producto"), e("p", "s", "Puede que lo hayan borrado del stock. Revisalo en la solapa Stock.")); return; }
    var pr = partes(it.producto);
    p.append(e("h3", null, pr[0]), e("p", "s", (pr[1] ? pr[1] + " · " : "") + (it.categoria || "")));
    var hoy = e("div", "big", String(Number(it.cantidad) || 0)); p.append(e("small", null, "Hay ahora"), hoy);
    var cw = e("div", "cant"), menos = e("button", null, "−"), mas = e("button", null, "+"), n = e("input"); menos.type = mas.type = "button"; n.type = "number"; n.min = 1; n.value = 1; n.inputMode = "numeric";
    menos.onclick = function(){ n.value = Math.max(1, (parseInt(n.value, 10) || 1) - 1); }; mas.onclick = function(){ n.value = (parseInt(n.value, 10) || 0) + 1; };
    cw.append(menos, n, mas); p.append(cw);
    var dos = e("div", "dos"), sale = e("button", "sale", "Sale"), entra = e("button", "entra", "Entra"); sale.type = entra.type = "button"; dos.append(sale, entra); p.append(dos);
    var msg = e("div"); p.append(msg);
    function mover(signo){
      var c = Math.max(1, parseInt(n.value, 10) || 1), actual = Number(it.cantidad) || 0;
      if (signo < 0 && c > actual){ msg.className = "ok"; msg.style.background = "#F3E2DC"; msg.style.color = "#9A4B36"; msg.textContent = "Hay " + actual + ": no pueden salir " + c + "."; return; }
      var d = signo * c; sale.disabled = entra.disabled = true;
      it.cantidad = Math.max(0, actual + d); it.cambiado = Date.now(); it.por = s.soy; hoy.textContent = it.cantidad; try { window.__nv.render(); } catch(er){}
      google.script.run.withSuccessHandler(function(){
        msg.className = "ok"; msg.style.background = ""; msg.style.color = ""; msg.textContent = (d < 0 ? "Salieron " + c : "Entraron " + c) + " ✓ · Quedan " + it.cantidad + ".";
        sale.disabled = entra.disabled = false; n.value = 1;
      }).withFailureHandler(function(){
        it.cantidad = actual; hoy.textContent = actual; try { window.__nv.render(); } catch(er){}
        msg.className = "ok"; msg.style.background = "#F3E2DC"; msg.style.color = "#9A4B36"; msg.textContent = "No se pudo guardar. Revisá la conexión y probá de nuevo."; sale.disabled = entra.disabled = false;
      }).ajustarStock(it.id, d, s.soy, it.cambiado, "con el QR");
    }
    sale.onclick = function(){ mover(-1); }; entra.onclick = function(){ mover(1); };
  }
  setInterval(function(){
    boton();
    if (PEND){ var s = S(); if (s && s.loaded && s.soy && (s.stock || []).length){ var id = PEND; PEND = null; try { history.replaceState(null, "", location.pathname); } catch(er){} escaneo(id); } }
  }, 600);
})();

;(function(){if(window.__nvFechaCelda)return;window.__nvFechaCelda=1;var st=document.createElement("style");st.id="nvtema-keep";var P="html:not(#a):not(#b):not(#c):not(#d):not(#e):not(#f) body section.nvmovp .nvmov-it ";st.textContent=P+"input[type=date].nvmov-in{width:calc(100% - 12px) !important;min-width:0 !important;max-width:calc(100% - 12px) !important;margin-right:12px !important;padding-right:0 !important;box-sizing:border-box !important}";document.head.appendChild(st);})();

/* ---------- __nvEnvioNube: "Créditos Envío Nube" = ENVÍO NUBE, logística · y la fecha sin el ícono encima de la columna ---------- */
(function(){
  if (window.__nvEnvioNube) return; window.__nvEnvioNube = 1;
  var CAT = "4.1 LOGISTICA - ET. DE TRANSP. PAG. X NERVO";
  function envolver(){
    var L = window.__nvLector; if (!L || !L.leer || !L.leer.__cmd || L.leer.__envN) return;
    var orig = L.leer;
    var nuevo = function(m){
      return Promise.resolve(orig.apply(this, arguments)).then(function(res){
        res = res || {}; var tx = String((m && m.texto) || "");
        if (/env[ií]o\s*nube/i.test(tx)){
          res.contraparte = "ENVÍO NUBE"; res.tipo = "envio"; res.signo = "egreso"; res.cat = CAT;
          var w = tx.match(/web\s*#?\s*(\d{3,})/i); res.concepto = w ? "Web " + w[1] : (res.concepto || null);
          if (!Number(res.monto)){ var mm = tx.match(/\$\s*([\d.]+(?:,\d{1,2})?)/); if (mm) res.monto = Number(mm[1].replace(/\./g, "").replace(",", ".")); }
          if (res.falta) res.falta = res.falta.filter(function(f){ return !/categor|concepto|monto/i.test(f); });
        }
        return res;
      });
    };
    nuevo.__cmd = 1; nuevo.__envN = 1; L.leer = nuevo;
  }
  setInterval(envolver, 700);
  var st = document.createElement("style"); st.id = "nvtema-keep";
  var P = "html:not(#a):not(#b):not(#c):not(#d):not(#e):not(#f):not(#g) body section.nvmovp ";
  st.textContent = P + "input[type=date].nvmov-in::-webkit-calendar-picker-indicator{display:none !important}" + P + "input[type=date].nvmov-in{cursor:pointer}";
  document.head.appendChild(st);
  document.addEventListener("click", function(e){ var i = e.target; if (i && i.matches && i.matches("section.nvmovp input[type=date].nvmov-in") && i.showPicker){ try { i.showPicker(); } catch(er){} } }, true);
})();

/* ---------- __nvChatFijo2: ninguna caja que contiene al chat puede quedar corrida (el chat no se va para arriba) ---------- */
(function(){
  if (window.__nvChatFijo2) return; window.__nvChatFijo2 = 1;
  function chw(){ var L = document.querySelector(".chw .chlist"); var w = L && L.offsetParent && L.clientHeight > 0 ? L.closest(".chw") : null; return w && w.getBoundingClientRect().height <= window.innerHeight + 4 ? w : null; }
  function escribiendoCelu(){ var a = document.activeElement; return a && /TEXTAREA|INPUT/.test(a.tagName) && window.innerWidth < 800; }
  function fijar(){
    var w = chw(); if (!w || escribiendoCelu()) return;
    for (var a = w.parentElement; a; a = a.parentElement){ if (a.scrollTop) a.scrollTop = 0; if (a.scrollLeft) a.scrollLeft = 0; }
    var se = document.scrollingElement || document.documentElement; if (se.scrollTop) se.scrollTop = 0;
    if (w.scrollTop) w.scrollTop = 0;
  }
  document.addEventListener("scroll", function(e){ var w = chw(); if (!w) return; var t = e.target; if (t === document || (t && t.contains && t !== w.querySelector(".chlist") && (t.contains(w) || t === w))) requestAnimationFrame(fijar); }, true);
  document.addEventListener("focusin", function(){ setTimeout(fijar, 30); setTimeout(fijar, 300); }, true);
  setInterval(fijar, 400);
})();

/* ---------- __nvBarraGrid: barra para correr a los costados arriba de las tablas (Nervo 2026 y demás) ---------- */
(function(){
  if (window.__nvBarraGrid) return; window.__nvBarraGrid = 1;
  var st = document.createElement("style"); st.id = "nvtema-keep";
  st.textContent = ".nvtopsb2{overflow-x:auto;overflow-y:hidden;height:14px;margin:0 0 4px;position:sticky;top:0;z-index:6;background:inherit}.nvtopsb2>div{height:1px}";
  document.head.appendChild(st);
  function armar(){
    document.querySelectorAll("#list .gridw").forEach(function(t){
      var b = t.previousElementSibling;
      if (!b || !b.classList.contains("nvtopsb2")){
        b = document.createElement("div"); b.className = "nvtopsb2"; b.title = "Deslizá para ver más columnas"; b.appendChild(document.createElement("div"));
        t.parentNode.insertBefore(b, t); var lock = 0;
        b.addEventListener("scroll", function(){ if (lock) return; lock = 1; t.scrollLeft = b.scrollLeft; requestAnimationFrame(function(){ lock = 0; }); }, { passive: true });
        t.addEventListener("scroll", function(){ if (lock) return; lock = 1; b.scrollLeft = t.scrollLeft; requestAnimationFrame(function(){ lock = 0; }); }, { passive: true });
      }
      var w = t.scrollWidth; if (b.firstChild.style.width !== w + "px") b.firstChild.style.width = w + "px";
      b.style.width = t.clientWidth + "px";
      b.style.display = w > t.clientWidth + 4 ? "" : "none";
      if (Math.abs(b.scrollLeft - t.scrollLeft) > 1) b.scrollLeft = t.scrollLeft;
    });
  }
  setInterval(armar, 800); armar();
})();

/* ---------- __nvRepDias: en la tarea, "Se repite" permite elegir días (Lun, Mié...) ---------- */
(function(){
  if (window.__nvRepDias) return; window.__nvRepDias = 1;
  var D = [[1,"Lun"],[2,"Mar"],[3,"Mié"],[4,"Jue"],[5,"Vie"],[6,"Sáb"],[0,"Dom"]];
  var st = document.createElement("style"); st.id = "nvtema-keep";
  st.textContent = ".nvrd{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 2px;justify-content:flex-end}.nvrd button{border:1px solid #E3DAD4;background:#fff;color:#5A3F35;border-radius:6px;padding:6px 9px;font:inherit;font-size:13px;cursor:pointer;min-width:42px}.nvrd button.on{background:#4A3630;border-color:#4A3630;color:#fff}";
  document.head.appendChild(st);
  function txt(v){ try { return "Días: " + window.__nvRTxt({ rep: v }); } catch(e){ return "Días específicos"; } }
  function mejorar(s){
    if (s.dataset.nvrd) return; s.dataset.nvrd = "1";
    var pn = s.closest(".ob2-pn"), ti = pn && pn.querySelector(".ob2-ti"), S = window.__nv && window.__nv.S;
    var t = ti && S && (S.tareas || []).filter(function(x){ return pn.dataset.tid ? String(x.id) === pn.dataset.tid : x.titulo === ti.value; })[0];
    var actual = t && /^dias:/.test(t.rep || "") ? t.rep : "";
    var fila = document.createElement("div"); fila.className = "nvrd";
    var lab = s.closest("label"); (lab || s).insertAdjacentElement("afterend", fila);
    var sel = actual ? actual.slice(5).split(",").filter(Boolean).map(Number) : [];
    function opt(v){ var o = [].slice.call(s.options).filter(function(x){ return x.value === v; })[0]; if (!o){ o = document.createElement("option"); o.value = v; s.append(o); } o.textContent = txt(v); return o; }
    function pintar(){ fila.replaceChildren(ayuda); D.forEach(function(d){ var b = document.createElement("button"); b.type = "button"; b.textContent = d[1]; if (sel.indexOf(d[0]) >= 0) b.className = "on";
      b.onclick = function(e){ e.preventDefault(); e.stopPropagation(); var i = sel.indexOf(d[0]); if (i >= 0) sel.splice(i, 1); else sel.push(d[0]); pintar(); if (!sel.length){ s.value = ""; s.dispatchEvent(new Event("change", { bubbles: true })); return; }
        var v = "dias:" + sel.slice().sort().join(","); opt(v); s.value = v; s.dispatchEvent(new Event("change", { bubbles: true })); };
      fila.append(b); }); }
    if (actual){ opt(actual); s.value = actual; }
    var ayuda = document.createElement("small"); ayuda.textContent = "o elegí días:"; ayuda.style.cssText = "color:#8D827C;align-self:center;margin-right:auto;font-size:12px";
    pintar();
    s.addEventListener("change", function(){ if (!/^dias:/.test(s.value)){ sel = []; pintar(); } });
  }
  setInterval(function(){
    document.querySelectorAll(".ob2-pn select").forEach(function(s){
      var vs = [].slice.call(s.options).map(function(o){ return o.value; });
      if (vs.indexOf("diaria") >= 0 && vs.indexOf("") >= 0 && vs.length <= 4) mejorar(s);
    });
  }, 500);
})();

;(function(){if(window.__nvPlataLibre)return;window.__nvPlataLibre=1;var st=document.createElement("style");st.id="nvtema-keep";st.textContent="html:not(#a):not(#b):not(#c):not(#d) body section.nvmovp .nvmov-blq:not(:first-of-type) .nvmov-blqb{max-height:none !important;overflow-y:visible !important}";document.head.appendChild(st);})();

;(function(){if(window.__nvKpFila)return;window.__nvKpFila=1;var st=document.createElement("style");st.id="nvtema-keep";var P="html:not(#a):not(#b):not(#c):not(#d):not(#e) body section.nvmovp ";st.textContent=P+".nvmov-st{display:inline-flex !important;gap:8px !important;width:auto !important;margin:0 12px 10px 0 !important;vertical-align:middle !important;grid-template-columns:none !important}"+P+".nvmov-st .nvmov-k{display:flex !important;align-items:baseline !important;gap:6px !important;width:auto !important;min-width:0 !important;min-height:0 !important;padding:8px 12px !important;border-radius:6px !important;flex:0 0 auto !important}"+P+".nvmov-st .nvmov-k{background:#F6EDE5 !important;border:1px solid #E6D6C8 !important;color:#4A352A !important}"+P+".nvmov-st .nvmov-k b,"+P+".nvmov-st .nvmov-k small{color:inherit !important}"+P+".nvmov-st .nvmov-k.pen{background:#FCE7EC !important;border-color:#F1C6D1 !important;color:#9A3B56 !important}"+P+".nvmov-st .nvmov-k.ok{background:#E8F1E8 !important;border-color:#CADFCB !important;color:#3F6145 !important}"+P+".nvmov-st .nvmov-k b{font-size:16px !important;line-height:1 !important;margin:0 !important}"+P+".nvmov-st .nvmov-k small{font-size:12px !important;margin:0 !important;white-space:nowrap !important}"+P+".nvmov-seg{display:inline-flex !important;width:auto !important;vertical-align:middle !important;margin:0 0 10px !important}";document.head.appendChild(st);})();

/* ---------- Comprobantes por mail (nervodesigncordoba+mov@gmail.com) → chat #movimientos ---------- */
;(function(){
  if (window.__nvMailMov) return; window.__nvMailMov = 1;
  var corriendo = false;
  function soy(){ try { return (window.__nv && window.__nv.S && window.__nv.S.soy) || ""; } catch(e){ return ""; } }
  function revisar(){
    if (corriendo || document.hidden || !window.__nvGRun || !window.__nvLocal || !window.__nvLocal.chatEnviar || !soy()) return;
    corriendo = true;
    window.__nvGRun("mailMovs", []).then(function(L){
      (L || []).forEach(function(x){
        if (!x || !x.id) return;
        window.__nvLocal.chatEnviar([{ id: x.id, canal: "mov", texto: x.texto || "Comprobante por mail", por: x.por || soy(), adj: x.adj || [] }]).catch(function(){});
      });
    }).catch(function(){}).then(function(){ corriendo = false; });
  }
  setTimeout(revisar, 20000);
  setInterval(revisar, 180000);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) setTimeout(revisar, 3000); });
})();

/* ---------- Movimientos en el celu: cada venta como tarjeta (todo lo demás se edita en "Ver venta") ---------- */
;(function(){
  if (document.getElementById("nv-movil-ventas")) return;
  var R = "html:not(#a):not(#b):not(#c) body section.nvmovp .nvmov-vt";
  var F = R + " .nvmov-tr.nvmov-vr:not(.nvmov-th)";
  var s = document.createElement("style"); s.id = "nv-movil-ventas";
  s.textContent = "@media (max-width:700px){" +
    R + " .nvmov-th{display:none!important}" +
    R + " .nvmov-tb," + R + " .nvmov-it{width:100%!important;min-width:0!important;max-width:100%!important;overflow:visible!important}" +
    F + "{display:flex!important;flex-wrap:wrap!important;align-items:center!important;width:100%!important;min-width:0!important;gap:8px 12px!important;padding:12px!important;box-sizing:border-box!important}" +
    F + " > .nvmov-c{display:none!important;border:0!important;padding:0!important;min-width:0!important;width:auto!important}" +
    F + " > .nvmov-c:nth-child(2){display:block!important;order:1;flex:0 0 auto}" +
    F + " > .nvmov-c:nth-child(6){display:block!important;order:2;flex:1 1 120px}" +
    F + " > .nvmov-c:nth-child(11){display:block!important;order:3;flex:0 0 110px}" +
    F + " > .nvmov-c:nth-child(1){display:flex!important;order:4;flex:1 1 100%;flex-wrap:wrap;gap:8px;align-items:center}" +
    F + " > .nvmov-c:nth-child(1) > *{margin:0!important;width:auto!important}" +
    F + " > .nvmov-c:nth-child(1) .nvmov-vc{flex:1 1 40%;display:block!important}" +
    F + " > .nvmov-c:nth-child(11)::before{content:'Cobrado';display:block;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:#A48C7E;margin-bottom:2px}" +
    F + " .nvmov-in{font-size:15px!important;max-width:100%!important}" +
    R + " .nvmov-lfin{display:none!important}" +
    R + " .nvmov-sub{padding:0 12px 12px!important;display:flex!important;flex-wrap:wrap!important;gap:6px!important}" +
    R + " .nvmov-sub .nvmov-falt{white-space:normal!important}" +
  "}";
  document.head.appendChild(s);
})();

/* ---------- Movimientos en el celu (2): tarjetas más compactas, sin desbordes ---------- */
;(function(){
  if (document.getElementById("nv-movil-ventas2")) return;
  var R = "html:not(#a):not(#b):not(#c):not(#d) body section.nvmovp .nvmov-vt";
  var F = R + " .nvmov-tr.nvmov-vr:not(.nvmov-th)";
  var s = document.createElement("style"); s.id = "nv-movil-ventas2";
  s.textContent = "@media (max-width:700px){" +
    R + "{overflow-x:hidden!important;max-width:100%!important}" +
    R + " .nvmov-tb," + R + " .nvmov-it," + F + "{width:100%!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important}" +
    F + "{gap:6px 10px!important;padding:10px!important}" +
    F + " > .nvmov-c{max-width:100%!important;box-sizing:border-box!important;overflow:hidden!important}" +
    F + " > .nvmov-c:nth-child(2){order:1!important;flex:1 1 45%!important}" +
    F + " > .nvmov-c:nth-child(6){order:2!important;flex:1 1 45%!important}" +
    F + " > .nvmov-c:nth-child(11){order:3!important;flex:1 1 100%!important;display:flex!important;align-items:center!important;gap:8px!important}" +
    F + " > .nvmov-c:nth-child(11)::before{margin:0!important}" +
    F + " > .nvmov-c:nth-child(1){order:4!important;flex:1 1 100%!important;display:flex!important;flex-wrap:nowrap!important;gap:6px!important}" +
    F + " > .nvmov-c:nth-child(1) > *{flex:1 1 0!important;min-width:0!important;width:auto!important;max-width:none!important;height:auto!important;min-height:34px!important;padding:6px 8px!important;font-size:13px!important;line-height:1.2!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;box-sizing:border-box!important;border-radius:10px!important}" +
    F + " > .nvmov-c:nth-child(1) > small{display:none!important}" +
    F + " .nvmov-in{font-size:14px!important;padding:4px 6px!important;min-height:0!important;height:auto!important}" +
    F + " > .nvmov-c:nth-child(2) .nvmov-in{font-size:15px!important;font-weight:700!important;padding:0!important}" +
    F + " > .nvmov-c:nth-child(2) small{font-size:11px!important}" +
    F + " > .nvmov-c:nth-child(6) .nvmov-in{font-size:15px!important;text-align:right!important}" +
    F + " > .nvmov-c:nth-child(11) .nvmov-in{flex:1 1 auto!important;width:auto!important}" +
    R + " .nvmay-sw{margin:8px 10px 2px!important;font-size:12px!important}" +
    R + " .nvmay-sw button{padding:4px 10px!important;font-size:12px!important}" +
    R + " .nvmov-sub{padding:0 10px 10px!important;transform:none!important}" +
    R + " .nvmov-sub > *{font-size:12px!important}" +
    R + " .nvmov-sub .nvmov-fin{padding:4px 10px!important}" +
  "}";
  document.head.appendChild(s);
})();

/* ---------- Nervo 2026 en el celu: solapas en una fila y tarjetas de estado más chicas ---------- */
;(function(){
  if (document.getElementById("nv-movil-n26")) return;
  var P = "html:not(#a):not(#b):not(#c):not(#d):not(#e) body ";
  var s = document.createElement("style"); s.id = "nv-movil-n26";
  s.textContent = "@media (max-width:700px){" +
    P + "nav.tabs.nv2{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important;gap:4px!important;padding:4px!important;max-width:100%!important;box-sizing:border-box!important}" +
    P + "nav.tabs.nv2::-webkit-scrollbar{display:none!important}" +
    P + "nav.tabs.nv2 .bt{flex:0 0 auto!important;white-space:nowrap!important;font-size:13.5px!important;padding:7px 12px!important;min-height:0!important;width:auto!important}" +
    P + ".views{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important;overflow:visible!important}" +
    P + ".views .vw{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;min-width:0!important;width:auto!important;height:auto!important;min-height:0!important;padding:8px 4px!important;border-radius:12px!important;text-align:center!important}" +
    P + ".views .vw span{font-size:11.5px!important;line-height:1.2!important;white-space:normal!important;word-break:normal!important;overflow-wrap:normal!important;hyphens:none!important}" +
    P + ".views .vw small{font-size:19px!important;line-height:1.1!important;font-weight:600!important}" +
    P + ".mods .md{font-size:13.5px!important;padding:8px 10px!important}" +
  "}";
  document.head.appendChild(s);
})();

/* ---------- Comprobantes: se ven en el mismo tablero (vista previa), sin irse a otra página ---------- */
;(function(){
  if (window.__nvPrev) return; window.__nvPrev = 1;
  var RX = /drive\.google\.com\/file\/d\/([\w-]{10,})\//;
  var st = document.createElement("style"); st.id = "nv-prev-css";
  st.textContent = ".nvpv-cap{position:fixed;inset:0;z-index:100000;background:rgba(30,22,19,.72);display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 10px max(10px,env(safe-area-inset-bottom))}" +
    ".nvpv-bar{display:flex;align-items:center;gap:8px;color:#fff;padding:4px 2px 10px;font:500 14px/1.2 Outfit,system-ui,sans-serif}" +
    ".nvpv-bar b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}" +
    ".nvpv-bar a,.nvpv-bar button{flex:none;border:0;border-radius:999px;background:rgba(255,255,255,.16);color:#fff;font:inherit;font-size:13px;padding:7px 12px;text-decoration:none;cursor:pointer}" +
    ".nvpv-bar button.x{background:#fff;color:#3B2418;width:34px;height:34px;padding:0;font-size:16px}" +
    ".nvpv-fr{flex:1;width:100%;border:0;border-radius:12px;background:#fff}" +
    ".nvpv-th{display:block;margin-top:6px;max-width:220px;width:100%;border-radius:8px;border:1px solid #EADFD6;background:#fff;cursor:zoom-in}";
  document.head.appendChild(st);
  function abrir(id, nom){
    var cap = document.createElement("div"); cap.className = "nvpv-cap";
    var bar = document.createElement("div"); bar.className = "nvpv-bar";
    var t = document.createElement("b"); t.textContent = nom || "Comprobante";
    var dl = document.createElement("a"); dl.textContent = "Descargar"; dl.href = "https://drive.google.com/uc?export=download&id=" + id; dl.target = "_blank"; dl.rel = "noopener";
    var ab = document.createElement("a"); ab.textContent = "Abrir en Drive"; ab.href = "https://drive.google.com/file/d/" + id + "/view"; ab.target = "_blank"; ab.rel = "noopener";
    var x = document.createElement("button"); x.type = "button"; x.className = "x"; x.textContent = "✕"; x.setAttribute("aria-label", "Cerrar");
    bar.append(t, dl, ab, x);
    var fr = document.createElement("iframe"); fr.className = "nvpv-fr"; fr.src = "https://drive.google.com/file/d/" + id + "/preview"; fr.allow = "autoplay";
    cap.append(bar, fr); document.body.appendChild(cap);
    function cerrar(){ cap.remove(); document.removeEventListener("keydown", esc, true); }
    function esc(e){ if (e.key === "Escape"){ e.stopPropagation(); cerrar(); } }
    x.onclick = cerrar; cap.addEventListener("click", function(e){ if (e.target === cap) cerrar(); });
    document.addEventListener("keydown", esc, true);
  }
  window.__nvVerArchivo = abrir;
  document.addEventListener("click", function(e){
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target && e.target.closest && e.target.closest("a[href]"); if (!a) return;
    if (a.closest(".nvpv-cap")) return;
    var m = RX.exec(a.href || ""); if (!m) return;
    e.preventDefault(); e.stopPropagation();
    var nom = (a.querySelector("b") && a.querySelector("b").textContent) || a.title || (a.textContent || "").replace(/^[^\w¿¡]+/, "").trim();
    abrir(m[1], nom);
  }, true);
  /* los PDF muestran la primera página en el chat */
  function miniaturas(){
    [].forEach.call(document.querySelectorAll('a[href*="drive.google.com/file/d/"]:not([data-nvpv])'), function(a){
      a.setAttribute("data-nvpv", "1");
      var m = RX.exec(a.href || ""); if (!m) return;
      var esPdf = /📄|\.pdf\b/i.test(a.textContent || "") || /pdf/i.test(a.title || "");
      if (!esPdf || a.querySelector("img")) return;
      var im = document.createElement("img"); im.className = "nvpv-th"; im.loading = "lazy"; im.alt = "Vista previa";
      im.src = "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w600";
      im.onerror = function(){ im.remove(); };
      if (a.classList.contains("chfile")) a.after(im); else a.appendChild(im);
      im.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); abrir(m[1], (a.textContent || "").replace(/^[^\w¿¡]+/, "").trim()); });
    });
  }
  setInterval(miniaturas, 1500); setTimeout(miniaturas, 500);
})();

/* ---------- Archivos en el chat: PDF y fotos se ven abiertos directo en el mensaje ---------- */
;(function(){
  if (window.__nvPrev2) return; window.__nvPrev2 = 1;
  var RX = /drive\.google\.com\/file\/d\/([\w-]{10,})\//;
  var st = document.createElement("style"); st.id = "nv-prev2-css";
  st.textContent = ".nvpv-th{display:none!important}" +
    ".nvin{display:block;margin:6px 0 2px;max-width:420px;width:100%;border:1px solid #EADFD6;border-radius:10px;overflow:hidden;background:#fff}" +
    ".nvin-h{display:flex;align-items:center;gap:6px;padding:6px 8px;font-size:12px;color:#6B5047;background:#FAF6F2;border-bottom:1px solid #EFE6DE}" +
    ".nvin-h span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".nvin-h button{flex:none;border:0;background:#fff;border-radius:999px;padding:3px 10px;font:inherit;font-size:12px;color:#3B2418;cursor:pointer;box-shadow:0 0 0 1px #E4D9D1}" +
    ".nvin iframe{display:block;width:100%;height:380px;border:0;background:#fff}" +
    ".nvin img{display:block;width:100%;height:auto;max-height:520px;object-fit:contain;background:#fff;cursor:zoom-in}" +
    ".nvin-oc{display:none!important}" +
    "@media(max-width:700px){.nvin iframe{height:300px}}";
  document.head.appendChild(st);
  function nombre(a){ return ((a.querySelector("b") && a.querySelector("b").textContent) || a.title || a.textContent || "").replace(/^[^\w¿¡]+/, "").trim(); }
  function abrir(id, n){ if (window.__nvVerArchivo) window.__nvVerArchivo(id, n); }
  function procesar(){
    [].forEach.call(document.querySelectorAll('a[href*="drive.google.com/file/d/"]:not([data-nvin])'), function(a){
      a.setAttribute("data-nvin", "1");
      if (a.closest(".nvpv-cap") || a.closest(".nvin") || !a.closest(".chw, #nvmc")) return;
      var m = RX.exec(a.href || ""); if (!m) return;
      var id = m[1], tx = (a.textContent || "") + " " + (a.title || ""), n = nombre(a);
      if (a.classList.contains("chimg") || a.closest(".chaud") || /🎤|audio|\.webm|\.m4a|\.mp3/i.test(tx)) return;   /* fotos del chat principal y audios ya se ven */
      var esPdf = /📄|\.pdf\b/i.test(tx), esImg = /\.(jpe?g|png|webp|heic|heif|gif)\b/i.test(tx);
      if (!esPdf && !esImg) return;
      var bx = document.createElement("div"); bx.className = "nvin";
      var hd = document.createElement("div"); hd.className = "nvin-h";
      var nm = document.createElement("span"); nm.textContent = (esPdf ? "📄 " : "🖼 ") + (n || "Archivo");
      var bt = document.createElement("button"); bt.type = "button"; bt.textContent = "Ampliar";
      bt.onclick = function(e){ e.preventDefault(); e.stopPropagation(); abrir(id, n); };
      hd.append(nm, bt); bx.appendChild(hd);
      if (esPdf){ var fr = document.createElement("iframe"); fr.loading = "lazy"; fr.src = "https://drive.google.com/file/d/" + id + "/preview"; fr.title = n || "PDF"; bx.appendChild(fr); }
      else { var im = document.createElement("img"); im.loading = "lazy"; im.alt = n || "Foto"; im.src = "https://drive.google.com/thumbnail?id=" + id + "&sz=w1000"; im.onclick = function(e){ e.preventDefault(); e.stopPropagation(); abrir(id, n); }; im.onerror = function(){ bx.remove(); a.classList.remove("nvin-oc"); }; bx.appendChild(im); }
      a.after(bx); a.classList.add("nvin-oc");
    });
  }
  setInterval(procesar, 1200); setTimeout(procesar, 300);
})();

/* nv-chw-fit: el chat entra siempre en la pantalla (Windows/Mac/celu) */
(function(){ if(window.__nvChwFit) return; window.__nvChwFit=1;
  /* en celus/tablets con pantalla tactil no se toca la altura: queda como era antes */
  if(window.matchMedia && matchMedia('(hover:none) and (pointer:coarse)').matches){ document.querySelectorAll('.chw').forEach(function(w){ w.style.removeProperty('height'); w.style.removeProperty('min-height'); }); return; }
  function fit(){ document.querySelectorAll('.chw').forEach(function(w){ if(!w.offsetParent) return; var vv=window.visualViewport; var vh=vv?vv.height:window.innerHeight, vt=vv?vv.offsetTop:0; var top=w.getBoundingClientRect().top-vt; var h=Math.max(200, Math.floor(vh-Math.max(top,0)-8)); if(w.style.getPropertyValue('height')!==h+'px'){ w.style.setProperty('height',h+'px','important'); w.style.setProperty('min-height','0','important'); } }); }
  window.addEventListener('resize',fit); if(window.visualViewport){ window.visualViewport.addEventListener('resize',function(){ fit(); setTimeout(fit,250); }); window.visualViewport.addEventListener('scroll',fit); } document.addEventListener('focusin',function(e){ if(e.target&&e.target.closest&&e.target.closest('.chw')){ setTimeout(function(){ fit(); var f=e.target.closest('.chf')||e.target; try{ f.scrollIntoView({block:'end'}); }catch(x){} },350); } }); setInterval(fit,700); fit();
})();

/* nv-chpend-fix: la foto adjunta antes de mandar se ve completa (celu) */
(function(){ if(document.getElementById('nv-chpend-fix')) return; var st=document.createElement('style'); st.id='nv-chpend-fix';
  st.textContent='.chmain>.chpend,.chmain>.chf{flex-shrink:0!important}.chmain>.chlist{min-height:0!important}.chpend{padding:8px 10px!important;gap:8px!important;max-height:none!important;overflow:visible!important}.chpend[hidden]{display:none!important}.chpc{position:relative;padding:4px 30px 4px 4px!important;min-height:52px}.chpc img{width:48px!important;height:48px!important;object-fit:cover;border-radius:8px;display:block}.chpc button{position:absolute;top:50%;right:4px;transform:translateY(-50%);width:24px;height:24px;line-height:24px;padding:0!important}';
  document.head.appendChild(st); })();


/* nv-contenido: Cerebro de Nervo y Armar la semana */
(function(){ if(window.__nvContLd) return; window.__nvContLd=1; var s=document.querySelector('script[src*="shim.js"]'); if(!s) return; var v=(s.src.split("v=")[1]||""); var x=document.createElement("script"); x.src=s.src.replace(/shim\.js.*$/,"contenido.js?v="+v); document.head.appendChild(x); })();

/* nv-plan: carga Tareas → Plan y SOPs */
(function(){ if(window.__nvPlanLd) return; window.__nvPlanLd=1; var s=document.querySelector('script[src*="shim.js"]'); if(!s) return; var v=(s.src.split("v=")[1]||""); var x=document.createElement("script"); x.src=s.src.replace(/shim\.js.*$/,"plan.js?v="+v); document.head.appendChild(x); })();

/* ---------- La animación de entrada (aparecer y subir) solo al cambiar de solapa, no cada vez que se redibuja la pantalla ---------- */
(function(){
  if (window.__nvSinAnim) return; window.__nvSinAnim = 1;
  var st = document.createElement("style");
  st.textContent = "html.nv-sinanim:not(#nv):not(#nw):not(#nx) main#list > *{animation:none!important}";
  document.head.appendChild(st);
  var R = document.documentElement, t = null;
  function libre(ms){ R.classList.remove("nv-sinanim"); clearTimeout(t); t = setTimeout(function(){ R.classList.add("nv-sinanim"); }, ms); }
  libre(2500); /* al abrir la app sí se anima */
  document.addEventListener("click", function(e){
    if (e.target && e.target.closest && e.target.closest("nav.tabs .tab, .bnav button, .mnav button, nav.tabs.nv2 .bt, aside a, aside button")) libre(900);
  }, true);
})();

/* ---------- "Crear → Tarea" (desde Hoy o Calendario) abre la tarea completa: objetivo, estado, quién, fecha, prioridad, repetir ---------- */
(function(){
  if (window.__nvCrearTarea) return; window.__nvCrearTarea = 1;
  document.addEventListener("click", function(e){
    var b = e.target && e.target.closest && e.target.closest(".fabmenu .fabop"); if (!b) return;
    var t = b.querySelector("b"); if (!t || t.textContent.trim() !== "Tarea") return;
    var S = window.__nv && window.__nv.S, fab = document.getElementById("fab"); if (!S || !fab || !fab.onclick) return;
    e.stopPropagation(); e.preventDefault();
    var m = b.closest(".fabmenu"); if (m) m.remove();
    var tab = S.tab, sel = S.objSel;
    S.tab = "tareas"; S.objSel = tab === "hoy" ? "__hoy" : null;
    try { fab.onclick(); } finally { S.tab = tab; setTimeout(function(){ if (S.tab !== "tareas") S.objSel = sel; }, 0); }
  }, true);
})();
