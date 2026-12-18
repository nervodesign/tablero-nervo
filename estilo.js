/* Estilo nuevo del tablero (dic 2026). Solo cambia cómo se ve: el contenido y las funciones quedan igual.
   Las hojas de estilo llevan id "nvtema-keep" para que el tema viejo no les cambie los colores. */
(function(){
  if (window.__nvEstilo) return; window.__nvEstilo = 1;
  var CSS = "/* Estilo nuevo (dic 2026): solo apariencia, el contenido y las funciones quedan igual */\nhtml:root{--bg:#F9F8F5!important;--surface:#fff!important;--sunk:#F4F2EE!important;--ink:#222!important;--muted:#8E877E!important;--line:#ECE9E3!important;--accent:#222!important;--btn:#222!important;--btn-h:#000!important;--r:22px!important;--rosa:#D8708C!important;--rosa-s:#F9E6EB!important;--cele:#2C6FA6!important;--cele-s:#E4EEF6!important}\nhtml:not(#x1):not(#x2) body{background:#F9F8F5!important;color:#222!important}\nhtml:not(#x1):not(#x2) body::before,html:not(#x1):not(#x2) body::after{display:none!important}\nnav.tabs{background:#FCFBF9!important;border-right:1px solid #ECE9E3!important}\n\n/* título de cada solapa */\nhtml:not(#x1):not(#x2) body h2#secTitle.nvt{font-size:44px!important;line-height:1!important;font-weight:600!important;letter-spacing:-.05em!important;text-transform:lowercase!important;color:#222!important;margin:4px 0 18px!important}\nhtml:not(#x1):not(#x2) body h2#secTitle.nvt i{font-style:normal;color:#D8708C}html:not(#x1):not(#x2) body h2#secTitle.nvt-fijo::after{content:\".\";color:#D8708C}\nhtml:not(#x1):not(#x2) body p.nvt-eb{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#8E877E;font-weight:500;margin:22px 0 6px}\n@media(max-width:760px){html:not(#x1):not(#x2) body h2#secTitle.nvt{font-size:34px!important}}\n\n/* tarjetas: sin plástico, bordes finos, esquinas suaves */\nhtml:not(#x1):not(#x2) body #list .pz-c,html:not(#x1):not(#x2) body #list .hp-card,html:not(#x1):not(#x2) body #list .card{border-radius:24px!important;box-shadow:none!important;border:1px solid #ECE9E3!important;background:#fff!important}\nhtml:not(#x1):not(#x2) body #list .kpi,html:not(#x1):not(#x2) body #list .hp-k{border-radius:22px!important;box-shadow:none!important;border:0!important;background-image:none!important;color:#222!important}\nhtml:not(#x1):not(#x2) body #list .hp-sage{background:#E5EEE7!important}html:not(#x1):not(#x2) body #list .hp-sky{background:#E4EEF6!important}html:not(#x1):not(#x2) body #list .hp-lila{background:#EEE9F5!important}html:not(#x1):not(#x2) body #list .hp-rosa{background:#F9E6EB!important}\nhtml:not(#x1):not(#x2) body #list .kpi *{color:#222!important}html:not(#x1):not(#x2) body #list .kpi span{color:#55524D!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero{background:#fff!important;background-image:none!important;color:#222!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero *{color:#222!important}html:not(#x1):not(#x2) body #list .nvh-hero .nvh-lab,html:not(#x1):not(#x2) body #list .nvh-hero span{color:#55524D!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero .nvh-chip{background:#F4F2EE!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero svg *{stroke:#2C6FA6!important}\n\n/* Hoy: saludo */\nhtml:not(#x1):not(#x2) body #list .pz-hero .hi{font-size:46px!important;font-weight:600!important;letter-spacing:-.05em!important;text-transform:lowercase!important;color:#222!important;line-height:1!important}\nhtml:not(#x1):not(#x2) body #list .pz-hero .hi b.nvn{color:#D8708C;font-weight:600}\nhtml:not(#x1):not(#x2) body #list .pz-hero .dt{font-size:11px!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#8E877E!important}\n\n/* botones */\nhtml:not(#x1):not(#x2) body #list .btn.pri,html:not(#x1):not(#x2) body .btn.pri,html:not(#x1):not(#x2) body #sheetHost .btn.pri{background:#222!important;color:#F9F8F5!important;border-radius:999px!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body #list .btn,html:not(#x1):not(#x2) body #sheetHost .btn{border-radius:999px!important}\nhtml:not(#x1):not(#x2) body #list input:not([type=checkbox]):not([type=radio]),html:not(#x1):not(#x2) body #list select,html:not(#x1):not(#x2) body #list textarea{border-radius:14px!important}\n\n/* sacamos \"Para responder\" */\n.chrsp,.hp-resp,.hp-chr{display:none!important}\n\nhtml:not(#x1):not(#x2) body #list .nvh-hero .nvh-split>div{background:#F9F8F5!important;box-shadow:none!important;border:0!important;border-radius:16px!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero .nvh-bar{background:#ECE9E3!important}html:not(#x1):not(#x2) body #list .nvh-hero .nvh-bar em{background:#D8708C!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero b,html:not(#x1):not(#x2) body #list .nvh-hero .nvh-big{color:#222!important;-webkit-text-fill-color:#222!important}\nhtml:not(#x1):not(#x2):not(#x3) body .nvmov-chip{background:#F3EFE8!important;color:#4A4540!important;border-color:#E9E3D9!important}\nhtml:not(#x1):not(#x2):not(#x3) body [data-nvdk]{background:#222!important;background-image:none!important;border-color:#222!important;color:#F9F8F5!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2):not(#x3) body [data-nvdk] *{color:#F9F8F5!important}\n\n/* Nueva tarea / editar tarea: tarjeta flotante con margen, botoncitos en una fila, notas grandes */\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-pn{position:fixed!important;top:16px!important;right:16px!important;bottom:16px!important;left:auto!important;width:min(600px,calc(100vw - 32px))!important;max-height:none!important;height:auto!important;border-radius:26px!important;border:0!important;box-shadow:0 18px 50px rgba(0,0,0,.14)!important;background:#fff!important;overflow:auto!important;padding:24px 28px!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-pnh b{font-size:11px!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#8E877E!important;font-weight:500!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-cl{width:34px!important;height:34px!important;border-radius:50%!important;border:1px solid #ECE9E3!important;background:#fff!important;color:#8E877E!important}\nhtml:not(#x1):not(#x2) body .ob2-ov textarea.ob2-ti{font-size:26px!important;font-weight:600!important;letter-spacing:-.03em!important;line-height:1.2!important;min-height:2.6em!important;border:1px solid #ECE9E3!important;border-radius:16px!important;background:#FCFBF9!important;padding:12px 16px!important;margin:14px 0 8px!important;color:#222!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body .ob2-ov textarea.ob2-ti::placeholder{color:#C9C2B8!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fs{display:block!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd{display:grid!important;grid-template-columns:92px minmax(0,1fr)!important;align-items:center!important;gap:12px!important;padding:9px 0!important;border-top:1px solid #F2EFEA!important;margin:0!important;width:auto!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd small{font-size:12px!important;color:#8E877E!important;text-transform:none!important;letter-spacing:0!important;margin:0!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd.nvp select{display:none!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd input{border:1px solid #ECE9E3!important;border-radius:999px!important;padding:6px 12px!important;background:#fff!important;justify-self:start}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl{display:flex;gap:5px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl::-webkit-scrollbar{display:none}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl button{flex:none!important;border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:6px 11px!important;font:inherit!important;font-size:12.5px!important;color:#55524D!important;white-space:nowrap!important;cursor:pointer;min-height:0!important;height:auto!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl button.on{background:#222!important;color:#F9F8F5!important;border-color:#222!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvrd{display:grid!important;grid-template-columns:92px repeat(7,auto)!important;justify-content:start!important;align-items:center;gap:5px!important;padding:9px 0!important;border-top:1px solid #F2EFEA!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvrd small{font-size:12px!important;color:#8E877E!important;margin-right:7px}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvrd button{width:34px!important;height:34px!important;min-width:0!important;padding:0!important;border-radius:50%!important;font-size:11.5px!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-sec span{font-size:12px!important;letter-spacing:0!important;text-transform:none!important;color:#8E877E!important}\nhtml:not(#x1):not(#x2) body .ob2-ov textarea.ob2-nt{min-height:150px!important;border:1px solid #ECE9E3!important;border-radius:16px!important;background:#FCFBF9!important;padding:12px 14px!important;font-size:14px!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-pft .ob2-b1{border-radius:999px!important;padding:11px 22px!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-size:12px!important}\n@media(max-width:760px){\n html:not(#x1):not(#x2) body .ob2-ov .ob2-pn{top:auto!important;left:12px!important;right:12px!important;bottom:12px!important;width:auto!important;max-height:calc(100dvh - 70px)!important;padding:18px 18px 16px!important}\n html:not(#x1):not(#x2) body .ob2-ov textarea.ob2-ti{font-size:21px!important}\n html:not(#x1):not(#x2) body .ob2-ov .ob2-fd{grid-template-columns:66px minmax(0,1fr)!important;gap:8px!important;padding:7px 0!important}\n html:not(#x1):not(#x2) body .ob2-ov .nvrd{grid-template-columns:66px repeat(7,auto)!important;gap:4px!important}\n html:not(#x1):not(#x2) body .ob2-ov .nvrd button{width:30px!important;height:30px!important}\n html:not(#x1):not(#x2) body .ob2-ov textarea.ob2-nt{min-height:120px!important}\n}\n\n/* Mayoristas: secciones como pastillas; en el celu un solo botón \"Ver\" */\nhtml:not(#x1):not(#x2) body #nmwSeg button{border-radius:999px!important;border:1px solid #ECE9E3!important;background:#fff!important;color:#55524D!important}\nhtml:not(#x1):not(#x2) body #nmwSeg button.on{background:#222!important;color:#F9F8F5!important;border-color:#222!important}\n#nvMaySel{display:none}\n@media(max-width:760px){\n html:not(#x1):not(#x2) body #nmwSeg,html:not(#x1):not(#x2) body #list [data-nvsub]{display:none!important}\n html:not(#x1):not(#x2) body #nvMaySel{display:block;width:100%;margin:4px 0 14px;-webkit-appearance:none;appearance:none;background:#222 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23F9F8F5' stroke-width='1.6'/%3E%3C/svg%3E\") no-repeat right 18px center;color:#F9F8F5;border:0;border-radius:999px;padding:13px 44px 13px 20px;font:inherit;font-size:15px}\n}\n\nhtml:not(#a1):not(#a2):not(#a3) body .bz-st{display:none!important}\nhtml:not(#a1):not(#a2):not(#a3) body #list>.bz-top{justify-content:flex-end!important}\n\n/* Hoy armado como el mockup */\nhtml:not(#b1):not(#b2):not(#b3) body main#list.nvhoy-on{display:block!important}\nhtml:not(#b1):not(#b2):not(#b3) body main#list.nvhoy-on>:not(#nvHoy):not(aside.cal){display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body main#list:not(.nvhoy-on)>#nvHoy{display:none!important}\n#nvHoy{font-family:Outfit,system-ui,sans-serif;color:#222;display:flex;flex-direction:column;gap:16px;padding-bottom:40px}\n#nvHoy .nvh3-top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}\n#nvHoy .nvh3-eb{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#8E877E;font-weight:500;margin:0}\n#nvHoy .nvh3-h1{font-size:46px;line-height:1;font-weight:600;letter-spacing:-.05em;margin:8px 0 0;color:#222}\n#nvHoy .nvh3-h1 i{font-style:normal;color:#D8708C}\n#nvHoy .nvh3-act{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvh3-pill{display:inline-flex!important;align-items:center;border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:9px 16px!important;font-size:11.5px!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-weight:500!important;color:#222!important;box-shadow:none!important;margin:0!important;white-space:nowrap}\n#nvHoy .nvh3-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:4px;border-radius:24px;padding:18px 20px 16px;background:#fff;border:1px solid #ECE9E3;min-width:0}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk.k1{background:#F9E6EB;border-color:transparent}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk.k3{background:#E4EEF6;border-color:transparent}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk small{font-size:12.5px;color:#55524D}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:30px;font-weight:600;letter-spacing:-.035em;line-height:1.1;margin-top:4px;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk span{font-size:12px;color:#8E877E}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg{width:100%!important;height:30px!important;margin-top:6px;display:block}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg .nvh-ar{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg .nvh-ln{fill:none!important;stroke:#2C6FA6!important;stroke-width:2!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg .nvh-pt{fill:#2C6FA6!important;stroke:none!important}\n#nvHoy .nvh3-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:16px;align-items:start}\n#nvHoy .nvh3-l,#nvHoy .nvh3-r{display:flex;flex-direction:column;gap:16px;min-width:0}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-card,html:not(#b1):not(#b2):not(#b3) body #nvHoy .pz-c,html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvpk{border-radius:24px!important;border:1px solid #ECE9E3!important;box-shadow:none!important;background:#fff!important;margin:0!important;width:auto!important;max-width:none!important}\n@media(max-width:900px){\n #nvHoy .nvh3-kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n #nvHoy .nvh3-grid{grid-template-columns:minmax(0,1fr)}\n #nvHoy .nvh3-h1{font-size:36px}\n html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:22px}\n html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{padding:14px 16px}\n}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{padding:16px 18px 14px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:28px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg{height:24px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-h>.hp-ic{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-h>b{font-size:19px!important;font-weight:600!important;letter-spacing:-.025em!important;text-transform:lowercase!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-hoytx b{font-size:12.5px!important;font-weight:400!important;color:#8E877E!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-ring{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy,html:not(#b1):not(#b2):not(#b3) body #nvHoy .pz-c,html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvpk{padding:20px 24px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk em{font-style:normal;font-size:12px;color:#55524D}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvh3-act,html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvh3-full{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{min-height:0!important;justify-content:flex-start}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item{padding:10px 0!important;margin:0!important;min-height:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;border:0!important;border-top:1px solid #F0EDE8!important;align-items:center!important;gap:12px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .check{width:20px!important;height:20px!important;min-width:20px!important;flex:0 0 20px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .title{font-size:14.5px!important;font-weight:400!important;line-height:1.35!important;color:#222!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .note{font-size:12px!important;color:#8E877E!important;margin-top:1px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .meta{margin-top:3px!important;gap:4px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .pill{font-size:11px!important;padding:1px 8px!important;line-height:1.5!important;min-height:0!important}\n#nvHoy .nvh3-ped{background:#fff;border:1px solid #ECE9E3;border-radius:24px;padding:20px 24px}\n#nvHoy .nvp-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:14px}\n#nvHoy .nvp-h b{font-size:19px;font-weight:600;letter-spacing:-.025em;color:#222}\n#nvHoy .nvp-h span{font-size:12.5px;color:#8E877E}\n#nvHoy .nvp-bar{display:flex;gap:3px;height:8px}\n#nvHoy .nvp-bar i{display:block;height:100%;border-radius:99px;min-width:8px}\n#nvHoy .nvp-leg{display:flex;flex-wrap:wrap;gap:6px 16px;margin:12px 0 6px;font-size:12.5px;color:#55524D}\n#nvHoy .nvp-leg span{display:inline-flex;align-items:center;gap:6px}\n#nvHoy .nvp-leg i{width:7px;height:7px;border-radius:50%;display:inline-block}\n#nvHoy .nvp-leg b{font-weight:600;color:#222}\n#nvHoy .nvp-r{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.5fr) 104px 64px;gap:14px;align-items:center;padding:9px 0;border-top:1px solid #F0EDE8;cursor:pointer}\n#nvHoy .nvp-r b{display:block;font-size:14px;font-weight:500;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#nvHoy .nvp-r small{display:block;font-size:12px;color:#8E877E;white-space:nowrap}\n#nvHoy .nvp-p{font-size:13.5px;color:#55524D;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#nvHoy .nvp-r em{justify-self:start;font-style:normal;font-size:12px;padding:3px 10px;border-radius:99px;white-space:nowrap}\n#nvHoy .nvp-r .nvp-d{text-align:right}\n#nvHoy .nvp-r .nvp-d.tarde{color:#B23A30}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvp-ver{all:unset;box-sizing:border-box;cursor:pointer;margin-top:14px;display:inline-block;border:1px solid #ECE9E3;border-radius:99px;padding:9px 18px;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;font-weight:500;color:#222;background:#fff}\n#nvHoy [data-st=revisar] i,#nvHoy .nvp-bar i[data-st=revisar]{background:#B9AEA2}\n#nvHoy [data-st=hacer] i,#nvHoy .nvp-bar i[data-st=hacer]{background:#D9534F}\n#nvHoy [data-st=proceso] i,#nvHoy .nvp-bar i[data-st=proceso]{background:#E2B33C}\n#nvHoy [data-st=embalar] i,#nvHoy .nvp-bar i[data-st=embalar]{background:#2C6FA6}\n#nvHoy [data-st=listo] i,#nvHoy .nvp-bar i[data-st=listo]{background:#8A6BB8}\n#nvHoy em[data-st=revisar]{background:#F1EEE9;color:#55524D}\n#nvHoy em[data-st=hacer]{background:#F8E1DF;color:#A23B32}\n#nvHoy em[data-st=proceso]{background:#FBF0C8;color:#7A5D0F}\n#nvHoy em[data-st=embalar]{background:#E1ECF7;color:#2C5A82}\n#nvHoy em[data-st=listo]{background:#ECE5F6;color:#5E4A78}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item{align-items:flex-start!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg{border:0!important;background:none!important;box-shadow:none!important;outline:0!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:26px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{padding:15px 18px 14px}\n@media(min-width:901px){#nvHoy{zoom:.9}}\n#nvHoy .nvh3-pag{background:#fff;border:1px solid #ECE9E3;border-radius:24px;padding:20px 24px}\n#nvHoy .nvg-r{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:11px 0;border-top:1px solid #F0EDE8;cursor:pointer}\n#nvHoy .nvg-r b{display:block;font-size:14px;font-weight:500;color:#222}\n#nvHoy .nvg-r small{display:block;font-size:12px;color:#8E877E;margin-top:1px}\n#nvHoy .nvg-r strong{font-size:14px;font-weight:600;color:#222;white-space:nowrap}\n#nvHoy .nvg-v{font-size:13px;color:#8E877E;padding:10px 0 2px;border-top:1px solid #F0EDE8}\n/* Tareas: menos cosas arriba */\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sum{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin:0 0 12px!important;grid-template-columns:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm{flex:0 0 auto!important;display:inline-flex!important;align-items:center!important;gap:6px!important;padding:7px 14px!important;border-radius:999px!important;min-height:0!important;height:auto!important;box-shadow:none!important;border:1px solid #ECE9E3!important;background:#fff!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm>div{display:flex!important;align-items:baseline!important;gap:6px!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm .ob2-sq,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm .ob2-ring,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm span{display:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm small{font-size:12.5px!important;letter-spacing:0!important;text-transform:lowercase!important;color:#55524D!important;order:2!important;font-weight:400!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm b{font-size:14px!important;font-weight:600!important;color:#222!important;order:1!important;line-height:1.2!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sec{display:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin:0 0 16px!important;grid-template-columns:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>*{flex:0 0 auto!important;display:inline-flex!important;flex-direction:row!important;align-items:center!important;gap:8px!important;padding:7px 14px!important;border-radius:999px!important;min-height:0!important;height:auto!important;width:auto!important;box-shadow:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-obh,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-obs,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-bar,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-avs,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* small{display:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* b{font-size:13.5px!important;font-weight:500!important;margin:0!important;line-height:1.2!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-obf{margin:0!important;font-size:12px!important;color:#8E877E!important;padding:0!important;border:0!important}\nhtml:not(#c1):not(#c2):not(#c3):not(#c4) body #list .ob2 .ob2-sum,html:not(#c1):not(#c2):not(#c3):not(#c4) body #list .ob2 .ob2-objs>* .ob2-obf{display:none!important}\n@media(min-width:901px){html:not(#c1):not(#c2):not(#c3):not(#c4) body .wrap>#nplSeg{margin:-64px 0 28px auto!important;width:max-content!important;position:relative!important;z-index:2!important}}\nhtml:not(#c1):not(#c2):not(#c3):not(#c4) body #list .ob2 .ob2-objs{flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none!important}\nhtml:not(#c1):not(#c2):not(#c3):not(#c4) body #list .ob2 .ob2-objs>*{padding:7px 13px!important}\n/* Chat como el mockup */\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat{background:transparent!important;gap:16px!important;box-shadow:none!important;border:0!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important;padding:14px 12px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chsq{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:999px!important;box-shadow:none!important;padding:10px 16px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.chb,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc #nluChb{background:transparent!important;border:0!important;box-shadow:none!important;border-radius:16px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.chb.on,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.chb:hover,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc #nluChb:hover{background:#F6F3EE!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chp{display:block!important;font-size:12.5px!important;color:#8E877E!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chl1{font-weight:500!important;color:#222!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chtm{font-size:11.5px!important;color:#8E877E!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chn,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc #nluBadge{background:#D8708C!important;color:#fff!important;border-radius:999px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.nvg{background:transparent!important;box-shadow:none!important;border:0!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.nvg .nvgn{font-size:11px!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#8E877E!important;font-weight:500!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chb:not(.nvmovtop)>.chi{width:36px!important;height:36px!important;min-width:36px!important;border-radius:11px!important;display:grid!important;place-items:center!important;background-image:linear-gradient(rgba(255,255,255,.74),rgba(255,255,255,.74))!important;box-shadow:none!important;margin:0 10px 0 0!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chb:not(.nvmovtop)>.chi::before{content:attr(data-l);font-size:15px;font-weight:600;color:#55524D}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmain{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important;overflow:hidden!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chtt{background:#fff!important;border-bottom:1px solid #ECE9E3!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chtt>b{font-size:19px!important;font-weight:600!important;letter-spacing:-.02em!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chtt .nvib{background:#fff!important;border:1px solid #ECE9E3!important;box-shadow:none!important;border-radius:999px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chlist{background:#FAF8F5!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:18px!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg.mio{background:#F6E1E7!important;border-color:transparent!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat form.chf{background:#fff!important;border-top:1px solid #ECE9E3!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat form.chf textarea{background:#F6F3EE!important;border:1px solid #ECE9E3!important;border-radius:22px!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat form.chf .nvr,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat form.chf .chatt{background:#fff!important;border:1px solid #ECE9E3!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg.mio .nvmovchip{background:#fff!important;border:1px solid #E7B9C8!important;font-weight:600!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg.mio .nvmovchip.pen{color:#A23B5C!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chb:not(.nvmovtop)>.chi::after{content:none!important;display:none!important}\n@media(max-width:900px){html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg{width:auto!important;max-width:86%!important;margin:6px 12px!important}html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg.mio{margin-left:auto!important}html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg:not(.mio){margin-right:auto!important}}\n/* Tareas en celu: una linea por tarea */\n@media(max-width:900px){\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th){display:grid!important;grid-template-columns:22px minmax(0,1fr) auto 20px!important;grid-template-areas:\"ck tt who x\" \"ck ch ch ch\"!important;align-items:center!important;gap:4px 10px!important;padding:10px 12px!important;min-height:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-ck{grid-area:ck!important;align-self:start!important;margin-top:1px!important;width:20px!important;height:20px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-tt{grid-area:tt!important;min-width:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-tt b{font-size:14.5px!important;font-weight:500!important;line-height:1.3!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-who{grid-area:who!important;font-size:0!important;gap:0!important;padding:0!important;background:none!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-who .ob2-av{width:26px!important;height:26px!important;min-width:26px!important;font-size:11px!important;margin:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-who .ob2-av.x{width:auto!important;min-width:34px!important;padding:0 7px!important;border-radius:999px!important;font-size:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-who .ob2-av.x::after{content:\"E&P\";font-size:10.5px;font-weight:600;font-style:normal}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-chip{grid-area:ch!important;justify-self:start!important;font-size:12px!important;padding:2px 8px!important;min-height:0!important;height:auto!important;margin:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-chip .nvrep{width:18px!important;height:18px!important;min-width:18px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-x{grid-area:x!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-esel,html:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-pr,html:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-ps{display:none!important}\n}\nhtml:not(#e1):not(#e2):not(#e3) body #filters select.nvquien{display:none}\n@media(max-width:900px){\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2){display:flex!important;flex-wrap:wrap!important;align-items:center!important;column-gap:8px!important}\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2)>*{flex:0 0 100%!important;min-width:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2)>#nplSeg{flex:0 0 auto!important;width:auto!important;margin:0 0 12px!important}\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2)>#nplSeg>button{padding:7px 12px!important;font-size:13px!important}\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2)>#filters{flex:1 1 0!important;width:auto!important;margin:0 0 12px!important;justify-content:flex-end!important;flex-wrap:nowrap!important;align-items:center!important;gap:6px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #filters .chipbtn{display:none!important}\nhtml:not(#e1):not(#e2):not(#e3) body #filters select.nvquien{display:block!important;-webkit-appearance:none;appearance:none;border:1px solid #ECE9E3;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%2355524D' stroke-width='1.5'/%3E%3C/svg%3E\") no-repeat right 11px center;border-radius:999px;padding:7px 28px 7px 12px;font:inherit;font-size:13px;color:#222;max-width:120px}\nhtml:not(#e1):not(#e2):not(#e3) body #filters #tkIA{flex:0 0 auto!important;width:auto!important;margin:0!important;font-size:0!important;padding:7px 10px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #filters #tkIA::after{content:\"✨\";font-size:15px}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-seg{display:none!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dh{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:10px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dhl{flex:1 1 auto!important;min-width:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dhl .ob2-sq.big{display:none!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dhl h2{font-size:17px!important;margin:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dhl .ob2-mu{font-size:12px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dha{flex:0 0 auto!important;display:flex!important;flex-wrap:nowrap!important;gap:6px!important;margin:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dha .ob2-b2{font-size:0!important;padding:7px 11px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dha .ob2-b2::after{content:\"✎\";font-size:15px}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dha .ob2-b1{padding:7px 12px!important;font-size:13px!important;white-space:nowrap!important}\n}\n@media(max-width:900px){html:not(#f1):not(#f2) body header.top{background:rgba(249,248,245,.94)!important}}\n@media(max-width:900px){html:not(#f1):not(#f2):not(#f3) body #list>.bz-top{display:none!important}}\nhtml:not(#f1):not(#f2):not(#f3) body #toastHost .toast:has(a[href*=\"wa.me\"]){display:none!important}\n/* Tienda web como el mockup */\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-top{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:16px!important;margin:-64px 0 24px auto!important;background:transparent!important;box-shadow:none!important;border:0!important;padding:0!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-sw{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:999px!important;padding:4px!important;box-shadow:none!important;gap:2px!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-sw>button{border-radius:999px!important;padding:8px 18px!important;background:transparent!important;color:#55524D!important;box-shadow:none!important;border:0!important;font-size:14px!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-sw>button[aria-pressed=true],html:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-sw>button.on{background:#222!important;color:#F9F8F5!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-rf{color:#55524D!important;text-decoration:underline!important;text-underline-offset:4px!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-kpi{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important;padding:26px 32px!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-kpi .web-kn{font-size:40px!important;font-weight:600!important;letter-spacing:-.03em!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-kpi>span:not(.web-kn):not(.web-km){color:#55524D!important;font-size:16px!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-kpi .web-km{background:#F3EFE8!important;border-radius:999px!important;padding:6px 16px!important;color:#4A4540!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb>.hoy-h>span:first-child{font-size:21px!important;font-weight:600!important;letter-spacing:-.025em!important;text-transform:lowercase!important;color:#222!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-card{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important;padding:20px 22px!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-card::before,html:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-card::after{display:none!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-h b{font-size:17px!important;font-weight:600!important;letter-spacing:-.015em!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-tot{background:none!important;border:0!important;padding:0!important;font-size:17px!important;font-weight:600!important;color:#222!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-chip{border-radius:999px!important;padding:3px 10px!important;font-size:12px!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-cart{background:#FAF8F5!important;border:1px solid #F0EDE8!important;border-radius:18px!important;box-shadow:none!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-img,html:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-img img{border-radius:12px!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-two .btn{background:#fff!important;color:#222!important;border:1px solid #ECE9E3!important;border-radius:999px!important;box-shadow:none!important;text-transform:uppercase!important;letter-spacing:.08em!important;font-size:12px!important;font-weight:500!important;padding:10px 12px!important}\nhtml:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-ac .btn-link,html:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-inf a{color:#55524D!important;text-underline-offset:4px!important}\n@media(max-width:900px){html:not(#g1):not(#g2):not(#g3) body #list.nvweb .web-top{margin:0 0 16px!important;justify-content:space-between!important}}\n@media(min-width:901px){html:not(#f1):not(#f2):not(#f3) body .wrap>header.top .brand{display:none!important}}\n@media(max-width:900px){html:not(#f1):not(#f2):not(#f3) body header.top .brand h1 img.logo,html:not(#f1):not(#f2):not(#f3) body header.top .brand #srchBtn,html:not(#f1):not(#f2):not(#f3) body header.top .brand #whoBtn{display:none!important}html:not(#f1):not(#f2):not(#f3) body header.top .brand h1 .wm{font-size:12px!important;letter-spacing:.22em!important;font-weight:500!important;color:#8E877E!important;margin:0!important}}\n@media(max-width:900px){html:not(#f1):not(#f2):not(#f3) body .wrap:not(:has(#list.nvhoy-on))>header.top .brand{display:none!important}}\n@media(max-width:900px){\n #nvHoy .nvp-r{grid-template-columns:minmax(0,1fr) auto;gap:4px 10px}\n #nvHoy .nvp-r .nvp-p{grid-column:1;grid-row:2}\n #nvHoy .nvp-r .nvp-d{grid-column:2;grid-row:2}\n #nvHoy .nvh3-ped{padding:18px}\n}\n";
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
      "@media(max-width:900px){" + P + ".tabs.nv2{flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none!important}" + P + ".tabs.nv2 .nv2-mw," + P + ".tabs.nv2 .nv2-menu{display:contents!important}" + P + ".tabs.nv2 .nv2-mas," + P + ".tabs.nv2 .nv2-mw>button:not(.bt){display:none!important}" + P + ".tabs.nv2 .bt{flex:0 0 auto!important;white-space:nowrap!important;padding:7px 14px!important;font-size:13px!important}" +
      P + ".edash{display:none!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:8px!important;scrollbar-width:none!important;grid-template-columns:none!important}" + P + ".edash .edt{flex:0 0 auto!important;min-width:112px!important;width:auto!important;padding:8px 12px!important;border-radius:16px!important;min-height:0!important}" + P + ".edash .edt span{font-size:11.5px!important;white-space:nowrap!important}" + P + ".edash .edt b{font-size:18px!important}}" +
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
    var fijo = txt === "Proveedores y pagos" || txt === "Luci";
    var partes = txt.split("·"), main = partes[0].trim(), rest = partes.slice(1).join("·").trim();
    if (!main) return;
    var k = main.toLowerCase(), g = GRUPO[k] || GRUPO[k.replace(/\s+\d{4}$/, "")] || "";
    var d = new Date(), eb = [g, rest || (MES[d.getMonth()] + " " + d.getFullYear())].filter(Boolean).join(" · ");
    h.classList.add("nvt");
    if (fijo) h.classList.add("nvt-fijo"); else { h.classList.remove("nvt-fijo"); h.textContent = main.toLowerCase(); var i = document.createElement("i"); i.textContent = "."; h.appendChild(i); }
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
      if (!primera && window.matchMedia && window.matchMedia("(max-width:900px)").matches && window.__nv && window.__nv.S && window.__nv.S.bzData && Array.isArray(window.__nv.S.bzData.min)){ var hy = new Date(); hy.setHours(12, 0, 0, 0); nDem = window.__nv.S.bzData.min.filter(function(x){ if (!/hacer|proceso|embalar|listo/i.test(String(x.env || ""))) return false; var t = Date.parse(String(x.fecha || "") + "T12:00:00"); return !isNaN(t) && Math.round((hy - t) / 864e5) > 12; }).length; }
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
      var key = b.className.replace(/\bnv27-dk\b/g, "").replace(/\s+/g, " ").trim() + "|" + (b.getAttribute("aria-selected") || "") + "|" + (b.getAttribute("aria-pressed") || "");
      if (b.getAttribute("data-nvdkk") === key) return;
      if (!b.getClientRects().length) return;
      b.removeAttribute("data-nvdk"); b.setAttribute("data-nvdkk", key);
      var dk27 = b.classList.contains("nv27-dk"); if (dk27) b.classList.remove("nv27-dk");
      var esMarron = marron(getComputedStyle(b).backgroundColor);
      if (dk27) b.classList.add("nv27-dk");
      if (esMarron) b.setAttribute("data-nvdk", "");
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
        [].forEach.call(sel.options, function(o){ var b = document.createElement("button"); b.type = "button"; b.textContent = o.textContent; b.setAttribute("data-v", o.value); if (/grass/i.test(o.textContent) && sel.value !== o.value) b.style.display = "none";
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
    var l = label, n = src ? (typeof numSel === "function" ? numSel(src) : txt(src.querySelector(numSel))) : "", s = src ? subFn(src) : "";
    if (c.children[0].textContent !== l) c.children[0].textContent = l;
    if (c.children[1].textContent !== n) c.children[1].textContent = n;
    var sp = c.querySelector("span"); if (sp.textContent !== s) sp.textContent = s;
    return c;
  }
  var ST = [["revisar","Por revisar"],["hacer","Para hacer"],["proceso","En proceso"],["embalar","Para embalar"],["listo","Listo"]];
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function stk(e){ e = String(e || "").toLowerCase(); return /revisar/.test(e) ? "revisar" : /hacer/.test(e) ? "hacer" : /proceso/.test(e) ? "proceso" : /embalar/.test(e) ? "embalar" : /listo/.test(e) ? "listo" : ""; }
  function pedidos(L, list){
    var S = window.__nv && window.__nv.S, rows = S && S.bzData && S.bzData.min;
    var P = L.querySelector(":scope > .nvh3-ped");
    if (!P){
      P = el("section", "nvh3-ped");
      P.innerHTML = '<div class="nvp-h"><b>pedidos en camino</b><span></span></div><div class="nvp-bar"></div><div class="nvp-leg"></div><div class="nvp-ls"></div><button type="button" class="nvp-ver">Ver todos en Nervo 2026</button>';
      P.addEventListener("click", function(ev){ if (ev.target.closest(".nvp-ver, .nvp-r")){ var b = document.querySelector(".nvpk-ver"); if (b) b.click(); } });
    }
    poner(L, P);
    if (!Array.isArray(rows)){ P.style.display = "none"; return; }
    P.style.display = "";
    var hoy = new Date(); hoy.setHours(12, 0, 0, 0); var c = { revisar: 0, hacer: 0, proceso: 0, embalar: 0, listo: 0 };
    var ch = [].filter.call(list.querySelectorAll(".nvpk-ch"), function(x){ return /revisar/i.test(txt(x)); })[0];
    if (ch){ var mm = /(\d+)\s*$/.exec(txt(ch)); c.revisar = mm ? +mm[1] : 0; }
    var act = rows.filter(function(r){ var k = stk(r.env); return k && k !== "revisar"; });
    function dias(f){ var t = Date.parse(String(f || "") + "T12:00:00"); return isNaN(t) ? null : Math.round((hoy - t) / 864e5); }
    act.forEach(function(r){ c[stk(r.env)]++; });
    var orden = { hacer: 0, proceso: 1, embalar: 2, listo: 3 };
    act.sort(function(a, b){ return (orden[stk(a.env)] - orden[stk(b.env)]) || String(a.fecha || "").localeCompare(String(b.fecha || "")); });
    var tot = c.revisar + act.length, tarde = act.filter(function(r){ var x = dias(r.fecha); return x !== null && x > 12; }).length;
    var h = (tot === 1 ? "1 pedido" : tot + " pedidos") + (tarde ? " · " + tarde + " con demora" : "");
    var bar = "", leg = "";
    ST.forEach(function(s){ if (!c[s[0]]) return; bar += '<i data-st="' + s[0] + '" style="flex-grow:' + c[s[0]] + '"></i>'; leg += '<span data-st="' + s[0] + '"><i></i>' + s[1] + ' <b>' + c[s[0]] + '</b></span>'; });
    var ls = act.slice(0, 7).map(function(r){
      var k = stk(r.env), x = dias(r.fecha), f = String(r.fecha || "").split("-"), lab = ST.filter(function(s){ return s[0] === k; })[0][1];
      var fe = f.length === 3 ? (+f[2]) + " " + MES[+f[1] - 1].slice(0, 3) : "";
      var pr = (r.prods || [])[0] || "";
      return '<div class="nvp-r"><div><b>' + esc(r.cliente || "—") + '</b><small>' + esc([r.num || r.venta, fe].filter(Boolean).join(" · ")) + '</small></div><span class="nvp-p">' + esc(pr) + '</span><em data-st="' + k + '">' + lab + '</em><small class="nvp-d' + (x !== null && x > 12 ? " tarde" : "") + '">' + (x === null ? "" : x <= 0 ? "hoy" : "hace " + x + " d") + '</small></div>';
    }).join("");
    var key = h + bar + leg + ls;
    if (P.__k !== key){
      P.__k = key;
      P.querySelector(".nvp-h span").textContent = h;
      P.querySelector(".nvp-bar").innerHTML = bar;
      P.querySelector(".nvp-leg").innerHTML = leg;
      P.querySelector(".nvp-ls").innerHTML = ls;
    }
  }
  function pagos(R, list){
    var P = R.querySelector(":scope > .nvh3-pag");
    if (!P){
      P = el("section", "nvh3-pag");
      P.innerHTML = '<div class="nvp-h"><b>pagos de la semana</b><span></span></div><div class="nvg-ls"></div>';
      P.addEventListener("click", function(ev){ var r = ev.target.closest(".nvg-r"); if (r && r.__src) r.__src.click(); });
    }
    poner(R, P);
    var minis = [];
    [].forEach.call(list.querySelectorAll("section.pz-c"), function(s){
      if (s.closest("#nvHoy")) return;
      var hh = txt(s.querySelector(".hoy-h"));
      if (!/debe|grass|pag|venc/i.test(hh) || /resumen/i.test(hh)) return;
      [].forEach.call(s.querySelectorAll("button.mini"), function(m){ minis.push(m); });
    });
    var tot = 0, noms = [], html = minis.map(function(m){
      var t = txt(m.querySelector(".mt b")), sub = txt(m.querySelector(".mt > span")), mv = txt(m.querySelector(".mv"));
      var i = t.indexOf(":"); if (i > 0){ sub = [t.slice(i + 1).trim(), sub].filter(Boolean).join(" · "); t = t.slice(0, i); }
      tot += +(mv.replace(/[^\d]/g, "")) || 0; noms.push(t);
      return '<div class="nvg-r"><div><b>' + esc(t) + '</b><small>' + esc(sub) + '</small></div><strong>' + esc(mv) + '</strong></div>';
    }).join("") || '<div class="nvg-v">No hay pagos para esta semana.</div>';
    var h = tot ? "$ " + tot.toLocaleString("es-AR") : "";
    if (P.__k !== h + html){ P.__k = h + html; P.querySelector(".nvp-h span").textContent = h; P.querySelector(".nvg-ls").innerHTML = html; }
    [].forEach.call(P.querySelectorAll(".nvg-r"), function(r, i){ r.__src = minis[i]; });
    /* el número de "A pagar en 7 días" sale de esta misma lista, así dicen lo mismo */
    var k2 = document.querySelector("#nvHoy .nvh3-kpis .nvk.k2");
    var kb = "$ " + tot.toLocaleString("es-AR"), ks = noms.length ? (noms.length === 1 ? noms[0] : noms.slice(0, -1).join(", ") + " y " + noms[noms.length - 1]) : "nada para pagar esta semana"; window.__nvPagTot = { b: kb, s: ks };
    if (k2){ if (k2.children[1].textContent !== kb) k2.children[1].textContent = kb; var kp = k2.querySelector("span"); if (kp && kp.textContent !== ks) kp.textContent = ks; }
  }
  function armar(){
    var list = document.getElementById("list");
    var esHoy = list && list.querySelector(":scope > .pz-top .pz-hero") && !(window.__nv && window.__nv.S && window.__nv.S.tab && window.__nv.S.tab !== "hoy");
    if (!esHoy){ if (list) list.classList.remove("nvhoy-on"); return; }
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
    var wx0 = list.querySelector(".pz-hero .pz-wx"), wm = /(\d+°)\s*([^·]*)/.exec(wx0 ? txt(wx0) : "");
    if (wm) eb += " · " + wm[1] + " " + wm[2].trim();
    var e1 = H.querySelector(".nvh3-eb"); if (e1.textContent !== eb) e1.textContent = eb;
    var hi = txt(list.querySelector(".pz-hero .hi")), nom = (hi.split(",")[1] || "").replace(/[.\s]+$/, "").trim().toLowerCase() || "euge";
    var h1 = H.querySelector(".nvh3-h1"); if (!h1.querySelector("i") || h1.querySelector("i").textContent !== nom + "."){ h1.textContent = "hola, "; var i = el("i", null, nom + "."); h1.appendChild(i); }
    /* fila de 4 números */
    var K = H.querySelector(".nvh3-kpis");
    kpi(K, "k1", list.querySelector(".nvh-k.hp-lila"), "Para hoy", "b", function(s){ return txt(s.querySelector(":scope > span:not(.hp-kt)")); });
    kpi(K, "k2", list.querySelector(".nvh-k.hp-rosa"), "A pagar en 7 días", function(s){ return window.__nvPagTot ? window.__nvPagTot.b : txt(s.querySelector("b")); }, function(s){ return window.__nvPagTot ? window.__nvPagTot.s : txt(s.querySelector(":scope > span:not(.hp-kt)")); });
    function parte(re){ var x = [].filter.call(list.querySelectorAll(".nvh-split > div"), function(y){ return re.test(txt(y.querySelector("small"))); })[0]; return x ? txt(x.querySelector("b")) : ""; }
    var k3 = kpi(K, "k3", list.querySelector(".nvh-hero"), "Facturado " + MES[d.getMonth()], ".nvh-big", function(){ var mi = parte(/minorista/i), ma = parte(/mayorista/i); return [mi && "minorista " + mi, ma && "mayorista " + ma].filter(Boolean).join(" · "); });
    var ch = k3.querySelector("em"), cht = txt(list.querySelector(".nvh-hero .nvh-chip")); if (!ch){ ch = el("em"); k3.insertBefore(ch, k3.children[2]); } if (ch.textContent !== cht) ch.textContent = cht;
    var sv = list.querySelector(".nvh-hero svg"); if (sv){ var old = k3.querySelector("svg"); var nw = sv.cloneNode(true); if (!old || old.outerHTML !== nw.outerHTML){ if (old) old.remove(); k3.appendChild(nw); } }
    var tk = [].filter.call(list.querySelectorAll(".nvh-split > div"), function(x){ return /ticket/i.test(txt(x.querySelector("small"))); })[0];
    function vn(s){ var b = txt(s.querySelector("b")), mi = /(\d+)\s*min/i.exec(b), ma = /(\d+)\s*may/i.exec(b); return { mi: mi ? +mi[1] : null, ma: ma ? +ma[1] : null, b: b }; }
    kpi(K, "k4", list.querySelector(".kpi.hp-sky"), "Ventas " + MES[d.getMonth()], function(s){ var v = vn(s); return v.mi === null && v.ma === null ? v.b : String((v.mi || 0) + (v.ma || 0)); }, function(s){ var v = vn(s), p = [], t = tk ? txt(tk.querySelector("b")) : ""; if (v.mi !== null) p.push(v.mi + (v.mi === 1 ? " minorista" : " minoristas")); if (v.ma !== null) p.push(v.ma + (v.ma === 1 ? " mayorista" : " mayoristas")); if (t) p.push("ticket " + t); return p.join(" · "); });
    /* columnas: a la izquierda tareas y pedidos, a la derecha calendario y lo demás */
    var L = H.querySelector(".nvh3-l"), R = H.querySelector(".nvh3-r");
    poner(L, list.querySelector(".hp-hoy"));
    pedidos(L, list);
    var cal = list.querySelector(".pz-cal"), asd = list.querySelector(":scope > aside.cal");
    if (!cal && asd){ cal = el("section", "pz-c pz-cal"); cal.appendChild(asd); }
    if (cal && R.firstChild !== cal) R.insertBefore(cal, R.firstChild);
    /* si el calendario no quedó a la derecha, lo busca donde esté; si no existe, le pide al tablero que lo vuelva a dibujar */
    if (!R.querySelector(".pz-cal aside.cal")){
      var any = [].filter.call(list.querySelectorAll("aside.cal"), function(a){ return !R.contains(a); })[0];
      if (any){ var sec = any.closest(".pz-cal"); if (!sec){ sec = el("section", "pz-c pz-cal"); any.parentNode.insertBefore(sec, any); sec.appendChild(any); } R.insertBefore(sec, R.firstChild); }
      else if (window.__nv && window.__nv.render && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "") && Date.now() - (window.__nvCalRe || 0) > 15000){ window.__nvCalRe = Date.now(); setTimeout(function(){ try { window.__nv.render(); } catch(e){} }, 0); }
    }
    pagos(R, list);
    var F = H.querySelector(".nvh3-full"); if (!F){ F = el("div", "nvh3-full"); H.appendChild(F); }
    poner(F, list.querySelector(".nvpk"));
  }
  window.__nvHoy3Run = armar;
  var t = 0; new MutationObserver(function(){ clearTimeout(t); t = setTimeout(function(){ try { armar(); } catch(e){ window.__nvHoy3Err = e.message; } }, 50); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(function(){ try { armar(); } catch(e){} }, 1200);
  armar();
})();
/* Celu: Todas / De Euge / De Pau en un desplegable, y Tareas siempre en Lista */
(function(){
  if (window.__nvQuien) return; window.__nvQuien = 1;
  function q(){
    var f = document.getElementById("filters"); if (!f) return;
    var ch = f.querySelectorAll(".chipbtn[data-f]"); if (!ch.length) return;
    var s = f.querySelector("select.nvquien");
    if (!s){ s = document.createElement("select"); s.className = "nvquien"; s.addEventListener("change", function(){ var b = f.querySelector('.chipbtn[data-f="' + s.value + '"]'); if (b) b.click(); }); f.insertBefore(s, f.firstChild); }
    var opts = [].map.call(ch, function(b){ return b.dataset.f + "|" + b.textContent.trim(); }).join(",");
    if (s.__o !== opts){ s.__o = opts; s.innerHTML = ""; [].forEach.call(ch, function(b){ var o = document.createElement("option"); o.value = b.dataset.f; o.textContent = b.textContent.trim(); s.appendChild(o); }); }
    var on = [].filter.call(ch, function(b){ return b.getAttribute("aria-pressed") === "true"; })[0];
    if (on && s.value !== on.dataset.f) s.value = on.dataset.f;
    if (window.matchMedia && window.matchMedia("(max-width:900px)").matches){ var sg = document.querySelector("#list .ob2-seg"); if (sg && sg.firstElementChild && !sg.firstElementChild.classList.contains("on") && !sg.__nvl){ sg.__nvl = 1; sg.firstElementChild.click(); } }
  }
  setInterval(function(){ try { q(); } catch(e){} }, 1000);
  try { q(); } catch(e){}
})();

/* Facturación con el estilo nuevo */
(function(){
  if (window.__nvFactEst) return; window.__nvFactEst = 1;
  var s = document.createElement("style"); s.id = "nvtema-keep"; s.textContent = "html:not(#f1):not(#f2):not(#f3) body.nvf-on .nvfp{color:#222!important;font-family:Outfit,system-ui,sans-serif!important}html:not(#f1):not(#f2):not(#f3) body .nvf-cab{align-items:flex-end!important;margin-bottom:22px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-cab h1{font-size:52px!important;font-weight:600!important;letter-spacing:-.05em!important;line-height:1!important;margin:0!important;color:#222!important;text-transform:lowercase!important}html:not(#f1):not(#f2):not(#f3) body .nvf-cab h1::before{content:\"ventas · \" attr(data-mes)!important;display:block!important;font-size:11px!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#8E877E!important;font-weight:500!important;margin-bottom:12px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-cab h1::after{content:\".\"!important;color:#D8708C!important}html:not(#f1):not(#f2):not(#f3) body .nvf-cab h1 + p{margin-top:8px!important;color:#8E877E!important;font-size:14px!important;font-weight:400!important}html:not(#f1):not(#f2):not(#f3) body .nvf-mes{background:#fff!important;border:1px solid #ECE9E3!important;box-shadow:none!important;padding:3px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-mes button{background:transparent!important;color:#8E877E!important}html:not(#f1):not(#f2):not(#f3) body .nvf-mes span{font-weight:500!important;color:#222!important}html:not(#f1):not(#f2):not(#f3) body .nvf-cfgbt{background:#fff!important;border:1px solid #ECE9E3!important;box-shadow:none!important;color:#222!important;font-size:13.5px!important;padding:10px 18px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-topes{gap:16px!important;margin-bottom:22px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-tope,html:not(#f1):not(#f2):not(#f3) body .nvf-tope.euge,html:not(#f1):not(#f2):not(#f3) body .nvf-tope.pau{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important;padding:22px 24px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-toph{margin-bottom:16px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-toph b{font-size:21px!important;font-weight:600!important;letter-spacing:-.025em!important;color:#222!important}html:not(#f1):not(#f2):not(#f3) body .nvf-toph span{background:#E2EFE4!important;color:#2F5A3C!important;font-size:12px!important;padding:4px 10px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-ks{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-ks>div{background:#FAF8F5!important;border-radius:16px!important;padding:14px 16px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-ks small{font-size:12.5px!important;color:#55524D!important;white-space:normal!important}html:not(#f1):not(#f2):not(#f3) body .nvf-ks b{font-size:24px!important;font-weight:600!important;letter-spacing:-.03em!important;color:#222!important;margin:4px 0 3px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-ks .pe b{color:#A23B5C!important}html:not(#f1):not(#f2):not(#f3) body .nvf-ks .ok b{color:#2F5A3C!important}html:not(#f1):not(#f2):not(#f3) body .nvf-ks>div.al{background:#F8E1DF!important}html:not(#f1):not(#f2):not(#f3) body .nvf-ks .al b{color:#A23B32!important}html:not(#f1):not(#f2):not(#f3) body .nvf-bar{height:6px!important;background:#F0EDE8!important;margin-top:16px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-bar i,html:not(#f1):not(#f2):not(#f3) body .nvf-bar.alto i{background:#D8708C!important}html:not(#f1):not(#f2):not(#f3) body .nvf-aviso{margin:12px 0 0!important;background:#FBEFF2!important;color:#A23B5C!important;border-radius:12px!important;padding:10px 12px!important;font-size:13px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-link{background:transparent!important;box-shadow:none!important;padding:0!important;color:#55524D!important;text-decoration:underline!important;text-underline-offset:4px!important;margin-left:auto!important}html:not(#f1):not(#f2):not(#f3) body .nvf-fils{gap:10px!important;margin-bottom:12px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-seg{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:999px!important;padding:3px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-seg button{border-radius:999px!important;padding:6px 14px!important;color:#55524D!important}html:not(#f1):not(#f2):not(#f3) body .nvf-seg button.on{background:#222!important;color:#F9F8F5!important;box-shadow:none!important}html:not(#f1):not(#f2):not(#f3) body .nvf-bus{border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:9px 16px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-tb{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important}html:not(#f1):not(#f2):not(#f3) body .nvf-tr .f{color:#8E877E!important;font-size:12.5px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-tr .n{font-weight:600!important}html:not(#f1):not(#f2):not(#f3) body .nvf-tr .t{color:#8E877E!important;font-size:13px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-tr .m{font-weight:600!important}html:not(#f1):not(#f2):not(#f3) body .nvf-sel{border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:5px 12px!important;font-size:12.5px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-chip.pe{background:#FBEFF2!important;color:#A23B5C!important}html:not(#f1):not(#f2):not(#f3) body .nvf-chip.ok{background:#E2EFE4!important;color:#2F5A3C!important}html:not(#f1):not(#f2):not(#f3) body .nvfp .nvf-tr .a .nvf-bt.pri{background:transparent!important;color:#222!important;border:1px solid #222!important;border-radius:999px!important;padding:6px 14px!important;font-size:11.5px!important;letter-spacing:.06em!important;text-transform:uppercase!important;font-weight:500!important;white-space:nowrap!important}html:not(#f1):not(#f2):not(#f3) body .nvfp .nvf-tr .a .nvf-bt.pri:hover{background:#222!important;color:#fff!important}html:not(#f1):not(#f2):not(#f3) body .nvf-tr .a{overflow:visible!important}html:not(#f1):not(#f2):not(#f3) body .nvf-vacio{border:1px solid #ECE9E3!important;box-shadow:none!important;color:#8E877E!important}@media(min-width:761px){html:not(#f1):not(#f2):not(#f3) body .nvf-tr{border-top:1px solid #F0EDE8!important;padding:12px 22px!important;font-size:14px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-th{background:#fff!important;font-size:11px!important;letter-spacing:.14em!important;color:#8E877E!important;padding:14px 22px!important}html:not(#f1):not(#f2):not(#f3) body .nvf-tr{grid-template-columns:70px 100px minmax(140px,1.3fr) 90px 110px 110px minmax(130px,1fr) 190px!important}}@media(max-width:760px){html:not(#f1):not(#f2):not(#f3) body .nvf-cab h1{font-size:36px!important}}"; document.head.appendChild(s);
  function mes(){ var h = document.querySelector(".nvf-cab h1"), m = document.querySelector(".nvf-mes span"); if (h && m && h.getAttribute("data-mes") !== m.textContent) h.setAttribute("data-mes", m.textContent); }
  setInterval(function(){ try { mes(); } catch(e){} }, 800);
})();

/* Proveedores y pagos con el estilo nuevo */
(function(){
  if (window.__nvProvEst) return; window.__nvProvEst = 1;
  var s = document.createElement("style"); s.id = "nvtema-keep"; s.textContent = "html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3)>.pc-tabs3{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important;margin:0 0 22px!important;background:none!important;padding:0!important;border:0!important;box-shadow:none!important;overflow:visible!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .stk-tab{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:20px!important;padding:16px 18px!important;text-align:left!important;box-shadow:none!important;display:block!important;height:auto!important;min-width:0!important;color:#222!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .stk-tab span{display:block!important;font-size:15px!important;font-weight:600!important;letter-spacing:-.02em!important;color:inherit!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .stk-tab small{display:block!important;font-size:12.5px!important;color:#8E877E!important;margin-top:4px!important;opacity:1!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .stk-tab[aria-selected=true]{background:#222!important;border-color:#222!important;color:#F9F8F5!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .stk-tab[aria-selected=true] small{color:#CFC9C0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-top{display:flex!important;align-items:center!important;gap:10px!important;flex-wrap:wrap!important;margin-bottom:14px!important;background:none!important;box-shadow:none!important;padding:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-f{display:flex!important;background:#fff!important;border:1px solid #ECE9E3!important;border-radius:999px!important;padding:3px!important;gap:0!important;margin-right:auto!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-fb{background:transparent!important;border:0!important;border-radius:999px!important;padding:6px 14px!important;font-size:13px!important;color:#55524D!important;display:flex!important;gap:6px!important;align-items:center!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-fb b{font-weight:500!important;color:#8E877E!important;font-size:12px!important;background:none!important;padding:0!important;min-width:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-fb[aria-pressed=true]{background:#222!important;color:#F9F8F5!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-fb[aria-pressed=true] b{color:#CFC9C0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-vw{display:flex!important;background:#fff!important;border:1px solid #ECE9E3!important;border-radius:999px!important;padding:3px!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-vb{background:transparent!important;border:0!important;border-radius:999px!important;padding:6px 14px!important;font-size:13px!important;color:#55524D!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-vb.on{background:#222!important;color:#F9F8F5!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-ps{border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:8px 16px!important;font-size:13px!important;color:#55524D!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-res{display:flex!important;align-items:baseline!important;gap:12px!important;margin:6px 2px 14px!important;background:none!important;padding:0!important;border:0!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-res b{font-size:24px!important;font-weight:600!important;letter-spacing:-.03em!important;color:#A23B5C!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-res span{color:#8E877E!important;font-size:13.5px!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-porprov .btn-link{color:#55524D!important;text-decoration:underline!important;text-underline-offset:4px!important;font-size:13px!important;background:none!important;border:0!important;padding:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;padding:20px 22px!important;margin:0 0 16px!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-h{display:flex!important;align-items:center!important;gap:12px!important;flex-wrap:wrap!important;background:none!important;padding:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-h>b:not(.ggr-t){font-size:19px!important;font-weight:600!important;letter-spacing:-.02em!important;color:#222!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-h small{color:#8E877E!important;font-size:13px!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-h .gp.a{background:#FBEFF2!important;color:#A23B5C!important;border-radius:999px!important;padding:3px 10px!important;font-size:12px!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-h .ggr-l{color:#8E877E!important;font-size:13px!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-t{font-size:22px!important;font-weight:600!important;letter-spacing:-.03em!important;color:#222!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-b{background:#222!important;color:#fff!important;border:0!important;border-radius:999px!important;padding:8px 14px!important;font-size:11.5px!important;letter-spacing:.06em!important;text-transform:uppercase!important;font-weight:500!important;white-space:nowrap!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr:not(.cer) .ggr-l2{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:8px!important;margin-top:14px!important;border:0!important;padding:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-r{display:flex!important;flex-direction:column!important;align-items:flex-start!important;background:#FAF8F5!important;border:0!important;border-radius:14px!important;padding:10px 12px!important;gap:2px!important;min-width:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-r:has(.ggr-v.a){background:#FBEFF2!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-r i.gd{display:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-r .ggr-n,html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-r .ggr-f{font-size:11.5px!important;color:#8E877E!important;white-space:nowrap!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-r b{font-size:15px!important;font-weight:600!important;color:#222!important;order:3!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-r .ggr-v{font-size:11.5px!important;order:4!important;background:none!important;padding:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-r .ggr-v.a{color:#A23B5C!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr-r .ggr-v.v{color:#2F5A3C!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tw{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;overflow:hidden!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-es{border:1px solid #ECE9E3!important;border-radius:999px!important;padding:5px 12px!important;font-size:12.5px!important;background-color:#fff!important;color:#55524D!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .btn-pay{background:transparent!important;color:#222!important;border:1px solid #222!important;border-radius:999px!important;padding:6px 12px!important;font-size:11.5px!important;letter-spacing:.06em!important;text-transform:uppercase!important;font-weight:500!important;white-space:nowrap!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .btn-pay:hover{background:#222!important;color:#fff!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-del{opacity:.35!important;background:none!important;border:0!important;box-shadow:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-fh .btn-link{color:#8E877E!important;font-size:13px!important;background:none!important;border:0!important;padding:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-f,html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-vw{display:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-top{justify-content:flex-start!important}@media(min-width:901px){html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-porprov{display:flex!important;justify-content:flex-end!important;height:0!important;overflow:visible!important;position:relative!important;top:16px!important;margin:0!important;padding:0 2px!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl{display:block!important;width:100%!important;border:0!important;margin:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl thead,html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl tbody{display:block!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl tr{display:grid!important;grid-template-columns:96px 110px minmax(0,1fr) 96px 96px 100px 140px 80px 20px!important;grid-template-areas:\"fe p d t g f e a x\" \"fe p d t g v e a x\"!important;column-gap:10px!important;row-gap:2px!important;align-items:center!important;padding:14px 22px!important;border-top:1px solid #F0EDE8!important;background:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl thead tr{grid-template-areas:\"fe p d t g f e a x\"!important;border-top:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th,html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td{display:block!important;padding:0!important;border:0!important;background:none!important;min-width:0!important;height:auto!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th{font-size:11px!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#8E877E!important;font-weight:500!important;text-align:left!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl .num{text-align:right!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td{font-size:14px!important;color:#222!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(1),html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(1){grid-area:x!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(2){grid-area:fe!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(2){grid-area:fe!important;font-size:12.5px!important;color:#8E877E!important;align-self:center!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(2) .gfe{display:flex!important;flex-direction:column-reverse!important;gap:2px!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(2) .gfe b{font-weight:400!important;color:#8E877E!important;font-size:12.5px!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(3){display:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(3){display:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(4),html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(4){grid-area:p!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(5),html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(5){grid-area:d!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(6),html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(6){grid-area:t!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(7),html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(7){grid-area:g!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(8),html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(8){grid-area:f!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(9){display:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(9){grid-area:v!important;font-size:11.5px!important;color:#8E877E!important;text-align:right!important;align-self:start!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(9):not(:empty)::before{content:\"vence \"!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(10),html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(10){grid-area:e!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl th:nth-child(11),html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(11){grid-area:a!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(8){align-self:end!important;justify-self:end!important;font-size:12px!important;border-radius:999px!important;padding:3px 10px!important;background:#FBEFF2!important;color:#A23B5C!important;white-space:nowrap!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td.fa.nvpg{background:#E2EFE4!important;color:#2F5A3C!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td.fa.conf{background:#F3F0EB!important;color:#6E675E!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td.pv{font-weight:600!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td.tt{font-weight:500!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-age{font-size:13px!important;color:#222!important;background:none!important;padding:0!important;font-weight:500!important;border:0!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-age::before{content:\"hace \"!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-age.old{color:#A23B5C!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .gck{display:flex!important;flex-direction:column!important;gap:2px!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .gck-i{font-size:12.5px!important;color:#55524D!important;background:none!important;border:0!important;padding:0!important;text-align:left!important;line-height:1.4!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-es{width:100%!important;min-width:0!important;max-width:none!important;display:block!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl td:nth-child(10){width:auto!important;max-width:none!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl tr.pc-fh{display:block!important;padding:14px 22px!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl tr.pc-fh td{display:block!important}}@media(max-width:900px){html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3)>.pc-tabs3{grid-template-columns:repeat(2,minmax(0,1fr))!important}html:not(#p1):not(#p2):not(#p3) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .ggr:not(.cer) .ggr-l2{grid-template-columns:repeat(2,minmax(0,1fr))!important}}"; document.head.appendChild(s);
  function pg(){
    document.querySelectorAll(".pc-tbl td.fa").forEach(function(t){ var p = t.textContent.trim() === "Pagado"; if (t.classList.contains("nvpg") !== p) t.classList.toggle("nvpg", p); });
    var f = document.querySelector("main#list .pc-f .pc-fb"); if (f && f.getAttribute("aria-pressed") === "false" && !f.__nv){ f.__nv = 1; f.click(); }
    var v = document.querySelector("main#list .pc-vw .pc-vb"); if (v && !v.classList.contains("on") && !v.__nv){ v.__nv = 1; v.click(); }
  }
  setInterval(function(){ try { pg(); } catch(e){} }, 700);
})();

/* Hoy: aviso de Luci arriba (como en el mockup) */
(function(){
  if (window.__nvLuciBan) return; window.__nvLuciBan = 1;
  var s = document.createElement("style"); s.id = "nvtema-keep";
  s.textContent = "#nvHoy .nvlb{display:flex;align-items:center;gap:16px;background:#fff;border:1px solid #ECE9E3;border-radius:24px;padding:14px 16px 14px 14px;margin:0 0 16px;font-family:Outfit,system-ui,sans-serif;color:#222;cursor:pointer}" +
    "#nvHoy .nvlb .av{width:46px;height:46px;border-radius:50%;flex:none;overflow:hidden;background:linear-gradient(160deg,#F2D6DD,#DDE7F0)}" +
    "#nvHoy .nvlb .av img{width:100%;height:100%;object-fit:cover;display:block}" +
    "#nvHoy .nvlb .tx{flex:1;min-width:0}" +
    "#nvHoy .nvlb .tx small{display:block;font-size:12px;color:#8E877E}" +
    "#nvHoy .nvlb .tx p{margin:2px 0 0;font-size:15px;line-height:1.4;color:#222}" +
    "#nvHoy .nvlb .bt{flex:none;border:1px solid #ECE9E3;background:#fff;border-radius:999px;padding:8px 14px;font-size:13px;color:#222;white-space:nowrap}" +
    "#nvHoy .nvlb:hover .bt{background:#222;color:#fff;border-color:#222}" +
    "@media(max-width:900px){#nvHoy .nvlb{padding:12px;gap:12px;border-radius:20px}#nvHoy .nvlb .av{width:38px;height:38px}#nvHoy .nvlb .tx p{font-size:13.5px;line-height:1.35}#nvHoy .nvlb .bt{display:none}}";
  document.head.appendChild(s);
  var DIAS = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
  function rutina(d){
    if (d === 1) return "¡Buen día, chicas! Arrancamos la semana 💪 Es buen momento para escribirle a los mayoristas.";
    if (d === 2) return "¡Buen día, chicas! Hoy es martes, toca empaquetar 📦 Acuérdense de mandarle las etiquetas a Andrés de Vía Cargo.";
    if (d === 4) return "¡Buen día, chicas! Hoy es jueves, toca empaquetar 📦 ¿Llegó algo nuevo o entregaron Laura o Iris?";
    if (d === 3) return "¡Buen día! Mitad de semana 🌿 Revisemos si entraron pedidos nuevos y si ya mandaron los seguimientos.";
    if (d === 5) return "¡Buen día! Viernes, día más tranqui ☀️ Confirmemos los seguimientos y que Laura, Iris y Damián estén pagos.";
    return "";
  }
  function texto(){
    var d = new Date().getDay(), t = rutina(d), A = [];
    try { A = (window.__nvLuci && window.__nvLuci.alertas()) || []; } catch(e){ A = []; }
    var limpia = function(x){ return String(x || "").replace(/<[^>]+>/g, "").trim(); };
    if (A.length){
      var a1 = limpia(A[0].t);
      var ex = A.length === 1 ? "Tengo 1 cosa de compras y pedidos: " + a1 : "Tengo " + A.length + " cosas de compras y pedidos. La primera: " + a1;
      t = t ? t + " " + ex : ex;
    }
    if (!t) t = (d === 0 || d === 6) ? "Es finde, ¡a descansar! 🌴 Si entra una venta que necesita algo, te aviso." : "Todo en orden por acá 🌷";
    return { t: t, h: "Luci · " + DIAS[d] + " " + new Date().getDate() };
  }
  function img(){ var i = document.querySelector("#nluNav img"); return i ? i.src : ""; }
  function poner(){
    var H = document.getElementById("nvHoy"); if (!H) return;
    var top = H.querySelector(".nvh3-top"); if (!top) return;
    var b = H.querySelector(".nvlb");
    if (!b){
      b = document.createElement("div"); b.className = "nvlb"; b.setAttribute("role", "button");
      b.innerHTML = '<span class="av"></span><div class="tx"><small></small><p></p></div><span class="bt">Ver en Luci</span>';
      b.addEventListener("click", function(){ var n = document.getElementById("nluNav"); if (n) n.click(); else if (window.__nvLuciAbrir) window.__nvLuciAbrir(); });
    }
    if (b.previousElementSibling !== top) top.parentNode.insertBefore(b, top.nextSibling);
    var src = img(), av = b.querySelector(".av");
    if (src && !av.firstChild){ var im = document.createElement("img"); im.alt = "Luci"; im.src = src; av.appendChild(im); }
    var x = texto(), sm = b.querySelector("small"), p = b.querySelector("p");
    if (sm.textContent !== x.h) sm.textContent = x.h;
    if (p.textContent !== x.t) p.textContent = x.t;
  }
  setInterval(function(){ try { poner(); } catch(e){} }, 1500);
  try { poner(); } catch(e){}
  /* el banner aparece apenas se arma Hoy, así no empuja la pantalla después */
  var pq = false;
  new MutationObserver(function(){ if (pq) return; var H = document.getElementById("nvHoy"); if (!H || H.querySelector(".nvlb")) return; pq = true; requestAnimationFrame(function(){ pq = false; try { poner(); } catch(e){} }); }).observe(document.body, { childList: true, subtree: true });
})();

/* Pagos: cada pago dice siempre quién lo cargó y desde dónde (a mano, con Luci o #movimientos) */
(function(){
  if (window.__nvQuienPago) return; window.__nvQuienPago = 1;
  var s = document.createElement("style"); s.id = "nvtema-keep";
  s.textContent = ".nvqp{display:inline-block;margin-left:8px;font-size:11.5px;font-weight:500;border-radius:999px;padding:2px 9px;white-space:nowrap;vertical-align:1px;font-style:normal}" +
    ".nvqp.euge{background:#FCE4EE;color:#8E3C5E}.nvqp.pau{background:#E3EDF6;color:#46627B}.nvqp.nn{background:#F3F0EB;color:#6E675E}" +
    ".nvqp b{font-weight:600}.nfi-pgr .nvqp{margin-left:6px}";
  document.head.appendChild(s);
  var NOM = { euge: "Euge", pau: "Pau", luci: "Luci" };
  function f2(n){ return String(n).padStart(2, "0"); }
  function fShort(v){ var p = String(v || "").split("-"); return p.length === 3 ? f2(+p[2]) + "/" + f2(+p[1]) + "/" + String(p[0]).slice(2) : String(v || ""); }
  function fCorta(v){ var p = String(v || "").split("-"); return p.length === 3 ? (+p[2]) + "/" + (+p[1]) : String(v || ""); }
  function money(n){ var v = Number(n) || 0; return "$ " + v.toLocaleString("es-AR", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function plata(n){ return "$ " + Math.round(Number(n) || 0).toLocaleString("es-AR"); }
  function origen(nota){ var n = String(nota || ""); if (/desde\s*luci/i.test(n)) return "luci"; if (/#?movimientos/i.test(n)) return "mov"; return "mano"; }
  function etiqueta(p){
    var q = String(p.por || "").toLowerCase(), o = origen(p.nota), quien = NOM[q] || "";
    var t = o === "luci" ? (quien ? "Cargó " + quien + " con Luci" : "Cargado con Luci") : o === "mov" ? (quien ? "Aprobó " + quien + " · #movimientos" : "Desde #movimientos") : (quien ? "Cargó " + quien + " · a mano" : "Sin dato de quién lo cargó");
    return { t: t, c: q === "euge" || q === "pau" ? q : "nn" };
  }
  function chip(host, e){
    var c = host.querySelector(":scope > .nvqp");
    if (c && c.textContent === e.t) return;
    if (!c){ c = document.createElement("em"); host.appendChild(c); }
    c.className = "nvqp " + e.c; c.textContent = e.t;
  }
  function correr(){
    var S = window.__nv && window.__nv.S; if (!S) return;
    var rows = document.querySelectorAll(".tc-r.pg");
    if (rows.length){
      var M = {};
      (S.tejedoras || []).forEach(function(t){ (t.pagos || []).forEach(function(p){ var k = fShort(p.fecha) + "|" + money(p.monto) + "|💵 Pago" + (p.nota ? " · " + p.nota : ""); if (!M[k]) M[k] = p; }); });
      rows.forEach(function(r){
        var sm = r.querySelector(":scope > small"), tt = r.querySelector(":scope > .tc-t"), mm = r.querySelector(":scope > .tc-m"); if (!sm || !tt || !mm) return;
        var base = (tt.firstChild && tt.firstChild.nodeType === 3) ? tt.firstChild.textContent : tt.textContent;
        var p = M[sm.textContent + "|" + mm.textContent + "|" + base]; if (p) chip(tt, etiqueta(p));
      });
    }
    var pr = document.querySelectorAll(".nfi-pgr");
    if (pr.length){
      var P = {};
      (S.proveedores || []).forEach(function(v){ (v.pedidos || []).forEach(function(d){ (d.pagos || []).forEach(function(p){ var k = fCorta(p.fecha) + "|" + plata(p.monto) + "|" + (NOM[p.por] || p.por || ""); if (!P[k]) P[k] = p; }); }); });
      pr.forEach(function(r){
        var sp = r.querySelectorAll(":scope > span"); if (sp.length < 3) return;
        var who = sp[2].getAttribute("data-nvwho");
        if (who == null){ who = sp[2].textContent.trim(); sp[2].setAttribute("data-nvwho", who); if (sp[2].firstChild && sp[2].firstChild.nodeType === 3) sp[2].firstChild.textContent = ""; }
        var p = P[sp[0].textContent + "|" + sp[1].textContent + "|" + who] || { por: String(who).toLowerCase(), nota: "" };
        chip(sp[2], etiqueta(p));
      });
    }
  }
  setInterval(function(){ try { correr(); } catch(e){} }, 1200);
})();

/* Chat #movimientos: sin el cartel "Resumen de movimientos" arriba */
(function(){
  if (window.__nvResMov) return; window.__nvResMov = 1;
  var s = document.createElement("style"); s.id = "nvtema-keep";
  s.textContent = "html:not(#r1):not(#r2) body .chmain > .nvmov-res{display:none!important}";
  document.head.appendChild(s);
})();

/* Movimiento suave al pasar el mouse por los tableros (solo en la compu) */
(function(){
  if (window.__nvHoverMov) return; window.__nvHoverMov = 1;
  var s = document.createElement("style"); s.id = "nvtema-keep";
  s.textContent = "html:not(#m1):not(#m2) body #nvHoy .nvk,html:not(#m1):not(#m2) body #nvHoy .hp-card,html:not(#m1):not(#m2) body #nvHoy .nvh3-ped,html:not(#m1):not(#m2) body #nvHoy .pz-cal,html:not(#m1):not(#m2) body #nvHoy .nvh3-pag,html:not(#m1):not(#m2) body #nvHoy .nvpk-col,html:not(#m1):not(#m2) body #nvHoy .nvlb,html:not(#m1):not(#m2) body .stk-tab,html:not(#m1):not(#m2) body .nvf-tope,html:not(#m1):not(#m2) body .nvf-ks>div,html:not(#m1):not(#m2) body .ld-c,html:not(#m1):not(#m2) body .ld-pill,html:not(#m1):not(#m2) body .nlu-card,html:not(#m1):not(#m2) body .nlu-msg,html:not(#m1):not(#m2) body .tc,html:not(#m1):not(#m2) body .ggr,html:not(#m1):not(#m2) body .ggr-r,html:not(#m1):not(#m2) body .lq{transition:transform .28s cubic-bezier(.2,.8,.2,1),box-shadow .28s ease,background-color .2s ease!important;will-change:transform}html:not(#m1):not(#m2) body #nvHoy .item.rec,html:not(#m1):not(#m2) body .pc-tbl tbody tr:not(.pc-fh),html:not(#m1):not(#m2) body .nvf-tr:not(.nvf-th),html:not(#m1):not(#m2) body .tc-r,html:not(#m1):not(#m2) body .nvp-ls>*,html:not(#m1):not(#m2) body .nvg-ls>*,html:not(#m1):not(#m2) body .ld-r{transition:background-color .18s ease,transform .22s cubic-bezier(.2,.8,.2,1)!important}@media (hover:hover) and (pointer:fine){html:not(#m1):not(#m2) body #nvHoy .nvk:hover,html:not(#m1):not(#m2) body #nvHoy .hp-card:hover,html:not(#m1):not(#m2) body #nvHoy .nvh3-ped:hover,html:not(#m1):not(#m2) body #nvHoy .pz-cal:hover,html:not(#m1):not(#m2) body #nvHoy .nvh3-pag:hover,html:not(#m1):not(#m2) body #nvHoy .nvpk-col:hover,html:not(#m1):not(#m2) body #nvHoy .nvlb:hover,html:not(#m1):not(#m2) body .stk-tab:hover,html:not(#m1):not(#m2) body .nvf-tope:hover,html:not(#m1):not(#m2) body .nvf-ks>div:hover,html:not(#m1):not(#m2) body .ld-c:hover,html:not(#m1):not(#m2) body .ld-pill:hover,html:not(#m1):not(#m2) body .nlu-card:hover,html:not(#m1):not(#m2) body .nlu-msg:hover,html:not(#m1):not(#m2) body .tc:hover,html:not(#m1):not(#m2) body .ggr:hover,html:not(#m1):not(#m2) body .ggr-r:hover,html:not(#m1):not(#m2) body .lq:hover{transform:translateY(-3px)!important;box-shadow:0 2px 6px rgba(34,30,26,.04),0 14px 30px rgba(34,30,26,.08)!important}html:not(#m1):not(#m2) body #nvHoy .item.rec:hover,html:not(#m1):not(#m2) body .pc-tbl tbody tr:not(.pc-fh):hover,html:not(#m1):not(#m2) body .nvf-tr:not(.nvf-th):hover,html:not(#m1):not(#m2) body .tc-r:hover,html:not(#m1):not(#m2) body .nvp-ls>*:hover,html:not(#m1):not(#m2) body .nvg-ls>*:hover,html:not(#m1):not(#m2) body .ld-r:hover{background-color:#FBFAF7!important}}@media (prefers-reduced-motion:reduce){html:not(#m1):not(#m2) body #nvHoy .nvk,html:not(#m1):not(#m2) body #nvHoy .hp-card,html:not(#m1):not(#m2) body #nvHoy .nvh3-ped,html:not(#m1):not(#m2) body #nvHoy .pz-cal,html:not(#m1):not(#m2) body #nvHoy .nvh3-pag,html:not(#m1):not(#m2) body #nvHoy .nvpk-col,html:not(#m1):not(#m2) body #nvHoy .nvlb,html:not(#m1):not(#m2) body .stk-tab,html:not(#m1):not(#m2) body .nvf-tope,html:not(#m1):not(#m2) body .nvf-ks>div,html:not(#m1):not(#m2) body .ld-c,html:not(#m1):not(#m2) body .ld-pill,html:not(#m1):not(#m2) body .nlu-card,html:not(#m1):not(#m2) body .nlu-msg,html:not(#m1):not(#m2) body .tc,html:not(#m1):not(#m2) body .ggr,html:not(#m1):not(#m2) body .ggr-r,html:not(#m1):not(#m2) body .lq{transition:none!important;transform:none!important}}";
  document.head.appendChild(s);
})();

/* Movimientos con el estilo nuevo */
(function(){
  if (window.__nvMovEstilo) return; window.__nvMovEstilo = 1;
  var s = document.createElement("style"); s.id = "nvtema-keep";
  s.textContent = "html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-cab{align-items:flex-end!important;gap:14px!important;margin-bottom:20px!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-cab h1{font-size:46px!important;font-weight:600!important;letter-spacing:-.05em!important;line-height:1!important;text-transform:lowercase!important;color:#222!important;margin:0!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-cab h1::after{content:\".\"!important;color:#D8708C!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-cab p{color:#8E877E!important;font-size:13.5px!important;margin-top:8px!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvfin-btn{background:#E2EFE4!important;color:#2F5A3C!important;border:0!important;border-radius:999px!important;padding:8px 16px!important;font-size:13px!important;font-weight:500!important;box-shadow:none!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvfin-w small{color:#8E877E!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmc-sw{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:999px!important;padding:3px!important;box-shadow:none!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmc-sw button{border:0!important;border-radius:999px!important;padding:6px 14px!important;font-size:13px!important;color:#55524D!important;background:transparent!important;box-shadow:none!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmc-sw button.on{background:#222!important;color:#F9F8F5!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-blq{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:22px!important;box-shadow:none!important;margin-bottom:12px!important;overflow:hidden!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-blqh{background:#fff!important;padding:18px 22px!important;gap:12px!important;border:0!important;box-shadow:none!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-blqh b{font-size:16px!important;font-weight:600!important;letter-spacing:-.02em!important;color:#222!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-blqh small{color:#8E877E!important;font-size:12.5px!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-blqh em{font-style:normal!important;font-size:12px!important;border-radius:999px!important;padding:3px 10px!important;background:#E2EFE4!important;color:#2F5A3C!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-blqh em.pen{background:#FBEFF2!important;color:#A23B5C!important}html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-chev{color:#8E877E!important}@media(max-width:900px){html:not(#q1):not(#q2):not(#q3) body .nvmovp .nvmov-cab h1{font-size:32px!important}}";
  document.head.appendChild(s);
})();

/* Al abrir Movimientos no queda Hoy de fondo */
(function(){
  if (window.__nvMovSinHoy) return; window.__nvMovSinHoy = 1;
  var s = document.createElement("style"); s.id = "nvtema-keep";
  s.textContent = "html:not(#a1):not(#a2):not(#a3):not(#a4) body.nvmov-on .wrap > main#list{display:none!important}";
  document.head.appendChild(s);
})();

/* Proveedores y pagos (compu): la columna del proveedor más ancha y el nombre en dos renglones si hace falta, así no se choca con el detalle */
(function(){
  if (window.__nvProvAncho) return; window.__nvProvAncho = 1;
  var P = "html:not(#p1):not(#p2):not(#p3):not(#p4) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl";
  var s = document.createElement("style"); s.id = "nvtema-keep";
  s.textContent = "@media(min-width:901px){" + P + " tr{grid-template-columns:92px 168px minmax(0,1fr) 104px 100px 100px 146px 80px 20px!important}" +
    P + " td.pv{min-width:0!important;overflow:hidden!important}" +
    P + " td.pv .gpv{min-width:0!important;align-items:center!important}" +
    P + " td.pv .gpv>span{white-space:normal!important;min-width:0!important;overflow-wrap:anywhere!important;line-height:1.25!important}" +
    P + " td.det{min-width:0!important}}";
  document.head.appendChild(s);
})();

/* ===== Tema 2027: diseño parejo (fondo claro, moca, letras más legibles, estados con la paleta nueva) ===== */
(function(){
  if (window.__nvTema27) return; window.__nvTema27 = 1;
  var M = "#6F4E37", MH = "#5A3E2B";
  var X = "html:not(#t1):not(#t2):not(#t3):not(#t4):not(#t5):not(#t6) body ";
  var css = [
    "html:root:not(#t1){--bg:#FDFCFA!important;--sunk:#F6F3EF!important;--ink:#2B201C!important;--muted:#8D827C!important;--line:#EEE8E1!important;--accent:" + M + "!important;--btn:" + M + "!important;--btn-h:" + MH + "!important;--rosa:#B53389!important;--rosa-s:#F8E6F0!important;--cele:#5F7F64!important;--cele-s:#E9F0EA!important}",
    "html:not(#t1):not(#t2):not(#t3):not(#t4):not(#t5):not(#t6) body{background:#FDFCFA!important;font-weight:400!important}",
    /* botones oscuros → moca */
    X + ".nv27-dk{background:" + M + "!important;border-color:" + M + "!important;color:#fff!important}",
    X + ".nv27-dk:hover{background:" + MH + "!important}",
    /* sin MAYÚSCULAS en botones */
    X + "main#list button," + X + "main#list a.btn," + X + "main#list .nvp-ver{text-transform:none!important;letter-spacing:normal!important}",
    /* Hoy: tarjetas de números blancas con un punto de color */
    X + ".nvh3-kpis .nvk{background:#fff!important;border:1px solid #EEE8E1!important;box-shadow:none!important}",
    X + ".nvh3-kpis .nvk small::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px;vertical-align:1px;background:#CC8799}",
    X + ".nvh3-kpis .nvk.k2 small::before{background:#C9A97E}",
    X + ".nvh3-kpis .nvk.k3 small::before{background:" + M + "}",
    X + ".nvh3-kpis .nvk.k4 small::before{background:#77957B}",
    /* Hoy: estados de pedidos con la paleta */
    X + ".nvh3-ped em[data-st=hacer]{background:#F7EAEE!important;color:#8A4A5C!important}",
    X + ".nvh3-ped em[data-st=proceso]{background:#F5EDE2!important;color:#7A5A2E!important}",
    X + ".nvh3-ped em[data-st=embalar]{background:#EEF3EE!important;color:#56725A!important}",
    X + ".nvh3-ped em[data-st=listo]{background:#E9F0EA!important;color:#4E6B52!important}",
    X + ".nvh3-ped .nvp-bar [data-st=hacer]," + X + ".nvh3-ped .nvp-leg [data-st=hacer] i{background:#CC8799!important}",
    X + ".nvh3-ped .nvp-bar [data-st=proceso]," + X + ".nvh3-ped .nvp-leg [data-st=proceso] i{background:#C9A97E!important}",
    X + ".nvh3-ped .nvp-bar [data-st=embalar]," + X + ".nvh3-ped .nvp-leg [data-st=embalar] i{background:#A9BFAB!important}",
    X + ".nvh3-ped .nvp-bar [data-st=listo]," + X + ".nvh3-ped .nvp-leg [data-st=listo] i{background:#77957B!important}"
  ].join("\n");
  var st = document.createElement("style"); st.id = "nv-tema27"; st.textContent = css; document.head.appendChild(st);
  /* dentro de Nervo 2026 (que vive aparte) */
  var SH = "*:not(#a):not(#b):not(#c):not(#d).nv27-dk{background:" + M + "!important;border-color:" + M + "!important;color:#fff!important}button{text-transform:none!important}";
  /* marca los botones que hoy son negros para pintarlos moca (se revisa solo cuando cambia la pantalla) */
  function oscuro(c){ var m = c.match(/[\d.]+/g); if (!m || (m.length > 3 && +m[3] === 0)) return false; return (+m[0] + +m[1] + +m[2]) / 3 < 50; }
  function claro(c){ var m = c.match(/[\d.]+/g); if (!m) return false; return (+m[0] + +m[1] + +m[2]) / 3 > 190; }
  function negro(e){ var c = getComputedStyle(e); return oscuro(c.backgroundColor) && claro(c.color); }
  function marcar(root){
    var L = root.querySelectorAll("button, a.btn, a[class*=btn], .fab");
    for (var i = 0; i < L.length; i++){ var e = L[i]; if (e.classList.contains("nv27-dk")) continue; if (negro(e)) e.classList.add("nv27-dk"); }
  }
  function limpiar(root){ var L = root.querySelectorAll(".nv27-dk"); for (var i = 0; i < L.length; i++){ var e = L[i]; e.classList.remove("nv27-dk"); if (negro(e)) e.classList.add("nv27-dk"); } }
  var pend = false, ultimo = 0;
  function pasar(){
    pend = false; ultimo = Date.now();
    try { limpiar(document); marcar(document); } catch(e){}
    try { var h = document.querySelectorAll(".bz-host"); for (var i = 0; i < h.length; i++){ var sr = h[i].shadowRoot; if (!sr) continue; if (!sr.getElementById("nv-tema27s")){ var s = document.createElement("style"); s.id = "nv-tema27s"; s.textContent = SH; sr.appendChild(s); } marcar(sr); } } catch(e){}
  }
  function pedir(){ if (pend) return; pend = true; var w = Math.max(0, 400 - (Date.now() - ultimo)); setTimeout(function(){ (window.requestIdleCallback || setTimeout)(pasar, { timeout: 600 }); }, w); }
  new MutationObserver(function(ms){ for (var i = 0; i < ms.length; i++){ if (ms[i].type === "childList" && ms[i].addedNodes.length){ pedir(); return; } } }).observe(document.body, { childList: true, subtree: true });
  /* un botón elegido que deja de estarlo (por ej. pestañas) vuelve a su color */
  document.addEventListener("click", function(){ [80, 450, 1200].forEach(function(ms){ setTimeout(function(){ try { limpiar(document); var h = document.querySelectorAll(".bz-host"); for (var i = 0; i < h.length; i++) if (h[i].shadowRoot) limpiar(h[i].shadowRoot); } catch(e){} pedir(); }, ms); }); }, true);
  pedir();
})();

/* ===== Menú 2027: Luci arriba y 4 grupos (Día a día, Ventas, Compras, Marketing). Mismos íconos; solo cambia el orden ===== */
(function(){
  if (window.__nvMenu27) return; window.__nvMenu27 = 1;
  var ORD = { "tab-hoy": 11, "tab-cal": 12, "tab-chat": 13, "tab-tareas": 14,
    "tab-base": 21, "tab-web": 22, "tab-may": 23, "tab-pres": 24, "tab-env": 25, "tab-ven": 26, "tab-mov": 27, "tab-fact": 28, "tab-hist": 29,
    "tab-pagos": 41, "tab-provcat": 42, "tab-stock": 43, "tab-cost": 44, "tab-tej": 45,
    "tab-mails": 51, "tab-cont": 52, "tab-fotos": 53, "tab-links": 54, "tab-promo": 55, "tab-mas": 56, "nluNav": 5 };
  var SEC = { "día a día": [10, "Día a día"], "ventas": [20, "Ventas"], "resultados": [-1], "gestión": [40, "Compras"], "compras": [40, "Compras"], "contenido": [50, "Marketing"], "marketing": [50, "Marketing"], "ajustes": [60, "Ajustes"] };
  var st = document.createElement("style");
  st.textContent = "@media(min-width:900px){html:not(#m1):not(#m2) body nav.tabs #nluNav{background:#F7EAEE!important;border-radius:12px!important;margin:10px 0 2px!important;padding-top:10px!important;padding-bottom:10px!important}" +
    "html:not(#m1):not(#m2) body nav.tabs .navsec{color:#8A6E58!important}}";
  document.head.appendChild(st);
  var SVG = '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="M4 7l8 6 8-6"></path></svg>';
  function mails(nav){
    var b = document.getElementById("tab-mails"); if (b) return b;
    b = document.createElement("button"); b.className = "tab desk"; b.id = "tab-mails"; b.type = "button"; b.title = "Mails"; b.setAttribute("aria-selected", "false");
    b.innerHTML = '<span class="ic" aria-hidden="true">' + SVG + '</span><span class="lb">Mails</span>';
    /* abre los mails (hoy viven dentro de Mayoristas) */
    b.onclick = function(){
      var t = document.getElementById("tab-may"); if (t) t.click();
      var n = 0, cli = false, iv = setInterval(function(){ n++;
        if (!cli){ var c = [].find.call(document.querySelectorAll("button"), function(x){ return x.offsetParent && !x.closest("nav.tabs") && /^Clientes y mails$/.test((x.textContent || "").trim()); }); if (c){ cli = true; c.click(); return; } if (n < 8) return; cli = true; }
        var m = document.querySelector("main#list .my-top .pz-sw .nvml-tab");
        if (m && m.offsetParent){ clearInterval(iv); if (!m.classList.contains("on")) m.click(); return; }
        if (n > 40) clearInterval(iv); }, 120);
    };
    nav.appendChild(b); return b;
  }
  function poner(){
    var nav = document.querySelector("nav.tabs"); if (!nav) return;
    mails(nav);
    var k = nav.children;
    for (var i = 0; i < k.length; i++){
      var e = k[i], o = null;
      if (e.classList.contains("nvmini-btn")) o = 0;
      else if (e.classList.contains("navsec")){
        var t = e.textContent.trim().toLowerCase(), s = SEC[t];
        if (s){ if (s[0] < 0){ if (e.style.display !== "none") e.style.display = "none"; continue; } o = s[0]; if (e.textContent !== s[1]) e.textContent = s[1]; }
      }
      else if (e.id && ORD[e.id] != null) o = ORD[e.id];
      else if (/Configuraci/.test(e.textContent || "")) o = 61;
      else if (e.classList.contains("nvyo")) o = 62;
      if (o != null && e.style.order !== String(o)) e.style.order = String(o);
    }
    var on = !!document.querySelector("main#list.nvml-on"), mb = document.getElementById("tab-mails"), mv = document.getElementById("tab-may");
    if (mb && mb.getAttribute("aria-selected") !== String(on)) mb.setAttribute("aria-selected", String(on));
    if (on && mv && mv.getAttribute("aria-selected") === "true") mv.setAttribute("aria-selected", "false");
  }
  poner(); setInterval(poner, 1000);
})();

/* ===== Nervo 2026/2027: estados con la paleta nueva y pedidos separados por transporte dentro de cada estado ===== */
(function(){
  if (window.__nvEnv27) return; window.__nvEnv27 = 1;
  var EST = [
    [/^para revisar/i, "#F1ECE7", "#6E625B", "#B9AEA6"],
    [/^para hacer/i, "#F6E3E9", "#8A4A5C", "#CC8799"],
    [/^en proceso/i, "#F3E6D3", "#7A5A2E", "#C9A97E"],
    [/^para embalar/i, "#EADFD6", "#6F4E37", "#8C6B55"],
    [/^listo para enviar/i, "#EEF2E6", "#6B7A4E", "#A9B98C"],
    [/^enviado/i, "#D5E6D7", "#2F5B36", "#4E8A57"]
  ];
  function est(t){ t = String(t || "").trim(); for (var i = 0; i < EST.length; i++) if (EST[i][0].test(t)) return EST[i]; return null; }
  function setSt(e, p, v){ var m = e.__nv27 || (e.__nv27 = {}), k = p + "=" + v; if (m[p] && m[p].k === k && e.style.getPropertyValue(p) === m[p].r && e.style.getPropertyPriority(p) === "important"){ e.__nvT = e.getAttribute("style"); return; } e.style.setProperty(p, v, "important"); m[p] = { k: k, r: e.style.getPropertyValue(p) }; e.__nvT = e.getAttribute("style"); }
  var CSS = ".nvcar-h td{padding:0!important;background:#FBF8F5!important;border-bottom:1px solid #F1EAE4!important}" +
    ".nvcar-h .nvcar-in{position:sticky;left:0;display:inline-flex;align-items:center;gap:10px;padding:9px 14px;font:inherit;font-size:13px;color:#6E625B;white-space:nowrap}" +
    ".nvcar-h b{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;padding:4px 11px;border-radius:999px;color:#fff;background:#6F4E37}" +
    ".nvcar-h.an b{background:#2B201C}.nvcar-h.ot b{background:#fff;color:#6E625B;border:1px solid #DCD2C8}";
  function car(menv){ var s = String(menv || "").toLowerCase(); if (/v[ií]a\s*cargo/.test(s)) return 0; if (/andreani/.test(s)) return 1; return 2; }
  var NOM = ["Vía Cargo", "Andreani", "Retira / otros"], CL = ["vc", "an", "ot"];
  function datos(){ var S = window.__nv && window.__nv.S, D = S && S.bzData, o = {}; if (!D) return o; (D.min || []).forEach(function(r){ o[r.id] = r; }); return o; }
  function agrupar(sr){
    var X = datos();
    sr.querySelectorAll(".gs table.grid").forEach(function(tb){
      var rows = [].slice.call(tb.querySelectorAll("tr[data-id]")); if (!rows.length) return;
      if (!rows.some(function(r){ return X[r.dataset.id]; })) return; /* solo ventas minoristas */
      var g = [[], [], []]; rows.forEach(function(r){ var d = X[r.dataset.id]; g[car(d && d.menv)].push(r); });
      var firma = g.map(function(a){ return a.map(function(r){ return r.dataset.id; }).join(","); }).join("|");
      if (tb.dataset.nvcar === firma && tb.querySelector(".nvcar-h")) return;
      tb.querySelectorAll(".nvcar-h").forEach(function(h){ h.remove(); });
      var body = rows[0].parentNode, ancla = rows[rows.length - 1].nextSibling, cols = rows[0].children.length || 1;
      g.forEach(function(a, i){
        if (!a.length) return;
        var h = document.createElement("tr"); h.className = "nvcar-h " + CL[i];
        var td = document.createElement("td"); td.colSpan = cols;
        td.innerHTML = '<span class="nvcar-in"><b>' + NOM[i] + '</b>' + a.length + (a.length === 1 ? " pedido" : " pedidos") + '</span>';
        h.appendChild(td); body.insertBefore(h, ancla);
        a.forEach(function(r){ body.insertBefore(r, ancla); });
      });
      tb.dataset.nvcar = firma;
    });
  }
  function pintar(sr){
    if (!sr.getElementById("nvcar-css")){ var s = document.createElement("style"); s.id = "nvcar-css"; s.textContent = CSS; sr.appendChild(s); }
    sr.querySelectorAll("span.pill").forEach(function(p){ var e = est(p.textContent); if (!e) return; setSt(p, "background", e[1]); setSt(p, "color", e[2]); setSt(p, "text-transform", "none"); });
    sr.querySelectorAll(".gs > .gsh").forEach(function(h){ var b = h.querySelector("b"), e = b && est(b.textContent), i = h.querySelector("i"); if (e && i) setSt(i, "background", e[3]); });
    sr.querySelectorAll(".edash .edt").forEach(function(c){ var t = (c.querySelector("span") || c).textContent || c.textContent, e = est(String(t).replace(/^\d+/, "")); if (!e){ if (/demora/i.test(c.textContent)){ setSt(c, "border-color", "#B53389"); } return; } setSt(c, "--c", e[1]); setSt(c, "background", e[1]); });
    try { agrupar(sr); } catch(err){}
  }
  var obs = null, hostVisto = null, t = null;
  function revisar(){
    var h = document.querySelector(".bz-host"), sr = h && h.shadowRoot; if (!sr) return;
    if (h !== hostVisto){ hostVisto = h; if (obs) obs.disconnect(); obs = new MutationObserver(function(){ clearTimeout(t); t = setTimeout(function(){ pintar(sr); }, 120); }); obs.observe(sr, { childList: true, subtree: true }); }
    pintar(sr);
  }
  setInterval(revisar, 1000); revisar();
})();

/* ===== Tareas: un solo botón para crear, tarrito para borrar, estados con la paleta nueva, vencidas bien visibles ===== */
(function(){
  if (window.__nvTar27) return; window.__nvTar27 = 1;
  var X = "html:not(#q1):not(#q2):not(#q3):not(#q4):not(#q5):not(#q6):not(#q7) body ";
  var TACHO = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>';
  var CSS =
    X + ".ob2-dha .ob2-b1.nvt-off{display:none!important}" +
    X + ".ob2-r:not(.ob2-add){grid-template-columns:34px minmax(0,1fr) 120px 92px 110px 150px 64px 34px!important}" +
    X + ".ob2-r .ob2-chip{white-space:nowrap!important;max-width:none!important;overflow:visible!important}" +
    X + ".tc-x.nvt-tacho{display:inline-flex!important;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;color:#B3A79F!important;background:transparent!important;border:0!important;font-size:0!important;cursor:pointer}" +
    X + ".tc-x.nvt-tacho svg{pointer-events:none}" +
    X + ".tc-x.nvt-tacho:hover{color:#B53389!important;background:#F8E6F0!important}" +
    X + ".ob2-esel.nvt-e-pendiente{background:#F6E3E9!important;color:#8A4A5C!important;border:0!important}" +
    X + ".ob2-esel.nvt-e-haciendo{background:#F3E6D3!important;color:#7A5A2E!important;border:0!important}" +
    X + ".ob2-esel.nvt-e-pausa{background:#F1ECE7!important;color:#6E625B!important;border:0!important}" +
    X + ".ob2-esel.nvt-e-hecha{background:#D5E6D7!important;color:#2F5B36!important;border:0!important}" +
    X + ".ob2-gh{text-transform:none!important;letter-spacing:0!important;font-size:13px!important;color:#6E625B!important}" +
    X + ".ob2-r>span:not([class]){text-transform:none!important;letter-spacing:0!important;font-size:12px!important;color:#8D827C!important}" +
    X + ".ob2-chip.nvt-venc{background:#B53389!important;color:#fff!important;font-weight:600!important;border:0!important}" +
    X + ".ob2-chip.nvt-venc *{color:#fff!important}";
  function frase(t){ return t.charAt(0) + t.slice(1).toLowerCase(); }
  function tc(c, on){ if (c.classList.contains(on) !== true) c.classList.add(on); }
  function revisar(){
    if (!document.getElementById("nvt27-css")){ var s = document.createElement("style"); s.id = "nvt27-css"; s.textContent = CSS; document.head.appendChild(s); }
    document.querySelectorAll(".ob2-dha .ob2-b1:not(.nvt-off)").forEach(function(b){ if (/^\+\s*Tarea$/i.test(b.textContent.trim())) b.classList.add("nvt-off"); });
    document.querySelectorAll(".tc-x:not(.nvt-tacho)").forEach(function(b){ if (b.textContent.trim() === "×" || b.textContent.trim() === "✕"){ b.innerHTML = TACHO; b.classList.add("nvt-tacho"); } });
    document.querySelectorAll(".ob2-esel").forEach(function(s){ var k = "nvt-e-" + s.value; if (!s.classList.contains(k)){ [].slice.call(s.classList).forEach(function(c){ if (c.indexOf("nvt-e-") === 0) s.classList.remove(c); }); s.classList.add(k); } });
    document.querySelectorAll(".ob2-chip").forEach(function(c){ var v = /venci/i.test(c.textContent); if (v !== c.classList.contains("nvt-venc")) c.classList.toggle("nvt-venc", v); });
    document.querySelectorAll(".ob2-gh, .ob2-gh > span, .ob2-r > span:not([class])").forEach(function(e){
      [].forEach.call(e.childNodes, function(n){ if (n.nodeType === 3){ var t = n.nodeValue; if (/[A-ZÁÉÍÓÚÑ]{3}/.test(t) && t === t.toUpperCase()){ var m = /^(\s*)(.*?)(\s*)$/.exec(t); n.nodeValue = m[1] + frase(m[2]) + m[3]; } } });
    });
  }
  document.addEventListener("change", function(e){ if (e.target && e.target.classList && e.target.classList.contains("ob2-esel")) setTimeout(revisar, 0); }, true);
  new MutationObserver(function(){ clearTimeout(revisar.t); revisar.t = setTimeout(revisar, 60); }).observe(document.documentElement, { childList: true, subtree: true });
  revisar();
})();

/* ===== Proveedores y pagos: detalle más ancho, tildes chicas y alineadas, botón + Pago más prolijo ===== */
(function(){
  if (window.__nvPag27) return; window.__nvPag27 = 1;
  var X = "html:not(#m1):not(#m2):not(#m3):not(#m4):not(#m5):not(#m6):not(#m7) body ";
  var P = "html:not(#p1):not(#p2):not(#p3):not(#p4):not(#p5) body:has(#gSeg>button[data-k=pagar].on) main#list:has(>.pc-tabs3) .pc-tbl";
  var CSS =
    "@media(min-width:901px){" + P + " tr{grid-template-columns:84px 132px minmax(0,1fr) 92px 88px 92px 150px 66px 18px!important;column-gap:10px!important;padding:14px 18px!important}}" +
    X + ".pc-tbl thead th{text-transform:none!important;letter-spacing:0!important;font-size:12px!important;color:#8D827C!important;font-weight:500!important}" +
    X + ".pc-tbl .gck{gap:2px!important}" +
    X + ".pc-tbl .gck-i{font-size:13px!important;line-height:1.35!important;padding:2px 0!important;align-items:flex-start!important}" +
    X + ".pc-tbl .gck-i i{width:14px!important;height:14px!important;min-width:14px!important;border-radius:4px!important;border:1.5px solid #CFC5BC!important;background:#fff!important;margin-top:2px!important;box-shadow:none!important}" +
    X + ".pc-tbl .gck-i.on i{background:#77957B!important;border-color:#77957B!important}" +
    X + ".pc-tbl .gck-i.on span{color:#8D827C!important}" +
    X + ".pc-tbl .gck-i em{font-style:normal!important;font-weight:400!important;color:#77957B!important;font-size:12px!important}" +
    X + ".pc-tbl .gck-c{background:#E9F0EA!important;color:#4E6B52!important;border:0!important;font-weight:500!important}" +
    X + ".pc-tbl .btn-pay{background:#fff!important;color:#6F4E37!important;border:1px solid #D9CBBE!important;border-radius:999px!important;font-weight:500!important;padding:5px 12px!important}" +
    X + ".pc-tbl .btn-pay:hover{background:#6F4E37!important;color:#fff!important;border-color:#6F4E37!important}";
  function poner(){ if (document.getElementById("nvpag27-css")) return; var s = document.createElement("style"); s.id = "nvpag27-css"; s.textContent = CSS; document.head.appendChild(s); }
  poner(); setInterval(poner, 3000);
})();

/* ===== Stock: Terminados/Armazones arriba, números en tarjetas blancas, avisos en una línea,
   filtros Con stock / Sin stock / Faltan, filas más limpias y búsqueda que va directo ===== */
(function(){
  if (window.__nvStk27) return; window.__nvStk27 = 1;
  var X = "html:not(#s1):not(#s2):not(#s3):not(#s4):not(#s5):not(#s6):not(#s7) body ";
  var CSS =
    X + "header.top{position:relative}" +
    X + "#nvstTabs{position:absolute;right:0;top:40px;display:none}" + X.replace(" body ", ".nvst-on body ") + "#nvstTabs{display:block}" +
    X + "#nvstTabs .stk-tabs{display:inline-flex!important;width:auto!important;background:#F3EEEA!important;border-radius:14px!important;padding:4px!important;gap:4px!important;margin:0!important;box-shadow:none!important;border:0!important}" +
    X + "#nvstTabs .stk-tab{display:inline-flex!important;flex-direction:row!important;align-items:baseline!important;gap:6px!important;padding:9px 18px!important;border-radius:10px!important;background:transparent!important;box-shadow:none!important;border:0!important;min-width:0!important;width:auto!important;color:#6E625B!important;font-size:14px!important;font-weight:500!important}" +
    X + "#nvstTabs .stk-tab[aria-selected=true]{background:#fff!important;color:#2B201C!important;box-shadow:0 1px 3px rgba(0,0,0,.06)!important}" +
    X + "#nvstTabs .stk-tab small{display:inline!important;font-size:12px!important;color:#8D827C!important;font-weight:400!important;margin:0!important}" +
    X + "#nvstTabs .stk-tab small b{font-weight:400}" +
    X + "main#list .stk-kp .stk-k{background:#fff!important;border:1px solid #EEE8E1!important;box-shadow:none!important}" +
    X + "main#list .stk-kp .stk-k small{text-transform:none!important;letter-spacing:0!important;font-size:13px!important;color:#6E625B!important;font-weight:500!important;display:flex!important;align-items:center;gap:7px}" +
    X + "main#list .stk-kp .stk-k small::before{content:'';width:8px;height:8px;border-radius:50%;background:#77957B;flex:none}" +
    X + "main#list .stk-kp .stk-k.sky small::before{background:#A9B98C}" + X + "main#list .stk-kp .stk-k.lila small::before{background:#C9A97E}" + X + "main#list .stk-kp .stk-k.rosa small::before{background:#B53389}" +
    X + "main#list .stk-kp .stk-k b{color:#2B201C!important;font-weight:600!important}" +
    X + "main#list .stk-kp .stk-k span{color:#8D827C!important}" +
    X + ".nvst-meta{font-size:12.5px;color:#8D827C;margin:2px 2px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px}" +
    X + ".nvst-meta .nvst-sep{color:#CFC5BC}" +
    X + ".nvst-meta button{all:unset;cursor:pointer;color:#6F4E37;text-decoration:underline;text-underline-offset:3px;font-size:12.5px}" +
    X + ".nvst-meta b{font-weight:500;color:#6E625B}" +
    X.replace(" body ", ".nvst-on body ") + "#stockTools:not([hidden]){display:flex!important;flex-wrap:wrap;align-items:center;gap:8px!important}" +
    X + "#stockTools #stockLow{display:none!important}" +
    X + ".nvst-fil{display:inline-flex;gap:6px;flex-wrap:wrap}" +
    X + ".nvst-fil button{font:inherit;font-size:13px;padding:7px 13px;border-radius:999px;border:1px solid #E6DED6;background:#fff;color:#6E625B;cursor:pointer;white-space:nowrap}" +
    X + ".nvst-fil button em{font-style:normal;opacity:.7;margin-left:4px}" +
    X + ".nvst-fil button.on{background:#6F4E37;color:#fff;border-color:#6F4E37}" +
    X + "#stockTools .chipbtn{background:#fff!important;color:#6F4E37!important;border:1px solid #D9CBBE!important;border-radius:999px!important;font-weight:500!important}" +
    X + "#stockTools .chipbtn:hover{background:#6F4E37!important;color:#fff!important}" +
    X + "main#list.nvst-q .stk-kp," + X + "main#list.nvst-q .nvst-meta{display:none!important}" +
    X + "main#list.list.nvst-f-con .stk2.nvst-0," + X + "main#list.list.nvst-f-con .grp.nvst-0," + X + "main#list.list.nvst-f-con .acc.nvst-0{display:none!important}" +
    X + "main#list.list.nvst-f-sin .stk2:not(.nvst-0)," + X + "main#list.list.nvst-f-sin .grp.nvst-sin0," + X + "main#list.list.nvst-f-sin .acc.nvst-sin0{display:none!important}" +
    "@media(min-width:901px){" +
      X + "main#list .stk2>.sb{grid-area:n!important}" + X + "main#list .stk2>.qty{grid-area:q!important}" + X + "main#list .stk2>.nt{grid-area:o!important}" + X + "main#list .stk2>.stk-v{grid-area:v!important}" + X + "main#list .stk2>.stk-acts{grid-area:a!important}" +
      X + "main#list .stk2:not(.nvst-nt)>.sb{grid-row:1 / span 2!important;align-self:center!important}" +
      X + "main#list .stk2.nvst-nt>.sb{align-self:end!important}" + X + "main#list .stk2>.qty," + X + "main#list .stk2>.stk-v," + X + "main#list .stk2>.stk-acts{align-self:center!important}" +
    "}" +
    X + "main#list .stk-th>span{text-transform:none!important;letter-spacing:0!important;font-size:12px!important;color:#8D827C!important;font-weight:500!important}" +
    X + "main#list .stk2>.nt{display:none!important}" +
    X + "main#list .stk2.nvst-nt>.nt{display:block!important;background:transparent!important;border:0!important;box-shadow:none!important;padding:2px 0 0 12px!important;height:auto!important;min-height:0!important;font-size:12.5px!important;color:#6F4E37!important;width:100%!important}" +
    X + "main#list .stk2.nvst-nt>.nt:focus{background:#FBF8F5!important;outline:1px solid #E6DED6!important;border-radius:8px!important}" +
    X + "main#list .stk-acts{display:flex!important;justify-content:flex-end;align-items:center;gap:4px}" +
    X + ".nvst-tot{display:inline-block;font-size:11.5px;padding:2px 8px;border-radius:999px;background:#E9F0EA;color:#4E6B52;font-weight:500;margin-top:5px}" +
    X + ".nvst-tot.z{background:#F6E3E9;color:#8A4A5C}" +
    X + ".nvst-gv{display:none!important}" +
    X + "main#list .acc-b .nvst-b1{background:#FFFDFA!important}" + X + "main#list .acc-b .nvst-b2{background:#F5EEE6!important}" +
    X + "main#list .acc-b .nvst-b1 .stk2," + X + "main#list .acc-b .nvst-b2 .stk2," + X + "main#list .acc-b>.stk2.nvst-b1," + X + "main#list .acc-b>.stk2.nvst-b2{box-shadow:none!important}" +
    X + "main#list .acc-b>.stk2," + X + "main#list .acc-b>.grp{border:0!important;border-top:1px solid #E3D9CF!important;border-radius:0!important;margin:0!important}" +
    X + "main#list .acc-b>.stk2{background-color:inherit}" +
    X + "main#list .grp>.grp-h{cursor:default!important;background:transparent!important;border:0!important;padding:10px 14px!important;align-items:flex-start!important}" +
    X + "main#list .grp>.grp-h .chev{display:none!important}" +
    X + "main#list .grp>.grp-h .at{display:flex!important;flex-direction:column!important;align-items:flex-start!important}" +
    X + "main#list .grp>.grp-h .an{font-weight:600!important;font-size:14px!important;color:#2B201C!important}" +
    X + "main#list .grp>.grp-h .ac{font-size:12px!important;color:#8D827C!important;margin-top:3px!important}" +
    X + "main#list .grp>.grp-b{background:transparent!important;border:0!important;padding:0!important;margin:0!important}" +
    X + "main#list .grp>.grp-b>.stk2{background:transparent!important;border:0!important;border-top:1px solid #EAE1D8!important;border-radius:0!important;margin:0!important;box-shadow:none!important}" +
    X + "main#list .grp>.grp-b>.stk2:first-child{border-top:0!important}" +
    X + "main#list .grp>.grp-b>.stk2>.sb{color:#2B201C!important}" +
    X + "main#list .grp>.grp-b>.stk2.nvst-0>.sb," + X + "main#list .grp>.grp-b>.stk2.nvst-0>.sb b{color:#5E534D!important;font-weight:400!important}" +
    X + "main#list .grp>.grp-b>.stk2:not(.nvst-0)>.sb b{font-weight:600!important}" +
    X + "main#list .grp>.grp-b>.stk2 .sb .meta{display:none!important}" +
    X + "main#list .stk2.nvst-0>.qty{background:#FBF3F6!important;border-color:#EBCFD9!important}" +
    X + "main#list .stk2.nvst-0>.qty input{color:#8A4A5C!important}" +
    X + "main#list .stk2 .qty{border-color:#CFC4BA!important}" + X + "main#list .stk2 .qty button{color:#5E534D!important;font-weight:600!important}" +
    X + ".nvst-var{font-size:13.5px;color:#B3A79F}" +
    "@media(min-width:901px){" +
      X + "main#list .stk-th>span{text-align:left!important;justify-self:stretch!important;padding:0!important}" + X + "main#list .stk-th>span:nth-child(4){text-align:right!important}" +
      X + "main#list .stk-th{display:grid!important;grid-template-columns:240px minmax(0,1fr) 124px 190px 92px!important;background:#F6F1EC!important;border-top:1px solid #E3D9CF!important;border-bottom:0!important}" +
      X + "main#list .acc-b>.stk2{grid-template-columns:240px minmax(0,1fr) 124px 190px 92px!important;grid-template-areas:'n x q v a' 'o o q v a'!important}" +
      X + "main#list .acc-b>.stk2>.nvst-var{grid-area:x!important;align-self:center}" +
      X + "main#list .acc-b>.grp{display:grid!important;grid-template-columns:240px minmax(0,1fr)!important}" +
      X + "main#list .grp>.grp-h{grid-column:1!important}" +
      X + "main#list .grp>.grp-b{grid-column:2!important;display:block!important}" +
      X + "main#list .grp>.grp-b>.stk2{display:grid!important;grid-template-columns:minmax(0,1fr) 124px 190px 92px!important;grid-template-areas:'n q v a' 'o q v a'!important;row-gap:0!important}" +
    "}" +
    "@media(max-width:900px){" + X + ".nvst-var{display:none}}" +
    X + ".nvst-ed{all:unset;cursor:pointer;width:26px;height:26px;display:inline-grid;place-items:center;border-radius:8px;color:#B3A79F;font-size:14px}" +
    X + ".nvst-ed:hover{color:#6F4E37;background:#F3EEEA}";
  var FIL = "con"; try { FIL = localStorage.getItem("nvst-fil") || "con"; } catch(e){}
  function St(){ return window.__nv && window.__nv.S; }
  function frase(t){ t = String(t || "").trim(); return t.charAt(0) + t.slice(1).toLowerCase(); }
  function norm(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function css(){ if (!document.getElementById("nvst27-css")){ var s = document.createElement("style"); s.id = "nvst27-css"; s.textContent = CSS; document.head.appendChild(s); } }
  function nums(t){ var m = String(t || "").match(/\d+/g) || []; return m.map(Number); }
  function filtros(tools, s){
    var f = tools.querySelector(".nvst-fil");
    if (!f){
      f = document.createElement("div"); f.className = "nvst-fil";
      [["todos","Todos"],["con","Con stock"],["sin","Sin stock"],["faltan","Faltan"]].forEach(function(o){
        var b = document.createElement("button"); b.type = "button"; b.dataset.k = o[0]; b.innerHTML = o[1] + "<em></em>";
        b.onclick = function(){
          var low = document.getElementById("stockLow"), Sx = St();
          if (o[0] === "faltan"){ if (Sx && !Sx.stockLow && low) low.click(); }
          else { if (Sx && Sx.stockLow && low) low.click(); FIL = o[0]; try { localStorage.setItem("nvst-fil", FIL); } catch(e){} }
          aplicar();
        };
        f.appendChild(b);
      });
      var q = tools.querySelector("#stockQ"); if (q && q.nextSibling) tools.insertBefore(f, q.nextSibling); else tools.appendChild(f);
    }
    var act = s.stockLow ? "faltan" : FIL;
    var tab = document.querySelector("#nvstTabs .stk-tab[aria-selected=true] small, main#list .stk-tab[aria-selected=true] small");
    var n = nums(tab && tab.textContent), tot = n[0], sin = n[1] || 0;
    var low = document.querySelector("main#list .stk-kp .stk-k.rosa b");
    var cnt = { todos: tot, con: tot != null ? tot - sin : null, sin: tot != null ? sin : null, faltan: low ? Number(low.textContent) : null };
    f.querySelectorAll("button").forEach(function(b){
      var on = b.dataset.k === act; if (b.classList.contains("on") !== on) b.classList.toggle("on", on);
      var em = b.querySelector("em"), v = cnt[b.dataset.k] == null ? "" : String(cnt[b.dataset.k]); if (em.textContent !== v) em.textContent = v;
    });
  }
  function meta(list){
    var last = list.querySelector(":scope > .stk-last"), sinb = list.querySelector(":scope > .stk-sin"), links = list.querySelector(":scope > .stk-links");
    if (!last && !sinb && !links) return;
    var m = list.querySelector(":scope > .nvst-meta");
    if (!m){ m = document.createElement("div"); m.className = "nvst-meta"; var kp = list.querySelector(":scope > .stk-kp"); if (kp) kp.after(m); else list.prepend(m); }
    m.replaceChildren();
    function sep(){ if (m.childNodes.length){ var s = document.createElement("span"); s.className = "nvst-sep"; s.textContent = "·"; m.appendChild(s); } }
    if (last){ var sp = last.querySelectorAll("span, b"); var txt = []; sp.forEach(function(e){ txt.push(e.textContent.trim()); });
      var w = document.createElement("span"); w.innerHTML = "Último conteo: <b></b>"; w.querySelector("b").textContent = txt.slice(1).join(" ").replace(/\s+/g, " "); m.appendChild(w); last.remove(); }
    if (sinb){ var t = sinb.textContent; var k = /^(\d+)/.exec(t); if (k) sinb.textContent = k[1] + " sin " + (/herrero/.test(t) ? "precio del herrero" : "costo cargado"); sep(); m.appendChild(sinb); }
    if (links){ links.querySelectorAll("button").forEach(function(b){ var t = b.textContent, k = /\((\d+)\)/.exec(t); if (k && /Archivados/.test(t)) b.textContent = k[1] + " archivados"; sep(); m.appendChild(b); }); links.remove(); }
  }
  function filas(list){
    list.querySelectorAll(".stk-kp .stk-k small").forEach(function(e){ var t = e.textContent; if (/[A-ZÁÉÍÓÚ]{3}/.test(t) && t === t.toUpperCase()) e.textContent = frase(t); });
    var TH = ["Producto", "Variante", "Cantidad", "Valor a costo", ""];
    list.querySelectorAll(".stk-th").forEach(function(th){ [].forEach.call(th.children, function(e, i){ var t = TH[i] == null ? e.textContent : TH[i]; if (e.textContent !== t) e.textContent = t; }); });
    list.querySelectorAll(".acc-b > .stk2").forEach(function(c){ if (!c.querySelector(":scope > .nvst-var")){ var v = document.createElement("span"); v.className = "nvst-var"; v.textContent = "—"; var sb = c.querySelector(":scope > .sb"); if (sb) sb.after(v); else c.prepend(v); } });
    list.querySelectorAll(".stk2").forEach(function(c){
      var inp = c.querySelector(".qty input"), q = inp ? Number(inp.value || inp.placeholder) || 0 : 0;
      if (c.classList.contains("nvst-0") !== (q === 0)) c.classList.toggle("nvst-0", q === 0);
      var nt = c.querySelector(":scope > .nt");
      if (nt){
        var tiene = !!nt.value.trim() || document.activeElement === nt || c.dataset.nvstAb === "1";
        if (c.classList.contains("nvst-nt") !== tiene) c.classList.toggle("nvst-nt", tiene);
        if (!nt.dataset.nvst){ nt.dataset.nvst = "1"; nt.placeholder = "Escribí una nota…"; nt.addEventListener("blur", function(){ c.dataset.nvstAb = ""; setTimeout(aplicar, 0); }); }
      }
      var acts = c.querySelector(".stk-acts");
      if (acts && nt && !acts.querySelector(".nvst-ed")){
        var b = document.createElement("button"); b.type = "button"; b.className = "nvst-ed"; b.textContent = "✎"; b.title = "Agregar o cambiar nota"; b.setAttribute("aria-label", b.title);
        b.onclick = function(){ c.dataset.nvstAb = "1"; c.classList.add("nvst-nt"); nt.focus(); };
        acts.prepend(b);
      }
    });
    list.querySelectorAll(".grp").forEach(function(g){
      var a = g.querySelector(".grp-h .ac"), t = acTxt(a);
      var en = /(\d+) en stock/.exec(t), sn = /(\d+) sin stock/.exec(t);
      var cero = en ? Number(en[1]) === 0 : false, sin0 = !sn;
      if (g.classList.contains("nvst-0") !== cero) g.classList.toggle("nvst-0", cero);
      if (g.classList.contains("nvst-sin0") !== sin0) g.classList.toggle("nvst-sin0", sin0);
    });
    list.querySelectorAll(".grp").forEach(function(g){
      var h = g.querySelector(":scope > .grp-h"), an = h && h.querySelector(".an"); if (!h || !an) return;
      var a = h.querySelector(".ac"), t = acTxt(a), en = /(\d+) en stock/.exec(t), nv = /(\d+) variantes?/.exec(t);
      var tot = h.querySelector(".nvst-tot"); if (!tot){ tot = document.createElement("span"); tot.className = "nvst-tot"; an.after(tot); }
      var n = en ? Number(en[1]) : 0, tt = n ? n + " en stock" : "Sin stock"; if (tot.textContent !== tt) tot.textContent = tt; if (tot.classList.contains("z") !== !n) tot.classList.toggle("z", !n);
      if (a && nv){ var at = nv[1] + (nv[1] === "1" ? " variante" : " variantes"); if (a.textContent !== at){ a.textContent = at; } a.dataset.nvset = at; }
      var sum = 0, alguno = false; g.querySelectorAll(".grp-b > .stk2 .stk-v > b").forEach(function(b){ var v = Number(String(b.textContent).replace(/[^\d]/g, "")); if (v){ sum += v; alguno = true; } });
      var gv = h.querySelector(".nvst-gv"); if (!gv){ gv = document.createElement("span"); gv.className = "nvst-gv"; h.appendChild(gv); }
      var gt = alguno ? "$ " + sum.toLocaleString("es-AR") : ""; if (gv.textContent !== gt) gv.textContent = gt;
    });
    list.querySelectorAll(".acc").forEach(function(a){
      var t = (a.querySelector(".acc-h .ac") || {}).textContent || "";
      var pr = /(\d+) productos?/.exec(t), sn = /(\d+) sin stock/.exec(t);
      var cero = !!(pr && sn && Number(pr[1]) === Number(sn[1])), sin0 = !sn;
      if (a.classList.contains("nvst-0") !== cero) a.classList.toggle("nvst-0", cero);
      if (a.classList.contains("nvst-sin0") !== sin0) a.classList.toggle("nvst-sin0", sin0);
    });
  }
  function acTxt(a){ if (!a) return ""; var t = a.textContent; if (a.dataset.nvset === t && a.dataset.nvo) return a.dataset.nvo; a.dataset.nvo = t; return t; }
  function bandas(list){
    list.querySelectorAll(".acc-b").forEach(function(b){ var n = 0;
      [].forEach.call(b.children, function(e){ if (!(e.classList.contains("stk2") || e.classList.contains("grp"))) return;
        var vis = getComputedStyle(e).display !== "none"; var k = vis ? (n++ % 2 ? "nvst-b2" : "nvst-b1") : "";
        ["nvst-b1","nvst-b2"].forEach(function(c){ var on = c === k; if (e.classList.contains(c) !== on) e.classList.toggle(c, on); }); }); });
  }
  var ultQ = "";
  function buscar(list, s){
    var q = String(s.stockQ || "").trim();
    if (list.classList.contains("nvst-q") !== !!q) list.classList.toggle("nvst-q", !!q);
    if (!q){ ultQ = ""; return; }
    if (q === ultQ) return; ultQ = q;
    var hay = list.querySelector(".stk2, .grp");
    if (!hay){
      var otro = s.stockTipo === "armazon" ? "terminado" : "armazon", nq = norm(q);
      var esta = (s.stock || []).some(function(x){ var tp = x.tipo === "armazon" ? "armazon" : "terminado"; return tp === otro && norm(x.producto + " " + (x.nota || "") + " " + x.categoria).indexOf(nq) >= 0; });
      if (esta){ var bt = [].slice.call(document.querySelectorAll("#nvstTabs .stk-tab, main#list .stk-tab")).filter(function(b){ return b.getAttribute("aria-selected") !== "true"; })[0]; if (bt) { bt.click(); return; } }
    }
    var first = list.querySelector(".acc");
    if (first){ var r = first.getBoundingClientRect(); if (r.top > window.innerHeight * 0.8 || r.top < 0) first.scrollIntoView({ block: "start", behavior: "smooth" }); }
  }
  var corriendo = false, tabAnt = "";
  document.addEventListener("click", function(e){
    var h = e.target && e.target.closest && e.target.closest("main#list .acc > .acc-h"); var s = St();
    if (!h || !s || s.tab !== "stock" || !s.openCats) return;
    var cat = (h.querySelector(".an") || {}).textContent; if (cat && !s.openCats.has(cat)) s.openCats.clear();
  }, true);
  function aplicar(){
    if (corriendo) return; corriendo = true;
    try {
      css();
      var s = St(), on = !!(s && s.tab === "stock"); var ultTab = tabAnt; tabAnt = s ? s.tab : "";
      if (document.documentElement.classList.contains("nvst-on") !== on) document.documentElement.classList.toggle("nvst-on", on);
      var hold = document.getElementById("nvstTabs");
      if (!on){ if (hold && hold.firstChild) hold.replaceChildren(); return; }
      if (s.openProds && !s.openProds.__nvTodo){
        var Todo = function(it){ var o = new Set(it); o.has = function(){ return true; }; o.__nvTodo = 1; return o; };
        s.openProds = Todo(s.openProds); setTimeout(function(){ try { window.__nv.render(); } catch(e){} }, 0);
      }
      if (ultTab !== "stock" && s.openCats){ try { s.openCats.clear(); localStorage.setItem("nervo-cats", "[]"); } catch(e){} setTimeout(function(){ try { window.__nv.render(); } catch(e){} }, 0); }
      var list = document.querySelector("main#list"), hdr = document.querySelector("header.top"); if (!list) return;
      var t = list.querySelector(":scope > .stk-tabs");
      if (t && hdr){ if (!hold){ hold = document.createElement("div"); hold.id = "nvstTabs"; hdr.appendChild(hold); } hold.replaceChildren(t); }
      if (hold && hdr){ var h2 = hdr.querySelector("h2"); if (h2 && hold.offsetHeight){ var hr = hdr.getBoundingClientRect(), r2 = h2.getBoundingClientRect(); var tp = Math.round(r2.top - hr.top + (r2.height - hold.offsetHeight) / 2) + "px"; if (hold.style.getPropertyValue("top") !== tp) hold.style.setProperty("top", tp, "important"); } }
      meta(list); filas(list);
      var tools = document.getElementById("stockTools"); if (tools) filtros(tools, s);
      var cls = (s.stockLow || String(s.stockQ || "").trim()) ? "" : (FIL === "con" ? "nvst-f-con" : FIL === "sin" ? "nvst-f-sin" : "");
      ["nvst-f-con","nvst-f-sin"].forEach(function(c){ var v = c === cls; if (list.classList.contains(c) !== v) list.classList.toggle(c, v); });
      bandas(list);
      buscar(list, s);
    } catch(e){ console.error(e); } finally { corriendo = false; }
  }
  var tm = null;
  new MutationObserver(function(){ clearTimeout(tm); tm = setTimeout(aplicar, 30); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("input", function(e){ if (e.target && (e.target.id === "stockQ" || (e.target.closest && e.target.closest(".stk2 .qty")))) setTimeout(aplicar, 60); }, true);
  aplicar();
})();

/* ===== Producción propia: en cada pago se ve qué cubrió, en cada retiro con qué pago se pagó, y arriba el adelanto o lo que se debe ===== */
(function(){
  if (window.__nvAsig27) return; window.__nvAsig27 = 1;
  var X = "html:not(#a1):not(#a2):not(#a3):not(#a4):not(#a5):not(#a6) body ";
  var CSS =
    X + ".nvpg-det{grid-column:1 / -1;margin:2px 0 4px 0;padding:8px 12px;background:#FBF8F5;border-radius:10px;font-size:12.5px;color:#5E534D}" +
    X + ".nvpg-det div{display:flex;justify-content:space-between;gap:12px;padding:3px 0;border-bottom:1px dashed #EAE1D8}" +
    X + ".nvpg-det div:last-child{border-bottom:0}" +
    X + ".nvpg-det div b{font-weight:500;color:#2B201C;white-space:nowrap}" +
    X + ".nvpg-det div.ad{color:#7A5A2E;font-weight:500}" + X + ".nvpg-det div.ad b{color:#7A5A2E}" +
    X + ".tc-st.nvpg-antes{background:#F3E6D3!important;color:#7A5A2E!important}" +
    X + ".nvpg-kp{display:block;margin-top:6px;font-size:12.5px;color:#6E625B;line-height:1.35}" +
    X + ".nvpg-kp b{font-weight:600;color:#2B201C}" + X + ".tc-kp .nvpg-kp{font-size:12.5px!important;font-weight:500!important}";
  function css(){ if (!document.getElementById("nvasig-css")){ var s = document.createElement("style"); s.id = "nvasig-css"; s.textContent = CSS; document.head.appendChild(s); } }
  function arr(v){ if (Array.isArray(v)) return v; try { var a = JSON.parse(v || "[]"); return Array.isArray(a) ? a : []; } catch(e){ return []; } }
  function plata(n){ return "$ " + Math.round(n).toLocaleString("es-AR"); }
  function dm(f){ var m = /(\d{4})-(\d{2})-(\d{2})/.exec(f || ""); return m ? m[3] + "/" + m[2] : f; }
  function iso(t){ var m = /(\d{2})\/(\d{2})\/(\d{2,4})/.exec(t || ""); if (!m) return ""; var y = m[3].length === 2 ? "20" + m[3] : m[3]; return y + "-" + m[2] + "-" + m[1]; }
  function num(t){ return Number(String(t || "").replace(/[^\d]/g, "")) || 0; }
  function limpio(c){ return String(c || "").replace(/\s*retirad[oa]s?\s*$/i, "").trim(); }
  function deudas(p){
    var L = [];
    arr(p.cargos).forEach(function(c, i){ var m = Number(c.monto) || 0; if (m > 0) L.push({ f: c.fecha || "", m: m, que: limpio(c.concepto) || "Cargo", i: i }); });
    arr(p.horas).forEach(function(h, i){ var m = (Number(h.horas) || 0) * (Number(h.valor) || 0) + (Number(h.cole) || 0); if (m > 0) L.push({ f: h.fecha || "", m: m, que: "Día de " + (Number(h.horas) || 0) + " h", i: 1000 + i }); });
    return L.sort(function(a, b){ return a.f < b.f ? -1 : a.f > b.f ? 1 : a.i - b.i; });
  }
  function calcular(p){
    var D = deudas(p), P = arr(p.pagos).map(function(x, i){ return { f: x.fecha || "", m: Number(x.monto) || 0, i: i, usa: [], resta: Number(x.monto) || 0 }; })
      .sort(function(a, b){ return a.f < b.f ? -1 : a.f > b.f ? 1 : a.i - b.i; });
    D.forEach(function(d){ d.partes = []; d.falta = d.m; });
    function usar(pg, d){ var u = Math.min(pg.resta, d.falta); if (u <= 0) return; pg.resta -= u; d.falta -= u; d.partes.push({ f: pg.f, m: u }); pg.usa.push({ d: d, m: u, ultimo: d.falta === 0, primero: d.partes.length === 1 }); }
    var fechas = []; D.concat(P).forEach(function(x){ if (fechas.indexOf(x.f) < 0) fechas.push(x.f); }); fechas.sort();
    fechas.forEach(function(f){
      var nuevos = D.filter(function(d){ return d.f === f; }), hoyP = P.filter(function(x){ return x.f === f; });
      nuevos.forEach(function(d){ P.forEach(function(pg){ if (pg.f < f && pg.resta > 0 && d.falta > 0) usar(pg, d); }); });
      hoyP.forEach(function(pg){
        nuevos.forEach(function(d){ if (d.falta > 0 && pg.resta > 0) usar(pg, d); });
        D.forEach(function(d){ if (d.f < f && d.falta > 0 && pg.resta > 0) usar(pg, d); });
      });
    });
    var adel = P.reduce(function(a, x){ return a + x.resta; }, 0), debe = D.reduce(function(a, x){ return a + x.falta; }, 0);
    return { D: D, P: P, adel: adel, debe: debe };
  }
  function etiqueta(d){
    if (!d.partes.length) return null;
    if (d.falta > 0) return { t: "Falta " + plata(d.falta) + " · pagado " + plata(d.m - d.falta), c: "" };
    if (d.partes.length === 1){ var pf = d.partes[0].f; if (pf < d.f) return { t: "Pagado antes, con el pago del " + dm(pf), c: "antes" }; return { t: "✅ Pagado " + dm(pf), c: "" }; }
    var fs = []; d.partes.forEach(function(x){ var k = dm(x.f); if (fs.indexOf(k) < 0) fs.push(k); });
    if (fs.length === 1) return d.partes[0].f < d.f ? { t: "Pagado antes, con el pago del " + fs[0], c: "antes" } : { t: "✅ Pagado " + fs[0], c: "" };
    var ult = fs.pop();
    return { t: "✅ Pagado " + ult + " · parte el " + fs.join(", "), c: "" };
  }
  function persona(card){
    var S = window.__nv && window.__nv.S; if (!S || !S.tejedoras) return null;
    var hd = card.querySelector(".tc-hd"); if (!hd) return null;
    var txt = hd.textContent.replace(/\s+/g, " ").trim();
    return S.tejedoras.filter(function(t){ return t.nombre && txt.indexOf(t.nombre) === 0; })[0] || null;
  }
  function pintar(card){
    var p = persona(card); if (!p) return;
    var R = calcular(p), usadosD = {}, usadosP = {};
    var secs = card.querySelectorAll(".tcx");
    secs.forEach(function(sec){
      var esPago = /Pagos hechos/i.test((sec.firstElementChild || sec).textContent);
      sec.querySelectorAll(".tc-r").forEach(function(r){
        var fe = iso((r.querySelector("small") || {}).textContent), mo = num((r.querySelector(".tc-m") || {}).textContent); if (!fe || !mo) return;
        if (esPago){
          var k = -1; for (var a = 0; a < R.P.length; a++){ if (!usadosP[a] && R.P[a].f === fe && R.P[a].m === mo){ k = a; break; } } if (k < 0) return; usadosP[k] = 1;
          var pg = R.P[k], lin = pg.usa.map(function(u){ var pre = u.d.partes.length > 1 ? (u.ultimo ? "Resto de " : (u.primero ? "Parte de " : "Parte de ")) : ""; return [pre + u.d.que + " (" + dm(u.d.f) + ")", u.m, ""]; });
          if (pg.resta > 0) lin.push(["Adelanto de Nervo · queda para lo próximo", pg.resta, "ad"]);
          var firma = JSON.stringify(lin), det = r.nextElementSibling && r.nextElementSibling.classList.contains("nvpg-det") ? r.nextElementSibling : null;
          if (det && det.dataset.f === firma) return;
          if (!det){ det = document.createElement("div"); det.className = "nvpg-det"; r.after(det); }
          det.dataset.f = firma; det.replaceChildren();
          lin.forEach(function(l){ var dv = document.createElement("div"); if (l[2]) dv.className = l[2]; var s = document.createElement("span"); s.textContent = l[0]; var b = document.createElement("b"); b.textContent = plata(l[1]); dv.append(s, b); det.appendChild(dv); });
        } else {
          var st = r.querySelector(".tc-st"); if (!st) return;
          var k2 = -1; for (var c = 0; c < R.D.length; c++){ if (!usadosD[c] && R.D[c].f === fe && R.D[c].m === mo){ k2 = c; break; } } if (k2 < 0) return; usadosD[k2] = 1;
          var e = etiqueta(R.D[k2]); if (!e) return;
          if (st.textContent !== e.t) st.textContent = e.t;
          if (st.classList.contains("nvpg-antes") !== (e.c === "antes")) st.classList.toggle("nvpg-antes", e.c === "antes");
          if (R.D[k2].falta === 0 && !st.classList.contains("s-ok")){ st.classList.remove("s-pag"); st.classList.add("s-ok"); }
        }
      });
    });
    var kp = card.querySelector(".tc-kp");
    if (kp){
      var linea = kp.querySelector(".nvpg-kp");
      var txt = "";
      if (R.adel > 0){ var orig = R.P.filter(function(x){ return x.resta > 0; }).map(function(x){ return dm(x.f); }); txt = "Adelanto de Nervo: " + plata(R.adel) + " · viene del pago del " + orig.join(", "); }
      else if (R.debe > 0) txt = "Le debemos " + plata(R.debe);
      else txt = "Al día: no se debe nada";
      var ult = kp.lastElementChild;
      if (!linea){ linea = document.createElement("span"); linea.className = "nvpg-kp"; (ult || kp).appendChild(linea); }
      if (linea.innerHTML !== txt) linea.innerHTML = txt;
    }
  }
  function revisar(){ try { css(); document.querySelectorAll("main#list .tc.tc2").forEach(pintar); } catch(e){ console.error(e); } }
  var tm = null;
  new MutationObserver(function(){ clearTimeout(tm); tm = setTimeout(revisar, 80); }).observe(document.documentElement, { childList: true, subtree: true });
  revisar();
})();
