/* Nervo: anota qué productos mira alguien que ya conocemos (entró desde un mail nuestro o dejó su mail en el pop-up).
   De quien no conocemos no guarda nada. Va en Tienda Nube, en Códigos externos. */
(function(){
  try {
    var FN = "https://ymraduqedgmvstmlqevx.supabase.co/functions/v1/automaticos", K = "nv-visita", DIAS = 180;
    var leer = function(){ try { var y = JSON.parse(localStorage.getItem(K)); return y && Date.now() - y.t < DIAS * 864e5 ? y : null; } catch (e) { return null; } };
    var guardar = function(y){ y.t = Date.now(); try { localStorage.setItem(K, JSON.stringify(y)); } catch (e) {} };
    var u = new URL(location.href), c = u.searchParams.get("nv");
    if (c !== null){
      if (/^[0-9a-f]{32}$/.test(c)) guardar({ c: c });
      u.searchParams.delete("nv"); history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    }
    var prod = function(){ return window.LS && LS.template === "product" && LS.product && LS.product.id; }, visto = false, listo = false;
    function anotar(){
      var y = leer(), p = prod(); if (!y || !p || !visto || listo) return; listo = true;
      fetch(FN, { method: "POST", keepalive: true, body: JSON.stringify({ accion: "visita", c: y.c || "", e: y.e || "", p: p }) }).catch(function(){});
    }
    setTimeout(function(){ visto = true; anotar(); }, 6000); /* entrar y salir no cuenta como mirar */
    document.addEventListener("submit", function(ev){
      if (!ev.target || ev.target.id !== "nvp-f") return;
      var i = ev.target.querySelector("input[type=email]"), m = i && i.value.trim().toLowerCase();
      if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m || "")){ guardar({ e: m }); anotar(); }
    }, true);
  } catch (e) {}
})();
