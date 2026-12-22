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
  (window.__nvBaseP = window.__nvBaseP || []).push([5, ventas]);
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
      var dk27 = b.classList.contains("nv27-dk"), tr0 = b.style.getPropertyValue("transition"), tp0 = b.style.getPropertyPriority("transition"), st0 = b.hasAttribute("style");
      b.style.setProperty("transition", "none", "important"); if (dk27) b.classList.remove("nv27-dk");
      var esMarron = marron(getComputedStyle(b).backgroundColor);
      if (dk27) b.classList.add("nv27-dk");
      if (esMarron) b.setAttribute("data-nvdk", "");
      void getComputedStyle(b).backgroundColor; if (tr0) b.style.setProperty("transition", tr0, tp0); else b.style.removeProperty("transition"); if (!st0 && !b.getAttribute("style")) b.removeAttribute("style");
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
  window.__nvEstiloRun = todo; window.__nvTitulo = titulo;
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
    var l = label, n = src ? (typeof numSel === "function" ? numSel(src) : txt(src.querySelector(numSel))) : "", s = src ? subFn(src).replace(/\$ /g, "$\u00a0") : "";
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
      else if (window.matchMedia("(min-width:1000px)").matches && window.__nv && window.__nv.render && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "") && Date.now() - (window.__nvCalRe || 0) > 15000){ window.__nvCalRe = Date.now(); setTimeout(function(){ try { window.__nv.render(); } catch(e){} }, 0); }
    }
    pagos(R, list);
    var F = H.querySelector(".nvh3-full"); if (!F){ F = el("div", "nvh3-full"); H.appendChild(F); }
    poner(F, list.querySelector(".nvpk"));
    if (window.__nvHoyMas) window.__nvHoyMas(H, list);
  }
  window.__nvHoy3Run = armar;
  var t = 0; new MutationObserver(function(){ clearTimeout(t); t = setTimeout(function(){ try { armar(); } catch(e){ window.__nvHoy3Err = e.message; } }, 50); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(function(){ try { armar(); } catch(e){} }, 1200);
  (window.__nvBaseP = window.__nvBaseP || []).push([2, armar]);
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
  window.__nvHoyLuciRun = poner;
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
    "@media (max-width:430px){html:not(#b1):not(#b2):not(#b3):not(#b4) body #nvHoy .nvh3-kpis .nvk b{font-size:min(26px,5.5vw);line-height:1.4}}",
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
  /* mientras mide los colores no deja que el botón haga el cambio de a poco: si no, titila entre negro y moca */
  function quieto(L, fn){
    var A = [], i; for (i = 0; i < L.length; i++){ var e = L[i]; A.push([e, e.style.getPropertyValue("transition"), e.style.getPropertyPriority("transition"), e.hasAttribute("style")]); e.style.setProperty("transition", "none", "important"); }
    try { fn(); if (L.length) void getComputedStyle(L[0]).backgroundColor; for (i = 0; i < L.length; i++) void getComputedStyle(L[i]).backgroundColor; }
    finally { A.forEach(function(a){ if (a[1]) a[0].style.setProperty("transition", a[1], a[2]); else a[0].style.removeProperty("transition"); if (!a[3] && !a[0].getAttribute("style")) a[0].removeAttribute("style"); }); }
  }
  function marcar(root){
    var L = root.querySelectorAll("button, a.btn, a[class*=btn], .fab");
    var N = [].filter.call(L, function(e){ return !e.classList.contains("nv27-dk"); });
    quieto(N, function(){ N.filter(negro).forEach(function(e){ e.classList.add("nv27-dk"); }); });
  }
  function limpiar(root){ var L = [].slice.call(root.querySelectorAll(".nv27-dk"));
    quieto(L, function(){ L.forEach(function(e){ e.classList.remove("nv27-dk"); }); var D = L.filter(negro); D.forEach(function(e){ e.classList.add("nv27-dk"); }); }); }
  var pend = false, ultimo = 0;
  function pasar(){
    pend = false; ultimo = Date.now();
    try { limpiar(document); marcar(document); } catch(e){}
    try { var h = document.querySelectorAll(".bz-host"); for (var i = 0; i < h.length; i++){ var sr = h[i].shadowRoot; if (!sr) continue; hoja27(sr); marcar(sr); } } catch(e){}
  }
  window.__nv27Run = function(){ var l = document.getElementById("list"); if (l) marcar(l); };
  function hoja27(sr){ if (!sr.getElementById("nv-tema27s")){ var s = document.createElement("style"); s.id = "nv-tema27s"; s.textContent = SH; sr.appendChild(s); } }
  (window.__nvBaseP = window.__nvBaseP || []).push([21, hoja27]);
  (window.__nvBaseP = window.__nvBaseP || []).push([90, function(sr){ limpiar(sr); marcar(sr); }]);
  function pedir(){ if (pend) return; pend = true; var w = Math.max(0, 400 - (Date.now() - ultimo)); setTimeout(function(){ (window.requestIdleCallback || setTimeout)(pasar, { timeout: 600 }); }, w); }
  function yaMoca(ms){
    var V = [], i, j, n; for (i = 0; i < ms.length; i++) for (j = 0; j < ms[i].addedNodes.length; j++){ n = ms[i].addedNodes[j]; if (n.nodeType !== 1 || !n.isConnected || n.closest("[data-nvtelon],.cn")) continue; if (n.matches("button, a.btn, a[class*=btn], .fab")) V.push(n); if (n.firstElementChild) V.push.apply(V, n.querySelectorAll("button, a.btn, a[class*=btn], .fab")); }
    V = V.filter(function(e){ return !e.classList.contains("nv27-dk"); }); if (!V.length || V.length > 1500) return;
    quieto(V, function(){ V.filter(negro).forEach(function(e){ e.classList.add("nv27-dk"); }); });
  }
  new MutationObserver(function(ms){ for (var i = 0; i < ms.length; i++){ if (ms[i].type === "childList" && ms[i].addedNodes.length){ try { yaMoca(ms); } catch(e){} pedir(); return; } } }).observe(document.body, { childList: true, subtree: true });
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
      var t = document.getElementById("tab-may"); if (window.__nvAbrir) window.__nvAbrir(function(){ return !!document.querySelector("main#list.nvml-on #nvml"); }); if (t) t.click();
      var n = 0, cli = false, iv = setInterval(function(){ n++;
        if (!cli){ var c = [].find.call(document.querySelectorAll("button"), function(x){ return x.offsetParent && !x.closest("nav.tabs") && /^Clientes y mails$/.test((x.textContent || "").trim()); }); if (c){ cli = true; c.click(); return; } if (n < 8 && !document.querySelector("main#list .my-top .pz-sw .nvml-tab")) return; cli = true; }
        var m = document.querySelector("main#list .my-top .pz-sw .nvml-tab");
        if (m && m.offsetParent){ clearInterval(iv); if (!m.classList.contains("on")) m.click(); return; }
        if (n > 100) clearInterval(iv); }, 50);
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
  (window.__nvBaseP = window.__nvBaseP || []).push([41, revisar]);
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
    X + "main#list.list:has(>.acc){display:grid!important;grid-template-columns:repeat(auto-fill,minmax(min(100%,232px),1fr))!important;gap:14px!important;grid-auto-flow:dense;align-items:stretch}" +
    X + "main#list.list:has(>.acc)>*{grid-column:1/-1;min-width:0;margin:0!important}" +
    X + "main#list.list>.acc{grid-column:auto!important;background:#fff!important;border:1px solid #EEE8E1!important;border-radius:var(--nvst-r,16px)!important;box-shadow:none!important;overflow:hidden;transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}" +
    X + "main#list.list>.acc:has(>.acc-b:not([hidden])){grid-column:1/-1!important}" +
    X + "main#list.list>.acc:not(:has(>.acc-b:not([hidden]))):hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(74,53,44,.08)!important;border-color:#E3D3C8!important}" +
    X + "main#list.list>.acc:not(:has(>.acc-b:not([hidden])))>.acc-h{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;grid-template-areas:'n c' 'v v' 'b b' 't t'!important;gap:0!important;padding:16px!important;min-height:132px;height:100%!important;align-content:space-between;text-align:left}" +
    X + "main#list.list>.acc:not(:has(>.acc-b:not([hidden])))>.acc-h>.nvst-bar{display:block}" + X + "main#list.list>.acc:not(:has(>.acc-b:not([hidden])))>.acc-h .ac{display:none!important}" +
    X + "main#list.list>.acc>.acc-h>.stk-cv{grid-area:v}" + X + "main#list.list>.acc:not(:has(>.acc-b:not([hidden])))>.acc-h>.stk-cv{margin:6px 0 14px!important;font-size:19px!important;justify-self:start}" +
    X + "main#list.list>.acc>.acc-h>.chev{grid-area:c}" +
    X + ".nvst-bar{grid-area:b;display:none;height:6px;border-radius:99px;background:#F3ECE6;overflow:hidden}" + X + ".nvst-bar i{display:block;height:100%;border-radius:99px;background:#CF6A84}" +
    X + "main#list.list>.acc:has(>.acc-b:not([hidden]))>.acc-h>.nvst-con{display:none}" + X + ".nvst-con{grid-area:t;font-size:13px;color:#6E625B;margin-top:7px}" +
    "@media(max-width:760px){" + X + "main#list.list:has(>.acc){grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}" + X + "main#list.list>.acc:not(:has(>.acc-b:not([hidden])))>.acc-h{padding:13px!important;min-height:128px}" + X + "main#list.list>.acc:not(:has(>.acc-b:not([hidden])))>.acc-h>.stk-cv{font-size:16.5px!important}}" +
    "@media(prefers-reduced-motion:reduce){" + X + "main#list.list>.acc{transition:none!important}}" +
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
      var ah = a.querySelector(":scope > .acc-h"), nP = pr ? +pr[1] : 0, nC = nP - (sn ? +sn[1] : 0);
      if (ah && nP){
        var bar = ah.querySelector(".nvst-bar"); if (!bar){ bar = document.createElement("span"); bar.className = "nvst-bar"; bar.innerHTML = "<i></i>"; ah.appendChild(bar); }
        var w = Math.round(nC * 100 / nP) + "%"; if (bar.firstChild.style.width !== w) bar.firstChild.style.width = w;
        var tx = ah.querySelector(".nvst-con"); if (!tx){ tx = document.createElement("span"); tx.className = "nvst-con"; ah.appendChild(tx); }
        var tt2 = nC === nP ? "Todo con stock" : nC ? nC + " de " + nP + " con stock" : "Nada en stock"; if (tx.textContent !== tt2) tx.textContent = tt2;
      }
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

/* ---------- Logo nuevo "nervo" (rebranding) ---------- */
(function(){ if (window.__nvLogo27) return; window.__nvLogo27 = 1; var s = document.createElement('style'); s.id = 'nv-logo27'; s.textContent = '@media (min-width:900px){html body .tabs::before{content:""!important;font-size:0!important;letter-spacing:0!important;background:url(data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20462.6%20103.5%22%3E%3Cpath%20fill%3D%22%2335261E%22%20fill-rule%3D%22evenodd%22%20d%3D%22M462.60%2050.34L462.46%2047.91L462.20%2045.50L461.82%2043.10L461.32%2040.72L460.48%2037.59L459.71%2035.28L458.83%2033.00L457.84%2030.76L456.74%2028.57L455.53%2026.44L454.22%2024.36L452.80%2022.34L450.77%2019.76L449.13%2017.90L447.41%2016.12L445.59%2014.41L443.69%2012.79L441.72%2011.26L439.67%209.82L437.56%208.47L434.64%206.83L432.38%205.71L430.07%204.69L427.72%203.78L425.31%202.97L422.87%202.28L420.40%201.69L417.91%201.22L414.55%200.76L412.02%200.55L409.48%200.46L406.93%200.48L404.39%200.61L401.86%200.86L399.34%201.22L396.84%201.69L394.38%202.28L391.94%202.97L389.54%203.78L386.41%205.01L384.11%206.06L381.87%207.22L379.69%208.47L377.57%209.82L375.53%2011.26L373.55%2012.79L371.66%2014.41L369.26%2016.70L367.57%2018.50L365.96%2020.39L364.45%2022.34L363.03%2024.36L361.72%2026.44L360.51%2028.57L359.41%2030.76L358.11%2033.75L357.27%2036.03L356.54%2038.36L355.93%2040.71L355.43%2043.10L355.05%2045.50L354.79%2047.91L354.63%2051.14L354.65%2053.57L354.79%2055.99L355.05%2058.41L355.43%2060.81L355.92%2063.19L356.77%2066.32L357.53%2068.63L358.41%2070.91L359.41%2073.14L360.51%2075.33L361.72%2077.47L363.03%2079.55L364.44%2081.57L366.48%2084.15L368.12%2086.01L369.84%2087.79L371.66%2089.49L373.55%2091.11L375.53%2092.65L377.57%2094.09L379.69%2095.44L382.61%2097.08L384.86%2098.20L387.17%2099.22L389.53%20100.13L391.94%20100.93L394.38%20101.63L396.84%20102.21L399.34%20102.69L402.69%20103.14L405.23%20103.35L407.77%20103.45L410.32%20103.43L412.86%20103.29L415.39%20103.05L417.90%20102.69L420.40%20102.21L422.87%20101.63L425.31%20100.93L427.71%20100.13L430.84%2098.89L433.14%2097.84L435.38%2096.69L437.56%2095.44L439.67%2094.09L441.72%2092.65L443.69%2091.11L445.59%2089.49L447.99%2087.21L449.68%2085.40L451.29%2083.52L452.80%2081.57L454.22%2079.55L455.53%2077.47L456.74%2075.33L457.84%2073.15L459.14%2070.16L459.98%2067.87L460.71%2065.55L461.32%2063.19L461.82%2060.81L462.20%2058.41L462.52%2055.19L462.62%2052.77ZM443.99%2033.26L445.02%2035.25L445.98%2037.28L446.84%2039.34L447.86%2042.13L448.53%2044.25L449.11%2046.38L449.59%2048.53L449.99%2050.69L450.29%2052.85L450.51%2055.01L450.63%2057.16L450.64%2060.00L450.54%2062.12L450.35%2064.21L450.06%2066.28L449.54%2068.98L449.04%2070.96L448.45%2072.91L447.78%2074.81L446.74%2077.25L445.87%2079.02L444.91%2080.73L443.87%2082.38L442.75%2083.97L441.56%2085.48L440.29%2086.91L438.95%2088.27L437.07%2089.94L435.58%2091.11L434.03%2092.19L432.42%2093.18L430.76%2094.07L428.48%2095.12L426.72%2095.80L424.90%2096.38L423.06%2096.86L420.56%2097.34L418.65%2097.58L416.71%2097.73L414.76%2097.77L412.79%2097.71L410.81%2097.55L408.83%2097.29L406.85%2096.93L404.23%2096.29L402.26%2095.70L400.31%2095.00L398.38%2094.22L395.84%2093.02L393.97%2092.02L392.13%2090.93L390.32%2089.75L387.99%2088.05L386.29%2086.68L384.63%2085.23L383.04%2083.71L381.49%2082.12L380.01%2080.46L378.59%2078.74L377.24%2076.96L375.55%2074.50L374.36%2072.60L373.25%2070.65L372.22%2068.66L371.27%2066.63L370.41%2064.57L369.63%2062.48L368.93%2060.36L368.32%2058.23L367.81%2056.09L367.38%2053.93L366.95%2051.06L366.74%2048.90L366.62%2046.75L366.60%2044.62L366.67%2042.49L366.83%2040.39L367.08%2038.32L367.43%2036.27L367.86%2034.25L368.39%2032.28L369.01%2030.36L369.71%2028.48L370.51%2026.65L371.38%2024.88L372.34%2023.17L373.38%2021.52L374.88%2019.43L376.10%2017.95L377.39%2016.54L378.75%2015.21L380.18%2013.96L381.67%2012.80L383.22%2011.72L384.82%2010.73L386.49%209.83L388.77%208.79L390.53%208.11L392.34%207.53L394.18%207.05L396.07%206.67L397.97%206.39L399.90%206.21L401.84%206.14L404.45%206.19L406.43%206.35L408.41%206.62L410.39%206.98L412.36%207.44L414.33%208.00L416.29%208.66L418.23%209.42L420.15%2010.27L422.04%2011.21L423.90%2012.24L425.73%2013.36L427.52%2014.57L429.26%2015.86L430.97%2017.23L432.62%2018.67L434.73%2020.71L436.26%2022.33L437.72%2024.01L439.11%2025.75L440.44%2027.55L441.70%2029.40L442.89%2031.31ZM277.93%201.95L277.80%201.99L277.71%202.08L277.68%202.20L277.70%202.37L278.78%203.89L280.27%206.19L281.79%208.69L283.34%2011.37L284.81%2014.05L286.34%2016.99L287.54%2019.42L288.70%2021.91L323.61%20103.18L323.70%20103.28L323.84%20103.32L329.38%20103.30L329.50%20103.17L351.13%2053.62L351.15%2050.23L351.30%2047.63L351.70%2044.21L352.14%2041.64L352.93%2038.28L353.67%2035.78L354.84%2032.51L355.85%2030.11L356.99%2027.75L358.24%2025.45L359.60%2023.21L361.07%2021.04L362.64%2018.93L364.90%2016.23L367.33%2013.68L369.89%2011.30L371.18%208.93L372.73%206.32L374.29%203.98L375.58%202.39L375.62%202.26L375.60%202.09L375.50%201.99L375.37%201.95L358.30%201.95L358.17%201.99L358.08%202.08L358.05%202.32L358.23%202.75L358.40%203.33L358.59%204.45L358.63%205.95L358.55%207.47L358.38%208.99L358.10%2010.51L357.62%2012.38L357.11%2013.89L353.85%2022.17L330.45%2076.41L330.35%2076.52L330.22%2076.56L330.08%2076.52L329.99%2076.41L306.88%2021.39L305.33%2017.38L304.53%2015.02L303.91%2012.91L303.47%2011.00L303.11%208.90L302.93%207.19L302.87%205.36L303.00%203.49L303.11%202.86L303.26%202.32L303.22%202.06L303.01%201.95ZM207.51%20101.70L207.58%20101.88L207.76%20101.95L229.82%20101.95L229.97%20101.90L230.06%20101.77L230.06%20101.55L229.53%2099.38L229.08%2097.00L228.74%2094.81L228.43%2092.26L228.11%2088.97L227.89%2086.07L227.54%2078.81L227.40%2073.10L227.34%2066.59L227.33%2031.54L227.39%2027.95L227.51%2025.64L227.56%2025.37L230.94%2022.60L234.76%2019.74L238.03%2017.54L241.30%2015.61L242.78%2014.83L244.25%2014.14L245.71%2013.52L247.17%2012.99L248.61%2012.53L250.01%2012.18L251.13%2011.96L252.49%2011.79L253.82%2011.72L255.04%2011.74L256.39%2011.84L257.67%2012.03L258.87%2012.31L259.99%2012.68L261.03%2013.13L261.69%2013.49L262.59%2014.08L263.43%2014.77L264.42%2015.77L265.09%2016.60L265.86%2017.77L266.37%2018.73L266.80%2019.75L267.29%2021.15L267.42%2021.23L268.69%2021.53L268.87%2021.50L268.99%2021.34L273.66%203.14L273.65%202.98L273.56%202.87L270.60%201.63L268.58%200.97L266.40%200.47L264.05%200.15L262.50%200.05L260.79%200.00L259.59%200.01L258.10%200.09L256.98%200.21L255.50%200.44L254.02%200.75L252.90%201.03L251.43%201.49L249.96%202.00L247.04%203.19L244.16%204.60L241.32%206.20L238.87%207.74L236.12%209.65L232.10%2012.72L228.35%2015.75L228.20%2015.80L228.01%2015.71L227.95%2015.53L228.18%2012.42L228.48%209.62L228.79%207.54L229.15%205.69L229.55%204.02L230.06%202.35L230.06%202.14L229.95%202.00L229.82%201.95L207.76%201.95L207.55%202.06L207.51%202.36L208.11%204.75L208.63%207.42L209.14%2010.98L209.60%2016.14L209.98%2023.02L210.21%2029.01L210.32%2035.95L210.34%2063.77L210.29%2070.59L210.15%2076.62L209.89%2082.86L209.54%2088.57L209.21%2092.26L208.81%2095.39L208.25%2098.47L207.51%20101.55ZM149.98%2054.19L150.10%2054.11L150.20%2053.93L150.31%2053.86L199.11%2038.94L199.23%2038.86L199.28%2038.71L198.76%2036.81L198.00%2034.51L197.43%2032.99L196.49%2030.76L195.81%2029.30L194.71%2027.15L193.50%2025.05L192.64%2023.68L191.27%2021.69L190.31%2020.39L188.79%2018.51L187.73%2017.29L186.08%2015.54L184.92%2014.41L183.14%2012.79L181.27%2011.26L179.99%2010.29L178.02%208.91L175.98%207.63L174.58%206.82L172.45%205.71L171.00%205.02L168.79%204.07L166.54%203.23L165.01%202.73L162.70%202.07L161.14%201.69L158.78%201.22L157.20%200.97L154.82%200.68L152.42%200.51L150.81%200.46L147.61%200.51L145.22%200.68L142.83%200.97L140.46%201.36L138.11%201.88L135.78%202.50L133.49%203.23L131.24%204.07L128.30%205.35L126.15%206.44L124.05%207.62L122.01%208.91L120.03%2010.29L118.12%2011.76L116.28%2013.32L114.52%2014.97L112.29%2017.29L110.72%2019.12L109.23%2021.03L107.83%2023.00L106.53%2025.04L105.32%2027.14L104.21%2029.30L103.21%2031.50L102.03%2034.50L101.27%2036.81L100.61%2039.14L100.07%2041.51L99.64%2043.90L99.32%2046.30L99.11%2048.72L99.02%2051.14L99.04%2053.57L99.11%2055.19L99.32%2057.60L99.64%2060.01L99.92%2061.60L100.42%2063.97L101.04%2066.32L101.51%2067.87L102.30%2070.15L102.89%2071.66L103.86%2073.88L104.94%2076.05L105.71%2077.47L106.95%2079.54L108.28%2081.56L109.23%2082.87L110.71%2084.78L111.76%2086.01L113.38%2087.79L115.10%2089.49L116.28%2090.58L118.12%2092.14L120.03%2093.62L121.35%2094.55L123.36%2095.86L124.74%2096.69L126.85%2097.84L129.02%2098.89L131.23%2099.84L132.74%20100.41L135.01%20101.18L137.32%20101.83L139.67%20102.38L141.24%20102.69L143.62%20103.05L146.01%20103.29L148.41%20103.43L150.01%20103.45L152.41%20103.40L154.01%20103.29L156.40%20103.05L158.78%20102.69L160.35%20102.38L162.69%20101.84L164.24%20101.41L166.53%20100.68L168.78%2099.84L170.27%2099.22L172.45%2098.20L174.58%2097.08L175.97%2096.28L178.01%2095.00L179.34%2094.09L181.27%2092.65L183.13%2091.12L184.34%2090.04L186.07%2088.37L187.73%2086.62L188.79%2085.40L190.31%2083.52L191.27%2082.22L192.64%2080.23L193.91%2078.17L194.98%2076.24L195.00%2076.11L194.96%2075.99L194.84%2075.90L194.72%2075.89L187.35%2077.57L187.27%2077.67L186.60%2079.20L185.76%2080.88L184.85%2082.50L183.85%2084.05L182.78%2085.53L181.64%2086.93L180.42%2088.26L179.57%2089.11L178.25%2090.29L176.86%2091.40L175.42%2092.42L173.91%2093.35L172.88%2093.92L171.29%2094.69L169.65%2095.37L167.97%2095.96L166.25%2096.44L164.50%2096.83L163.30%2097.03L161.49%2097.25L159.66%2097.37L157.81%2097.39L156.56%2097.35L154.68%2097.20L152.79%2096.95L150.89%2096.60L149.62%2096.31L147.72%2095.80L145.83%2095.19L143.95%2094.48L142.70%2093.96L140.84%2093.10L139.00%2092.14L137.18%2091.09L134.81%2089.57L133.06%2088.33L130.80%2086.55L129.15%2085.12L127.03%2083.10L125.49%2081.51L124.01%2079.85L122.59%2078.13L120.79%2075.75L119.51%2073.89L117.92%2071.35L116.80%2069.39L115.43%2066.72L114.75%2065.26L114.73%2065.10L114.79%2064.98L114.91%2064.91ZM184.96%2037.97L184.97%2038.18L184.81%2038.31L112.99%2060.27L112.83%2060.24L112.72%2060.12L111.94%2057.70L111.18%2054.86L110.71%2052.72L110.33%2050.58L110.04%2048.44L109.75%2044.89L109.69%2042.79L109.72%2040.71L109.85%2038.64L110.06%2036.61L110.36%2034.61L110.61%2033.30L111.05%2031.37L111.59%2029.49L112.20%2027.65L112.91%2025.87L113.69%2024.15L114.26%2023.02L115.18%2021.41L116.17%2019.86L117.24%2018.38L118.00%2017.43L119.19%2016.08L120.45%2014.81L121.77%2013.61L123.16%2012.51L124.61%2011.49L126.11%2010.56L127.15%209.99L128.74%209.21L130.37%208.53L132.05%207.95L133.78%207.46L135.52%207.08L136.72%206.87L138.53%206.65L140.36%206.53L142.22%206.51L144.09%206.60L145.97%206.78L147.24%206.96L149.13%207.30L151.03%207.75L152.93%208.30L154.82%208.94L156.70%209.68L157.95%2010.23L159.80%2011.12L161.63%2012.11L163.44%2013.18L165.22%2014.34L166.96%2015.58L168.66%2016.90L170.32%2018.30L173.00%2020.81L174.53%2022.40L176.01%2024.06L178.35%2026.96L179.67%2028.78L180.92%2030.64L182.11%2032.56L183.22%2034.51L184.26%2036.51ZM0.00%20101.70L0.07%20101.88L0.25%20101.95L22.31%20101.95L22.43%20101.92L22.53%20101.83L22.55%20101.55L22.02%2099.38L21.57%2097.00L21.24%2094.81L20.93%2092.26L20.61%2088.97L20.39%2086.07L20.04%2078.81L19.88%2071.86L19.82%2063.77L19.82%2040.14L20.03%2027.38L20.10%2027.27L21.29%2026.20L23.59%2024.26L25.63%2022.65L27.74%2021.09L29.88%2019.61L32.02%2018.24L34.16%2016.96L36.29%2015.78L38.42%2014.71L40.51%2013.76L42.58%2012.94L44.62%2012.23L46.25%2011.77L47.81%2011.43L49.30%2011.22L50.97%2011.13L52.47%2011.18L54.58%2011.42L55.95%2011.70L57.86%2012.27L59.10%2012.78L60.81%2013.70L61.91%2014.45L63.43%2015.71L64.84%2017.18L65.70%2018.29L66.49%2019.51L67.19%2020.82L68.10%2022.97L68.61%2024.54L69.04%2026.21L69.39%2027.99L69.78%2030.86L69.93%2032.89L70.01%2035.03L70.02%2065.90L69.87%2075.48L69.71%2079.86L69.47%2084.74L69.19%2088.96L68.93%2091.91L68.66%2094.20L68.36%2096.22L67.79%2099.16L67.19%20101.55L67.21%20101.80L67.30%20101.91L67.44%20101.95L89.50%20101.95L89.69%20101.86L89.74%20101.74L89.74%20101.55L89.21%2099.38L88.71%2096.75L88.15%2092.59L87.63%2086.93L87.28%2080.38L87.11%2074.30L87.02%2067.28L87.01%2030.08L86.91%2027.62L86.67%2025.18L86.37%2023.24L86.09%2021.79L85.36%2018.91L84.58%2016.59L84.03%2015.26L83.42%2013.96L82.74%2012.71L81.99%2011.50L80.62%209.57L79.70%208.48L78.73%207.44L76.95%205.84L75.39%204.67L74.15%203.86L72.83%203.11L71.46%202.41L70.49%201.99L68.99%201.44L67.40%200.98L65.75%200.60L64.01%200.32L62.19%200.12L60.30%200.02L58.55%200.00L57.25%200.05L55.50%200.19L53.73%200.44L51.96%200.78L50.18%201.22L48.38%201.75L46.59%202.36L44.37%203.20L40.85%204.73L39.11%205.59L36.95%206.73L34.83%207.95L33.15%208.97L29.86%2011.15L25.90%2014.03L23.27%2016.05L20.87%2017.98L20.70%2018.04L20.52%2017.95L20.46%2017.77L21.22%209.57L21.50%207.28L21.78%205.52L22.12%203.95L22.55%202.35L22.55%202.14L22.46%202.00L22.31%201.95L1.21%201.95L1.02%202.06L0.89%202.40L0.73%202.64L0.27%202.96L0.22%203.16L0.74%205.43L1.22%207.96L1.51%2010.01L1.74%2011.99L2.20%2017.83L2.57%2025.10L2.74%2030.81L2.82%2036.63L2.83%2065.20L2.78%2071.23L2.63%2077.18L2.36%2083.34L2.00%2088.96L1.67%2092.59L1.26%2095.67L0.70%2098.70L0.01%20101.55Z%22%2F%3E%3C%2Fsvg%3E) 12px 6px/auto 30px no-repeat!important;padding:40px 10px 14px!important}}@media (max-width:899px){html body h1>img.logo{display:none!important}html body h1:has(>span.wm)::before{display:none!important;content:none!important}html body h1>span.wm::before,html body h1>span.wm::after{display:none!important;content:none!important}html body h1>span.wm.wm.wm{text-indent:120%!important;white-space:nowrap!important;font-size:0!important;color:transparent!important;letter-spacing:0!important;line-height:0!important;overflow:hidden!important;display:inline-block!important;width:96px!important;height:22px!important;background:url(data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20462.6%20103.5%22%3E%3Cpath%20fill%3D%22%2335261E%22%20fill-rule%3D%22evenodd%22%20d%3D%22M462.60%2050.34L462.46%2047.91L462.20%2045.50L461.82%2043.10L461.32%2040.72L460.48%2037.59L459.71%2035.28L458.83%2033.00L457.84%2030.76L456.74%2028.57L455.53%2026.44L454.22%2024.36L452.80%2022.34L450.77%2019.76L449.13%2017.90L447.41%2016.12L445.59%2014.41L443.69%2012.79L441.72%2011.26L439.67%209.82L437.56%208.47L434.64%206.83L432.38%205.71L430.07%204.69L427.72%203.78L425.31%202.97L422.87%202.28L420.40%201.69L417.91%201.22L414.55%200.76L412.02%200.55L409.48%200.46L406.93%200.48L404.39%200.61L401.86%200.86L399.34%201.22L396.84%201.69L394.38%202.28L391.94%202.97L389.54%203.78L386.41%205.01L384.11%206.06L381.87%207.22L379.69%208.47L377.57%209.82L375.53%2011.26L373.55%2012.79L371.66%2014.41L369.26%2016.70L367.57%2018.50L365.96%2020.39L364.45%2022.34L363.03%2024.36L361.72%2026.44L360.51%2028.57L359.41%2030.76L358.11%2033.75L357.27%2036.03L356.54%2038.36L355.93%2040.71L355.43%2043.10L355.05%2045.50L354.79%2047.91L354.63%2051.14L354.65%2053.57L354.79%2055.99L355.05%2058.41L355.43%2060.81L355.92%2063.19L356.77%2066.32L357.53%2068.63L358.41%2070.91L359.41%2073.14L360.51%2075.33L361.72%2077.47L363.03%2079.55L364.44%2081.57L366.48%2084.15L368.12%2086.01L369.84%2087.79L371.66%2089.49L373.55%2091.11L375.53%2092.65L377.57%2094.09L379.69%2095.44L382.61%2097.08L384.86%2098.20L387.17%2099.22L389.53%20100.13L391.94%20100.93L394.38%20101.63L396.84%20102.21L399.34%20102.69L402.69%20103.14L405.23%20103.35L407.77%20103.45L410.32%20103.43L412.86%20103.29L415.39%20103.05L417.90%20102.69L420.40%20102.21L422.87%20101.63L425.31%20100.93L427.71%20100.13L430.84%2098.89L433.14%2097.84L435.38%2096.69L437.56%2095.44L439.67%2094.09L441.72%2092.65L443.69%2091.11L445.59%2089.49L447.99%2087.21L449.68%2085.40L451.29%2083.52L452.80%2081.57L454.22%2079.55L455.53%2077.47L456.74%2075.33L457.84%2073.15L459.14%2070.16L459.98%2067.87L460.71%2065.55L461.32%2063.19L461.82%2060.81L462.20%2058.41L462.52%2055.19L462.62%2052.77ZM443.99%2033.26L445.02%2035.25L445.98%2037.28L446.84%2039.34L447.86%2042.13L448.53%2044.25L449.11%2046.38L449.59%2048.53L449.99%2050.69L450.29%2052.85L450.51%2055.01L450.63%2057.16L450.64%2060.00L450.54%2062.12L450.35%2064.21L450.06%2066.28L449.54%2068.98L449.04%2070.96L448.45%2072.91L447.78%2074.81L446.74%2077.25L445.87%2079.02L444.91%2080.73L443.87%2082.38L442.75%2083.97L441.56%2085.48L440.29%2086.91L438.95%2088.27L437.07%2089.94L435.58%2091.11L434.03%2092.19L432.42%2093.18L430.76%2094.07L428.48%2095.12L426.72%2095.80L424.90%2096.38L423.06%2096.86L420.56%2097.34L418.65%2097.58L416.71%2097.73L414.76%2097.77L412.79%2097.71L410.81%2097.55L408.83%2097.29L406.85%2096.93L404.23%2096.29L402.26%2095.70L400.31%2095.00L398.38%2094.22L395.84%2093.02L393.97%2092.02L392.13%2090.93L390.32%2089.75L387.99%2088.05L386.29%2086.68L384.63%2085.23L383.04%2083.71L381.49%2082.12L380.01%2080.46L378.59%2078.74L377.24%2076.96L375.55%2074.50L374.36%2072.60L373.25%2070.65L372.22%2068.66L371.27%2066.63L370.41%2064.57L369.63%2062.48L368.93%2060.36L368.32%2058.23L367.81%2056.09L367.38%2053.93L366.95%2051.06L366.74%2048.90L366.62%2046.75L366.60%2044.62L366.67%2042.49L366.83%2040.39L367.08%2038.32L367.43%2036.27L367.86%2034.25L368.39%2032.28L369.01%2030.36L369.71%2028.48L370.51%2026.65L371.38%2024.88L372.34%2023.17L373.38%2021.52L374.88%2019.43L376.10%2017.95L377.39%2016.54L378.75%2015.21L380.18%2013.96L381.67%2012.80L383.22%2011.72L384.82%2010.73L386.49%209.83L388.77%208.79L390.53%208.11L392.34%207.53L394.18%207.05L396.07%206.67L397.97%206.39L399.90%206.21L401.84%206.14L404.45%206.19L406.43%206.35L408.41%206.62L410.39%206.98L412.36%207.44L414.33%208.00L416.29%208.66L418.23%209.42L420.15%2010.27L422.04%2011.21L423.90%2012.24L425.73%2013.36L427.52%2014.57L429.26%2015.86L430.97%2017.23L432.62%2018.67L434.73%2020.71L436.26%2022.33L437.72%2024.01L439.11%2025.75L440.44%2027.55L441.70%2029.40L442.89%2031.31ZM277.93%201.95L277.80%201.99L277.71%202.08L277.68%202.20L277.70%202.37L278.78%203.89L280.27%206.19L281.79%208.69L283.34%2011.37L284.81%2014.05L286.34%2016.99L287.54%2019.42L288.70%2021.91L323.61%20103.18L323.70%20103.28L323.84%20103.32L329.38%20103.30L329.50%20103.17L351.13%2053.62L351.15%2050.23L351.30%2047.63L351.70%2044.21L352.14%2041.64L352.93%2038.28L353.67%2035.78L354.84%2032.51L355.85%2030.11L356.99%2027.75L358.24%2025.45L359.60%2023.21L361.07%2021.04L362.64%2018.93L364.90%2016.23L367.33%2013.68L369.89%2011.30L371.18%208.93L372.73%206.32L374.29%203.98L375.58%202.39L375.62%202.26L375.60%202.09L375.50%201.99L375.37%201.95L358.30%201.95L358.17%201.99L358.08%202.08L358.05%202.32L358.23%202.75L358.40%203.33L358.59%204.45L358.63%205.95L358.55%207.47L358.38%208.99L358.10%2010.51L357.62%2012.38L357.11%2013.89L353.85%2022.17L330.45%2076.41L330.35%2076.52L330.22%2076.56L330.08%2076.52L329.99%2076.41L306.88%2021.39L305.33%2017.38L304.53%2015.02L303.91%2012.91L303.47%2011.00L303.11%208.90L302.93%207.19L302.87%205.36L303.00%203.49L303.11%202.86L303.26%202.32L303.22%202.06L303.01%201.95ZM207.51%20101.70L207.58%20101.88L207.76%20101.95L229.82%20101.95L229.97%20101.90L230.06%20101.77L230.06%20101.55L229.53%2099.38L229.08%2097.00L228.74%2094.81L228.43%2092.26L228.11%2088.97L227.89%2086.07L227.54%2078.81L227.40%2073.10L227.34%2066.59L227.33%2031.54L227.39%2027.95L227.51%2025.64L227.56%2025.37L230.94%2022.60L234.76%2019.74L238.03%2017.54L241.30%2015.61L242.78%2014.83L244.25%2014.14L245.71%2013.52L247.17%2012.99L248.61%2012.53L250.01%2012.18L251.13%2011.96L252.49%2011.79L253.82%2011.72L255.04%2011.74L256.39%2011.84L257.67%2012.03L258.87%2012.31L259.99%2012.68L261.03%2013.13L261.69%2013.49L262.59%2014.08L263.43%2014.77L264.42%2015.77L265.09%2016.60L265.86%2017.77L266.37%2018.73L266.80%2019.75L267.29%2021.15L267.42%2021.23L268.69%2021.53L268.87%2021.50L268.99%2021.34L273.66%203.14L273.65%202.98L273.56%202.87L270.60%201.63L268.58%200.97L266.40%200.47L264.05%200.15L262.50%200.05L260.79%200.00L259.59%200.01L258.10%200.09L256.98%200.21L255.50%200.44L254.02%200.75L252.90%201.03L251.43%201.49L249.96%202.00L247.04%203.19L244.16%204.60L241.32%206.20L238.87%207.74L236.12%209.65L232.10%2012.72L228.35%2015.75L228.20%2015.80L228.01%2015.71L227.95%2015.53L228.18%2012.42L228.48%209.62L228.79%207.54L229.15%205.69L229.55%204.02L230.06%202.35L230.06%202.14L229.95%202.00L229.82%201.95L207.76%201.95L207.55%202.06L207.51%202.36L208.11%204.75L208.63%207.42L209.14%2010.98L209.60%2016.14L209.98%2023.02L210.21%2029.01L210.32%2035.95L210.34%2063.77L210.29%2070.59L210.15%2076.62L209.89%2082.86L209.54%2088.57L209.21%2092.26L208.81%2095.39L208.25%2098.47L207.51%20101.55ZM149.98%2054.19L150.10%2054.11L150.20%2053.93L150.31%2053.86L199.11%2038.94L199.23%2038.86L199.28%2038.71L198.76%2036.81L198.00%2034.51L197.43%2032.99L196.49%2030.76L195.81%2029.30L194.71%2027.15L193.50%2025.05L192.64%2023.68L191.27%2021.69L190.31%2020.39L188.79%2018.51L187.73%2017.29L186.08%2015.54L184.92%2014.41L183.14%2012.79L181.27%2011.26L179.99%2010.29L178.02%208.91L175.98%207.63L174.58%206.82L172.45%205.71L171.00%205.02L168.79%204.07L166.54%203.23L165.01%202.73L162.70%202.07L161.14%201.69L158.78%201.22L157.20%200.97L154.82%200.68L152.42%200.51L150.81%200.46L147.61%200.51L145.22%200.68L142.83%200.97L140.46%201.36L138.11%201.88L135.78%202.50L133.49%203.23L131.24%204.07L128.30%205.35L126.15%206.44L124.05%207.62L122.01%208.91L120.03%2010.29L118.12%2011.76L116.28%2013.32L114.52%2014.97L112.29%2017.29L110.72%2019.12L109.23%2021.03L107.83%2023.00L106.53%2025.04L105.32%2027.14L104.21%2029.30L103.21%2031.50L102.03%2034.50L101.27%2036.81L100.61%2039.14L100.07%2041.51L99.64%2043.90L99.32%2046.30L99.11%2048.72L99.02%2051.14L99.04%2053.57L99.11%2055.19L99.32%2057.60L99.64%2060.01L99.92%2061.60L100.42%2063.97L101.04%2066.32L101.51%2067.87L102.30%2070.15L102.89%2071.66L103.86%2073.88L104.94%2076.05L105.71%2077.47L106.95%2079.54L108.28%2081.56L109.23%2082.87L110.71%2084.78L111.76%2086.01L113.38%2087.79L115.10%2089.49L116.28%2090.58L118.12%2092.14L120.03%2093.62L121.35%2094.55L123.36%2095.86L124.74%2096.69L126.85%2097.84L129.02%2098.89L131.23%2099.84L132.74%20100.41L135.01%20101.18L137.32%20101.83L139.67%20102.38L141.24%20102.69L143.62%20103.05L146.01%20103.29L148.41%20103.43L150.01%20103.45L152.41%20103.40L154.01%20103.29L156.40%20103.05L158.78%20102.69L160.35%20102.38L162.69%20101.84L164.24%20101.41L166.53%20100.68L168.78%2099.84L170.27%2099.22L172.45%2098.20L174.58%2097.08L175.97%2096.28L178.01%2095.00L179.34%2094.09L181.27%2092.65L183.13%2091.12L184.34%2090.04L186.07%2088.37L187.73%2086.62L188.79%2085.40L190.31%2083.52L191.27%2082.22L192.64%2080.23L193.91%2078.17L194.98%2076.24L195.00%2076.11L194.96%2075.99L194.84%2075.90L194.72%2075.89L187.35%2077.57L187.27%2077.67L186.60%2079.20L185.76%2080.88L184.85%2082.50L183.85%2084.05L182.78%2085.53L181.64%2086.93L180.42%2088.26L179.57%2089.11L178.25%2090.29L176.86%2091.40L175.42%2092.42L173.91%2093.35L172.88%2093.92L171.29%2094.69L169.65%2095.37L167.97%2095.96L166.25%2096.44L164.50%2096.83L163.30%2097.03L161.49%2097.25L159.66%2097.37L157.81%2097.39L156.56%2097.35L154.68%2097.20L152.79%2096.95L150.89%2096.60L149.62%2096.31L147.72%2095.80L145.83%2095.19L143.95%2094.48L142.70%2093.96L140.84%2093.10L139.00%2092.14L137.18%2091.09L134.81%2089.57L133.06%2088.33L130.80%2086.55L129.15%2085.12L127.03%2083.10L125.49%2081.51L124.01%2079.85L122.59%2078.13L120.79%2075.75L119.51%2073.89L117.92%2071.35L116.80%2069.39L115.43%2066.72L114.75%2065.26L114.73%2065.10L114.79%2064.98L114.91%2064.91ZM184.96%2037.97L184.97%2038.18L184.81%2038.31L112.99%2060.27L112.83%2060.24L112.72%2060.12L111.94%2057.70L111.18%2054.86L110.71%2052.72L110.33%2050.58L110.04%2048.44L109.75%2044.89L109.69%2042.79L109.72%2040.71L109.85%2038.64L110.06%2036.61L110.36%2034.61L110.61%2033.30L111.05%2031.37L111.59%2029.49L112.20%2027.65L112.91%2025.87L113.69%2024.15L114.26%2023.02L115.18%2021.41L116.17%2019.86L117.24%2018.38L118.00%2017.43L119.19%2016.08L120.45%2014.81L121.77%2013.61L123.16%2012.51L124.61%2011.49L126.11%2010.56L127.15%209.99L128.74%209.21L130.37%208.53L132.05%207.95L133.78%207.46L135.52%207.08L136.72%206.87L138.53%206.65L140.36%206.53L142.22%206.51L144.09%206.60L145.97%206.78L147.24%206.96L149.13%207.30L151.03%207.75L152.93%208.30L154.82%208.94L156.70%209.68L157.95%2010.23L159.80%2011.12L161.63%2012.11L163.44%2013.18L165.22%2014.34L166.96%2015.58L168.66%2016.90L170.32%2018.30L173.00%2020.81L174.53%2022.40L176.01%2024.06L178.35%2026.96L179.67%2028.78L180.92%2030.64L182.11%2032.56L183.22%2034.51L184.26%2036.51ZM0.00%20101.70L0.07%20101.88L0.25%20101.95L22.31%20101.95L22.43%20101.92L22.53%20101.83L22.55%20101.55L22.02%2099.38L21.57%2097.00L21.24%2094.81L20.93%2092.26L20.61%2088.97L20.39%2086.07L20.04%2078.81L19.88%2071.86L19.82%2063.77L19.82%2040.14L20.03%2027.38L20.10%2027.27L21.29%2026.20L23.59%2024.26L25.63%2022.65L27.74%2021.09L29.88%2019.61L32.02%2018.24L34.16%2016.96L36.29%2015.78L38.42%2014.71L40.51%2013.76L42.58%2012.94L44.62%2012.23L46.25%2011.77L47.81%2011.43L49.30%2011.22L50.97%2011.13L52.47%2011.18L54.58%2011.42L55.95%2011.70L57.86%2012.27L59.10%2012.78L60.81%2013.70L61.91%2014.45L63.43%2015.71L64.84%2017.18L65.70%2018.29L66.49%2019.51L67.19%2020.82L68.10%2022.97L68.61%2024.54L69.04%2026.21L69.39%2027.99L69.78%2030.86L69.93%2032.89L70.01%2035.03L70.02%2065.90L69.87%2075.48L69.71%2079.86L69.47%2084.74L69.19%2088.96L68.93%2091.91L68.66%2094.20L68.36%2096.22L67.79%2099.16L67.19%20101.55L67.21%20101.80L67.30%20101.91L67.44%20101.95L89.50%20101.95L89.69%20101.86L89.74%20101.74L89.74%20101.55L89.21%2099.38L88.71%2096.75L88.15%2092.59L87.63%2086.93L87.28%2080.38L87.11%2074.30L87.02%2067.28L87.01%2030.08L86.91%2027.62L86.67%2025.18L86.37%2023.24L86.09%2021.79L85.36%2018.91L84.58%2016.59L84.03%2015.26L83.42%2013.96L82.74%2012.71L81.99%2011.50L80.62%209.57L79.70%208.48L78.73%207.44L76.95%205.84L75.39%204.67L74.15%203.86L72.83%203.11L71.46%202.41L70.49%201.99L68.99%201.44L67.40%200.98L65.75%200.60L64.01%200.32L62.19%200.12L60.30%200.02L58.55%200.00L57.25%200.05L55.50%200.19L53.73%200.44L51.96%200.78L50.18%201.22L48.38%201.75L46.59%202.36L44.37%203.20L40.85%204.73L39.11%205.59L36.95%206.73L34.83%207.95L33.15%208.97L29.86%2011.15L25.90%2014.03L23.27%2016.05L20.87%2017.98L20.70%2018.04L20.52%2017.95L20.46%2017.77L21.22%209.57L21.50%207.28L21.78%205.52L22.12%203.95L22.55%202.35L22.55%202.14L22.46%202.00L22.31%201.95L1.21%201.95L1.02%202.06L0.89%202.40L0.73%202.64L0.27%202.96L0.22%203.16L0.74%205.43L1.22%207.96L1.51%2010.01L1.74%2011.99L2.20%2017.83L2.57%2025.10L2.74%2030.81L2.82%2036.63L2.83%2065.20L2.78%2071.23L2.63%2077.18L2.36%2083.34L2.00%2088.96L1.67%2092.59L1.26%2095.67L0.70%2098.70L0.01%20101.55Z%22%2F%3E%3C%2Fsvg%3E) left center/contain no-repeat!important;vertical-align:middle;margin:0!important;padding:0!important}}'+'@media (min-width:900px){html.nv-mini body .tabs::before{background:url(data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20112.2%20100.0%22%3E%3Cpath%20fill%3D%22%2335261E%22%20fill-rule%3D%22evenodd%22%20d%3D%22M20.60%20100.00L20.13%2097.95L19.73%2095.74L19.39%2093.48L19.05%2090.53L18.77%2087.53L18.55%2084.58L18.21%2077.22L18.09%2072.06L18.03%2066.25L18.02%2039.20L18.25%2026.22L18.47%2025.86L21.06%2023.58L23.42%2021.67L25.88%2019.83L28.03%2018.33L30.54%2016.70L32.70%2015.41L34.85%2014.22L37.00%2013.14L39.12%2012.18L41.22%2011.35L43.28%2010.63L44.96%2010.16L46.87%209.76L48.39%209.56L49.85%209.50L51.40%209.55L53.58%209.79L55.01%2010.08L56.99%2010.68L58.29%2011.22L59.51%2011.85L61.21%2012.94L62.31%2013.82L63.80%2015.27L64.73%2016.36L65.59%2017.57L66.39%2018.91L67.07%2020.32L67.94%2022.61L68.43%2024.29L68.83%2026.05L69.15%2027.92L69.39%2029.88L69.54%2031.94L69.62%2034.10L69.63%2064.17L69.51%2073.26L69.37%2077.76L69.13%2082.76L68.89%2086.71L68.61%2090.17L68.31%2092.87L67.96%2095.21L67.49%2097.73L66.95%20100.00L87.55%20100.00L87.13%2098.18L86.76%2096.26L86.43%2094.08L86.15%2091.89L85.62%2086.30L85.26%2079.84L85.06%2073.26L84.98%2066.25L84.97%2029.18L84.93%2027.74L84.79%2025.83L84.57%2023.92L84.34%2022.50L83.96%2020.61L83.49%2018.73L83.08%2017.35L82.60%2016.02L82.07%2014.73L81.47%2013.47L80.81%2012.26L79.84%2010.71L78.77%209.23L77.89%208.18L76.95%207.18L75.94%206.24L74.50%205.07L73.34%204.25L72.11%203.48L70.82%202.77L69.47%202.12L68.53%201.74L67.06%201.24L66.03%200.95L64.42%200.59L63.31%200.39L61.57%200.18L60.36%200.08L57.42%200.00L55.73%200.07L54.45%200.19L52.74%200.43L51.44%200.67L49.71%201.07L48.39%201.44L44.88%202.62L41.40%204.04L37.96%205.70L34.59%207.56L31.70%209.34L28.87%2011.25L24.22%2014.68L19.87%2018.14L19.64%2018.26L19.38%2018.29L19.08%2018.23L18.82%2018.05L18.64%2017.74L18.61%2017.43L19.14%2011.33L19.61%206.98L20.04%204.28L20.59%201.95L0.00%201.95L0.63%204.70L1.19%207.86L1.59%2011.07L1.91%2014.83L2.26%2020.61L2.51%2026.93L2.63%2032.39L2.68%2039.20L2.66%2066.93L2.56%2073.26L2.35%2079.33L1.94%2086.71L1.48%2091.89L1.19%2094.08L0.87%2096.01L0.44%2098.18L0.00%20100.00ZM112.15%2090.36L112.09%2089.42L111.95%2088.62L111.73%2087.84L111.45%2087.08L111.09%2086.36L110.67%2085.67L110.18%2085.02L109.54%2084.32L108.93%2083.79L108.16%2083.24L107.46%2082.84L106.72%2082.50L105.95%2082.24L105.17%2082.05L104.36%2081.94L103.42%2081.90L102.48%2081.97L101.68%2082.11L100.90%2082.32L100.14%2082.61L99.41%2082.96L98.72%2083.39L98.07%2083.87L97.38%2084.52L96.84%2085.12L96.29%2085.89L95.89%2086.60L95.56%2087.33L95.30%2088.10L95.11%2088.89L94.99%2089.69L94.96%2090.64L95.02%2091.58L95.16%2092.38L95.38%2093.16L95.66%2093.92L96.02%2094.64L96.44%2095.33L97.01%2096.09L97.57%2096.68L98.18%2097.21L98.95%2097.76L99.65%2098.16L100.39%2098.50L101.15%2098.76L101.94%2098.95L102.74%2099.06L103.69%2099.10L104.63%2099.03L105.43%2098.89L106.21%2098.68L106.97%2098.39L107.70%2098.04L108.39%2097.61L109.04%2097.13L109.73%2096.48L110.27%2095.88L110.82%2095.11L111.22%2094.40L111.55%2093.67L111.81%2092.90L112.00%2092.11L112.12%2091.31Z%22%2F%3E%3C%2Fsvg%3E) 50% 6px/auto 30px no-repeat!important}}'; (document.head || document.documentElement).appendChild(s); })();

/* ---------- Arreglos: botón Plan y SOPs + tareas en celu ---------- */
(function(){ if (window.__nvFix27) return; window.__nvFix27 = 1;
  var X = "html:not(#q1):not(#q2):not(#q3):not(#q4):not(#q5):not(#q6):not(#q7):not(#q8) body ";
  var s = document.createElement("style"); s.id = "nv-fix27";
  s.textContent =
    "@media(min-width:901px){" + X + ".wrap>#nplSeg{z-index:30!important}}" +
    "@media(max-width:900px){" + X + "#list .ob2 .ob2-r:not(.ob2-th):not(.ob2-add){grid-template-columns:22px minmax(0,1fr) auto 20px!important}" +
    X + "#list .ob2 .ob2-r.ob2-add{display:block!important}" + X + "#list .ob2 .ob2-r.ob2-add>input{width:100%!important}}";
  (document.head || document.documentElement).appendChild(s);
})();

/* ---------- Etiquetas y Envíos: leen los pedidos al día de Nervo 2026 (no de la base vieja) ---------- */
(function(){ if (window.__nvEtq27) return; window.__nvEtq27 = 1;
  var VIEJO = null;
  function f(s){ var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? (+m[3]) + "/" + (+m[2]) + "/" + m[1] : String(s || ""); }
  function armar(S){
    var d = S.bzData; if (!d || !Array.isArray(d.min)) return null;
    var ok = function(v){ return /EMBALAR|LIST/i.test(String(v || "")); };
    var min = d.min.filter(function(r){ return r && !r.borrado && ok(r.env); }).map(function(r){
      return { id: r.id, venta: r.venta || r.num || "", estado: String(r.env || "").toUpperCase(), cliente: r.cliente || "", datos: r.datos || "", productos: r.prods || "", cant: r.cant || "",
        metodo: r.menv || "", tipo: r.tipo || "", sucursal: r.suc || "", obs: r.obs || "", etiqueta: r.etq || "", fecha: f(r.fecha) };
    });
    var may = (d.may || []).filter(function(r){ return r && !r.borrado && ok(r.estado || r.env); }).map(function(r){
      var dat = r.datos || [r.cliente ? "Nombre: " + r.cliente : "", r.tel ? "Teléfono: " + r.tel : "", r.mail ? "Mail: " + r.mail : ""].filter(Boolean).join("\n");
      return { id: r.id, venta: r.orden || r.venta || "", estado: String(r.estado || r.env || "").toUpperCase(), cliente: r.cliente || "", datos: dat, metodo: r.menv || r.transp || r.metodo || "", pedido: r.pedido || "", obs: r.obs || "", fecha: f(r.fecha) };
    });
    return { at: Date.now(), min: min, may: may };
  }
  function enganchar(){
    var S = window.__nv && window.__nv.S; if (!S || S.__nvEtq27) return !!S;
    VIEJO = S.envios || null;
    try {
      Object.defineProperty(S, "envios", { configurable: true, enumerable: true,
        get: function(){ return armar(S) || VIEJO; },
        set: function(v){ VIEJO = v; } });
      S.__nvEtq27 = true;
    } catch(e){}
    return true;
  }
  var n = 0, t = setInterval(function(){ if (enganchar() || ++n > 120) clearInterval(t); }, 500);
})();
