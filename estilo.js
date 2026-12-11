/* Estilo nuevo del tablero (dic 2026). Solo cambia cómo se ve: el contenido y las funciones quedan igual.
   Las hojas de estilo llevan id "nvtema-keep" para que el tema viejo no les cambie los colores. */
(function(){
  if (window.__nvEstilo) return; window.__nvEstilo = 1;
  var CSS = "/* Estilo nuevo (dic 2026): solo apariencia, el contenido y las funciones quedan igual */\nhtml:root{--bg:#F9F8F5!important;--surface:#fff!important;--sunk:#F4F2EE!important;--ink:#222!important;--muted:#8E877E!important;--line:#ECE9E3!important;--accent:#222!important;--btn:#222!important;--btn-h:#000!important;--r:22px!important;--rosa:#D8708C!important;--rosa-s:#F9E6EB!important;--cele:#2C6FA6!important;--cele-s:#E4EEF6!important}\nhtml:not(#x1):not(#x2) body{background:#F9F8F5!important;color:#222!important}\nhtml:not(#x1):not(#x2) body::before,html:not(#x1):not(#x2) body::after{display:none!important}\nnav.tabs{background:#FCFBF9!important;border-right:1px solid #ECE9E3!important}\n\n/* título de cada solapa */\nhtml:not(#x1):not(#x2) body h2#secTitle.nvt{font-size:44px!important;line-height:1!important;font-weight:600!important;letter-spacing:-.05em!important;text-transform:lowercase!important;color:#222!important;margin:4px 0 18px!important}\nhtml:not(#x1):not(#x2) body h2#secTitle.nvt i{font-style:normal;color:#D8708C}\nhtml:not(#x1):not(#x2) body p.nvt-eb{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#8E877E;font-weight:500;margin:22px 0 6px}\n@media(max-width:760px){html:not(#x1):not(#x2) body h2#secTitle.nvt{font-size:34px!important}}\n\n/* tarjetas: sin plástico, bordes finos, esquinas suaves */\nhtml:not(#x1):not(#x2) body #list .pz-c,html:not(#x1):not(#x2) body #list .hp-card,html:not(#x1):not(#x2) body #list .card{border-radius:24px!important;box-shadow:none!important;border:1px solid #ECE9E3!important;background:#fff!important}\nhtml:not(#x1):not(#x2) body #list .kpi,html:not(#x1):not(#x2) body #list .hp-k{border-radius:22px!important;box-shadow:none!important;border:0!important;background-image:none!important;color:#222!important}\nhtml:not(#x1):not(#x2) body #list .hp-sage{background:#E5EEE7!important}html:not(#x1):not(#x2) body #list .hp-sky{background:#E4EEF6!important}html:not(#x1):not(#x2) body #list .hp-lila{background:#EEE9F5!important}html:not(#x1):not(#x2) body #list .hp-rosa{background:#F9E6EB!important}\nhtml:not(#x1):not(#x2) body #list .kpi *{color:#222!important}html:not(#x1):not(#x2) body #list .kpi span{color:#55524D!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero{background:#fff!important;background-image:none!important;color:#222!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero *{color:#222!important}html:not(#x1):not(#x2) body #list .nvh-hero .nvh-lab,html:not(#x1):not(#x2) body #list .nvh-hero span{color:#55524D!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero .nvh-chip{background:#F4F2EE!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero svg *{stroke:#2C6FA6!important}\n\n/* Hoy: saludo */\nhtml:not(#x1):not(#x2) body #list .pz-hero .hi{font-size:46px!important;font-weight:600!important;letter-spacing:-.05em!important;text-transform:lowercase!important;color:#222!important;line-height:1!important}\nhtml:not(#x1):not(#x2) body #list .pz-hero .hi b.nvn{color:#D8708C;font-weight:600}\nhtml:not(#x1):not(#x2) body #list .pz-hero .dt{font-size:11px!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#8E877E!important}\n\n/* botones */\nhtml:not(#x1):not(#x2) body #list .btn.pri,html:not(#x1):not(#x2) body .btn.pri,html:not(#x1):not(#x2) body #sheetHost .btn.pri{background:#222!important;color:#F9F8F5!important;border-radius:999px!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body #list .btn,html:not(#x1):not(#x2) body #sheetHost .btn{border-radius:999px!important}\nhtml:not(#x1):not(#x2) body #list input:not([type=checkbox]):not([type=radio]),html:not(#x1):not(#x2) body #list select,html:not(#x1):not(#x2) body #list textarea{border-radius:14px!important}\n\n/* sacamos \"Para responder\" */\n.chrsp,.hp-resp,.hp-chr{display:none!important}\n\nhtml:not(#x1):not(#x2) body #list .nvh-hero .nvh-split>div{background:#F9F8F5!important;box-shadow:none!important;border:0!important;border-radius:16px!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero .nvh-bar{background:#ECE9E3!important}html:not(#x1):not(#x2) body #list .nvh-hero .nvh-bar em{background:#D8708C!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero b,html:not(#x1):not(#x2) body #list .nvh-hero .nvh-big{color:#222!important;-webkit-text-fill-color:#222!important}\nhtml:not(#x1):not(#x2):not(#x3) body .nvmov-chip{background:#F3EFE8!important;color:#4A4540!important;border-color:#E9E3D9!important}\nhtml:not(#x1):not(#x2):not(#x3) body [data-nvdk]{background:#222!important;background-image:none!important;border-color:#222!important;color:#F9F8F5!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2):not(#x3) body [data-nvdk] *{color:#F9F8F5!important}\n\n/* Nueva tarea / editar tarea: tarjeta flotante con margen, botoncitos en una fila, notas grandes */\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-pn{position:fixed!important;top:16px!important;right:16px!important;bottom:16px!important;left:auto!important;width:min(600px,calc(100vw - 32px))!important;max-height:none!important;height:auto!important;border-radius:26px!important;border:0!important;box-shadow:0 18px 50px rgba(0,0,0,.14)!important;background:#fff!important;overflow:auto!important;padding:24px 28px!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-pnh b{font-size:11px!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#8E877E!important;font-weight:500!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-cl{width:34px!important;height:34px!important;border-radius:50%!important;border:1px solid #ECE9E3!important;background:#fff!important;color:#8E877E!important}\nhtml:not(#x1):not(#x2) body .ob2-ov textarea.ob2-ti{font-size:26px!important;font-weight:600!important;letter-spacing:-.03em!important;line-height:1.2!important;min-height:2.6em!important;border:1px solid #ECE9E3!important;border-radius:16px!important;background:#FCFBF9!important;padding:12px 16px!important;margin:14px 0 8px!important;color:#222!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body .ob2-ov textarea.ob2-ti::placeholder{color:#C9C2B8!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fs{display:block!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd{display:grid!important;grid-template-columns:92px minmax(0,1fr)!important;align-items:center!important;gap:12px!important;padding:9px 0!important;border-top:1px solid #F2EFEA!important;margin:0!important;width:auto!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd small{font-size:12px!important;color:#8E877E!important;text-transform:none!important;letter-spacing:0!important;margin:0!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd.nvp select{display:none!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd input{border:1px solid #ECE9E3!important;border-radius:999px!important;padding:6px 12px!important;background:#fff!important;justify-self:start}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl{display:flex;gap:5px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl::-webkit-scrollbar{display:none}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl button{flex:none!important;border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:6px 11px!important;font:inherit!important;font-size:12.5px!important;color:#55524D!important;white-space:nowrap!important;cursor:pointer;min-height:0!important;height:auto!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl button.on{background:#222!important;color:#F9F8F5!important;border-color:#222!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvrd{display:grid!important;grid-template-columns:92px repeat(7,auto)!important;justify-content:start!important;align-items:center;gap:5px!important;padding:9px 0!important;border-top:1px solid #F2EFEA!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvrd small{font-size:12px!important;color:#8E877E!important;margin-right:7px}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvrd button{width:34px!important;height:34px!important;min-width:0!important;padding:0!important;border-radius:50%!important;font-size:11.5px!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-sec span{font-size:12px!important;letter-spacing:0!important;text-transform:none!important;color:#8E877E!important}\nhtml:not(#x1):not(#x2) body .ob2-ov textarea.ob2-nt{min-height:150px!important;border:1px solid #ECE9E3!important;border-radius:16px!important;background:#FCFBF9!important;padding:12px 14px!important;font-size:14px!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-pft .ob2-b1{border-radius:999px!important;padding:11px 22px!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-size:12px!important}\n@media(max-width:760px){\n html:not(#x1):not(#x2) body .ob2-ov .ob2-pn{top:auto!important;left:12px!important;right:12px!important;bottom:12px!important;width:auto!important;max-height:calc(100dvh - 70px)!important;padding:18px 18px 16px!important}\n html:not(#x1):not(#x2) body .ob2-ov textarea.ob2-ti{font-size:21px!important}\n html:not(#x1):not(#x2) body .ob2-ov .ob2-fd{grid-template-columns:66px minmax(0,1fr)!important;gap:8px!important;padding:7px 0!important}\n html:not(#x1):not(#x2) body .ob2-ov .nvrd{grid-template-columns:66px repeat(7,auto)!important;gap:4px!important}\n html:not(#x1):not(#x2) body .ob2-ov .nvrd button{width:30px!important;height:30px!important}\n html:not(#x1):not(#x2) body .ob2-ov textarea.ob2-nt{min-height:120px!important}\n}\n\n/* Mayoristas: secciones como pastillas; en el celu un solo botón \"Ver\" */\nhtml:not(#x1):not(#x2) body #nmwSeg button{border-radius:999px!important;border:1px solid #ECE9E3!important;background:#fff!important;color:#55524D!important}\nhtml:not(#x1):not(#x2) body #nmwSeg button.on{background:#222!important;color:#F9F8F5!important;border-color:#222!important}\n#nvMaySel{display:none}\n@media(max-width:760px){\n html:not(#x1):not(#x2) body #nmwSeg,html:not(#x1):not(#x2) body #list [data-nvsub]{display:none!important}\n html:not(#x1):not(#x2) body #nvMaySel{display:block;width:100%;margin:4px 0 14px;-webkit-appearance:none;appearance:none;background:#222 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23F9F8F5' stroke-width='1.6'/%3E%3C/svg%3E\") no-repeat right 18px center;color:#F9F8F5;border:0;border-radius:999px;padding:13px 44px 13px 20px;font:inherit;font-size:15px}\n}\n\nhtml:not(#a1):not(#a2):not(#a3) body .bz-st{display:none!important}\nhtml:not(#a1):not(#a2):not(#a3) body #list>.bz-top{justify-content:flex-end!important}\n\n/* Hoy armado como el mockup */\nhtml:not(#b1):not(#b2):not(#b3) body main#list.nvhoy-on{display:block!important}\nhtml:not(#b1):not(#b2):not(#b3) body main#list.nvhoy-on>:not(#nvHoy){display:none!important}\n#nvHoy{font-family:Outfit,system-ui,sans-serif;color:#222;display:flex;flex-direction:column;gap:16px;padding-bottom:40px}\n#nvHoy .nvh3-top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}\n#nvHoy .nvh3-eb{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#8E877E;font-weight:500;margin:0}\n#nvHoy .nvh3-h1{font-size:46px;line-height:1;font-weight:600;letter-spacing:-.05em;margin:8px 0 0;color:#222}\n#nvHoy .nvh3-h1 i{font-style:normal;color:#D8708C}\n#nvHoy .nvh3-act{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvh3-pill{display:inline-flex!important;align-items:center;border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:9px 16px!important;font-size:11.5px!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-weight:500!important;color:#222!important;box-shadow:none!important;margin:0!important;white-space:nowrap}\n#nvHoy .nvh3-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:4px;border-radius:24px;padding:18px 20px 16px;background:#fff;border:1px solid #ECE9E3;min-width:0}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk.k1{background:#F9E6EB;border-color:transparent}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk.k3{background:#E4EEF6;border-color:transparent}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk small{font-size:12.5px;color:#55524D}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:30px;font-weight:600;letter-spacing:-.035em;line-height:1.1;margin-top:4px;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk span{font-size:12px;color:#8E877E}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg{width:100%!important;height:30px!important;margin-top:6px;display:block}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg *{stroke:#2C6FA6!important}\n#nvHoy .nvh3-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:16px;align-items:start}\n#nvHoy .nvh3-l,#nvHoy .nvh3-r{display:flex;flex-direction:column;gap:16px;min-width:0}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-card,html:not(#b1):not(#b2):not(#b3) body #nvHoy .pz-c,html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvpk{border-radius:24px!important;border:1px solid #ECE9E3!important;box-shadow:none!important;background:#fff!important;margin:0!important;width:auto!important;max-width:none!important}\n@media(max-width:900px){\n #nvHoy .nvh3-kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n #nvHoy .nvh3-grid{grid-template-columns:minmax(0,1fr)}\n #nvHoy .nvh3-h1{font-size:36px}\n html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:22px}\n html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{padding:14px 16px}\n}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{padding:16px 18px 14px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:28px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg{height:24px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-h>.hp-ic{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-h>b{font-size:19px!important;font-weight:600!important;letter-spacing:-.025em!important;text-transform:lowercase!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-hoytx b{font-size:12.5px!important;font-weight:400!important;color:#8E877E!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-ring{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy,html:not(#b1):not(#b2):not(#b3) body #nvHoy .pz-c,html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvpk{padding:20px 24px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk em{font-style:normal;font-size:12px;color:#55524D}\n";
  var EST = { hacer:["#D9534F","#F8E1DF","#A23B32"], proceso:["#E2B33C","#FBF0C8","#7A5D0F"], embalar:["#2C6FA6","#E1ECF7","#2C5A82"], listo:["#8A6BB8","#ECE5F6","#5E4A78"], enviad:["#5E9C6C","#E2EFE4","#2F5A3C"], revisar:["#B9AEA2","#F1EEE9","#55524D"] };
  function est(t){ t = String(t || "").toLowerCase(); if (/para hacer/.test(t)) return "hacer"; if (/en proceso/.test(t)) return "proceso"; if (/embalar/.test(t)) return "embalar"; if (/listo/.test(t)) return "listo"; if (/enviad/.test(t)) return "enviad"; if (/revisar/.test(t)) return "revisar"; return ""; }
  var P = ":host .bzw ";
  var SCSS = (function(){
    var o = "";
    for (var k in EST){ var c = EST[k];
      o += P + ".edash .edt.edt[data-nvst=" + k + "]{background:" + c[1] + "!important;--c:" + c[1] + "!important}" +
           P + ".pill.pill[data-nvst=" + k + "]{background:" + c[1] + "!important;color:" + c[2] + "!important;border-color:transparent!important}" +
           P + ".gsh i[data-nvst=" + k + "]{background:" + c[0] + "!important}" +
           ".gsh i[data-nvst=" + k + "]{background:" + c[0] + "!important}"; }
    return o +
      P + ".edash .edt{border-radius:22px!important;box-shadow:none!important;border:0!important}" +
      P + ".edash .edt.nvdemk{background:#fff!important;box-shadow:inset 0 0 0 1.5px #D9534F!important;cursor:pointer}" +
      "@media(min-width:900px){" + P + ".edash{grid-template-columns:repeat(7,minmax(0,1fr))!important}}" +
      P + ".gs{border-radius:24px!important;overflow:hidden;box-shadow:none!important;border:1px solid #ECE9E3!important;background:#fff!important}" +
      P + ".gsh{display:flex!important;align-items:center;gap:10px;width:100%;text-align:left}" + P + ".gsh b{text-transform:lowercase;font-size:17px;letter-spacing:-.02em}" +
      P + ".gsh .nvtot{margin-left:auto;font-size:12.5px;color:#8E877E;font-weight:400;white-space:nowrap;padding-right:6px}" + P + ".gsh .nvtot b{text-transform:none;font-size:15px;color:#222;margin-left:6px;letter-spacing:0;font-variant-numeric:tabular-nums}" +
      P + ".nvdem{display:block;width:max-content;margin-top:6px;background:#FBE3E0;color:#B23A30;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:600;white-space:nowrap}" +
      P + ".btn.btn.pri{background:#222!important;color:#F9F8F5!important;border-color:#222!important;box-shadow:none!important}" +
      P + ".btn{border-radius:999px!important}" +
      P + ".tabs.nv2{background:transparent!important;padding:0!important;gap:6px!important;box-shadow:none!important;border:0!important;flex-wrap:wrap!important}" +
      P + ".tabs.nv2 .bt," + P + ".tabs.nv2 .nv2-mw>button," + P + ".nv2-mas{border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:8px 16px!important;font-size:13.5px!important;color:#55524D!important;box-shadow:none!important}" +
      P + ".tabs.nv2 .bt[aria-selected=true]{background:#222!important;color:#F9F8F5!important;border-color:#222!important}" +
      P + ".bzyr{background:transparent!important;padding:0!important;gap:6px!important;box-shadow:none!important}" + P + ".bzyr .btn:not(.pri){background:#fff!important;border:1px solid #ECE9E3!important}" +
      P + "tr.web td.rn{box-shadow:inset 3px 0 0 #CDBFAE!important}" +
      ":host .bzw td.full .chip.chip," + P + ".chip.chip{background:#F3EFE8!important;color:#4A4540!important;border-color:#E9E3D9!important}";
  })();
  function hoja(root, css){
    var s = root.querySelector ? root.querySelector("style.nv-estilo") : null;
    if (!s){ s = document.createElement("style"); s.id = "nvtema-keep"; s.className = "nv-estilo"; }
    if (s.textContent !== css) s.textContent = css;
    var host = root === document ? document.body : root;
    if (s !== host.lastElementChild) host.appendChild(s);
  }
  var MES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var GRUPO = { "hoy":"día a día", "calendario":"día a día", "chat":"día a día", "tareas":"día a día", "tareas archivadas":"día a día", "tienda web":"ventas", "mayoristas":"ventas", "presupuestos":"ventas", "nervo design":"ventas", "ventas":"ventas", "envíos":"ventas", "movimientos":"ventas" };
  function titulo(){
    var h = document.getElementById("secTitle"); if (!h) return;
    var txt = h.textContent || "";
    if (h.classList.contains("nvt") && txt === h.getAttribute("data-nvshow")) return;
    var partes = txt.split("·"), main = partes[0].trim(), rest = partes.slice(1).join("·").trim();
    if (!main) return;
    var k = main.toLowerCase(), g = GRUPO[k] || GRUPO[k.replace(/\s+\d{4}$/, "")] || "";
    var d = new Date(), eb = [g, rest || (MES[d.getMonth()] + " " + d.getFullYear())].filter(Boolean).join(" · ");
    h.classList.add("nvt");
    h.textContent = main.toLowerCase(); var i = document.createElement("i"); i.textContent = "."; h.appendChild(i);
    h.setAttribute("data-nvshow", h.textContent);
    var p = document.getElementById("nvt-eb");
    if (!p){ p = document.createElement("p"); p.id = "nvt-eb"; p.className = "nvt-eb"; }
    if (p.nextElementSibling !== h) h.parentNode.insertBefore(p, h);
    p.textContent = eb;
    p.style.display = getComputedStyle(h).display === "none" ? "none" : "";
  }
  function saludo(){
    var hi = document.querySelector("#list .pz-hero .hi"); if (!hi || hi.querySelector(".nvn")) return;
    var m = /^(.*?),\s*(.+)$/.exec(hi.textContent.trim()); if (!m) return;
    hi.textContent = m[1].toLowerCase() + ", "; var b = document.createElement("b"); b.className = "nvn"; b.textContent = m[2].toLowerCase() + "."; hi.appendChild(b);
  }
  function dias(s){ var m = /(\d{1,2})\/(\d{1,2})\/(\d{2,4})/.exec(s || ""); if (!m) return null; var y = +m[3]; if (y < 100) y += 2000; var d = new Date(y, m[2] - 1, +m[1]), h = new Date(); h.setHours(0,0,0,0); return Math.round((h - d) / 864e5); }
  function attr(e, k){ if (k && e.getAttribute("data-nvst") !== k) e.setAttribute("data-nvst", k); }
  function ventas(){
    var host = document.querySelector(".bz-host"), sr = host && host.shadowRoot; if (!sr) return;
    hoja(sr, SCSS);
    if (!sr.__nvObs){ sr.__nvObs = 1; var tt = 0; new MutationObserver(function(){ clearTimeout(tt); tt = setTimeout(function(){ try { ventas(); } catch(e){} }, 30); }).observe(sr, { childList: true, subtree: true, characterData: true }); }
    sr.querySelectorAll(".edt").forEach(function(b){ var s = b.querySelector("span"); attr(b, est(s && s.textContent)); });
    sr.querySelectorAll(".pill").forEach(function(p){ attr(p, est(p.textContent)); });
    var nDem = 0, primera = null;
    sr.querySelectorAll(".gs").forEach(function(g){
      var h = g.querySelector(".gsh"); if (!h) return;
      var b = h.querySelector("b"), i = h.querySelector("i"); if (i) attr(i, est(b && b.textContent));
      var gw = g.querySelector(".gridw"); if (!gw) return;
      var ths = [].map.call(gw.querySelectorAll("th"), function(t){ return t.textContent.trim().toUpperCase(); });
      var iT = ths.indexOf("TOTAL A FACTURAR"), iF = ths.indexOf("FECHA DE COMPRA"), iE = ths.indexOf("ENVÍO");
      var trs = [].slice.call(gw.querySelectorAll("tr")), foot = trs.filter(function(r){ return r.classList.contains("foot"); })[0];
      var tot = foot && iT >= 0 && foot.children[iT] ? foot.children[iT].textContent.trim() : "";
      var sp = h.querySelector(".nvtot");
      if (tot){ if (!sp){ sp = document.createElement("span"); sp.className = "nvtot"; sp.appendChild(document.createTextNode("total a facturar ")); sp.appendChild(document.createElement("b")); h.appendChild(sp); } if (sp.lastChild.textContent !== tot) sp.lastChild.textContent = tot; } else if (sp) sp.remove();
      if (iF < 0 || iE < 0) return;
      trs.forEach(function(r){
        if (r.classList.contains("foot") || r.children.length < 8) return;
        var ce = r.children[iE], cf = r.children[iF]; if (!ce || !cf) return;
        var ke = est(ce.textContent), d = dias(cf.textContent), dem = ce.querySelector(".nvdem");
        if (ke && ke !== "enviad" && d !== null && d > 12){ nDem++; if (!primera) primera = r; var t = "⏱ con demora · " + d + " días"; if (!dem){ dem = document.createElement("span"); dem.className = "nvdem"; ce.appendChild(dem); } if (dem.textContent !== t) dem.textContent = t; }
        else if (dem) dem.remove();
      });
    });
    var ed = sr.querySelector(".edash");
    if (ed && sr.querySelector(".gs")){
      var kd = ed.querySelector(".nvdemk");
      if (!kd){ kd = document.createElement("div"); kd.className = "edt nvdemk"; kd.appendChild(document.createElement("b")); var sp2 = document.createElement("span"); sp2.textContent = "Con demora · +12 días"; kd.appendChild(sp2); ed.insertBefore(kd, ed.children[1] || null); kd.addEventListener("click", function(){ if (window.__nvPrimDem) window.__nvPrimDem.scrollIntoView({ behavior: "smooth", block: "center" }); }); }
      var bb = kd.querySelector("b"); if (bb.textContent !== String(nDem)) bb.textContent = nDem;
      window.__nvPrimDem = primera;
    }
  }
  function hoyPipe(){
    document.querySelectorAll("#list .hp-leg > div, #list .nvpk-ch").forEach(function(d){ var i = d.querySelector("i"); if (i) attr(i, est(d.textContent)); });
  }
  var HCSS = (function(){ var o = ""; for (var k in EST) o += "html:not(#x1):not(#x2) body #list .hp-leg i[data-nvst=" + k + "],html:not(#x1):not(#x2) body #list .nvpk-ch i[data-nvst=" + k + "]{background:" + EST[k][0] + "!important}"; return o; })();
  /* botones marrones de antes -> negro suave */
  function marron(c){ var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c || ""); if (!m || (m[4] !== undefined && +m[4] < .5)) return false; var r = m[1]/255, g = m[2]/255, b = m[3]/255, mx = Math.max(r,g,b), mn = Math.min(r,g,b), l = (mx+mn)/2, d = mx-mn; if (!d) return false; var s = l > .5 ? d/(2-mx-mn) : d/(mx+mn), h = mx === r ? ((g-b)/d + (g < b ? 6 : 0))*60 : mx === g ? ((b-r)/d+2)*60 : ((r-g)/d+4)*60; return (h <= 40 || h >= 345) && s > .06 && s < .5 && l > .12 && l < .5; }
  function botones(){
    document.querySelectorAll("button, a.btn, .fab").forEach(function(b){
      if (b.closest("nav.tabs")) return;
      var key = b.className + "|" + (b.getAttribute("aria-selected") || "") + "|" + (b.getAttribute("aria-pressed") || "");
      if (b.getAttribute("data-nvdkk") === key) return;
      if (!b.getClientRects().length) return;
      b.removeAttribute("data-nvdk"); b.setAttribute("data-nvdkk", key);
      if (marron(getComputedStyle(b).backgroundColor)) b.setAttribute("data-nvdk", "");
    });
  }
  /* en Nueva tarea, cada lista se muestra como botoncitos en una fila (el select sigue guardando el valor) */
  function pastillas(){
    document.querySelectorAll(".ob2-ov .ob2-fd").forEach(function(fd){
      var sel = fd.querySelector("select"); if (!sel) return;
      var row = fd.querySelector(".nvpl");
      if (row && row.children.length !== sel.options.length){ row.remove(); row = null; }
      if (!row){
        row = document.createElement("div"); row.className = "nvpl"; fd.classList.add("nvp"); sel.insertAdjacentElement("afterend", row);
        [].forEach.call(sel.options, function(o){ var b = document.createElement("button"); b.type = "button"; b.textContent = o.textContent; b.setAttribute("data-v", o.value);
          b.addEventListener("click", function(ev){ ev.preventDefault(); sel.value = o.value; sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true })); marcar(); });
          row.appendChild(b); });
        if (!sel.__nvpl){ sel.__nvpl = 1; sel.addEventListener("change", function(){ var r = fd.querySelector(".nvpl"); if (r) [].forEach.call(r.children, function(b){ b.classList.toggle("on", b.getAttribute("data-v") === sel.value); }); }); }
      }
      function marcar(){ [].forEach.call(row.children, function(b){ b.classList.toggle("on", b.getAttribute("data-v") === sel.value); }); }
      marcar();
    });
  }
  /* Mayoristas en el celu: las secciones juntas en un solo botón "Ver" */
  function mayCelu(){
    var seg = document.getElementById("nmwSeg"), sel = document.getElementById("nvMaySel");
    if (!seg){ if (sel) sel.remove(); return; }
    var sub = null;
    [].forEach.call(document.querySelectorAll("#list button"), function(b){ if (!sub && b.textContent.trim() === "Mails" && b.parentElement && [].some.call(b.parentElement.children, function(x){ return x.textContent.trim() === "Clientes"; })) sub = b.parentElement; });
    if (sub && !sub.hasAttribute("data-nvsub")) sub.setAttribute("data-nvsub", "");
    var on = seg.querySelector("button.on"), v = on ? (on.getAttribute("data-v") || "") : "cat";
    var cur = v === "cat" ? "cat" : v === "web" ? "web" : "cli";
    if (cur === "cli" && sub){ var bm = [].filter.call(sub.children, function(x){ return x.textContent.trim() === "Mails"; })[0]; if (bm && (bm.classList.contains("on") || bm.getAttribute("aria-selected") === "true" || getComputedStyle(bm).backgroundColor === "rgb(255, 255, 255)")) cur = "mails"; }
    if (!sel){
      sel = document.createElement("select"); sel.id = "nvMaySel";
      [["cat","Catálogo web"],["cli","Clientes"],["mails","Mails"],["web","Web mayorista"]].forEach(function(o){ var op = document.createElement("option"); op.value = o[0]; op.textContent = o[1]; sel.appendChild(op); });
      sel.addEventListener("change", function(){
        var x = sel.value, sg = document.getElementById("nmwSeg"); if (!sg) return;
        var dv = x === "cat" ? "cat" : x === "web" ? "web" : "";
        var b = sg.querySelector('button[data-v="' + dv + '"]'); if (b) b.click();
        if (x === "cli" || x === "mails") setTimeout(function(){ [].forEach.call(document.querySelectorAll("#list button"), function(bb){ if (bb.textContent.trim() === (x === "mails" ? "Mails" : "Clientes") && bb.parentElement && bb.parentElement.hasAttribute("data-nvsub")) bb.click(); }); }, 250);
      });
    }
    if (sel.previousElementSibling !== seg && sel.nextElementSibling !== seg) seg.insertAdjacentElement("afterend", sel);
    if (sel.value !== cur && document.activeElement !== sel) sel.value = cur;
  }
  function arreglos(){
    try { mayCelu(); } catch(e){}
    pastillas();
    botones();
    document.querySelectorAll("#list.pz .hp-row").forEach(function(r){ if (/^\s*Para responder/.test(r.textContent) && !r.hasAttribute("data-nvresp")) r.setAttribute("data-nvresp", ""); });
  }
  function todo(){
    try { arreglos(); hoja(document, CSS + HCSS); titulo(); saludo(); hoyPipe(); ventas(); if (window.__nvEstiloExtra) window.__nvEstiloExtra(); } catch(e){ window.__nvEstiloErr = e && e.message; }
  }
  var t = 0; new MutationObserver(function(){ clearTimeout(t); t = setTimeout(todo, 60); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  todo(); setInterval(todo, 1500);
})();
/* Hoy como el mockup: se arma una pantalla nueva y adentro se usan las mismas tarjetas de siempre (tareas, calendario, pedidos, recordatorios) */
(function(){
  if (window.__nvHoy3) return; window.__nvHoy3 = 1;
  var DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"], MES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  function el(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function txt(e){ return e ? e.textContent.replace(/\s+/g, " ").trim() : ""; }
  function poner(slot, node){ if (node && node.parentNode !== slot) slot.appendChild(node); }
  function kpi(box, cls, src, label, numSel, subFn){
    var c = box.querySelector("." + cls);
    if (!c){ c = el("button", "nvk " + cls); c.type = "button"; c.appendChild(el("small")); c.appendChild(el("b")); c.appendChild(el("span")); c.addEventListener("click", function(){ var s = c.__src; if (s) s.click(); }); box.appendChild(c); }
    c.__src = src;
    var l = label, n = src ? txt(src.querySelector(numSel)) : "", s = src ? subFn(src) : "";
    if (c.children[0].textContent !== l) c.children[0].textContent = l;
    if (c.children[1].textContent !== n) c.children[1].textContent = n;
    var sp = c.querySelector("span"); if (sp.textContent !== s) sp.textContent = s;
    return c;
  }
  function armar(){
    var list = document.getElementById("list");
    if (!list || !list.querySelector(":scope > .pz-top")){ if (list) list.classList.remove("nvhoy-on"); return; }
    var H = list.querySelector(":scope > #nvHoy");
    if (!H){
      H = el("div"); H.id = "nvHoy";
      H.innerHTML = '<header class="nvh3-top"><div><p class="nvh3-eb"></p><h1 class="nvh3-h1"></h1></div><div class="nvh3-act"></div></header>' +
        '<div class="nvh3-kpis"></div><div class="nvh3-grid"><div class="nvh3-l"></div><div class="nvh3-r"></div></div>';
      list.insertBefore(H, list.firstChild);
    }
    list.classList.add("nvhoy-on");
    var d = new Date();
    var eb = DIAS[d.getDay()] + " " + d.getDate() + " de " + MES[d.getMonth()];
    var e1 = H.querySelector(".nvh3-eb"); if (e1.textContent !== eb) e1.textContent = eb;
    var hi = txt(list.querySelector(".pz-hero .hi")), nom = (hi.split(",")[1] || "").replace(/[.\s]+$/, "").trim().toLowerCase() || "euge";
    var h1 = H.querySelector(".nvh3-h1"); if (!h1.querySelector("i") || h1.querySelector("i").textContent !== nom + "."){ h1.textContent = "hola, "; var i = el("i", null, nom + "."); h1.appendChild(i); }
    /* arriba a la derecha: clima y pendientes de la semana */
    var act = H.querySelector(".nvh3-act");
    var wx = list.querySelector(".pz-hero .pz-wx"), cl = act.querySelector(".nvh3-wx");
    var wt = wx ? txt(wx).split("·").slice(0, 2).join("·").replace(/\s+/g, " ").trim() : "";
    if (!cl){ cl = el("span", "nvh3-pill nvh3-wx"); act.appendChild(cl); }
    var m = /(\d+°)\s*(.*)/.exec(wt); var wtx = m ? "☀ " + m[1] + " · " + m[2].split("·")[0].trim() : wt;
    if (cl.textContent !== wtx) cl.textContent = wtx; cl.style.display = wtx ? "" : "none";
    var pend = [].filter.call(list.querySelectorAll(".pz-hero button"), function(b){ return /Pendientes/.test(b.textContent); })[0];
    if (pend){ pend.classList.add("nvh3-pill"); poner(act, pend); }
    /* fila de 4 números */
    var K = H.querySelector(".nvh3-kpis");
    kpi(K, "k1", list.querySelector(".nvh-k.hp-lila"), "Para hoy", "b", function(s){ return txt(s.querySelector(":scope > span:not(.hp-kt)")); });
    kpi(K, "k2", list.querySelector(".nvh-k.hp-rosa"), "A pagar en 7 días", "b", function(s){ return txt(s.querySelector(":scope > span:not(.hp-kt)")); });
    function parte(re){ var x = [].filter.call(list.querySelectorAll(".nvh-split > div"), function(y){ return re.test(txt(y.querySelector("small"))); })[0]; return x ? txt(x.querySelector("b")) : ""; }
    var k3 = kpi(K, "k3", list.querySelector(".nvh-hero"), "Facturado " + MES[d.getMonth()], ".nvh-big", function(){ var mi = parte(/minorista/i), ma = parte(/mayorista/i); return [mi && "minorista " + mi, ma && "mayorista " + ma].filter(Boolean).join(" · "); });
    var ch = k3.querySelector("em"), cht = txt(list.querySelector(".nvh-hero .nvh-chip")); if (!ch){ ch = el("em"); k3.insertBefore(ch, k3.children[2]); } if (ch.textContent !== cht) ch.textContent = cht;
    var sv = list.querySelector(".nvh-hero svg"); if (sv){ var old = k3.querySelector("svg"); var nw = sv.cloneNode(true); if (!old || old.outerHTML !== nw.outerHTML){ if (old) old.remove(); k3.appendChild(nw); } }
    var tk = [].filter.call(list.querySelectorAll(".nvh-split > div"), function(x){ return /ticket/i.test(txt(x.querySelector("small"))); })[0];
    kpi(K, "k4", list.querySelector(".kpi.hp-sky"), "Ventas " + MES[d.getMonth()], "b", function(s){ var t = tk ? txt(tk.querySelector("b")) : ""; return t ? "ticket promedio " + t : txt(s.querySelector(":scope > span:not(.hp-kt)")); });
    /* columnas: a la izquierda tareas y pedidos, a la derecha calendario y lo demás */
    var L = H.querySelector(".nvh3-l"), R = H.querySelector(".nvh3-r");
    poner(L, list.querySelector(".hp-hoy"));
    poner(R, list.querySelector(".pz-cal"));
    [].forEach.call(list.querySelectorAll(".pz-right > section.pz-c:not(.pz-cal):not(.pz-chat)"), function(s){ poner(R, s); });
    var F = H.querySelector(".nvh3-full"); if (!F){ F = el("div", "nvh3-full"); H.appendChild(F); }
    poner(F, list.querySelector(".nvpk"));
  }
  window.__nvHoy3Run = armar;
  var t = 0; new MutationObserver(function(){ clearTimeout(t); t = setTimeout(function(){ try { armar(); } catch(e){ window.__nvHoy3Err = e.message; } }, 50); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(function(){ try { armar(); } catch(e){} }, 1200);
  armar();
})();
