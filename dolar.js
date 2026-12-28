/* Nervo · dólar oficial promedio de cada mes (dic 2026). Tipo de cambio minorista vendedor del Banco Central, promedio de los días hábiles.
   Los meses cerrados quedan fijos acá; de diciembre de 2026 en adelante se actualiza solo, una consulta por día y solo al abrir Historial. */
(function(){
  if (window.__nvDolar) return;
  var BASE = {
    2022: [109.37, 111.83, 114.92, 118.7, 123.2, 127.99, 135.21, 142.29, 150.42, 159.47, 169.15, 179.98],
    2023: [189.61, 199.09, 210.34, 223.62, 241.49, 260.95, 279.59, 337.29, 366.88, 367.42, 371.66, 687.36],
    2024: [863.96, 880.6, 895.13, 911.85, 927.37, 942.2, 961.71, 981.82, 996.49, 1013.2, 1030.78, 1049.33],
    2025: [1070.72, 1087.29, 1098.77, 1151.43, 1170.52, 1198.46, 1287.6, 1343.78, 1423.61, 1465.28, 1455.45, 1471.59],
    2026: [1469.94, 1431.88, 1418.62, 1407.29, 1419.19, 1471.46, 1509.04, 1521.62, 1534.78, 1545.81, 1592.01, 1649.54]
  };
  var DESDE = "2026-12-01", K = "nv-dolar", X = {}, DIA = "", YA = false;
  function p2(n){ return ("0" + n).slice(-2); }
  function hoy(){ var d = new Date(); return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); }
  try { var g = JSON.parse(localStorage.getItem(K) || "null"); if (g && g.m){ X = g.m; DIA = g.d; } } catch(e){}
  function mes(y, m){ return X[y + "-" + p2(m)] || (BASE[y] || [])[m - 1] || null; }
  function traer(cb){
    if (YA || DIA === hoy()) return; YA = true;
    fetch("https://api.bcra.gob.ar/estadisticas/v4.0/monetarias/4?desde=" + DESDE + "&hasta=" + hoy() + "&limit=1000").then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(function(j){
      var L = ((j.results || [])[0] || {}).detalle || [], S = {}, N = {}; L.forEach(function(x){ var k = String(x.fecha).slice(0, 7), v = Number(x.valor); if (!(v > 0)) return; S[k] = (S[k] || 0) + v; N[k] = (N[k] || 0) + 1; });
      var antes = JSON.stringify(X); Object.keys(S).forEach(function(k){ X[k] = Math.round(S[k] / N[k] * 100) / 100; }); if (!L.length) return; DIA = hoy();
      try { localStorage.setItem(K, JSON.stringify({ d: DIA, m: X })); } catch(e){} if (cb && antes !== JSON.stringify(X)) cb();
    }).catch(function(){ YA = false; });
  }
  /* pasa a dólares: cada mes con su propio promedio. f(y, m) devuelve los números del mes */
  function usd(f, y, m, k, n){ var t = 0, i, r, d; for (i = m || 1; i <= (m || n || 12); i++){ r = f(y, i); if (!r || !r[k]) continue; d = mes(y, i); if (!d) return null; t += r[k] / d; } return t; }
  function fmt(v){ if (v == null) return "—"; v = Math.round(v); return (v < 0 ? "−" : "") + "US$ " + Math.abs(v).toLocaleString("es-AR"); }
  window.__nvDolar = { mes: mes, traer: traer, usd: usd, fmt: fmt };
})();
