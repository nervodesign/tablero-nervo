/* Tamaño tranquilo: títulos, cifras y aire a la medida normal de iPhone. Un solo lugar para ajustar todo. */
(function(){
  if (window.__nvTam) return; window.__nvTam = 1;
  var Q = "html" + [1,2,3,4,5,6,7,8,9].map(function(n){ return ":not(#t" + n + ")"; }).join("") + " body ";
  function armar(L){ return L.map(function(r){ return r[0].split(",").map(function(s){ return Q + s.trim(); }).join(",") + "{" + r[1].split(";").map(function(d){ return d + "!important"; }).join(";") + "}"; }).join("\n"); }
  var TIT = "header.top h2.sec,header.top h2.sec > i,h1.nvh3-h1,h1.nvh3-h1 > i,.nvmovp .nvmov-cab h1,.nvfp .nvf-cab h1,#nhist .nh-top h1,#nhist .nh-top h1 > i";
  var TODO = [
    ["header.top h2.sec,.nvfp .nvf-cab h1", "line-height:1.15"],
    [".stk-k > b,.vk > b.vk-v", "font-size:17px;line-height:1.3"],
    [".acc-h .an", "font-size:16px"],
    [".nvh3-l .hp-h > b,.nvh3-l .nvp-h > b,.nvh3-r .nvp-h > b,#nhist .nh-ct h3", "font-size:16px"],
    [".nvf-toph > b", "font-size:17px"],
    [".npl-sum b", "font-size:18px"],
    [".cx-side .cx-dh > b", "font-size:17px"],
    [".cn-f1 b", "font-size:14.5px"], [".cn-pv", "font-size:13px"], [".cn-ct b,.cn-ph b", "font-size:15px"], [".cn-ct small,.cn-ph small", "font-size:12px"],
    [".cn-au", "font-size:12.5px"], [".cn-chip", "font-size:12px"]
  ];
  var COMPU = [
    [TIT, "font-size:30px"],
    [".nvh3-kpis .nvh-main .k3 > b", "font-size:38px;line-height:1.1"],
    [".nvh3-kpis .nvk:not(.k3) > b", "font-size:21px"],
    [".nvf-ks b", "font-size:19px;line-height:1.3"],
    ["#nhist .nh-kv", "font-size:22px;line-height:1.3"],
    [".r2-k > b", "font-size:17px"],
    [".cx-title h2", "font-size:22px;line-height:1.25"],
    [".cn-lh h2", "font-size:22px"], [".cn-tx", "font-size:14px"], [".cn-filas .cn-av", "width:40px;height:40px;font-size:16px"]
  ];
  var CELU = [
    [TIT, "font-size:26px"],
    [".nvh3-kpis .nvh-main .k3 > b", "font-size:32px;line-height:1.1"],
    [".nvh3-kpis .nvh-main .k3", "padding:16px 16px 4px"],
    [".nvh3-kpis .nvk:not(.k3) > b", "font-size:17px"],
    [".nvf-ks b", "font-size:16px;line-height:1.3"],
    ["#nhist .nh-kv", "font-size:18px;line-height:1.3"],
    [".r2-k > b", "font-size:15.5px"],
    [".cn-lh h2", "font-size:26px"], [".cn-tx", "font-size:15px"], [".cn-filas .cn-av", "width:44px;height:44px"]
  ];
  var s = document.createElement("style"); s.id = "nvtema-keep";
  s.textContent = armar(TODO) + "\n@media(min-width:761px){" + armar(COMPU) + "}\n@media(max-width:760px){" + armar(CELU) + "}";
  document.head.appendChild(s);
})();
