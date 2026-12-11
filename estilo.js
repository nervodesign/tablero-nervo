/* Estilo nuevo del tablero (dic 2026). Solo cambia cómo se ve: el contenido y las funciones quedan igual.
   Las hojas de estilo llevan id "nvtema-keep" para que el tema viejo no les cambie los colores. */
(function(){
  if (window.__nvEstilo) return; window.__nvEstilo = 1;
  var CSS = "/* Estilo nuevo (dic 2026): solo apariencia, el contenido y las funciones quedan igual */\nhtml:root{--bg:#F9F8F5!important;--surface:#fff!important;--sunk:#F4F2EE!important;--ink:#222!important;--muted:#8E877E!important;--line:#ECE9E3!important;--accent:#222!important;--btn:#222!important;--btn-h:#000!important;--r:22px!important;--rosa:#D8708C!important;--rosa-s:#F9E6EB!important;--cele:#2C6FA6!important;--cele-s:#E4EEF6!important}\nhtml:not(#x1):not(#x2) body{background:#F9F8F5!important;color:#222!important}\nhtml:not(#x1):not(#x2) body::before,html:not(#x1):not(#x2) body::after{display:none!important}\nnav.tabs{background:#FCFBF9!important;border-right:1px solid #ECE9E3!important}\n\n/* título de cada solapa */\nhtml:not(#x1):not(#x2) body h2#secTitle.nvt{font-size:44px!important;line-height:1!important;font-weight:600!important;letter-spacing:-.05em!important;text-transform:lowercase!important;color:#222!important;margin:4px 0 18px!important}\nhtml:not(#x1):not(#x2) body h2#secTitle.nvt i{font-style:normal;color:#D8708C}\nhtml:not(#x1):not(#x2) body p.nvt-eb{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#8E877E;font-weight:500;margin:22px 0 6px}\n@media(max-width:760px){html:not(#x1):not(#x2) body h2#secTitle.nvt{font-size:34px!important}}\n\n/* tarjetas: sin plástico, bordes finos, esquinas suaves */\nhtml:not(#x1):not(#x2) body #list .pz-c,html:not(#x1):not(#x2) body #list .hp-card,html:not(#x1):not(#x2) body #list .card{border-radius:24px!important;box-shadow:none!important;border:1px solid #ECE9E3!important;background:#fff!important}\nhtml:not(#x1):not(#x2) body #list .kpi,html:not(#x1):not(#x2) body #list .hp-k{border-radius:22px!important;box-shadow:none!important;border:0!important;background-image:none!important;color:#222!important}\nhtml:not(#x1):not(#x2) body #list .hp-sage{background:#E5EEE7!important}html:not(#x1):not(#x2) body #list .hp-sky{background:#E4EEF6!important}html:not(#x1):not(#x2) body #list .hp-lila{background:#EEE9F5!important}html:not(#x1):not(#x2) body #list .hp-rosa{background:#F9E6EB!important}\nhtml:not(#x1):not(#x2) body #list .kpi *{color:#222!important}html:not(#x1):not(#x2) body #list .kpi span{color:#55524D!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero{background:#fff!important;background-image:none!important;color:#222!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero *{color:#222!important}html:not(#x1):not(#x2) body #list .nvh-hero .nvh-lab,html:not(#x1):not(#x2) body #list .nvh-hero span{color:#55524D!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero .nvh-chip{background:#F4F2EE!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero svg *{stroke:#2C6FA6!important}\n\n/* Hoy: saludo */\nhtml:not(#x1):not(#x2) body #list .pz-hero .hi{font-size:46px!important;font-weight:600!important;letter-spacing:-.05em!important;text-transform:lowercase!important;color:#222!important;line-height:1!important}\nhtml:not(#x1):not(#x2) body #list .pz-hero .hi b.nvn{color:#D8708C;font-weight:600}\nhtml:not(#x1):not(#x2) body #list .pz-hero .dt{font-size:11px!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#8E877E!important}\n\n/* botones */\nhtml:not(#x1):not(#x2) body #list .btn.pri,html:not(#x1):not(#x2) body .btn.pri,html:not(#x1):not(#x2) body #sheetHost .btn.pri{background:#222!important;color:#F9F8F5!important;border-radius:999px!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body #list .btn,html:not(#x1):not(#x2) body #sheetHost .btn{border-radius:999px!important}\nhtml:not(#x1):not(#x2) body #list input:not([type=checkbox]):not([type=radio]),html:not(#x1):not(#x2) body #list select,html:not(#x1):not(#x2) body #list textarea{border-radius:14px!important}\n\n/* sacamos \"Para responder\" */\n.chrsp,.hp-resp,.hp-chr{display:none!important}\n\nhtml:not(#x1):not(#x2) body #list .nvh-hero .nvh-split>div{background:#F9F8F5!important;box-shadow:none!important;border:0!important;border-radius:16px!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero .nvh-bar{background:#ECE9E3!important}html:not(#x1):not(#x2) body #list .nvh-hero .nvh-bar em{background:#D8708C!important}\nhtml:not(#x1):not(#x2) body #list .nvh-hero b,html:not(#x1):not(#x2) body #list .nvh-hero .nvh-big{color:#222!important;-webkit-text-fill-color:#222!important}\nhtml:not(#x1):not(#x2):not(#x3) body .nvmov-chip{background:#F3EFE8!important;color:#4A4540!important;border-color:#E9E3D9!important}\nhtml:not(#x1):not(#x2):not(#x3) body [data-nvdk]{background:#222!important;background-image:none!important;border-color:#222!important;color:#F9F8F5!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2):not(#x3) body [data-nvdk] *{color:#F9F8F5!important}\n\n/* Nueva tarea / editar tarea: tarjeta flotante con margen, botoncitos en una fila, notas grandes */\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-pn{position:fixed!important;top:16px!important;right:16px!important;bottom:16px!important;left:auto!important;width:min(600px,calc(100vw - 32px))!important;max-height:none!important;height:auto!important;border-radius:26px!important;border:0!important;box-shadow:0 18px 50px rgba(0,0,0,.14)!important;background:#fff!important;overflow:auto!important;padding:24px 28px!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-pnh b{font-size:11px!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#8E877E!important;font-weight:500!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-cl{width:34px!important;height:34px!important;border-radius:50%!important;border:1px solid #ECE9E3!important;background:#fff!important;color:#8E877E!important}\nhtml:not(#x1):not(#x2) body .ob2-ov textarea.ob2-ti{font-size:26px!important;font-weight:600!important;letter-spacing:-.03em!important;line-height:1.2!important;min-height:2.6em!important;border:1px solid #ECE9E3!important;border-radius:16px!important;background:#FCFBF9!important;padding:12px 16px!important;margin:14px 0 8px!important;color:#222!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body .ob2-ov textarea.ob2-ti::placeholder{color:#C9C2B8!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fs{display:block!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd{display:grid!important;grid-template-columns:92px minmax(0,1fr)!important;align-items:center!important;gap:12px!important;padding:9px 0!important;border-top:1px solid #F2EFEA!important;margin:0!important;width:auto!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd small{font-size:12px!important;color:#8E877E!important;text-transform:none!important;letter-spacing:0!important;margin:0!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd.nvp select{display:none!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-fd input{border:1px solid #ECE9E3!important;border-radius:999px!important;padding:6px 12px!important;background:#fff!important;justify-self:start}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl{display:flex;gap:5px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl::-webkit-scrollbar{display:none}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl button{flex:none!important;border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:6px 11px!important;font:inherit!important;font-size:12.5px!important;color:#55524D!important;white-space:nowrap!important;cursor:pointer;min-height:0!important;height:auto!important;box-shadow:none!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvpl button.on{background:#222!important;color:#F9F8F5!important;border-color:#222!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvrd{display:grid!important;grid-template-columns:92px repeat(7,auto)!important;justify-content:start!important;align-items:center;gap:5px!important;padding:9px 0!important;border-top:1px solid #F2EFEA!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvrd small{font-size:12px!important;color:#8E877E!important;margin-right:7px}\nhtml:not(#x1):not(#x2) body .ob2-ov .nvrd button{width:34px!important;height:34px!important;min-width:0!important;padding:0!important;border-radius:50%!important;font-size:11.5px!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-sec span{font-size:12px!important;letter-spacing:0!important;text-transform:none!important;color:#8E877E!important}\nhtml:not(#x1):not(#x2) body .ob2-ov textarea.ob2-nt{min-height:150px!important;border:1px solid #ECE9E3!important;border-radius:16px!important;background:#FCFBF9!important;padding:12px 14px!important;font-size:14px!important}\nhtml:not(#x1):not(#x2) body .ob2-ov .ob2-pft .ob2-b1{border-radius:999px!important;padding:11px 22px!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-size:12px!important}\n@media(max-width:760px){\n html:not(#x1):not(#x2) body .ob2-ov .ob2-pn{top:auto!important;left:12px!important;right:12px!important;bottom:12px!important;width:auto!important;max-height:calc(100dvh - 70px)!important;padding:18px 18px 16px!important}\n html:not(#x1):not(#x2) body .ob2-ov textarea.ob2-ti{font-size:21px!important}\n html:not(#x1):not(#x2) body .ob2-ov .ob2-fd{grid-template-columns:66px minmax(0,1fr)!important;gap:8px!important;padding:7px 0!important}\n html:not(#x1):not(#x2) body .ob2-ov .nvrd{grid-template-columns:66px repeat(7,auto)!important;gap:4px!important}\n html:not(#x1):not(#x2) body .ob2-ov .nvrd button{width:30px!important;height:30px!important}\n html:not(#x1):not(#x2) body .ob2-ov textarea.ob2-nt{min-height:120px!important}\n}\n\n/* Mayoristas: secciones como pastillas; en el celu un solo botón \"Ver\" */\nhtml:not(#x1):not(#x2) body #nmwSeg button{border-radius:999px!important;border:1px solid #ECE9E3!important;background:#fff!important;color:#55524D!important}\nhtml:not(#x1):not(#x2) body #nmwSeg button.on{background:#222!important;color:#F9F8F5!important;border-color:#222!important}\n#nvMaySel{display:none}\n@media(max-width:760px){\n html:not(#x1):not(#x2) body #nmwSeg,html:not(#x1):not(#x2) body #list [data-nvsub]{display:none!important}\n html:not(#x1):not(#x2) body #nvMaySel{display:block;width:100%;margin:4px 0 14px;-webkit-appearance:none;appearance:none;background:#222 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23F9F8F5' stroke-width='1.6'/%3E%3C/svg%3E\") no-repeat right 18px center;color:#F9F8F5;border:0;border-radius:999px;padding:13px 44px 13px 20px;font:inherit;font-size:15px}\n}\n\nhtml:not(#a1):not(#a2):not(#a3) body .bz-st{display:none!important}\nhtml:not(#a1):not(#a2):not(#a3) body #list>.bz-top{justify-content:flex-end!important}\n\n/* Hoy armado como el mockup */\nhtml:not(#b1):not(#b2):not(#b3) body main#list.nvhoy-on{display:block!important}\nhtml:not(#b1):not(#b2):not(#b3) body main#list.nvhoy-on>:not(#nvHoy):not(aside.cal){display:none!important}\n#nvHoy{font-family:Outfit,system-ui,sans-serif;color:#222;display:flex;flex-direction:column;gap:16px;padding-bottom:40px}\n#nvHoy .nvh3-top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}\n#nvHoy .nvh3-eb{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#8E877E;font-weight:500;margin:0}\n#nvHoy .nvh3-h1{font-size:46px;line-height:1;font-weight:600;letter-spacing:-.05em;margin:8px 0 0;color:#222}\n#nvHoy .nvh3-h1 i{font-style:normal;color:#D8708C}\n#nvHoy .nvh3-act{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvh3-pill{display:inline-flex!important;align-items:center;border:1px solid #ECE9E3!important;background:#fff!important;border-radius:999px!important;padding:9px 16px!important;font-size:11.5px!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-weight:500!important;color:#222!important;box-shadow:none!important;margin:0!important;white-space:nowrap}\n#nvHoy .nvh3-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:4px;border-radius:24px;padding:18px 20px 16px;background:#fff;border:1px solid #ECE9E3;min-width:0}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk.k1{background:#F9E6EB;border-color:transparent}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk.k3{background:#E4EEF6;border-color:transparent}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk small{font-size:12.5px;color:#55524D}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:30px;font-weight:600;letter-spacing:-.035em;line-height:1.1;margin-top:4px;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk span{font-size:12px;color:#8E877E}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg{width:100%!important;height:30px!important;margin-top:6px;display:block}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg .nvh-ar{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg .nvh-ln{fill:none!important;stroke:#2C6FA6!important;stroke-width:2!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg .nvh-pt{fill:#2C6FA6!important;stroke:none!important}\n#nvHoy .nvh3-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:16px;align-items:start}\n#nvHoy .nvh3-l,#nvHoy .nvh3-r{display:flex;flex-direction:column;gap:16px;min-width:0}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-card,html:not(#b1):not(#b2):not(#b3) body #nvHoy .pz-c,html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvpk{border-radius:24px!important;border:1px solid #ECE9E3!important;box-shadow:none!important;background:#fff!important;margin:0!important;width:auto!important;max-width:none!important}\n@media(max-width:900px){\n #nvHoy .nvh3-kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n #nvHoy .nvh3-grid{grid-template-columns:minmax(0,1fr)}\n #nvHoy .nvh3-h1{font-size:36px}\n html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:22px}\n html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{padding:14px 16px}\n}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{padding:16px 18px 14px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:28px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg{height:24px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-h>.hp-ic{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-h>b{font-size:19px!important;font-weight:600!important;letter-spacing:-.025em!important;text-transform:lowercase!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-hoytx b{font-size:12.5px!important;font-weight:400!important;color:#8E877E!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .hp-ring{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy,html:not(#b1):not(#b2):not(#b3) body #nvHoy .pz-c,html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvpk{padding:20px 24px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk em{font-style:normal;font-size:12px;color:#55524D}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvh3-act,html:not(#b1):not(#b2):not(#b3) body #nvHoy .nvh3-full{display:none!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{min-height:0!important;justify-content:flex-start}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item{padding:10px 0!important;margin:0!important;min-height:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;border:0!important;border-top:1px solid #F0EDE8!important;align-items:center!important;gap:12px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .check{width:20px!important;height:20px!important;min-width:20px!important;flex:0 0 20px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .title{font-size:14.5px!important;font-weight:400!important;line-height:1.35!important;color:#222!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .note{font-size:12px!important;color:#8E877E!important;margin-top:1px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .meta{margin-top:3px!important;gap:4px!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item .pill{font-size:11px!important;padding:1px 8px!important;line-height:1.5!important;min-height:0!important}\n#nvHoy .nvh3-ped{background:#fff;border:1px solid #ECE9E3;border-radius:24px;padding:20px 24px}\n#nvHoy .nvp-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-bottom:14px}\n#nvHoy .nvp-h b{font-size:19px;font-weight:600;letter-spacing:-.025em;color:#222}\n#nvHoy .nvp-h span{font-size:12.5px;color:#8E877E}\n#nvHoy .nvp-bar{display:flex;gap:3px;height:8px}\n#nvHoy .nvp-bar i{display:block;height:100%;border-radius:99px;min-width:8px}\n#nvHoy .nvp-leg{display:flex;flex-wrap:wrap;gap:6px 16px;margin:12px 0 6px;font-size:12.5px;color:#55524D}\n#nvHoy .nvp-leg span{display:inline-flex;align-items:center;gap:6px}\n#nvHoy .nvp-leg i{width:7px;height:7px;border-radius:50%;display:inline-block}\n#nvHoy .nvp-leg b{font-weight:600;color:#222}\n#nvHoy .nvp-r{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.5fr) 104px 64px;gap:14px;align-items:center;padding:9px 0;border-top:1px solid #F0EDE8;cursor:pointer}\n#nvHoy .nvp-r b{display:block;font-size:14px;font-weight:500;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#nvHoy .nvp-r small{display:block;font-size:12px;color:#8E877E;white-space:nowrap}\n#nvHoy .nvp-p{font-size:13.5px;color:#55524D;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#nvHoy .nvp-r em{justify-self:start;font-style:normal;font-size:12px;padding:3px 10px;border-radius:99px;white-space:nowrap}\n#nvHoy .nvp-r .nvp-d{text-align:right}\n#nvHoy .nvp-r .nvp-d.tarde{color:#B23A30}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvp-ver{all:unset;box-sizing:border-box;cursor:pointer;margin-top:14px;display:inline-block;border:1px solid #ECE9E3;border-radius:99px;padding:9px 18px;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;font-weight:500;color:#222;background:#fff}\n#nvHoy [data-st=revisar] i,#nvHoy .nvp-bar i[data-st=revisar]{background:#B9AEA2}\n#nvHoy [data-st=hacer] i,#nvHoy .nvp-bar i[data-st=hacer]{background:#D9534F}\n#nvHoy [data-st=proceso] i,#nvHoy .nvp-bar i[data-st=proceso]{background:#E2B33C}\n#nvHoy [data-st=embalar] i,#nvHoy .nvp-bar i[data-st=embalar]{background:#2C6FA6}\n#nvHoy [data-st=listo] i,#nvHoy .nvp-bar i[data-st=listo]{background:#8A6BB8}\n#nvHoy em[data-st=revisar]{background:#F1EEE9;color:#55524D}\n#nvHoy em[data-st=hacer]{background:#F8E1DF;color:#A23B32}\n#nvHoy em[data-st=proceso]{background:#FBF0C8;color:#7A5D0F}\n#nvHoy em[data-st=embalar]{background:#E1ECF7;color:#2C5A82}\n#nvHoy em[data-st=listo]{background:#ECE5F6;color:#5E4A78}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .hp-hoy .item{align-items:flex-start!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk svg{border:0!important;background:none!important;box-shadow:none!important;outline:0!important}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk b{font-size:26px}\nhtml:not(#b1):not(#b2):not(#b3) body #nvHoy .nvk{padding:15px 18px 14px}\n@media(min-width:901px){#nvHoy{zoom:.9}}\n#nvHoy .nvh3-pag{background:#fff;border:1px solid #ECE9E3;border-radius:24px;padding:20px 24px}\n#nvHoy .nvg-r{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:11px 0;border-top:1px solid #F0EDE8;cursor:pointer}\n#nvHoy .nvg-r b{display:block;font-size:14px;font-weight:500;color:#222}\n#nvHoy .nvg-r small{display:block;font-size:12px;color:#8E877E;margin-top:1px}\n#nvHoy .nvg-r strong{font-size:14px;font-weight:600;color:#222;white-space:nowrap}\n#nvHoy .nvg-v{font-size:13px;color:#8E877E;padding:10px 0 2px;border-top:1px solid #F0EDE8}\n/* Tareas: menos cosas arriba */\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sum{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin:0 0 12px!important;grid-template-columns:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm{flex:0 0 auto!important;display:inline-flex!important;align-items:center!important;gap:6px!important;padding:7px 14px!important;border-radius:999px!important;min-height:0!important;height:auto!important;box-shadow:none!important;border:1px solid #ECE9E3!important;background:#fff!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm>div{display:flex!important;align-items:baseline!important;gap:6px!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm .ob2-sq,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm .ob2-ring,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm span{display:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm small{font-size:12.5px!important;letter-spacing:0!important;text-transform:lowercase!important;color:#55524D!important;order:2!important;font-weight:400!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sm b{font-size:14px!important;font-weight:600!important;color:#222!important;order:1!important;line-height:1.2!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-sec{display:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin:0 0 16px!important;grid-template-columns:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>*{flex:0 0 auto!important;display:inline-flex!important;flex-direction:row!important;align-items:center!important;gap:8px!important;padding:7px 14px!important;border-radius:999px!important;min-height:0!important;height:auto!important;width:auto!important;box-shadow:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-obh,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-obs,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-bar,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-avs,html:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* small{display:none!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* b{font-size:13.5px!important;font-weight:500!important;margin:0!important;line-height:1.2!important}\nhtml:not(#c1):not(#c2):not(#c3) body #list .ob2 .ob2-objs>* .ob2-obf{margin:0!important;font-size:12px!important;color:#8E877E!important;padding:0!important;border:0!important}\nhtml:not(#c1):not(#c2):not(#c3):not(#c4) body #list .ob2 .ob2-sum,html:not(#c1):not(#c2):not(#c3):not(#c4) body #list .ob2 .ob2-objs>* .ob2-obf{display:none!important}\n@media(min-width:901px){html:not(#c1):not(#c2):not(#c3):not(#c4) body .wrap>#nplSeg{margin:-64px 0 28px auto!important;width:max-content!important;position:relative!important;z-index:2!important}}\nhtml:not(#c1):not(#c2):not(#c3):not(#c4) body #list .ob2 .ob2-objs{flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none!important}\nhtml:not(#c1):not(#c2):not(#c3):not(#c4) body #list .ob2 .ob2-objs>*{padding:7px 13px!important}\n/* Chat como el mockup */\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat{background:transparent!important;gap:16px!important;box-shadow:none!important;border:0!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important;padding:14px 12px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chsq{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:999px!important;box-shadow:none!important;padding:10px 16px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.chb,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc #nluChb{background:transparent!important;border:0!important;box-shadow:none!important;border-radius:16px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.chb.on,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.chb:hover,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc #nluChb:hover{background:#F6F3EE!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chp{display:block!important;font-size:12.5px!important;color:#8E877E!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chl1{font-weight:500!important;color:#222!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chtm{font-size:11.5px!important;color:#8E877E!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chn,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc #nluBadge{background:#D8708C!important;color:#fff!important;border-radius:999px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.nvg{background:transparent!important;box-shadow:none!important;border:0!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc button.nvg .nvgn{font-size:11px!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#8E877E!important;font-weight:500!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chb:not(.nvmovtop)>.chi{width:36px!important;height:36px!important;min-width:36px!important;border-radius:11px!important;display:grid!important;place-items:center!important;background-image:linear-gradient(rgba(255,255,255,.74),rgba(255,255,255,.74))!important;box-shadow:none!important;margin:0 10px 0 0!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chb:not(.nvmovtop)>.chi::before{content:attr(data-l);font-size:15px;font-weight:600;color:#55524D}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmain{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:24px!important;box-shadow:none!important;overflow:hidden!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chtt{background:#fff!important;border-bottom:1px solid #ECE9E3!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chtt>b{font-size:19px!important;font-weight:600!important;letter-spacing:-.02em!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chtt .nvib{background:#fff!important;border:1px solid #ECE9E3!important;box-shadow:none!important;border-radius:999px!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chlist{background:#FAF8F5!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg{background:#fff!important;border:1px solid #ECE9E3!important;border-radius:18px!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg.mio{background:#F6E1E7!important;border-color:transparent!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat form.chf{background:#fff!important;border-top:1px solid #ECE9E3!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat form.chf textarea{background:#F6F3EE!important;border:1px solid #ECE9E3!important;border-radius:22px!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat form.chf .nvr,html:not(#d1):not(#d2):not(#d3) body .chw.nvchat form.chf .chatt{background:#fff!important;border:1px solid #ECE9E3!important;box-shadow:none!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg.mio .nvmovchip{background:#fff!important;border:1px solid #E7B9C8!important;font-weight:600!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg.mio .nvmovchip.pen{color:#A23B5C!important}\nhtml:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chc .chb:not(.nvmovtop)>.chi::after{content:none!important;display:none!important}\n@media(max-width:900px){html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg{width:auto!important;max-width:86%!important;margin:6px 12px!important}html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg.mio{margin-left:auto!important}html:not(#d1):not(#d2):not(#d3) body .chw.nvchat .chmsg:not(.mio){margin-right:auto!important}}\n/* Tareas en celu: una linea por tarea */\n@media(max-width:900px){\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th){display:grid!important;grid-template-columns:22px minmax(0,1fr) auto 20px!important;grid-template-areas:\"ck tt who x\" \"ck ch ch ch\"!important;align-items:center!important;gap:4px 10px!important;padding:10px 12px!important;min-height:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-ck{grid-area:ck!important;align-self:start!important;margin-top:1px!important;width:20px!important;height:20px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-tt{grid-area:tt!important;min-width:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-tt b{font-size:14.5px!important;font-weight:500!important;line-height:1.3!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-who{grid-area:who!important;font-size:0!important;gap:0!important;padding:0!important;background:none!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-who .ob2-av{width:26px!important;height:26px!important;min-width:26px!important;font-size:11px!important;margin:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-who .ob2-av.x{width:auto!important;min-width:34px!important;padding:0 7px!important;border-radius:999px!important;font-size:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-who .ob2-av.x::after{content:\"E&P\";font-size:10.5px;font-weight:600;font-style:normal}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-chip{grid-area:ch!important;justify-self:start!important;font-size:12px!important;padding:2px 8px!important;min-height:0!important;height:auto!important;margin:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-chip .nvrep{width:18px!important;height:18px!important;min-width:18px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-x{grid-area:x!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-esel,html:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-pr,html:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-r:not(.ob2-th)>.ob2-ps{display:none!important}\n}\nhtml:not(#e1):not(#e2):not(#e3) body #filters select.nvquien{display:none}\n@media(max-width:900px){\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2){display:flex!important;flex-wrap:wrap!important;align-items:center!important;column-gap:8px!important}\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2)>*{flex:0 0 100%!important;min-width:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2)>#nplSeg{flex:0 0 auto!important;width:auto!important;margin:0 0 12px!important}\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2)>#nplSeg>button{padding:7px 12px!important;font-size:13px!important}\nhtml:not(#e1):not(#e2):not(#e3) body .wrap:has(#list .ob2)>#filters{flex:1 1 0!important;width:auto!important;margin:0 0 12px!important;justify-content:flex-end!important;flex-wrap:nowrap!important;align-items:center!important;gap:6px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #filters .chipbtn{display:none!important}\nhtml:not(#e1):not(#e2):not(#e3) body #filters select.nvquien{display:block!important;-webkit-appearance:none;appearance:none;border:1px solid #ECE9E3;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%2355524D' stroke-width='1.5'/%3E%3C/svg%3E\") no-repeat right 11px center;border-radius:999px;padding:7px 28px 7px 12px;font:inherit;font-size:13px;color:#222;max-width:120px}\nhtml:not(#e1):not(#e2):not(#e3) body #filters #tkIA{flex:0 0 auto!important;width:auto!important;margin:0!important;font-size:0!important;padding:7px 10px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #filters #tkIA::after{content:\"✨\";font-size:15px}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-seg{display:none!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dh{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:10px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dhl{flex:1 1 auto!important;min-width:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dhl .ob2-sq.big{display:none!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dhl h2{font-size:17px!important;margin:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dhl .ob2-mu{font-size:12px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dha{flex:0 0 auto!important;display:flex!important;flex-wrap:nowrap!important;gap:6px!important;margin:0!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dha .ob2-b2{font-size:0!important;padding:7px 11px!important}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dha .ob2-b2::after{content:\"✎\";font-size:15px}\nhtml:not(#e1):not(#e2):not(#e3) body #list .ob2 .ob2-dha .ob2-b1{padding:7px 12px!important;font-size:13px!important;white-space:nowrap!important}\n}\n@media(max-width:900px){\n #nvHoy .nvp-r{grid-template-columns:minmax(0,1fr) auto;gap:4px 10px}\n #nvHoy .nvp-r .nvp-p{grid-column:1;grid-row:2}\n #nvHoy .nvp-r .nvp-d{grid-column:2;grid-row:2}\n #nvHoy .nvh3-ped{padding:18px}\n}\n";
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
      P + ".edash{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;gap:8px!important;scrollbar-width:none!important;grid-template-columns:none!important}" + P + ".edash .edt{flex:0 0 auto!important;min-width:112px!important;width:auto!important;padding:8px 12px!important;border-radius:16px!important;min-height:0!important}" + P + ".edash .edt span{font-size:11.5px!important;white-space:nowrap!important}" + P + ".edash .edt b{font-size:18px!important}}" +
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
    var tot = 0, html = minis.map(function(m){
      var t = txt(m.querySelector(".mt b")), sub = txt(m.querySelector(".mt > span")), mv = txt(m.querySelector(".mv"));
      var i = t.indexOf(":"); if (i > 0){ sub = [t.slice(i + 1).trim(), sub].filter(Boolean).join(" · "); t = t.slice(0, i); }
      tot += +(mv.replace(/[^\d]/g, "")) || 0;
      return '<div class="nvg-r"><div><b>' + esc(t) + '</b><small>' + esc(sub) + '</small></div><strong>' + esc(mv) + '</strong></div>';
    }).join("") || '<div class="nvg-v">No hay pagos para esta semana.</div>';
    var h = tot ? "$ " + tot.toLocaleString("es-AR") : "";
    if (P.__k !== h + html){ P.__k = h + html; P.querySelector(".nvp-h span").textContent = h; P.querySelector(".nvg-ls").innerHTML = html; }
    [].forEach.call(P.querySelectorAll(".nvg-r"), function(r, i){ r.__src = minis[i]; });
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
    var wx0 = list.querySelector(".pz-hero .pz-wx"), wm = /(\d+°)\s*([^·]*)/.exec(wx0 ? txt(wx0) : "");
    if (wm) eb += " · " + wm[1] + " " + wm[2].trim();
    var e1 = H.querySelector(".nvh3-eb"); if (e1.textContent !== eb) e1.textContent = eb;
    var hi = txt(list.querySelector(".pz-hero .hi")), nom = (hi.split(",")[1] || "").replace(/[.\s]+$/, "").trim().toLowerCase() || "euge";
    var h1 = H.querySelector(".nvh3-h1"); if (!h1.querySelector("i") || h1.querySelector("i").textContent !== nom + "."){ h1.textContent = "hola, "; var i = el("i", null, nom + "."); h1.appendChild(i); }
    /* fila de 4 números */
    var K = H.querySelector(".nvh3-kpis");
    kpi(K, "k1", list.querySelector(".nvh-k.hp-lila"), "Para hoy", "b", function(s){ return txt(s.querySelector(":scope > span:not(.hp-kt)")); });
    kpi(K, "k2", list.querySelector(".nvh-k.hp-rosa"), "A pagar en 7 días", "b", function(s){ return txt(s.querySelector(":scope > span:not(.hp-kt)")); });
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
