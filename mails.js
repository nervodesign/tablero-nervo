/* Mayoristas · Mails: plataforma de email marketing (campañas, editor con vista previa, destinatarios con bajas, historial) */
(function(){
  if (window.__nvMails) return; window.__nvMails = 1;
  var LOGO = "https://nervodesign.github.io/tablero-nervo/img/nervo-mail.png";
  var WEB = "https://nervomayorista.com", WA = "https://wa.me/5493518622392", TIENDA = "https://www.nervodesign.com";
  var BAJA = "mailto:nervodesigncordoba@gmail.com?subject=No%20quiero%20recibir%20m%C3%A1s%20mails";
  var CAT = null, ROWS = null, MODO = false, SOY = "", VISTA = "camp", VER_ARCH = false;
  var GR = { todos: "Todos", act: "Activos", con: "En contacto", dor: "Para activar", mano: "Elegidos a mano" };
  /* dos canales: mayoristas (Gmail mayorista + catálogo nervomayorista) y minoristas (tienda online, se conecta después) */
  var CATMIN = "https://ymraduqedgmvstmlqevx.supabase.co/storage/v1/object/public/mails/catalogo/minorista.json";
  var CANAL = "may", ED_CANAL = "may";
  try { CANAL = localStorage.getItem("nvml-canal") === "may" ? "may" : "min"; } catch(e){}
  function canalDe(d){ return d && d.canal === "min" ? "min" : "may"; }
  var GRMIN = { todos: "Todos", c90: "Compraron hace poco", c180: "Hace +6 meses sin comprar", news: "Suscriptos al newsletter", mano: "Elegidos a mano" };
  var AUTO = { compra: "Después de cada compra", inactivo: "Si hace tiempo que no compran" };
  var MES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];

  /* ---------- estilos de la app ---------- */
  var C = "#nvml";
  var CSS = [
    "main#list.nvml-on > :not(.my-top):not(#nvml){display:none!important}",
    C + "{font-family:Outfit,system-ui,sans-serif;color:#3B2418;margin-top:18px}",
    C + " button{font:inherit;cursor:pointer}",
    C + " .q-canal{display:inline-flex;gap:4px;background:#F2EDE8;border-radius:var(--qca,12px);padding:4px;margin-bottom:16px}" + C + " .q-canal button{border-radius:var(--qcb,9px);border:0;padding:8px 22px;background:none;color:#6E625B;font-size:15px;display:block;text-align:center}" + C + " .q-canal button.q-on{background:#fff;color:#2A211C;font-weight:500;box-shadow:0 1px 3px rgba(58,36,28,.1)}",
    C + " .q-tabs{display:flex;gap:22px;flex:1;border-bottom:1px solid #EAE4DE;min-width:0}" + C + " .q-tabs button{border:0;border-bottom:2px solid transparent;border-radius:0;background:none;padding:6px 0 11px;font-size:15px;color:#7A6D64}" + C + " .q-tabs button.q-on{color:#2A211C;font-weight:500;border-bottom-color:#CF6A84}",
    C + " .q-mes{display:flex;align-items:center;gap:14px;background:#FDF3F6;border:1px solid #F6DEE6;border-radius:var(--qca,16px);padding:15px 18px;margin-bottom:14px}" + C + " .q-mes>div:first-child{flex:1;min-width:0}" + C + " .q-mes b{display:block;font-size:16.5px;font-weight:500;color:#2A211C}" + C + " .q-mes small{font-size:13.5px;color:#6E625B}",
    C + " .q-tm{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}" + C + " .q-tm button," + C + " .q-fil button{border:1px solid #E8E1DB;background:#fff;color:#2A211C;border-radius:999px;padding:7px 13px;font-size:13.5px;white-space:nowrap;flex:none}" + C + " .q-tm button.q-on," + C + " .q-fil button.q-on{background:#5F4C47;border-color:#5F4C47;color:#fff}" + C + " .q-fil button i{font-style:normal;opacity:.65;margin-left:5px}",
    C + " .q-bus{width:100%;box-sizing:border-box;border:1px solid #E8E1DB;background:#fff;border-radius:var(--qcb,12px);padding:11px 15px;font:inherit;font-size:16px;color:#2A211C;margin-bottom:12px;outline-offset:2px}" + C + " .q-fil{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}",
    C + " .q-pe{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1.5fr) minmax(0,1fr) auto;gap:14px;align-items:center;padding:12px 18px;border-top:1px solid #F3EEE9;font-size:13.5px;color:#6E625B}" + C + " .q-pe:first-child{border-top:0}" + C + " .q-pe b{display:block;font-size:15px;font-weight:500;color:#2A211C}" + C + " .q-pe>div{min-width:0;overflow-wrap:anywhere}" + C + " .q-pe .q-si{color:#3F6B47}" + C + " .q-pe .q-nom{display:inline-block;margin-top:3px;padding:3px 9px;border-radius:999px;background:#F9E3E3;color:#9B2C2C;font-size:12px;font-weight:500;line-height:1.3}" + C + " .q-pe .q-nop{color:#8A4F65}",
    C + " .q-pd{grid-column:1/-1;background:#FBF8F5;border-radius:var(--qcb,12px);padding:10px 14px;color:#2A211C}" + C + " .q-pl{display:flex;justify-content:space-between;gap:14px;padding:5px 0}" + C + " .q-pl span:last-child{color:#6E625B;white-space:nowrap}" + C + " .q-pa{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid #EFE9E3;margin-top:8px;padding-top:10px;color:#6E625B}",
    "@media(max-width:760px){" + C + " .q-canal{display:flex}" + C + " .q-canal button{flex:1}" + C + " .q-mes{flex-wrap:wrap}" + C + " .q-mes>div:first-child{flex-basis:100%}" + C + " .q-fil{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}" + C + " .q-fil::-webkit-scrollbar{display:none}" + C + " .q-pe{grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:12px 14px}" + C + " .q-pe>div:not(.q-pd){grid-column:1}" + C + " .q-pe>button{grid-column:2;grid-row:1/4}" + C + " .q-pe .q-pd{margin-top:8px}}",
    C + " .q-res,.nvml-pop .q-res,.q-preg .q-res{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 12px}.q-preg .q-res div{background:#F7EFF1;border-radius:var(--qcb,12px);padding:12px 14px;min-width:0}.q-preg .q-res b{display:block;font-size:21px;font-weight:500;line-height:1.2;color:#2A211C}.q-preg .q-res span{font-size:13px;color:#6E625B}",
    C + " .q-box h4{margin:0 0 6px;font-size:16px;font-weight:600;color:#3B2418}",
    C + " .q-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px}",
    C + " .q-seg{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:#ECE6DF;box-shadow:inset 2px 2px 5px rgba(120,100,85,.14),inset -2px -2px 5px rgba(255,255,255,.8)}",
    C + " .q-seg button{border:0;background:transparent;padding:7px 16px;border-radius:999px;font-size:13.5px;color:#7A5E50}",
    C + " .q-seg button.q-on{background:#fff;color:#3B2418;font-weight:600;box-shadow:0 1px 3px rgba(58,36,28,.1)}",
    C + " .q-pri{border:0;background:#3B2418;color:#fff;border-radius:999px;padding:10px 18px;font-size:13.5px;font-weight:500;box-shadow:0 4px 12px rgba(58,36,28,.18)}",
    C + " .q-sec{border:1px solid #DCCFC2;background:#fff;color:#3B2418;border-radius:999px;padding:7px 14px;font-size:13px}",
    C + " .q-kp{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}",
    C + " .q-kp div{background:#F3EEE8;border-radius:16px;padding:14px 16px;box-shadow:4px 4px 10px rgba(120,100,85,.10),-4px -4px 10px rgba(255,255,255,.75)}",
    C + " .q-kp b{display:block;font-size:24px;font-weight:500}" + C + " .q-kp small{font-size:12px;color:#8C7D71}",
    C + " .q-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px}",
    C + " .q-cc{background:#fff;border:1px solid #EDE5DC;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;transition:box-shadow .2s,transform .2s}",
    C + " .q-cc:hover{box-shadow:0 10px 26px rgba(58,36,28,.10);transform:translateY(-2px)}",
    C + " .q-th{height:230px;overflow:hidden;background:#F6F1EB;position:relative;cursor:pointer;border-bottom:1px solid #EFE7DE}",
    C + " .q-th iframe{width:600px;height:900px;border:0;transform:scale(.47);transform-origin:top left;position:absolute;left:50%;margin-left:-141px;pointer-events:none;background:#F6F1EB}",
    C + " .q-cb{padding:13px 15px 15px;display:flex;flex-direction:column;gap:7px;flex:1}",
    C + " .q-cb h4{margin:0;font-size:15.5px;font-weight:600}",
    C + " .q-cb .q-as{font-size:13px;color:#6B5A4E;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    C + " .q-chips{display:flex;flex-wrap:wrap;gap:5px}",
    C + " .q-chip{font-size:11.5px;padding:3px 9px;border-radius:999px;background:#F1EAE2;color:#6B5A4E}",
    C + " .q-chip.q-ok{background:#E3EEDF;color:#3E6B3A}" + C + " .q-chip.q-no{background:#F3E2DC;color:#9A4B36}" + C + " .q-chip.q-am{background:#F6ECD5;color:#8A6420}",
    C + " .q-acts{display:flex;gap:6px;margin-top:auto;padding-top:6px}",
    C + " .q-acts button{flex:1;border:0;background:#F3EEE8;border-radius:10px;padding:8px 6px;font-size:12.5px;color:#3B2418}",
    C + " .q-acts button:hover{background:#EAE1D7}",
    C + " .q-new{border:2px dashed #DCCFC2;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:330px;color:#8C7D71;background:transparent}",
    C + " .q-new b{font-size:30px;font-weight:300;color:#9C7B62}",
    C + " .q-note{font-size:13px;color:#8C7D71;margin:14px 2px}",
    C + " .q-box{background:#fff;border:1px solid #EDE5DC;border-radius:18px;overflow:hidden}",
    C + " .q-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding:12px 14px;border-bottom:1px solid #F0E9E1}",
    C + " .q-tools input{flex:1;min-width:200px;border:0;outline:0;background:#F3EEE8;border-radius:11px;padding:9px 12px;font:inherit;font-size:14px;color:#3B2418}",
    C + " .q-tools .q-seg button{padding:5px 11px;font-size:12.5px}",
    C + " .q-fr{display:grid;grid-template-columns:1.4fr 1.6fr 110px 150px;gap:10px;align-items:center;padding:10px 14px;border-bottom:1px solid #F5EFE8;font-size:13.5px}",
    C + " .q-fr:last-child{border-bottom:0}" + C + " .q-fr .q-ml{color:#6B5A4E;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    C + " .q-fr input{border:1px solid #E4D9CE;border-radius:9px;padding:6px 9px;font:inherit;font-size:13px;width:100%;box-sizing:border-box}",
    C + " .q-sw, .nvme .q-sw{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;color:#6B5A4E;cursor:pointer;user-select:none}",
    C + " .q-sw i, .nvme .q-sw i{width:34px;height:20px;border-radius:999px;background:#D9CDC1;position:relative;transition:background .2s;flex:none}",
    C + " .q-sw i:after, .nvme .q-sw i:after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 2px rgba(0,0,0,.2)}",
    C + " .q-sw.q-on i, .nvme .q-sw.q-on i{background:#7C9A6E}" + C + " .q-sw.q-on i:after, .nvme .q-sw.q-on i:after{left:16px}",
    C + " .q-hi{display:grid;grid-template-columns:110px 1fr auto;gap:12px;padding:11px 14px;border-bottom:1px solid #F5EFE8;font-size:13.5px;align-items:center}",
    "@media(max-width:760px){" + C + " .q-kp{grid-template-columns:repeat(2,minmax(0,1fr))}" + C + " .q-fr{grid-template-columns:1fr auto;}" + C + " .q-fr .q-ml{grid-column:1/-1;order:3}" + C + " .q-fr .q-gq{display:none}" + C + " .q-hi{grid-template-columns:1fr auto}" + C + " .q-hi .q-hf{grid-column:1/-1;font-size:12px;color:#8C7D71}}",
    C + " .q-tools .q-seg{max-width:100%;box-sizing:border-box}" + C + " .q-fr .q-chip," + C + " .q-hi .q-chip{justify-self:start;white-space:nowrap}" + "@media(max-width:374px){" + C + " .q-seg{display:flex;width:100%;max-width:100%;box-sizing:border-box}" + C + " .q-seg button," + C + " .q-tools .q-seg button{flex:1 1 auto;min-width:0;padding-left:4px;padding-right:4px;font-size:12.5px}}" + C + " .q-est{margin-top:-6px}" + C + " .q-swb{border:0;background:transparent;padding:6px 0;text-align:left}",
    ".nvmp .q-preg{padding:18px 20px 20px;color:#3B2418;font-size:14.5px;line-height:1.5}.nvmp .q-preg p{margin:0 0 10px}",
    ".nvmp .q-prb{display:flex;flex-direction:column;gap:8px;margin-top:16px}.nvmp .q-prb button{font:inherit;font-size:14.5px;min-height:44px;padding:10px 16px;border-radius:999px;border:1px solid #DCCFC2;background:#fff;color:#3B2418;cursor:pointer}.nvmp .q-prb .q-pri{background:#3B2418;border-color:#3B2418;color:#fff}.nvmp .q-prb button[disabled]{opacity:.5}",
    ".nvmp .q-preg label{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:#8C7D71;margin-bottom:12px}.nvmp .q-preg select,.nvmp .q-preg input[type=file]{font:inherit;font-size:14px;padding:9px;border:1px solid #E4D9CE;border-radius:10px;background:#fff;color:#3B2418;width:100%;box-sizing:border-box}",
    ".nvmp .q-preg .q-tilde{flex-direction:row;gap:10px;align-items:flex-start;color:#3B2418;background:#FBF3E6;border-radius:12px;padding:12px}.nvmp .q-tilde input{margin-top:3px;flex:none}",
    ".nvmp .q-det{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid #EDE5DC}.nvmp .q-det span{overflow-wrap:anywhere}.nvmp .q-det small{color:#8C7D71}",
    ".nvme input[type=date],.nvme input[type=time]{border:1px solid #E4D9CE;border-radius:10px;padding:8px 10px;font:inherit;font-size:14px;color:#3B2418;background:#FCFAF8;width:100%;box-sizing:border-box}",
    /* editor */
    ".nvme{position:fixed;inset:0;z-index:9000;background:#F6F1EB;display:flex;flex-direction:column;font-family:Outfit,system-ui,sans-serif;color:#3B2418}",
    ".nvme button{font:inherit;cursor:pointer}",
    ".nvme .q-eh{display:flex;align-items:center;gap:10px;padding:12px 18px;background:#fff;border-bottom:1px solid #EDE5DC}",
    ".nvme .q-eh .q-nm{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:18px;font-weight:600;color:#3B2418;background:transparent}",
    ".nvme .q-eh .q-st{font-size:12px;color:#8C7D71;white-space:nowrap}",
    ".nvme .q-x{border:0;background:#F3EEE8;width:36px;height:36px;border-radius:50%;font-size:20px;line-height:1;color:#3B2418;flex:none}",
    ".nvme .q-pri{border:0;background:#3B2418;color:#fff;border-radius:999px;padding:9px 16px;font-size:13.5px;white-space:nowrap}",
    ".nvme .q-sec{border:1px solid #DCCFC2;background:#fff;color:#3B2418;border-radius:999px;padding:8px 14px;font-size:13px;white-space:nowrap}",
    ".nvme .q-pri[disabled],.nvme .q-sec[disabled]{opacity:.45;cursor:default}",
    ".nvme .q-eb{flex:1;display:grid;grid-template-columns:minmax(360px,460px) 1fr;min-height:0}",
    ".nvme .q-ef{overflow:auto;padding:16px 18px 80px;border-right:1px solid #EDE5DC}",
    ".nvme .q-ep{overflow:auto;display:flex;flex-direction:column;align-items:center;padding:14px 16px 40px;background:#EFE8E0}",
    ".nvme .q-pv-top{display:flex;align-items:center;gap:10px;margin-bottom:12px}",
    ".nvme .q-seg{display:inline-flex;gap:4px;padding:4px;border-radius:999px;background:#E4DBD1}",
    ".nvme .q-seg button{border:0;background:transparent;padding:6px 14px;border-radius:999px;font-size:13px;color:#6B5A4E}",
    ".nvme .q-seg button.q-on{background:#fff;color:#3B2418;font-weight:600}",
    ".nvme .q-pv{border:0;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(58,36,28,.12);transition:width .25s;height:calc(100vh - 150px);min-height:500px}",
    ".nvme .q-pv.q-celu{width:390px;border-radius:30px;border:10px solid #2E2520}",
    ".nvme .q-pv.q-compu{width:min(720px,100%)}",
    ".nvme .q-sc{background:#fff;border:1px solid #EDE5DC;border-radius:16px;padding:14px;margin-bottom:12px}",
    ".nvme .q-sc h5{margin:0 0 10px;font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:#9C7B62;font-weight:600;display:flex;justify-content:space-between;align-items:center}",
    ".nvme label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:#8C7D71;margin-bottom:9px}",
    ".nvme input[type=text],.nvme input[type=url],.nvme input[type=number],.nvme textarea,.nvme select{border:1px solid #E4D9CE;border-radius:10px;padding:8px 10px;font:inherit;font-size:14px;color:#3B2418;background:#FCFAF8;outline:0;width:100%;box-sizing:border-box}",
    ".nvme input:focus,.nvme textarea:focus{border-color:#B99A82;background:#fff}",
    ".nvme textarea{min-height:90px;resize:vertical}",
    ".nvme .q-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
    ".nvme .q-prog{background:#FBF1F3;border:1px solid #F0D9DF;border-radius:16px;padding:14px 16px}.nvme .q-prog b{display:block;font-weight:500;font-size:15px;color:#3B2418}.nvme .q-prog p{margin:4px 0 12px;font-size:12.5px;color:#7A675B;line-height:1.45}.nvme .q-prog-b{display:flex;flex-wrap:wrap;gap:8px}.nvme .q-prog-b button{min-height:40px}.nvme .q-cu{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}.nvme .q-cu input{min-height:43px;min-width:0;padding-left:9px;padding-right:7px}@media(max-width:350px){.nvme .q-cu{grid-template-columns:minmax(0,1fr)}}.nvme .q-ancho{width:100%;min-height:44px;margin-top:4px}.nvme .q-hint.q-aire{margin-top:8px}.nvme .q-hint.q-mal{color:#9A4B36;margin:0 0 10px}",
    ".nvme .q-hint{font-size:11.5px;color:#A08F82;margin:-4px 0 8px}",
    ".nvme .q-pc{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}",
    ".nvme .q-pc button{border:1px solid #E4D9CE;background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;color:#6B5A4E}",
    ".nvme .q-pc button.q-on{background:#3B2418;border-color:#3B2418;color:#fff}",
    ".nvme .q-pc button small{opacity:.7;margin-left:4px}",
    ".nvme .q-foto{display:grid;grid-template-columns:84px 1fr;gap:12px 14px;align-items:center}",
    ".nvme .q-fm{width:84px;height:105px;border-radius:12px;overflow:hidden;background:#F4F1EE;display:flex;align-items:center;justify-content:center;font-size:12px;color:#6E625B}",
    ".nvme .q-fm img{width:100%;height:100%;object-fit:cover;display:block}",
    ".nvme .q-ft p{margin:0 0 4px;font-size:13px;line-height:1.4;color:#6E625B}",
    ".nvme .q-fa{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}",
    ".nvme .q-fa button{flex:1 1 130px;min-height:44px}",
    ".nvme .q-ll{grid-column:1/-1;margin:0;font-size:13px;color:#6E625B}",
    ".nvme .q-tz input,.nvme .q-tz textarea{flex:1;min-width:0;box-sizing:border-box;display:block}",
    ".nvme .q-tzc{display:flex;align-items:center;justify-content:space-between;gap:10px}.nvme .q-todo{border:0;background:none;padding:8px 0;color:#5F4C47;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}",
    ".nvme .q-tf{display:flex;align-items:center;gap:6px;margin-top:8px}.nvme .q-tf .q-ojo{border:0;background:none;width:40px;height:40px;flex:none;display:grid;place-items:center;color:#5F4C47;padding:0}",
    ".nvme .q-ojo svg{display:block;margin:auto}.nvme .q-ojo.q-no{color:#B3A599}.nvme .q-tf.q-no input,.nvme .q-tf.q-no textarea{opacity:.45}.nvme .q-oc .q-bn{opacity:.45}","@media(max-width:350px){.nvme .q-bn i{display:none}}",
    ".nvme .q-tb{margin:8px 0 0}.nvme .q-tb button{min-height:38px}.nvme .q-tbl{font-size:13px;color:#6E625B;margin-bottom:12px}.nvme .q-ll[hidden]{display:none}",
    ".nvme .q-oz{grid-column:1/-1;display:grid;gap:12px}.nvme .q-oz[hidden]{display:none}",
    ".nvme .q-lk input{width:100%;box-sizing:border-box;margin-top:6px}",
    ".nvme .q-lk .q-pc{margin:8px 0 6px}",
    ".nvme .q-lk .q-pc button{min-height:36px}",
    ".nvme .q-lk .q-hint{margin:0}",
    ".nvme .q-mr{display:grid;grid-template-columns:104px minmax(0,1fr);gap:8px;margin-top:8px}",
    ".nvme .q-mr input{width:100%;min-width:0;box-sizing:border-box}",
    ".nvme .q-lg{display:flex;margin-top:6px}",
    ".nvme .q-lg button{flex:1 1 0;min-width:0;min-height:40px;padding:6px 4px;font-size:13px;line-height:1.2;white-space:normal}",
    ".nvme .q-drop{border:2px dashed #DCCFC2;border-radius:14px;padding:14px;text-align:center;color:#8C7D71;font-size:13px;cursor:pointer;background:#FCFAF8;position:relative;overflow:hidden}",
    ".nvme .q-drop.q-over{border-color:#9C7B62;background:#F6EEE6}",
    ".nvme .q-drop img{display:block;width:100%;border-radius:9px;margin-bottom:8px}",
    ".nvme .q-pl{display:flex;flex-direction:column;gap:8px}",
    ".nvme .q-pi{display:grid;grid-template-columns:52px 1fr auto;gap:8px;align-items:center;background:#FCFAF8;border:1px solid #EFE7DE;border-radius:12px;padding:6px}",
    ".nvme .q-pi img{width:52px;height:52px;object-fit:cover;border-radius:8px;background:#EEE}",
    ".nvme .q-pi input{padding:5px 8px;font-size:12.5px;margin-top:3px}",
    ".nvme .q-pi select{width:100%;padding:5px 8px;font:inherit;font-size:12.5px;margin-top:3px;border:1px solid #E5DCD2;border-radius:8px;background:#fff;color:#3B2418}",
    ".nvme .q-chk{display:grid;gap:6px}",
    ".nvme .q-ck{display:flex;gap:9px;align-items:center;font-size:13px;color:#7A5A2E;background:#FBF3E6;border-radius:10px;padding:7px 10px}",
    ".nvme .q-ck i{font-style:normal;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:600;background:#E9D3AE;color:#7A5A2E;flex:none}",
    ".nvme .q-ck.q-ok{color:#2F5B36;background:#EEF4EC}.nvme .q-ck.q-ok i{background:#CFE3D1;color:#2F5B36}",
    ".nvme .q-pi b{font-size:13px;font-weight:500}",
    ".nvme .q-rm{border:0;background:transparent;color:#B07A68;font-size:18px;padding:4px 8px}",
    ".nvme .q-lst{max-height:260px;overflow:auto;border:1px solid #EFE7DE;border-radius:12px}",
    ".nvme .q-lst label{flex-direction:row;align-items:center;gap:8px;padding:7px 10px;margin:0;border-bottom:1px solid #F5EFE8;color:#3B2418;font-size:13px}",
    ".nvme .q-col{display:flex;gap:6px;align-items:center}",
    ".nvme .q-col input[type=color]{width:38px;height:36px;padding:2px;border:1px solid #E4D9CE;border-radius:9px;background:#fff;flex:none;cursor:pointer}",
    ".nvme .q-col input[type=text]{font-family:ui-monospace,Menlo,monospace;font-size:13px;text-transform:uppercase}",
    ".nvme .q-al{display:flex;width:max-content}.nvme .q-al+.q-hint{margin-top:12px}.nvme .q-al button{padding:6px 11px;font-size:12.5px}",
    ".nvme .q-num{display:flex;gap:6px;align-items:center}.nvme .q-num input{width:70px;text-align:center}.nvme .q-num button{border:1px solid #E4D9CE;background:#fff;width:34px;height:34px;border-radius:9px;font-size:16px;color:#3B2418}",
    ".nvme input[type=range]{width:100%;accent-color:#3B2418}",
    ".nvme .q-bl{display:flex;flex-direction:column;gap:8px;margin-bottom:10px}",
    ".nvme .q-bk{border:1px solid #EFE7DE;border-radius:13px;background:#FCFAF8;transition:box-shadow .2s}",
    ".nvme .q-bk.q-op{background:#fff;box-shadow:0 6px 18px rgba(58,36,28,.08);border-color:#DCCFC2}",
    ".nvme .q-bh{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 10px}",
    ".nvme .q-bn{flex:1;min-width:0;display:flex;align-items:center;gap:9px;cursor:pointer}",
    ".nvme .q-bn i{font-style:normal;width:28px;height:28px;border-radius:8px;background:#F1EAE2;display:grid;place-items:center;font-size:13px;color:#7A5E50;flex:none}",
    ".nvme .q-bn b{font-size:13.5px;font-weight:600;flex:none}",
    ".nvme .q-bn small{font-size:12px;color:#A08F82;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}",
    ".nvme .q-ba{display:flex;gap:3px;flex:none}",
    ".nvme .q-ba button{border:0;background:#F3EEE8;width:28px;height:28px;border-radius:8px;font-size:13px;color:#3B2418;padding:0}",
    ".nvme .q-ba button:hover{background:#E8DDD1}",
    ".nvme .q-bb{padding:4px 12px 12px;border-top:1px solid #F3EDE6}",
    ".nvme .q-bb .q-drop img{max-width:100%}",
    ".nvme .q-ci{display:grid;grid-template-columns:110px 1fr auto;gap:6px;align-items:center}",
    ".nvme .q-pi .q-ba{flex-direction:column}",
    ".nvme .q-mini{border:0;background:transparent;color:#9C7B62;font-size:12px;padding:4px 0;text-decoration:underline}",
    ".nvme .q-add{width:100%;border-style:dashed}",
    ".nvme .q-mtabs{display:none}",
    ".nvmp{position:fixed;inset:0;z-index:9100;background:rgba(40,28,20,.45);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Outfit,system-ui,sans-serif}",
    ".nvmp .q-in{background:#F6F1EB;border-radius:20px;width:min(860px,100%);max-height:88vh;display:flex;flex-direction:column;overflow:hidden}",
    ".nvmp .q-ih{display:flex;align-items:center;gap:10px;padding:14px 16px;background:#fff;border-bottom:1px solid #EDE5DC}",
    ".nvmp .q-ih input{flex:1;border:0;outline:0;background:#F3EEE8;border-radius:11px;padding:9px 12px;font:inherit;font-size:14px}",
    ".nvmp .q-ig{overflow:auto;padding:14px;display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}",
    ".nvmp .q-ig button{border:2px solid transparent;background:#fff;border-radius:14px;padding:6px;text-align:left;font:inherit;font-size:12.5px;color:#3B2418;cursor:pointer}",
    ".nvmp .q-ig button.q-on{border-color:#3B2418}",
    ".nvmp .q-ig img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px;display:block;margin-bottom:5px;background:#EEE}",
    ".nvmp .q-tp{padding:16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;overflow:auto}",
    ".nvmp .q-tp button{border:1px solid #E4D9CE;background:#fff;border-radius:16px;padding:16px;text-align:left;font:inherit;cursor:pointer;color:#3B2418}",
    ".nvmp .q-tp button:hover{border-color:#9C7B62;box-shadow:0 6px 18px rgba(58,36,28,.1)}",
    ".nvmp .q-tp b{display:block;font-size:15px;margin:6px 0 4px}.nvmp .q-tp span{font-size:24px}.nvmp .q-tp small{font-size:12.5px;color:#8C7D71}",
    ".nvmp .q-x{border:0;background:#F3EEE8;width:34px;height:34px;border-radius:50%;font-size:19px;cursor:pointer}",
    "@media(max-width:900px){",
    "  .nvme .q-eb{grid-template-columns:1fr}",
    "  .nvme .q-ef,.nvme .q-ep{border:0}",
    "  .nvme.m-ed .q-ep{display:none}.nvme.m-pv .q-ef{display:none}",
    "  .nvme .q-mtabs{display:flex;justify-content:center;padding:8px;background:#fff;border-bottom:1px solid #EDE5DC}",
    "  .nvme .q-eh .q-st{display:none}",
    "  .nvme .q-eh{padding:10px 12px;gap:6px;flex-wrap:wrap}",
    "  .nvme .q-eh .q-nm{font-size:16px;flex-basis:calc(100% - 50px)}",
    "  .nvme .q-pv{height:calc(100vh - 220px)}",
    "  .nvme .q-pv.q-celu{width:100%;max-width:390px}",
    "}"
  ].join("\n");
  var st = document.createElement("style"); st.id = "nvml-css"; st.textContent = CSS; document.head.appendChild(st);

  /* ---------- ayudas ---------- */
  function h(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function N(s){ return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim(); }
  function J(s){ if (Array.isArray(s)) return s; try { var v = JSON.parse(s || "[]"); return Array.isArray(v) ? v : []; } catch(e){ return []; } }
  function SB(){ return window.__sb; }
  function S(){ return (window.__nv && window.__nv.S) || {}; }
  function hoy(){ return new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }
  function fc(s){ if (!s) return "—"; var p = String(s).slice(0, 10).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0].slice(2) : s; }
  function toast(t){ var d = h("div", null, t); d.style.cssText = "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#3B2418;color:#fff;padding:11px 18px;border-radius:999px;font:400 14px Outfit,system-ui,sans-serif;z-index:9999;box-shadow:0 6px 20px rgba(0,0,0,.2)"; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2800); }
  function ojito(ver, que, f){
    var b = h("button", "q-ojo" + (ver ? "" : " q-no")); b.type = "button"; b.onclick = f; b.title = (ver ? "Ocultar " : "Mostrar ") + que; b.setAttribute("aria-label", b.title);
    b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>' + (ver ? "" : '<path d="M4 20 20 4"/>') + '</svg>';
    return b;
  }
  function btn(c, t, f){ var b = h("button", c, t); b.type = "button"; if (f) b.onclick = f; return b; }

  /* ---------- catálogo (fotos de nervomayorista.com) ---------- */
  function catalogo(){
    if (CAT) return Promise.resolve(CAT);
    return fetch(WEB + "/?n=" + Date.now()).then(function(r){ return r.text(); }).then(function(t){
      var fotos = {}, re = /'([a-z0-9-]+)':\s*\{([^}]*)\}/g, m;
      while ((m = re.exec(t))){ var f = /:'([^']+)'/.exec(m[2]); if (f && /^[a-z]+_/.test(f[1])) fotos[m[1]] = f[1]; }
      var out = [], seen = {}, re2 = /\{\s*id:'([^']+)',\s*nombre:'([^']+)'/g;
      while ((m = re2.exec(t))){ if (seen[m[1]]) continue; seen[m[1]] = 1; if (fotos[m[1]]) out.push({ id: m[1], nombre: m[2], foto: WEB + "/" + fotos[m[1]] + ".webp" }); }
      CAT = out; return out;
    }).catch(function(){ CAT = []; return CAT; });
  }

  /* ---------- clientes y grupos (los mismos de la solapa Clientes) ---------- */
  function fechaN(s){ var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? Date.UTC(+m[1], m[2] - 1, +m[3]) : 0; }
  function grupoDe(c){
    try { if (window.__nvCliInfo) return window.__nvCliInfo(c).grupo; } catch(e){}
    var V = ((S().bzData || {}).may) || [], k = N(c.nombre), u = 0;
    V.forEach(function(v){ if (N(v.cliente) === k){ var f = fechaN(v.fecha); if (f > u) u = f; } });
    return u && (Date.now() - u) / 864e5 <= 90 ? "act" : (c.paso ? "con" : "dor");
  }
  function conMail(c){ return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(c.email || "").trim()); }
  function todos(){ return (S().mayclientes || []).filter(function(c){ return c && c.id && !c.borrado; }); }
  /* link personal de baja: cada mayorista tiene el suyo y al tocarlo pasa solo a Bloqueados */
  var PAGBAJA = "https://nervodesign.github.io/tablero-nervo/baja.html";
  function conBaja(d, cod){ return Object.assign({}, d, { bajaLink: PAGBAJA + "?" + (cod ? "m=" + cod : "t=ejemplo") }); }
  function codigosMay(L){
    return SB().rpc("mail_may_links", { p_ids: L.map(function(c){ return String(c.id); }) }).then(function(r){
      if (r.error) throw r.error; var o = {}; (r.data || []).forEach(function(x){ o[x.id] = x.token; });
      if (L.some(function(c){ return !o[c.id]; })) throw new Error("falta un link de baja"); return o;
    });
  }
  function suscriptos(){ return todos().filter(function(c){ return conMail(c) && !c.mailbaja; }); }
  function destinatarios(d){
    if (canalDe(d) === "min") return destMin(d);
    var L = suscriptos();
    if (d.para === "mano"){ var E = d.elegidos || []; return L.filter(function(c){ return E.indexOf(c.id) >= 0; }); }
    if (!d.para || d.para === "todos") return L;
    return L.filter(function(c){ return grupoDe(c) === d.para; });
  }
  var NOMBRE_NO = /^(clientes?|an[oó]nim[oa]|consumidor|consumidora|usuari[oa]|invitad[oa]|sin|test|prueba|null|undefined)$/i;
  function primerNombre(c){ var k = String((c && c.cont) || "").trim(); if (!k){ var m = String((c && c.nombre) || "").match(/\(([^)]+)\)/); k = m ? m[1] : ""; } k = (k.split(/\s+/)[0] || "").replace(/[,.;:]+$/, ""); if (NOMBRE_NO.test(k) || !/^\p{L}[\p{L}'’\/-]{1,24}$/u.test(k)) k = ""; return k ? k.charAt(0).toUpperCase() + k.slice(1).toLowerCase() : ""; }
  function guardarCli(c, campos){
    campos.id = c.id; campos.cambiado = String(Date.now()); campos.por = SOY || c.por;
    Object.keys(campos).forEach(function(k){ c[k] = campos[k]; });
    if (window.__nvLocal && window.__nvLocal.guardar) return window.__nvLocal.guardar(["mayclientes", campos]).catch(function(e){ toast("No se pudo guardar: " + (e && e.message || e)); });
  }
  function logCli(c, texto){ var L = J(c.log); L.unshift([hoy(), texto, "mail", SOY]); return guardarCli(c, { log: JSON.stringify(L.slice(0, 200)) }); }

  /* ---------- minoristas: contactos, permisos y envío (siempre a mano) ---------- */
  var CONT = null, ESTMAIL = null, CACHE = null, CACHE_T = 0, FILMIN = "todos", VERMAS = 40, MANDANDO = false;
  var REMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  function paginas(q){ var T = []; function sig(i){ return q().range(i, i + 999).then(function(r){ if (r.error) throw r.error; T = T.concat(r.data || []); return (r.data || []).length === 1000 ? sig(i + 1000) : T; }); } return sig(0); }
  function servicio(b){ return SB().functions.invoke("mails", { body: b }).then(function(r){ if (r.error) throw r.error; return r.data || {}; }); }
  function cargarCont(){ return paginas(function(){ return SB().from("mail_contactos").select("*").order("email"); }).then(function(L){ CONT = L; CACHE = null; }); }
  function cargarMin(){
    if (!(S().bzData) && window.__nvBzLoad) try { window.__nvBzLoad(); } catch(e){}
    return servicio({ accion: "estado" }).then(function(e){ ESTMAIL = e; }, function(){ ESTMAIL = { modo: "sinred" }; })
      .then(cargarCont).then(cargarAuto).then(cargarProg).then(function(){ pasarSolos(); }, function(){ CONT = CONT || []; toast("No se pudieron leer los contactos. Probá de nuevo en un rato."); });
  }
  /* quien compra o se anota en el pop-up de la tienda pasa solo a "Recibe mails". A los bloqueados no los toca, y no manda nada */
  var PASE_T = 0;
  function pasarSolos(){
    if (Date.now() - PASE_T < 10 * 60000) return; PASE_T = Date.now();
    (function espera(n){
      if (!S().bzData && n < 20) return setTimeout(function(){ espera(n + 1); }, 1000);
      CACHE = null;
      var C = contactosMin().filter(function(c){ return !c.guardado && c.n > 0; }).map(function(c){ return { email: c.email, nombre: c.nombre }; });
      servicio({ accion: "sumar", compradores: C }).then(function(r){
        if (!(r.sumados || r.bajas)) return;
        return cargarCont().then(function(){
          if (r.sumados) toast(r.sumados === 1 ? "Se sumó 1 persona nueva a Recibe mails" : "Se sumaron " + r.sumados + " personas a Recibe mails");
          if (document.querySelector("#nvml .q-est")) pintar();
        });
      }).catch(function(e){ PASE_T = 0; console.warn("pase de contactos:", e && e.message); });
    })(0);
  }
  function mailDe(t){ var m = String(t || "").replace(/\\/g, "").match(/[a-z0-9._%+\-]+@[a-z0-9\-]+(?:\.[a-z0-9\-]+)*\.[a-z]{2,}/i); return m ? m[0].toLowerCase() : ""; }
  function prodsMin(v){
    var Q = String(v.cant || "").split("\n").map(function(l){ var x = /^\s*\[[ xX]?\]\s*(\d+)/.exec(l); return x ? +x[1] : 0; });
    return J(v.prods).map(function(p, i){ var n = String(p).replace(/[*\\_]+/g, "").trim().toLowerCase().replace(/(^|\s)\S/g, function(x){ return x.toUpperCase(); }); return n + (Q[i] > 1 ? " x" + Q[i] : ""); }).filter(Boolean);
  }
  function ventasMin(){ return ((S().bzData || {}).min) || []; }
  /* junta los contactos guardados con quienes compraron. Solo se le manda a quien figura como que acepta */
  function contactosMin(){
    if (CACHE && Date.now() - CACHE_T < 4000) return CACHE;
    var M = {};
    (CONT || []).forEach(function(c){ M[c.email] = { id: c.email, email: c.email, nombre: c.nombre, cont: c.nombre, origen: c.origen, acepta: c.acepta_en, fuente: c.acepta_fuente, baja: c.baja_en, motivo: c.baja_motivo, guardado: true, ult: 0, n: 0 }; });
    ventasMin().forEach(function(v){
      var e = mailDe(v.datos) || mailDe(v.cliente); if (!e) return;
      var nom = String(v.cliente || "").replace(/\S*@\S*/g, "").trim();
      var c = M[e] || (M[e] = { id: e, email: e, nombre: "", cont: "", origen: "Venta", acepta: null, fuente: "", baja: null, motivo: "", guardado: false, ult: 0, n: 0 });
      if (!c.nombre && nom) c.nombre = c.cont = nom;
      if (/CANCEL|DEVOLUCION/i.test(v.env || "")) return;
      var f = fechaN(v.fecha); c.n++; if (f > c.ult) c.ult = f;
      (c.cs = c.cs || []).push({ f: v.fecha, k: f, p: prodsMin(v), t: +v.facturar || +v.cobrado || 0 });
    });
    CACHE = Object.keys(M).map(function(k){ var c = M[k]; c.cs = (c.cs || []).sort(function(a, b){ return b.k - a.k; }); c.tot = c.cs.reduce(function(s, x){ return s + x.t; }, 0); return c; }); CACHE_T = Date.now();
    return CACHE;
  }
  function recibeMin(c){ return !!c.acepta && !c.baja; }
  function enGrupoMin(c, g){
    var dias = c.ult ? (Date.now() - c.ult) / 864e5 : null;
    if (g === "c90") return dias !== null && dias <= 90;
    if (g === "c180") return dias !== null && dias > 180;
    if (g === "news") return /perfit|newsletter|suscri/i.test(c.origen + " " + c.fuente);
    return true;
  }
  function destMin(d){
    if (d.auto) return [];
    var L = contactosMin().filter(recibeMin);
    if (d.para === "mano"){ var E = d.elegidos || []; return L.filter(function(c){ return E.indexOf(c.id) >= 0; }); }
    return L.filter(function(c){ return enGrupoMin(c, d.para || "todos"); });
  }
  function ultFecha(c){ return c.ult ? fc(new Date(c.ult).toISOString()) : ""; }
  function preguntar(titulo, lineas, ops){
    return new Promise(function(ok){
      var P = popup(titulo), b = h("div", "q-preg"), listo = false;
      function fin(v){ if (listo) return; listo = true; P.p.remove(); ok(v); }
      lineas.forEach(function(x){ if (x) b.append(typeof x === "string" ? h("p", null, x) : x); });
      var a = h("div", "q-prb"); ops.forEach(function(o){ a.append(btn(o[2] || "", o[0], function(){ fin(o[1]); })); });
      b.append(a); P.i.append(b); P.i.style.width = "min(460px,100%)";
      P.hd.querySelector(".q-x").onclick = function(){ fin(null); }; P.p.onclick = function(e){ if (e.target === P.p) fin(null); };
    });
  }
  /* la prueba le llega a quienes estén tildados: los mails salen de la lista del equipo, no del código */
  function elegirPrueba(){
    return SB().from("miembros").select("email,nombre").then(function(r){ return r.error ? [] : r.data || []; }, function(){ return []; }).then(function(E){
      E = E.filter(function(x){ return /@/.test(x.email || ""); }); if (!E.length) E = [{ email: SOY, nombre: "Yo" }];
      var no = []; try { no = JSON.parse(localStorage.getItem("nvml-prueba-no") || "[]"); } catch(e){}
      var T = E.map(function(x){ var l = h("label", "q-tilde"), c = h("input"); c.type = "checkbox"; c.checked = no.indexOf(x.email) < 0; l.append(c, h("span", null, (x.nombre ? x.nombre + " · " : "") + x.email)); return { x: x, c: c, l: l }; });
      return preguntar("¿A quién le mandamos la prueba?", T.map(function(y){ return y.l; }).concat("Es solo para que la vean ustedes: no le llega a ningún cliente."), [["Mandar prueba", 1, "q-pri"], ["Cancelar", null]]).then(function(si){
        if (!si) return null;
        var L = T.filter(function(y){ return y.c.checked; }).map(function(y){ return y.x; });
        if (!L.length){ toast("Elegí al menos un mail"); return null; }
        try { localStorage.setItem("nvml-prueba-no", JSON.stringify(T.filter(function(y){ return !y.c.checked; }).map(function(y){ return y.x.email; }))); } catch(e){}
        return L;
      });
    });
  }
  function aceptoMin(c, fuente, vuelve){
    var ya = new Date().toISOString(), v = { acepta_en: ya, acepta_fuente: fuente, cambiado: ya, por: SOY }, q;
    if (vuelve){ v.baja_en = null; v.baja_motivo = ""; }
    if (c.guardado){ q = SB().from("mail_contactos").update(v).eq("email", c.email); if (!vuelve) q = q.is("baja_en", null); }
    else { v.email = c.email; v.nombre = c.nombre; v.origen = c.origen; q = SB().from("mail_contactos").insert(v); }
    return guardado(q, "Listo: recibe mails");
  }
  function bajaMin(c){ var ya = new Date().toISOString(); return guardado(SB().from("mail_contactos").update({ baja_en: ya, baja_motivo: "la dimos de baja", cambiado: ya, por: SOY }).eq("email", c.email).is("baja_en", null), "Listo: pasó a Bloqueados"); }
  function guardado(q, bien){ return q.select("email").then(function(r){ if (r.error || !(r.data || []).length) throw r.error || new Error("cambió"); return cargarCont(); }).then(function(){ toast(bien); pintar(); }, function(){ toast("No se pudo guardar. Probá de nuevo."); return cargarCont().then(pintar, function(){}); }); }
  function tocarMin(c){
    if (c.motivo === "rebote" || c.motivo === "queja") return toast(c.motivo === "rebote" ? "Ese mail no existe o está lleno: Amazon lo frenó" : "Lo marcó como spam: no se le puede mandar más");
    if (recibeMin(c)) return preguntar("¿No quiere más mails?", [(c.nombre || c.email) + " pasa a Bloqueados: no aparece más para enviar y no le llega ninguna campaña."], [["Sí, bloquear", 1, "q-pri"], ["Cancelar", null]]).then(function(x){ if (x) bajaMin(c); });
    preguntar(c.baja ? "¿Vuelve a recibir mails?" : "¿Cómo aceptó recibir mails?", [c.baja ? (c.nombre || c.email) + " estaba de baja (" + c.motivo + "). Activala solo si te lo pidió." : "Marcala solo si te dijo que sí."],
      [["Me lo pidió por WhatsApp o Instagram", "Lo pidió por mensaje"], ["Me lo dijo en persona", "Lo dijo en persona"], ["Se suscribió en la web", "Suscripción en la web"], ["Cancelar", null]]).then(function(x){ if (x) aceptoMin(c, x, !!c.baja); });
  }
  function textoEstado(){
    var m = ESTMAIL && ESTMAIL.modo;
    return m === "listo" ? "Conectado con Amazon. Hoy podés mandar hasta " + Math.max(0, Math.floor((ESTMAIL.porDia || 0) - (ESTMAIL.hoy || 0))) + " mails."
      : m === "prueba" ? "Tablero de prueba: podés apretar Enviar, pero no sale ningún mail."
      : m === "revision" ? "Amazon todavía está revisando el pedido. Podés dejar todo armado."
      : m === "falta" ? "Falta conectar Amazon. Podés dejar todo armado." : m ? "No pude hablar con el servicio de mails. Fijate la conexión." : "Cargando…";
  }
  function puedeEnviar(){ return !!ESTMAIL && (ESTMAIL.modo === "listo" || ESTMAIL.modo === "prueba"); }
  var ABRE = {};
  function pesos(n){ return "$ " + Math.round(+n || 0).toLocaleString("es-AR"); }
  function pintarDestMin(box){
    var T = contactosMin(), inp = h("input", "q-bus"); inp.type = "search"; inp.placeholder = "Buscar por nombre, mail o producto"; inp.setAttribute("aria-label", "Buscar persona"); inp.value = BUS;
    var F = { todos: ["Todos", function(c){ return !c.baja; }], c90: ["Compraron hace poco", function(c){ return !c.baja && enGrupoMin(c, "c90"); }], c180: ["Hace más de 6 meses", function(c){ return !c.baja && enGrupoMin(c, "c180"); }], si: ["Reciben mails", recibeMin], sin: ["Falta permiso", function(c){ return !c.acepta && !c.baja; }], baja: ["Bloqueados", function(c){ return !!c.baja; }] };
    var sg = h("div", "q-fil"); Object.keys(F).forEach(function(k){ var b = btn(FILMIN === k ? "q-on" : "", F[k][0], function(){ FILMIN = k; VERMAS = 40; pintar(); }); b.append(h("i", null, String(T.filter(F[k][1]).length))); sg.append(b); });
    var lista = h("div", "q-box"); box.append(inp, sg, lista);
    function una(c){
      var r = h("div", "q-pe"), a = h("div"), p = h("div"), u = h("div"), on = recibeMin(c), x = c.cs[0], ab = !!ABRE[c.id];
      a.append(h("b", null, c.nombre || "Sin nombre"), c.email);
      var P = x ? x.p : []; p.textContent = x ? (P.slice(0, 2).join(", ") || "Sin productos cargados") + (P.length > 2 ? " y " + (P.length - 2) + " más" : "") : "Todavía no compró";
      u.append(h("div", null, x ? fc(x.f) + " · " + pesos(x.t) : c.origen || ""), h("span", on ? "q-si" : c.baja ? "q-nom" : "q-nop", on ? "Recibe mails" : c.baja ? "No mandar · " + (c.motivo === "rebote" ? "ese mail rebota" : c.motivo === "queja" ? "lo marcó como spam" : /perfit/i.test(c.motivo || "") ? "baja en Perfit" : "se dio de baja") : "Falta su permiso"));
      var b = btn("q-sec", ab ? "Cerrar" : "Ver", function(){ ABRE[c.id] = !ab; r.replaceWith(una(c)); }); b.setAttribute("aria-expanded", ab); r.append(a, p, u, b);
      if (ab){
        var d = h("div", "q-pd");
        if (!c.cs.length) d.append(h("div", "q-pl", "Sin compras cargadas desde 2026."));
        c.cs.forEach(function(y){ var l = h("div", "q-pl"); l.append(h("span", null, y.p.join(", ") || "Sin productos cargados"), h("span", null, fc(y.f) + " · " + pesos(y.t))); d.append(l); });
        if (c.cs.length > 1){ var tt = h("div", "q-pl"); tt.append(h("span", null, "Total · " + c.cs.length + " compras"), h("span", null, pesos(c.tot))); d.append(tt); }
        var ac = h("div", "q-pa"); ac.append(h("span", null, on ? "Aceptó recibir mails" + (c.fuente ? ": " + c.fuente : "") + "." : c.baja ? "No se le manda nada." : "En la tienda marcó que no quiere novedades, o todavía no sabemos."), btn("q-sec", on ? "No quiere más mails" : c.baja ? "Vuelve a recibir" : "Me dijo que sí", function(){ tocarMin(c); })); d.append(ac); r.append(d);
      }
      return r;
    }
    function lleno(){
      lista.innerHTML = ""; var q = N(BUS);
      var L = T.filter(function(c){ return (F[FILMIN][1](c) || (q && FILMIN === "todos")) && (!q || N(c.nombre + " " + c.email + " " + c.cs.map(function(y){ return y.p.join(" "); }).join(" ")).indexOf(q) >= 0); }).sort(function(a, c){ return c.ult - a.ult || a.email.localeCompare(c.email); });
      if (!L.length) lista.append(h("p", "q-note", !T.length && !S().bzData ? "Cargando personas…" : "No hay nadie con ese filtro."));
      L.slice(0, VERMAS).forEach(function(c){ lista.append(una(c)); });
      if (L.length > VERMAS){ var p = h("p", "q-note"); p.style.padding = "0 16px"; p.append(btn("q-sec", "Ver más (quedan " + (L.length - VERMAS) + ")", function(){ VERMAS += 80; lleno(); })); lista.append(p); }
    }
    inp.oninput = function(){ BUS = inp.value; VERMAS = 40; lleno(); };
    lleno();
    var pie = h("p", "q-note", "Solo les llega a quienes dicen “Recibe mails”. Quien compra o se anota en la tienda se suma solo; a los bloqueados no les llega nada. "); pie.append(btn("q-sec", "Cargar lista de Tienda Nube o Perfit", importarMin)); box.append(pie);
  }

  /* cargar la lista que se baja de Tienda Nube o Perfit (.csv) */
  /* solo en la vista previa: los links abren aparte (la tienda no se deja abrir dentro del tablero) */
  function _nvBlank(t){ var b = '<base target="_blank">'; return /<head[^>]*>/i.test(t) ? t.replace(/<head[^>]*>/i, function(x){ return x + b; }) : b + t; }
  function leerCSV(t){
    t = t.replace(/^\uFEFF/, ""); var l1 = t.split(/\r?\n/)[0] || "", sep = [";", ",", "\t"].sort(function(a, b){ return l1.split(b).length - l1.split(a).length; })[0];
    var F = [], f = [], c = "", q = false;
    for (var i = 0; i < t.length; i++){
      var x = t[i];
      if (q){ if (x === '"'){ if (t[i + 1] === '"'){ c += '"'; i++; } else q = false; } else c += x; }
      else if (x === '"' && !c) q = true;
      else if (x === sep){ f.push(c); c = ""; }
      else if (x === "\n" || x === "\r"){ if (x === "\r" && t[i + 1] === "\n") i++; f.push(c); c = ""; if (f.some(function(y){ return y.trim(); })) F.push(f); f = []; }
      else c += x;
    }
    f.push(c); if (f.some(function(y){ return y.trim(); })) F.push(f);
    return F;
  }
  function siNo(v){ v = N(v); if (!v) return ""; if (/^(no\b|false|0$|des|unsub|inactiv|baja|rebot|bounc|queja|spam|complain|cancel)/.test(v)) return "no"; if (/^(si\b|yes|true|1$|x$|acept|activ|suscri|subscri)/.test(v)) return "si"; return "?"; }
  function armarLista(F){
    var H = (F[0] || []).map(N), D = F.slice(1), col = function(re){ for (var i = 0; i < H.length; i++) if (re.test(H[i])) return i; return -1; };
    var iM = -1; H.forEach(function(x, i){ if (iM < 0 && /mail|correo/.test(x) && D.some(function(f){ return REMAIL.test(String(f[i] || "").trim()); })) iM = i; });
    if (iM < 0) return null;
    var iN = col(/^(nombre|name|first)/), iA = col(/^(apellido|last)/), iP = -1, tipo = "";
    H.forEach(function(x, i){
      if (iP >= 0 || i === iM || !/acept|marketing|newsletter|opt.?in|suscri|subscri|estado|status/.test(x)) return;
      var V = D.map(function(f){ return siNo(f[i]); }).filter(Boolean); /* "Estado" también puede ser la provincia: se usa solo si dice sí / no */
      if (V.length && V.filter(function(v){ return v !== "?"; }).length / V.length > .8){ iP = i; tipo = /acept|marketing|opt/.test(x) ? "permiso" : "estado"; }
    });
    var O = {}, malos = 0, rep = 0;
    D.forEach(function(f){
      var e = String(f[iM] || "").trim().toLowerCase(); if (!REMAIL.test(e)){ malos++; return; }
      var v = iP >= 0 ? siNo(f[iP]) : "", n = [iN >= 0 ? f[iN] : "", iA >= 0 ? f[iA] : ""].join(" ").replace(/\s+/g, " ").trim();
      var x = { email: e, nombre: n, acepta: v === "si", baja: v === "no" && tipo === "estado" };
      if (O[e]){ rep++; O[e].baja = O[e].baja || x.baja; O[e].acepta = O[e].acepta && x.acepta; O[e].nombre = O[e].nombre || n; } else O[e] = x;
    });
    return { L: Object.keys(O).map(function(k){ return O[k]; }), malos: malos, rep: rep, col: iP >= 0 ? String(F[0][iP]).trim() : "" };
  }
  function importarMin(){
    var P = popup("Cargar una lista de contactos"), b = h("div", "q-preg"), ori = h("select"), fi = h("input"), res = h("div"), A = null;
    P.i.style.width = "min(520px,100%)";
    b.append(h("p", null, "Bajá el archivo de clientes de Tienda Nube o el de contactos de Perfit (.csv) y elegilo acá. No se borra ni se pisa ningún contacto, y quien está de baja sigue de baja."));
    ["Tienda Nube", "Perfit (suscriptos)", "Otra lista"].forEach(function(x){ var o = h("option", null, x); o.value = x; ori.append(o); });
    fi.type = "file"; fi.accept = ".csv,.txt,text/csv"; var l1 = h("label", null, "¿De dónde es?"), l2 = h("label", null, "Archivo"); l1.append(ori); l2.append(fi); b.append(l1, l2, res); P.i.append(b);
    function mostrar(){
      res.innerHTML = ""; if (!A) return;
      var si = A.L.filter(function(x){ return x.acepta; }).length, no = A.L.filter(function(x){ return x.baja; }).length, ck = null;
      res.append(h("p", null, A.L.length + " contacto" + (A.L.length === 1 ? "" : "s") + " con mail" + (A.rep ? " · repetidos: " + A.rep : "") + (A.malos ? " · sin mail válido (no se cargan): " + A.malos : "")));
      if (A.col) res.append(h("p", null, "Según la columna “" + A.col + "”: " + si + " aceptaron, " + no + " de baja y " + (A.L.length - si - no) + " sin confirmar."));
      else { var l = h("label", "q-tilde"); ck = h("input"); ck.type = "checkbox"; l.append(ck, h("span", null, "El archivo no dice quién aceptó. Tildá solo si TODAS estas personas pidieron recibir mails. Si no, quedan sin confirmar.")); res.append(l); }
      var a = h("div", "q-prb"), go = btn("q-pri", "Cargar " + A.L.length + " contacto" + (A.L.length === 1 ? "" : "s"), function(){
        go.disabled = true; go.textContent = "Cargando…";
        if (ck && ck.checked) A.L.forEach(function(x){ x.acepta = true; });
        subirLista(A.L, ori.value).then(function(r){ P.p.remove(); toast("Listo. Nuevos: " + r.nuevos + (r.act ? " · actualizados: " + r.act : "")); pintar(); }, function(){ go.disabled = false; go.textContent = "Probar de nuevo"; toast("Se cortó la carga. Probá de nuevo: no se duplica nada."); });
      }); a.append(go); res.append(a);
    }
    fi.onchange = function(){
      var f = fi.files[0]; A = null; res.innerHTML = ""; if (!f) return;
      f.arrayBuffer().then(function(z){
        var t; try { t = new TextDecoder("utf-8", { fatal: true }).decode(z); } catch(e){ t = new TextDecoder("windows-1252").decode(z); }
        A = /^PK/.test(t) ? null : armarLista(leerCSV(t));
        if (!A || !A.L.length){ A = null; res.append(h("p", null, "No encontré mails en ese archivo. Tiene que ser un .csv con una columna de mail.")); } else mostrar();
      });
    };
  }
  function subirLista(L, origen){
    var ya = new Date().toISOString(), hay = {}, R = { nuevos: 0, act: 0 };
    function tandas(A, n, f){ var i = 0; function s(){ if (i >= A.length) return Promise.resolve(); var p = A.slice(i, i + n); i += n; return f(p).then(function(r){ if (r.error) throw r.error; return (r.data || []).length; }).then(function(k){ f.n = (f.n || 0) + k; return s(); }); } return s(); }
    return cargarCont().then(function(){
      CONT.forEach(function(c){ hay[c.email] = c; });
      var nue = L.filter(function(x){ return !hay[x.email]; }).map(function(x){ return { email: x.email, nombre: x.nombre, origen: origen, acepta_en: x.acepta && !x.baja ? ya : null, acepta_fuente: x.acepta && !x.baja ? "Lista de " + origen : "", baja_en: x.baja ? ya : null, baja_motivo: x.baja ? "de baja en " + origen : "", por: SOY }; });
      var fn = function(p){ return SB().from("mail_contactos").upsert(p, { onConflict: "email", ignoreDuplicates: true }).select("email"); };
      var fa = function(p){ return SB().from("mail_contactos").update({ acepta_en: ya, acepta_fuente: "Lista de " + origen, cambiado: ya, por: SOY }).in("email", p).is("acepta_en", null).is("baja_en", null).select("email"); };
      var fb = function(p){ return SB().from("mail_contactos").update({ baja_en: ya, baja_motivo: "de baja en " + origen, cambiado: ya, por: SOY }).in("email", p).is("baja_en", null).select("email"); };
      var de = function(k){ return L.filter(function(x){ return hay[x.email] && (k === "b" ? x.baja : x.acepta && !x.baja); }).map(function(x){ return x.email; }); };
      return tandas(nue, 500, fn).then(function(){ return tandas(de("b"), 100, fb); }).then(function(){ return tandas(de("a"), 100, fa); }).then(function(){ R.nuevos = fn.n || 0; R.act = (fa.n || 0) + (fb.n || 0); return cargarCont(); }).then(function(){ return R; });
    });
  }

  /* recordatorio: deja una tarea el día elegido. El mail NO sale solo */
  function avisarMin(row){
    var d = row.datos, id = "tmail_" + row.id, may = canalDe(d) !== "min", viva = !!d.fecha && !d.archivado && !esBase(row) && !(may ? histDe(row).some(function(x){ return !x.prueba && x.f >= d.fecha; }) : enviadosMin(row)) && !progVivo(row);
    if (!viva && !d.avisada) return Promise.resolve();
    var L = S().tareas || [], t = L.filter(function(x){ return x.id === id; })[0], ya = String(Date.now()), yo = S().soy || "";
    var c = { id: id, titulo: "Mandar el mail: " + (d.nombre || "campaña"), fecha: d.fecha || (t && t.fecha) || "", estado: viva ? "pendiente" : "hecha", cambiado: ya, por: yo };
    if (!t && !d.avisada) Object.assign(c, { resp: "", prio: "media", rep: "", nota: "Mails → " + (may ? "Mayoristas" : "Minoristas") + ". No sale solo: se manda con el botón Enviar.", pasos: "[]", coms: "[]", hdia: "", creado: ya });
    if (!(window.__nvLocal && window.__nvLocal.guardar)) return Promise.resolve();
    return window.__nvLocal.guardar(["tareas", c]).then(function(){ if (t) Object.assign(t, c); else if (S().tareas && !d.avisada) S().tareas.push(c); d.avisada = viva ? d.fecha : ""; return guardar(row); }).catch(function(){ toast("No se pudo guardar el recordatorio"); });
  }
  function enviadosMin(row){ return histDe(row).reduce(function(a, x){ return a + (x.prueba ? 0 : +x.n || 0); }, 0); }

  function enviarMin(row, env, cerrar){
    var d = row.datos;
    if (MANDANDO) return;
    if (progVivo(row)) return toast("Está programada: primero cancelá el envío");
    if (!puedeEnviar()) return toast(textoEstado());
    if (!String(d.asunto || "").trim()) return toast("Falta el asunto");
    if (!bloquesDe(d).some(function(b){ return b.t === "pie"; })) return toast("Falta el pie con el link de baja: sumalo antes de mandar");
    MANDANDO = true; env.disabled = true;
    var L = [], ok = 0, ya = 0, err = 0, corte = "", rot = env.textContent;
    function suelta(){ MANDANDO = false; env.disabled = false; env.textContent = rot; cerrar.disabled = false; window.removeEventListener("beforeunload", avisoCerrar); }
    function avisoCerrar(e){ e.preventDefault(); e.returnValue = ""; }
    var PH; preciosDeHoy(d).then(function(x){ PH = x; return Promise.all([servicio({ accion: "estado" }), guardar(row), paginas(function(){ return SB().from("mail_envios").select("email,estado").eq("campana", row.id).neq("estado", "error").order("id"); })]); }).then(function(r){
      ESTMAIL = r[0]; if (!puedeEnviar()) throw new Error(textoEstado());
      return cargarCont().then(function(){
        var H = {}; r[2].forEach(function(x){ H[x.email] = 1; }); var T = destMin(d); L = T.filter(function(c){ return !H[c.email]; }).sort(function(a, b){ return b.ult - a.ult || a.email.localeCompare(b.email); }); var rep = T.length - L.length;
        if (!L.length) throw new Error(rep ? "Ya la recibieron todos. Para volver a mandar, duplicá la campaña." : "Ese grupo no tiene a nadie que haya aceptado recibir mails");
        var cupo = ESTMAIL.modo === "listo" ? Math.max(0, Math.floor((ESTMAIL.porDia || 0) - (ESTMAIL.hoy || 0))) : Infinity, n = L.length;
        return preguntar("¿Mandamos este mail?", ["Asunto: " + conFecha(row, function(){ return reemplazar(d.asunto, L[0]); }), (n > 50 ? "Faltan " : "Le llega a ") + n + " persona" + (n > 1 ? "s" : "") + " · " + (GRMIN[d.para] || "Todos") + ".", n > 50 ? "Podés mandar de a tandas: arranca por quienes compraron hace menos. Después apretás Enviar de nuevo y sigue con las que faltan, sin repetir." : "", sinStock(PH), rep ? rep + " ya la recibieron: no se les repite." : "", cupo < n ? "Hoy Amazon te deja mandar " + cupo + ". El resto lo seguís mañana con el mismo botón." : "", ESTMAIL.modo === "prueba" ? "Tablero de prueba: no sale ningún mail de verdad." : "Sale desde hola@nervodesign.com. Una vez que salió no se puede deshacer."],
          (n > 50 ? [["Mandar a 50", 50, "q-pri"]].concat(n > 300 ? [["Mandar a 300", 300]] : [], [["Mandar a las " + n, n]]) : [["Sí, mandar a " + n + " persona" + (n > 1 ? "s" : ""), n, "q-pri"]]).concat([["Todavía no", null]]));
      });
    }).then(function(si){
      if (!si) return suelta();
      var faltan = Math.max(0, L.length - si); L = L.slice(0, si);
      cerrar.disabled = true; window.addEventListener("beforeunload", avisoCerrar);
      var dd = Object.assign({}, d, { bajaLink: "{{BAJA}}" }), i = 0;
      function lote(){
        if (i >= L.length || corte) return Promise.resolve();
        var p = L.slice(i, i + 10); i += p.length; env.textContent = "Mandando… " + i + " de " + L.length;
        return servicio({ accion: "enviar", campana: row.id, para: conFecha(row, function(){ return p.map(function(c){ return { email: c.email, asunto: reemplazar(d.asunto, c), html: mailHTML(dd, c), texto: mailTexto(dd, c) }; }); }) })
          .then(function(r){ if (r.error) throw new Error(r.error); ok += (r.ok || []).length; ya += (r.ya || []).length; err += (r.err || []).length; if (r.frenar) corte = "Amazon frenó el envío por hoy."; return lote(); }, function(){ corte = "Se cortó la conexión."; });
      }
      return lote().then(function(){
        if (ok) d.historial.unshift({ f: hoy(), n: ok, por: SOY, para: d.para || "todos", err: err || undefined, sim: ESTMAIL.modo === "prueba" || undefined });
        return guardar(row).then(function(){ return ok ? avisarMin(row) : null; }, function(){}).then(function(){
          suelta();
          preguntar(corte ? "El envío quedó por la mitad" : "Listo", [(ESTMAIL.modo === "prueba" ? "Simulacro: " : "") + "se mandó a " + ok + " persona" + (ok === 1 ? "" : "s") + ".", ya ? ya + " ya la tenían: no se repitió." : "", err ? err + " no salieron. En Enviados está el motivo." : "", !corte && faltan ? "Quedan " + faltan + " personas. Cuando quieras seguir, apretá Enviar de nuevo: no se repite a nadie." : "", corte ? corte + " Apretá Enviar de nuevo y sigue con las que faltan, sin repetir." : ""], [["Entendido", 1, "q-pri"]]);
        });
      });
    }).catch(function(e){ suelta(); toast(e && e.message && !/fetch|Edge|network/i.test(e.message) ? e.message : "No se pudo mandar. Fijate la conexión y probá de nuevo."); });
  }
  /* ---------- programar: sale solo el día y a la hora elegidos ---------- */
  var PROG = null, PROGM = null, ROBOT = false, EN_PRUEBA = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), ZONA = "America/Argentina/Cordoba";
  /* los de mayoristas van aparte: salen por Gmail */
  function cargarProgMay(){
    return Promise.all([SB().from("mail_programados_may").select("id,campana,cuando,grupo,n,estado,enviados,errores,error,detalle,por,creado").order("creado", { ascending: false }).limit(100), EN_PRUEBA ? { data: true } : SB().rpc("mail_may_robot")]).then(function(r){ PROGM = r[0].error ? null : r[0].data || []; ROBOT = r[1].data === true; }, function(){ PROGM = null; });
  }
  function cargarProg(){ return Promise.all([cargarProgMin(), cargarProgMay()]); }
  function hayProg(row){ return canalDe(row.datos) === "min" ? !!PROG : !!PROGM; }
  function tablaProg(row){ return canalDe(row.datos) === "min" ? "mail_programados" : "mail_programados_may"; }
  function pasada(x){ return x.estado === "programado" && Date.parse(x.cuando) < Date.now() - 6.2 * 36e5; } /* se pasó la hora y no salió */
  function cargarProgMin(){
    return SB().from("mail_programados").select("id,campana,cuando,grupo,n,estado,enviados,errores,error,por,creado").order("creado", { ascending: false }).limit(300).then(function(r){ PROG = r.error ? null : r.data || []; }, function(){ PROG = null; });
  }
  function progDe(row){ return (canalDe(row.datos) === "min" ? PROG || [] : PROGM || []).filter(function(x){ return x.campana === row.id; }); }
  function progVivo(row){ return progDe(row).filter(function(x){ return (x.estado === "programado" && !pasada(x)) || x.estado === "mandando"; })[0]; }
  function progFallo(row){ var x = progDe(row)[0]; return x && (x.estado === "vencido" || x.estado === "error" || pasada(x)) && !((row.datos.historial || []).some(function(y){ return !y.prueba && y.f >= diaCba(x.cuando); })) ? x : null; }
  function diaCba(t){ return new Date(Date.parse(t) - 3 * 36e5).toISOString().slice(0, 10); }
  function horaCba(t){ return new Date(Date.parse(t) - 3 * 36e5).toISOString().slice(11, 16); }
  function cuandoTxt(t, corto){ return corto ? diaCba(t).split("-").reverse().slice(0, 2).join("/") + " · " + horaCba(t) : new Date(t).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long", timeZone: ZONA }).replace(",", "") + " a las " + horaCba(t); }
  function histDe(row){
    var H = row.datos.historial || [], P = progDe(row).filter(function(x){ return +x.enviados > 0; });
    return P.length ? H.concat(P.map(function(x){ return { f: diaCba(x.cuando), n: x.enviados, por: x.por, para: x.grupo, err: x.errores || undefined, sim: (canalDe(row.datos) === "min" ? ESTMAIL && ESTMAIL.modo === "prueba" : EN_PRUEBA) || undefined, prog: 1 }; })).sort(function(a, b){ return a.f < b.f ? 1 : a.f > b.f ? -1 : 0; }) : H;
  }
  function precioVivo(){ return false; }
  function plantillaProg(d, cuando){
    var x = clon(d); x.bajaLink = "{{BAJA}}"; if (canalDe(d) === "min"){ (x.bloques || []).forEach(function(b){ if (b.t === "productos") (b.items || []).forEach(sacaPrecio); }); }
    function una(n){ var c = { nombre: "", cont: n }, z = function(t){ return t.split("Zznombrezz").join("ZZNOMBREZZ"); }; return { asunto: z(reemplazar(x.asunto, c).replace(/^([¡¿]?)([a-záéíóúñ])/, function(_, a, l){ return a + l.toUpperCase(); })), html: z(mailHTML(x, c)), texto: z(mailTexto(x, c)) }; }
    return enFecha(cuando, function(){ return { con: una("Zznombrezz"), sin: una("") }; });
  }
  /* lo que se ve en pantalla lleva el mes del día en que sale */
  function conFecha(row, f){
    var d = row.datos, p = progVivo(row), t = p ? p.cuando : d.fecha && d.fecha > hoy() ? d.fecha + "T15:00:00Z" : "", k = !t && !d.auto && carpetaDe(row); if (/^\d/.test(k || "") && k > claveMes()) t = k + "-01T15:00:00Z"; /* sin día elegido, el mes de su carpeta */
    if (!t && esBase(row) && +hoy().slice(8) >= 20){ var hb = hoy(), am = +hb.slice(0, 4), mm = +hb.slice(5, 7) + 1; if (mm > 12){ mm = 1; am++; } t = am + "-" + ("0" + mm).slice(-2) + "-01T15:00:00Z"; } /* una base a fin de mes se prueba con el mes que viene */
    return !t || mesEnFoto(d) ? f() : enFecha(t, f);
  }
  function mesEnFoto(d){ return visibles(d.bloques || []).some(function(b){ return b.t === "banner" && /\{(mes|año)\}/i.test([b.tt, b.ds, b.bt].join(" ")); }); }
  function enFecha(t, f){ FECHAFIJA = new Date(diaCba(t) + "T12:00:00"); try { return f(); } finally { FECHAFIJA = null; } }
  /* qué falta para poder programar; "" = todo bien */
  function faltaProg(d, t){
    if (canalDe(d) === "min" ? !puedeEnviar() : !ROBOT) return canalDe(d) === "min" ? textoEstado() : "El envío programado por Gmail no está conectado. Podés mandarla vos con Enviar ahora";
    if (!t) return "Elegí el día y la hora";
    if (t < Date.now() + 2 * 6e4) return "Esa hora ya pasó: elegí una más adelante";
    if (t > Date.now() + 60 * 864e5) return "Se puede programar hasta 60 días antes";
    var f = faltaAuto(d); if (f) return f;
    var iso = new Date(t).toISOString();
    if (diaCba(iso).slice(0, 7) !== diaCba(new Date().toISOString()).slice(0, 7) && mesEnFoto(d)) return "La foto tiene escrito el mes de hoy: poné a mano el mes en que sale";
    return "";
  }
  function programarMay(row, t, viejo){ /* igual que minoristas, pero sale por Gmail */
    var d = row.datos, iso = t ? new Date(t).toISOString() : "", L = [], f;
    return cargarProgMay().then(function(){
      if ((f = faltaProg(d, t))) throw new Error(f);
      return (d.estilo || {}).logo ? null : logoPNG().then(function(u){ (d.estilo = d.estilo || clon(EST0)).logo = u; }, function(){});
    }).then(function(){ return guardar(row); }).then(function(){
      var x = progFallo(row), ya = x && x.detalle || {}, T = destinatarios(d).filter(conMail), n, rep; /* si quedó por la mitad, sigue con las que faltan */
      L = T.filter(function(c){ return ya[c.id] !== "ok" && ya[c.id] !== "tomado"; }); n = L.length; rep = T.length - n;
      if (!n) throw new Error(rep ? "Ya la recibieron todos. Para volver a mandar, duplicá la campaña." : "Esta campaña no tiene a quién mandarle");
      return preguntar(viejo ? "¿Usamos los cambios?" : "¿La programamos?", ["Sale sola el " + cuandoTxt(iso) + ".", "Asunto: " + enFecha(iso, function(){ return reemplazar(d.asunto, L[0]); }), "Le llega a " + n + " cliente" + (n > 1 ? "s" : "") + " · " + (GR[d.para] || "Todos") + ". Si alguno se da de baja antes, no le llega.", rep ? rep + " ya la recibieron: no se les repite." : "", n > 80 ? "Gmail deja mandar una cantidad limitada por día: si llega al límite, corta y te avisa acá." : "", EN_PRUEBA ? "Tablero de prueba: no sale ningún mail de verdad." : "Sale desde nervodesignmayorista@gmail.com, aunque el tablero esté cerrado. Puede tardar unos minutos. Podés cancelarla hasta que salga."],
        [[viejo ? "Sí, usar los cambios" : "Sí, programar", 1, "q-pri"], ["Todavía no", null]]);
    }).then(function(si){
      if (!si) return false;
      if (t < Date.now() + 6e4) throw new Error("Esa hora ya pasó: elegí una más adelante");
      var v = { campana: row.id, cuando: iso, grupo: d.para || "todos", listo: plantillaProg(d, iso), para: L.map(function(c){ return [c.id, primerNombre(c)]; }) };
      var vieja = viejo || progDe(row).filter(pasada)[0];
      return (vieja ? sacarProg(row, vieja) : Promise.resolve(true)).then(function(bien){
        if (!bien) throw new Error("Ya empezó a salir: no se puede cambiar");
        return SB().from("mail_programados_may").insert(v);
      }).then(function(r){
        return cargarProgMay().then(function(){
          if (r.error) throw new Error(r.error.code === "23505" ? "Ya estaba programada" : viejo ? "Quedó sin programar: probá de nuevo" : "No se pudo programar. Probá de nuevo.");
          toast(viejo ? "Listo: sale con los cambios" : "Programada para el " + cuandoTxt(iso)); return avisarMin(row);
        });
      }).then(function(){ return true; });
    }).catch(function(e){ toast(e && e.message && !/fetch|network/i.test(e.message) ? e.message : "No se pudo programar. Fijate la conexión y probá de nuevo."); return cargarProgMay().then(function(){ return true; }); });
  }
  var NOBASE = "Es una base: no se manda ni se programa. Duplicala para el mes que quieras.";
  function programar(row, t, viejo){ if (esBase(row)){ toast(NOBASE); return Promise.resolve(false); } if (canalDe(row.datos) !== "min") return programarMay(row, t, viejo); /* viejo: reemplaza a la que ya estaba programada */
    var d = row.datos, f = faltaProg(d, t), iso = t ? new Date(t).toISOString() : "", L = [];
    if (f){ toast(f); return Promise.resolve(false); }
    var PH; return preciosDeHoy(d).then(function(x){ PH = x; return (d.estilo || {}).logo ? null : logoPNG().then(function(u){ (d.estilo = d.estilo || clon(EST0)).logo = u; }, function(){}); }).then(function(){ return Promise.all([servicio({ accion: "estado" }), guardar(row), paginas(function(){ return SB().from("mail_envios").select("email,estado").eq("campana", row.id).neq("estado", "error").order("id"); }), cargarCont()]); }).then(function(r){
      ESTMAIL = r[0]; if (!puedeEnviar()) throw new Error(textoEstado());
      var H = {}; r[2].forEach(function(x){ H[x.email] = 1; }); var T = destMin(d), n, rep; L = T.filter(function(c){ return !H[c.email]; }); n = L.length; rep = T.length - n;
      if (!n) throw new Error(rep ? "Ya la recibieron todos. Para volver a mandar, duplicá la campaña." : "Ese grupo no tiene a nadie que haya aceptado recibir mails");
      return preguntar(viejo ? "¿Usamos los cambios?" : "¿La programamos?", ["Sale sola el " + cuandoTxt(iso) + ".", "Asunto: " + enFecha(iso, function(){ return reemplazar(d.asunto, L[0]); }), "Le llega a " + n + " persona" + (n > 1 ? "s" : "") + " · " + (GRMIN[d.para] || "Todos") + ". Si alguna se da de baja antes, no le llega.", precioVivo(d) ? "Los precios salen con los que haya en la tienda en ese momento." : "", sinStock(PH), rep ? rep + " ya la recibieron: no se les repite." : "", ESTMAIL.modo === "prueba" ? "Tablero de prueba: no sale ningún mail de verdad." : "Sale desde hola@nervodesign.com, aunque el tablero esté cerrado. Podés cancelarla hasta que salga."],
        [[viejo ? "Sí, usar los cambios" : "Sí, programar", 1, "q-pri"], ["Todavía no", null]]);
    }).then(function(si){
      if (!si) return false;
      if (t < Date.now() + 6e4) throw new Error("Esa hora ya pasó: elegí una más adelante");
      var v = { campana: row.id, cuando: iso, grupo: d.para || "todos", listo: plantillaProg(d, iso), para: L.map(function(c){ return [c.email, primerNombre(c)]; }) };
      return (viejo ? sacarProg(row, viejo) : Promise.resolve(true)).then(function(bien){
        if (!bien) throw new Error("Ya empezó a salir: no se puede cambiar");
        return SB().from("mail_programados").insert(v);
      }).then(function(r){
        return cargarProg().then(function(){
          if (r.error) throw new Error(r.error.code === "23505" ? "Ya estaba programada" : viejo ? "Quedó sin programar: probá de nuevo" : "No se pudo programar. Probá de nuevo.");
          toast(viejo ? "Listo: sale con los cambios" : "Programada para el " + cuandoTxt(iso)); return avisarMin(row);
        });
      }).then(function(){ return true; });
    }).catch(function(e){ toast(e && e.message && !/fetch|Edge|network/i.test(e.message) ? e.message : "No se pudo programar. Fijate la conexión y probá de nuevo."); return cargarProg().then(function(){ return true; }); });
  }
  function sacarProg(row, p, tambien){ return SB().from(tablaProg(row)).update({ estado: "cancelado" }).eq("id", p.id).in("estado", tambien ? ["programado", "mandando"] : ["programado"]).select("id").then(function(r){ if (r.error) throw r.error; return !!(r.data || []).length; }); }
  function cancelarProg(row){
    var p = progVivo(row); if (!p) return Promise.resolve(true);
    var ya = p.estado === "mandando";
    return preguntar(ya ? "¿Frenamos el envío?" : "¿Cancelamos el envío?", [ya ? "Ya está saliendo: a quienes les llegó no se puede deshacer. Al resto no le llega." : "No le llega a nadie. La campaña queda guardada para mandarla cuando quieras."], [[ya ? "Sí, frenar" : "Sí, cancelar", 1, "q-pri"], [ya ? "Que siga" : "Dejarla programada", null]]).then(function(si){
      if (!si) return false;
      return sacarProg(row, p, true).then(function(bien){ toast(bien ? (ya ? "Frenada: no sale a nadie más" : "Cancelada: no sale") : "Ya había terminado de salir"); return cargarProg(); }).then(function(){ return avisarMin(row); }).then(function(){ return true; });
    }).catch(function(){ toast("No se pudo cancelar. Probá de nuevo ahora."); return cargarProg().then(function(){ return true; }); });
  }
  /* el cuadro de día y hora dentro de la campaña */
  function cuadroCuando(row, cambio, ver, dup){
    var d = row.datos, box = h("div");
    function pinta(){
      box.innerHTML = ""; var p = progVivo(row), x = progFallo(row); if (ver) ver();
      if (p){
        var c = h("div", "q-prog"), a = h("div", "q-prog-b");
        c.append(h("b", null, p.estado === "mandando" ? "Está saliendo ahora" : "Sale sola el " + cuandoTxt(p.cuando)), h("p", null, "A " + p.n + (canalDe(d) === "min" ? " persona" : " cliente") + (p.n === 1 ? "" : "s") + ", con el diseño que tenía cuando la programaste."));
        if (p.estado === "programado"){ var u = btn("q-sec", "Usar los cambios", function(){ u.disabled = true; programar(row, Date.parse(p.cuando), p).then(function(){ pinta(); }); }); u.title = "Si cambiaste algo después de programarla"; a.append(u); }
        a.append(btn("q-sec", p.estado === "mandando" ? "Frenar" : "Cancelar envío", function(){ cancelarProg(row).then(function(si){ if (si){ pinta(); } }); })); c.append(a); box.append(c); return;
      }
      if (esBase(row)){ box.append(h("p", "q-hint q-aire", "Es una base: no se manda ni se programa. Para mandarla, duplicala: la copia va a la carpeta del mes que elijas y ahí le ponés día y hora. El mes que aparece escrito cambia solo en cada copia."), btn("q-pri q-ancho", "Duplicar para un mes", function(){ if (dup) dup(); })); return; }
      if (x) box.append(h("p", "q-hint q-mal", (x.estado === "vencido" || pasada(x) ? "No salió el " + cuandoTxt(x.cuando) + "." : "El envío del " + cuandoTxt(x.cuando) + " no se completó" + (x.enviados ? ": les llegó a " + x.enviados + " de " + x.n : "") + ".") + (x.error ? " " + x.error + "." : "") + " Podés programarla de nuevo: no se repite a nadie."));
      var g = h("div", "q-two q-cu"), l1 = h("label", null, "Día"), f = h("input"), l2 = h("label", null, "Hora (Argentina)"), t = h("input");
      f.type = "date"; f.min = diaCba(new Date().toISOString()); f.value = d.fecha || ""; t.type = "time"; t.value = d.hora || "10:00"; l1.append(f); l2.append(t); g.append(l1, l2);
      f.onchange = function(){ d.fecha = f.value; cambio(); avisarMin(row).then(function(){ if (d.fecha && !progVivo(row)) toast("Te dejo el recordatorio en Tareas"); }); };
      t.onchange = function(){ d.hora = t.value; cambio(); };
      box.append(g);
      if (hayProg(row)){ var b = btn("q-pri q-ancho", "Programar", function(){ b.disabled = true; programar(row, f.value && t.value ? Date.parse(f.value + "T" + t.value + ":00-03:00") : 0).then(function(){ pinta(); }); }); box.append(b, h("p", "q-hint q-aire", "Con Programar sale sola, aunque el tablero esté cerrado. Si solo elegís el día, te queda como tarea y la mandás vos.")); }
      else box.append(h("p", "q-hint", "Ese día te aparece como tarea en Hoy. El mail no sale solo: lo mandás vos."));
    }
    pinta(); return { box: box, pinta: pinta };
  }
  /* con Mails abierto y algo por salir, se mira cada minuto cómo va */
  setInterval(function(){
    if (!MODO || document.hidden || !(PROG || []).concat(PROGM || []).some(function(x){ return x.estado === "mandando" || (x.estado === "programado" && !pasada(x) && Date.parse(x.cuando) <= Date.now()); })) return;
    var a = JSON.stringify([PROG, PROGM]); cargarProg().then(function(){ if (JSON.stringify([PROG, PROGM]) !== a && !document.querySelector(".nvme,.nvmp")) pintar(); });
  }, 60000);
  function resultadoMin(L){
    var M = {}, r = { ok: 0, mal: 0, baja: 0, comp: 0, tot: 0, quien: {} }; contactosMin().forEach(function(c){ M[c.email] = c; });
    L.forEach(function(x){
      if (x.estado !== "enviado" && x.estado !== "simulado"){ r.mal++; return; }
      r.ok++; var c = M[String(x.email).toLowerCase()]; if (!c) return;
      if (c.baja && Date.parse(c.baja) >= Date.parse(x.creado)) r.baja++;
      var d0 = Date.parse(diaCba(x.creado)), V = c.cs.filter(function(v){ return v.k >= d0 && v.k <= d0 + 15 * 864e5; });
      if (V.length){ r.comp++; r.quien[x.email] = 1; V.forEach(function(v){ r.tot += v.t; }); }
    });
    return r;
  }
  function detalleMin(id, nombre){
    var P = popup(nombre), b = h("div", "q-preg", "Cargando…"); P.i.append(b); b.style.overflow = "auto";
    paginas(function(){ return SB().from("mail_envios").select("email,estado,error,creado").eq("campana", id).order("id"); }).then(function(L){
      b.innerHTML = ""; if (!L.length) b.append(h("p", null, "Solo hubo pruebas."));
      var R = resultadoMin(L);
      if (L.length){
        var k = h("div", "q-res"); [[R.ok, R.ok === 1 ? "enviado" : "enviados"], [R.comp, R.comp === 1 ? "compró después" : "compraron después"], [R.tot ? pesos(R.tot) : "$ 0", "en esas compras"], [R.baja + R.mal, "bajas o rebotes"]].forEach(function(x){ var c = h("div"); c.append(h("b", null, String(x[0])), h("span", null, x[1])); k.append(c); });
        b.append(k, h("p", null, S().bzData ? "Compras hechas hasta 15 días después de recibirlo. No siempre son por el mail, pero sirve para comparar una campaña con otra." : "Las ventas todavía se están cargando: volvé a abrirlo en un ratito."));
        L = L.slice().sort(function(a, c){ return (R.quien[c.email] || 0) - (R.quien[a.email] || 0); });
      }
      L.forEach(function(x){ var r = h("div", "q-det"); r.append(h("span", null, x.email), h("small", null, (R.quien[x.email] ? "Compró después · " : "") + (x.estado === "enviado" ? "Enviado " + fc(x.creado) : x.estado === "simulado" ? "Simulacro " + fc(x.creado) : x.estado === "tomado" ? "No sabemos si llegó a salir" : "No salió: " + x.error))); b.append(r); });
    }, function(){ b.textContent = "No se pudo leer. Probá de nuevo."; });
  }

  /* ---------- plantillas para empezar ---------- */
  var PLANT = {
    novedades: { ic: "✨", nombre: "Novedades", desc: "Cargan la foto del banner nuevo y listo", d: { tipo: "novedades", para: "todos", dia: 10, asunto: "Sumamos novedades al catálogo 🤎", preheader: "Lo nuevo de este mes en Nervo", etiqueta: "Nuevos ingresos", titulo: "Sumamos novedades 🤎", texto: "Hola {nombre}! Les contamos lo nuevo que sumamos al catálogo este mes. Ya pueden verlo y sumarlo a su próximo pedido.", boton1: "Ver novedades", link1: WEB, boton2: "Escribinos por WhatsApp", link2: WA } },
    catalogo: { ic: "📒", nombre: "Catálogo del mes", desc: "Principio de mes, con productos destacados", d: { tipo: "catalogo", para: "todos", dia: 1, asunto: "Catálogo de {mes} · Nervo Design", preheader: "Ya está el catálogo actualizado", etiqueta: "Catálogo de {mes}", titulo: "Ya está el catálogo de {mes}", texto: "Hola {nombre}! Les dejamos el catálogo actualizado con todo lo que tenemos para este mes.", boton1: "Ver catálogo", link1: WEB, boton2: "Hacer un pedido por WhatsApp", link2: WA, recordar: "Reposición sin mínimo\nEl envío lo coordinan ustedes con su transporte\nRetiro en Córdoba: martes y jueves de 9:30 a 14 h" } },
    reposicion: { ic: "🔁", nombre: "Reposición", desc: "Para los que compraron hace un tiempo", d: { tipo: "reposicion", para: "act", dia: 25, asunto: "Cómo vienen con el stock, {nombre}?", preheader: "La reposición no tiene mínimo", etiqueta: "Reposición", titulo: "Hora de reponer?", texto: "Hola {nombre}! Si ya se les están terminando los productos, les recordamos que la reposición no tiene mínimo. Les armamos el pedido?", boton1: "Armar mi pedido", link1: WA, boton2: "Ver catálogo", link2: WEB } },
    reactivar: { ic: "🤎", nombre: "Reactivar", desc: "Para los que hace meses que no compran", d: { tipo: "reactivar", para: "dor", dia: "", asunto: "Hace rato que no nos vemos, {nombre} 🤎", preheader: "Les dejamos lo nuevo y una propuesta", etiqueta: "Los extrañamos", titulo: "Volvamos a trabajar juntos", texto: "Hola {nombre}! Hace un tiempo que no nos hacen un pedido y queríamos contarles todo lo nuevo que sumamos. Si quieren, les armamos una propuesta para volver a tener Nervo en su local.", boton1: "Ver lo nuevo", link1: WEB, boton2: "Hablemos por WhatsApp", link2: WA } },
    oferta: { ic: "🏷", nombre: "Oferta / fecha especial", desc: "Una promo o un cupón", d: { tipo: "oferta", para: "todos", dia: "", asunto: "Precios especiales para su local, {nombre}", preheader: "Solo por pocos días", etiqueta: "Precios especiales", titulo: "", texto: "Hola {nombre}! Elegimos algunas lámparas con precio especial para reponer o sumar al local. Son por pocos días.", boton1: "Ver catálogo", link1: WEB, boton2: "Hacer el pedido", link2: WA } },
    blanco: { ic: "📝", nombre: "En blanco", desc: "Arrancar de cero", d: { tipo: "otro", para: "todos", dia: "", asunto: "", preheader: "", etiqueta: "", titulo: "", texto: "Hola {nombre}!", boton1: "Ver catálogo", link1: WEB, boton2: "", link2: "" } }
  };
  var PLANTMIN = {
    novedades: { ic: "✨", nombre: "Novedades del mes", desc: "Lo nuevo de la tienda, con fotos", d: { tipo: "novedades", asunto: "Lo nuevo de {mes} en Nervo 🤎", preheader: "Piezas tejidas a mano para tu casa" } },
    oferta: { ic: "🏷", nombre: "Oferta / fecha especial", desc: "Una promo o un cupón", d: { tipo: "oferta", asunto: "{nombre}, hay precios especiales en Nervo", preheader: "Solo por pocos días" } },
    carrito: { ic: "🛒", nombre: "Carrito abandonado", desc: "Para quien dejó la compra sin terminar", d: { tipo: "carrito", auto: "carrito", asunto: "{nombre}, ¡estos productos te siguen esperando! 🛒", preheader: "¡No te los pierdas!" } },
    visita: { ic: "👀", nombre: "Miró y no compró", desc: "Le recuerda los productos que estuvo viendo", d: { tipo: "visita", auto: "visita", asunto: "{nombre}, elegir con calma también está bien 😉", preheader: "Creá tu propio refugio ✨" } },
    primera: { ic: "✨", nombre: "Primera compra", desc: "Gracias, cómo llega el pedido y su historia", d: { tipo: "primera", auto: "primera", asunto: "{nombre}, ¡gracias por confiar en nosotras! ✨", preheader: "¡Estamos felices de poder ser parte!" } },
    seguimiento: { ic: "📦", nombre: "Pedido en camino", desc: "El código para seguir el envío", d: { tipo: "seguimiento", auto: "seguimiento", asunto: "{nombre}, ¡tu pedido está en camino! 📦", preheader: "Acá tenés el código para seguirlo" } },
    opinion: { ic: "💬", nombre: "Pedido de opinión", desc: "Cómo le fue, cuando ya recibió la compra", d: { tipo: "opinion", auto: "opinion", asunto: "{nombre}, tu experiencia nos importa (de verdad) 🤎", preheader: "Nos ayuda a mejorar 💫" } },
    extranamos: { ic: "🌿", nombre: "Te extrañamos", desc: "Para quien hace meses que no compra", d: { tipo: "extranamos", auto: "inactivo", autoDias: 120, asunto: "Hace rato que no nos vemos, {nombre}", preheader: "Te mostramos lo nuevo de la tienda" } },
    blanco: { ic: "📝", nombre: "En blanco", desc: "Arrancar de cero", d: { tipo: "otro", asunto: "", preheader: "" } }
  };
  var TIPO = { novedades: "Novedades", catalogo: "Catálogo", reposicion: "Reposición", reactivar: "Reactivar", oferta: "Oferta", gracias: "Gracias", extranamos: "Te extrañamos", carrito: "Carrito", primera: "Primera compra", opinion: "Opinión", seguimiento: "Seguimiento", visita: "Miró y no compró", otro: "Otro" };
  /* cuándo sale cada automático (hoy están todos apagados) */
  var REGLAS = {
    carrito: ["Sale entre 3 y 6 horas después de que alguien deja la compra sin terminar.", "Si compra antes, no sale.", "Como mucho uno cada 2 días por persona."],
    visita: ["Sale 4 horas después de que alguien mira productos en la tienda y se va sin comprar.", "Solo a quien ya conocemos: entró desde un mail nuestro o dejó su mail en el pop-up.", "Si compró, si dejó un carrito o si ese día ya recibió otro mail nuestro, no sale.", "Entre las 9 y las 21 h, y como mucho uno por semana por persona."],
    primera: ["Sale 15 minutos después de que se paga la compra.", "Solo si es la primera compra de esa persona."],
    seguimiento: ["Sale media hora después de que la venta web queda ENVIADA en el tablero y tiene cargado el código de seguimiento.", "Uno solo por venta, entre las 8 y las 21 h.", "Si el nombre de la guía no coincide con el de la venta, no sale: a esa persona avisale por WhatsApp."],
    opinion: ["Sale cuando pasaron 15 días del pago y hace una semana o más que la venta está ENVIADA en el tablero.", "No le llega a quien marcaste “Reclamó” en Pedir reseñas, ni a quien ya le pediste o ya respondió.", "Entre las 10 y las 20 h, y como mucho uno cada 2 meses por persona."],
    compra: ["Sale después de una compra."], inactivo: ["Sale cuando pasan 4 meses sin comprar."]
  };
  function tipoDe(row){ var d = row.datos || {}; if (d.tipo) return d.tipo; var id = String(row.id); return /catalogo/.test(id) ? "catalogo" : /novedad/.test(id) ? "novedades" : /repos/.test(id) ? "reposicion" : "otro"; }

  /* ---------- el mail (HTML que se ve bien en Gmail, Outlook y celu) ---------- */
  var MESFIJO = "", FECHAFIJA = null;
  function reemplazar(s, c){ var hoyD = FECHAFIJA || new Date(); s = String(s || ""); if (!primerNombre(c)) s = s.replace(/^\{nombre\}\s*,\s*([¡¿]?)(\p{Ll})/u, function(_, a, l){ return a + l.toUpperCase(); }); return s.replace(/\{nombre\}/g, primerNombre(c) || "").replace(/\{mes\}/g, MESFIJO || MES[hoyD.getMonth()]).replace(/\s+([,!?.])/g, "$1").replace(/,([!?.])/g, "$1").replace(/^,\s*/, ""); }
  function banner(d){ if (d.banner) return d.banner; var B = (d.banners || []).filter(Boolean); if (!B.length) return ""; var f = new Date(); return B[(f.getFullYear() * 12 + f.getMonth()) % B.length]; }
  function mailHTML(d, c){ return mailBloques(d, c); }
  function mailHTMLviejo(d, c){
    var F = "font-family:'Outfit','Helvetica Neue',Helvetica,Arial,sans-serif;";
    var T = function(s){ return esc(reemplazar(s, c)); };
    var b = banner(d), o = [];
    o.push('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>' + T(d.asunto) + '</title>');
    o.push('<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">');
    o.push('<style>body{margin:0;padding:0;background:#F6F1EB}a{text-decoration:none}img{border:0;display:block}@media(max-width:620px){.w{width:100%!important}.px{padding-left:22px!important;padding-right:22px!important}.col{display:block!important;width:100%!important;padding:0 0 14px!important}.h1{font-size:26px!important}.bt{display:block!important}}</style></head>');
    o.push('<body style="margin:0;padding:0;background:#F6F1EB">');
    if (d.preheader) o.push('<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#F6F1EB">' + T(d.preheader) + '&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>');
    o.push('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F6F1EB"><tr><td align="center" style="padding:24px 12px">');
    o.push('<table role="presentation" class="w" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px">');
    // logo
    o.push('<tr><td align="center" style="padding:6px 0 20px"><a href="' + esc(WEB) + '"><img src="' + LOGO + '" width="120" alt="Nervo Design" style="width:120px;height:auto;margin:0 auto"></a></td></tr>');
    o.push('<tr><td style="background:#FFFFFF;border-radius:22px;overflow:hidden">');
    o.push('<table role="presentation" width="100%" cellpadding="0" cellspacing="0">');
    if (b) o.push('<tr><td><a href="' + esc(d.bannerLink || d.link1 || WEB) + '"><img src="' + esc(b) + '" width="600" alt="' + T(d.titulo || "Nervo Design") + '" style="width:100%;max-width:600px;height:auto;border-radius:22px 22px 0 0"></a></td></tr>');
    o.push('<tr><td class="px" style="padding:34px 44px 8px;' + F + '">');
    if (d.etiqueta) o.push('<p style="margin:0 0 10px;' + F + 'font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#9C7B62;font-weight:500">' + T(d.etiqueta) + '</p>');
    if (d.titulo) o.push('<h1 class="h1" style="margin:0 0 16px;' + F + 'font-size:30px;line-height:1.2;font-weight:500;color:#3B2418">' + T(d.titulo) + '</h1>');
    String(d.texto || "").split(/\n{2,}/).forEach(function(p){ if (p.trim()) o.push('<p style="margin:0 0 14px;' + F + 'font-size:16px;line-height:1.65;color:#5A4638;font-weight:300">' + T(p).replace(/\n/g, "<br>") + '</p>'); });
    o.push('</td></tr>');
    if (d.boton1) o.push('<tr><td class="px" align="left" style="padding:10px 44px 30px"><a class="bt" href="' + esc(d.link1 || WEB) + '" style="display:inline-block;background:#3B2418;color:#FFFFFF;' + F + 'font-size:15px;font-weight:500;padding:15px 30px;border-radius:999px;text-align:center">' + T(d.boton1) + ' &rarr;</a></td></tr>');
    // productos
    var P = (d.productos || []).filter(function(p){ return p && p.foto; });
    if (P.length){
      o.push('<tr><td class="px" style="padding:6px 32px 12px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">');
      for (var i = 0; i < P.length; i += 2){
        o.push('<tr>');
        [P[i], P[i + 1]].forEach(function(p){
          if (!p){ o.push('<td class="col" width="50%" style="width:50%;padding:0 6px 16px"></td>'); return; }
          var l = esc(p.link || d.link1 || WEB);
          o.push('<td class="col" width="50%" valign="top" style="width:50%;padding:0 6px 16px"><a href="' + l + '"><img src="' + esc(p.foto) + '" width="256" alt="' + esc(p.nombre) + '" style="width:100%;height:auto;border-radius:16px;background:#F6F1EB"></a>' +
            '<p style="margin:10px 2px 2px;' + F + 'font-size:15px;color:#3B2418;font-weight:500">' + esc(p.nombre) + '</p>' +
            (p.precio ? '<p style="margin:0 2px 4px;' + F + 'font-size:14px;color:#9C7B62">' + esc(p.precio) + '</p>' : '') +
            '<a href="' + l + '" style="' + F + 'font-size:13.5px;color:#9C7B62;font-weight:500">Ver producto &rarr;</a></td>');
        });
        o.push('</tr>');
      }
      o.push('</table></td></tr>');
    }
    // datos útiles
    var R = String(d.recordar || "").split(/\n/).map(function(x){ return x.trim(); }).filter(Boolean);
    if (R.length){
      o.push('<tr><td class="px" style="padding:4px 44px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F6F1EB;border-radius:16px"><tr><td style="padding:18px 22px;' + F + '">');
      R.forEach(function(x){ o.push('<p style="margin:4px 0;' + F + 'font-size:14px;line-height:1.5;color:#5A4638">🤎&nbsp; ' + T(x) + '</p>'); });
      o.push('</td></tr></table></td></tr>');
    }
    if (d.boton2) o.push('<tr><td class="px" align="center" style="padding:0 44px 34px"><a class="bt" href="' + esc(d.link2 || WA) + '" style="display:inline-block;border:1.5px solid #3B2418;color:#3B2418;' + F + 'font-size:14.5px;font-weight:500;padding:12px 26px;border-radius:999px;text-align:center">' + T(d.boton2) + '</a></td></tr>');
    o.push('</table></td></tr>');
    // pie
    o.push('<tr><td align="center" style="padding:26px 20px 8px;' + F + 'font-size:13px;line-height:1.7;color:#8C7D71">');
    o.push('<a href="' + WEB + '" style="color:#3B2418;font-weight:500">Catálogo mayorista</a> &nbsp;·&nbsp; <a href="' + WA + '" style="color:#3B2418;font-weight:500">WhatsApp</a> &nbsp;·&nbsp; <a href="' + TIENDA + '" style="color:#3B2418;font-weight:500">Tienda online</a><br>');
    o.push('Nervo Design · Tu casa, tu refugio · Córdoba, Argentina</td></tr>');
    o.push('<tr><td align="center" style="padding:6px 20px 30px;' + F + 'font-size:12px;color:#A99A8E">Te llega este mail porque sos cliente mayorista de Nervo. <a href="' + esc(d.bajaLink || BAJA) + '" style="color:#A99A8E;text-decoration:underline">No quiero recibir más mails</a></td></tr>');
    o.push('</table></td></tr></table></body></html>');
    return o.join("");
  }
  function mailTexto(d, c){
    var B = visibles(bloquesDe(d)), tx = [];
    B.forEach(function(b){ if (b.t === "titulo") tx.push(fechaTxt(reemplazar((b.a || "") + " " + (b.b || ""), c))); else if (b.t === "texto" || b.t === "frase") tx.push(reemplazar(b.txt, c)); else if (b.t === "pedido") tx.push((b.tit || "") + (d.tipo === "primera" && c && c.pedido ? " (N° " + c.pedido + ")" : "") + ":\n" + (c && c.lista || (b.ej || []).map(function(p){ return "- " + (d.tipo === "visita" ? "" : (+p.cant || 1) + " x ") + p.nombre; }).join("\n"))); else if (b.t === "guia") tx.push((b.tit || "Código de seguimiento") + ": " + (c && c.guia || "999012345678") + " (" + (c && c.transporte || "Vía Cargo") + ")"); else if (b.t === "botones" && b.b1) tx.push(reemplazar(b.b1, c) + ": " + (b.l1 || WEB)); });
    tx.push(d.bajaLink ? "No querés recibir más mails? Entrá acá: " + d.bajaLink : "No querés recibir más mails? Respondé este mail y te damos de baja.");
    return tx.filter(Boolean).join("\n\n").split("{carrito}").join(c && c.carrito || TIENDA).split("{seguir}").join(c && c.seguir || "https://viacargo.com.ar/seguimiento-de-envio/");
  }
  function mailTextoViejo(d, c){ return [reemplazar(d.titulo, c), reemplazar(d.texto, c), (d.boton1 ? reemplazar(d.boton1, c) + ": " + (d.link1 || WEB) : ""), "No querés recibir más mails? Respondé este mail y te damos de baja."].filter(Boolean).join("\n\n"); }
  function ejemplo(d){ var L = destinatarios(d); return L[0] || { nombre: "Ejemplo (Lucía)", cont: "Lucía" }; }

  /* ---------- diseño por bloques (estilo revista) ---------- */
  var LOGO_N = "https://nervodesign.github.io/tablero-nervo/img/n-marca.svg";
  var CATFN = "https://ymraduqedgmvstmlqevx.supabase.co/functions/v1/mayorista";
  var EST0 = { fondo: "#FBF9F6", afuera: "#F2EEE8", tinta: "#1E1B18", texto: "#4A4642", acento: "#8A6E58", linea: "#D9D2C8", logo: "" };
  var COND0 = [["Pedido", "Mínimo 8 unidades, mix libre"], ["Reposición", "Sin mínimo dentro de los 3 meses"], ["Envíos", "Con tu transporte, a todo el país"]];
  var TIT0 = {
    catalogo: ["Ya está el catálogo", "de {mes}"], novedades: ["Sumamos novedades", ""],
    reposicion: ["Hora de reponer", "sin mínimo"], reactivar: ["Volvamos a", "trabajar juntos"], oferta: ["Precios especiales", "por pocos días"], otro: ["", ""]
  };
  var CONDMIN = [["Envíos", "A todo el país"], ["Hecho a mano", "En nuestro taller de Córdoba"], ["Dudas", "Escribinos por WhatsApp"]];
  var MIN0 = {
    novedades: { et: "Novedades", a: "Lo nuevo", b: "de {mes}", txt: "Hola {nombre}! Sumamos piezas nuevas a la tienda, tejidas a mano en nuestro taller de Córdoba. Te dejamos algunas para que las veas primero.", tit: "Recién llegadas" },
    oferta: { et: "Precios especiales", a: "Ofertas", b: "por pocos días", txt: "Hola {nombre}! Elegimos algunas piezas con precio especial. Son pocas unidades, así que si te gustaba alguna, es el momento.", tit: "En oferta", cupon: true },
    gracias: { et: "Gracias", a: "Gracias por", b: "elegirnos", txt: "Hola {nombre}! Gracias por tu compra. Cada pieza se teje a mano, hilo por hilo, en nuestro taller de Córdoba.\n\nSi la tenemos lista, sale en la próxima tanda de envíos. Si no, la tejemos para vos en hasta 15 días. Cualquier duda, escribinos por WhatsApp.", tit: "Combina con tu compra", b1: ["Escribinos por WhatsApp", WA], b2: ["Ver la tienda", TIENDA] },
    extranamos: { et: "Te extrañamos", a: "Volvé a darle", b: "luz a tu casa", txt: "Hola {nombre}! Hace un tiempo que no pasás por la tienda y sumamos muchas cosas nuevas. Te dejamos algunas que creemos que te van a gustar.", tit: "Elegidas para vos" },
    otro: { et: "", a: "Nervo Design", b: "", txt: "Hola {nombre}!", tit: "Selección" }
  };
  function fotoAuto(k){ return (location.hostname === "localhost" ? location.origin + "/" : "https://nervodesign.github.io/tablero-nervo/") + "img/auto-" + k + ".jpg"; }
  var OPINA = WA + "?text=" + encodeURIComponent("Hola! Quiero contarles cómo fue mi experiencia con Nervo");
  function predetAuto(d){
    var L = { t: "logo", al: "izq", sub: "Tienda online", oculto: true };
    if (d.tipo === "opinion") return [L,
      { t: "banner", foto: fotoAuto("opinion"), lg: "menu", ancho: 100, al: "centro", pie: "", link: OPINA, auto: false, tc: "claro", tt: "Cada detalle cuenta", ds: "Y tu experiencia también." },
      { t: "texto", txt: "Hola {nombre}! Gracias por elegirnos y confiar en nosotras. Nos encantaría saber cómo fue tu experiencia y ver cómo quedó en tu casa. Tu opinión nos ayuda a seguir creciendo y mejorando cada día.", al: "izq", tam: 15 },
      { t: "pedido", tit: "Lo que elegiste" },
      { t: "botones", b1: "Quiero dejar mi reseña", l1: OPINA, b2: "", l2: "", al: "centro", bs: "redondo" },
      { t: "texto", txt: "Si algo no fue como esperabas, escribinos también. Queremos ayudarte.", al: "centro", tam: 14 },
      { t: "productos", tit: "Para seguir creando tu refugio", items: [], auto: true, num: false },
      { t: "pie" }];
    if (d.tipo === "seguimiento") return [L,
      { t: "banner", foto: fotoAuto("seguimiento"), lg: "menu", ancho: 100, al: "centro", pie: "", link: "{seguir}", auto: false, tc: "claro", tt: "Ya está en camino", ds: "Falta poco para verlo en tu casa." },
      { t: "texto", txt: "Hola {nombre}! Ya despachamos tu pedido. Con este código podés ver por dónde va.", al: "izq", tam: 15 },
      { t: "guia", tit: "Código de seguimiento" },
      { t: "botones", b1: "Seguir mi envío", l1: "{seguir}", b2: "", l2: "", al: "centro", bs: "redondo" },
      { t: "texto", txt: "Si recién sale, puede tardar unas horas en aparecer.", al: "centro", tam: 14 },
      { t: "pedido", tit: "Tu pedido" },
      { t: "texto", txt: "Gracias por elegirnos! Cualquier cosa, estamos para ayudarte.", al: "centro", tam: 14 },
      { t: "botones", b1: "Escribinos por WhatsApp", l1: WA, b2: "", l2: "", al: "centro", bs: "linea" },
      { t: "pie" }];
    if (d.tipo === "visita") return [L,
      { t: "banner", foto: fotoAuto("visita"), lg: "menu", ancho: 100, al: "centro", pie: "", link: TIENDA, auto: false, tc: "claro", tt: "¿Seguís pensando?", ds: "Lo que miraste te está esperando." },
      { t: "texto", txt: "Hola {nombre}! Elegir con calma también está bien. Te dejamos a mano lo que estuviste mirando.", al: "izq", tam: 15 },
      { t: "pedido", tit: "Lo que miraste" },
      { t: "botones", b1: "Volver a la tienda", l1: TIENDA, b2: "", l2: "", al: "centro", bs: "redondo" },
      { t: "texto", txt: "Tuviste alguna duda? Somos Pau y Euge, estamos para ayudarte.", al: "centro", tam: 14 },
      { t: "botones", b1: "Escribinos por WhatsApp", l1: WA, b2: "", l2: "", al: "centro", bs: "linea" },
      { t: "productos", tit: "También te pueden gustar", items: [], auto: true, num: false },
      { t: "pie" }];
    if (d.tipo === "carrito") return [L,
      { t: "banner", foto: fotoAuto("carrito"), lg: "menu", ancho: 100, al: "centro", pie: "", link: "{carrito}", auto: false, tc: "claro", tt: "Tus productos te están esperando", ds: "Guardamos tu carrito para que termines de darle vida a tu refugio." },
      { t: "pedido", tit: "Tu carrito" },
      { t: "botones", b1: "Continuar mi compra", l1: "{carrito}", b2: "", l2: "", al: "centro", bs: "redondo" },
      { t: "texto", txt: "Si tenés alguna duda con la medida, el color o el envío, escribinos y te ayudamos.", al: "centro", tam: 14 },
      { t: "botones", b1: "Escribinos por WhatsApp", l1: WA, b2: "", l2: "", al: "centro", bs: "linea" },
      { t: "productos", tit: "También te pueden gustar", items: [], auto: true, num: false },
      { t: "pie" }];
    return [L,
      { t: "banner", foto: fotoAuto("primera"), lg: "menu", ancho: 100, al: "centro", pie: "", link: TIENDA, auto: false, tc: "claro", tt: "Bienvenida/o a Nervo", ds: "Recibimos tu pedido y pronto tendrás novedades." },
      { t: "texto", txt: "Hola {nombre}! Gracias por tu primera compra y por confiar en nosotras. Cualquier duda, escribinos.", al: "izq", tam: 15 },
      { t: "pedido", tit: "Estos son los productos que esperabas" },
      { t: "titulo", et: "Según lo que elegiste", a: "Cómo recibís tu pedido", b: "", al: "izq", tam: 24 },
      { t: "condiciones", ap: true, items: [["Retiro en sucursal", "Va a la sucursal del transporte que elegiste (Andreani o Vía Cargo)."], ["Otro transporte", "Te escribimos para definir la sucursal que te quede más cómoda, en general la más cercana a tu casa."], ["Envío a domicilio", "Va a la dirección que cargaste al comprar, por Andreani o Vía Cargo, según lo que elegiste."]] },
      { t: "titulo", et: "Nuestra historia", a: "Somos Pau y Euge,", b: "dos hermanas cordobesas", al: "izq", tam: 24 },
      { t: "texto", txt: "Cada una venía recorriendo su camino, Pau como contadora y Euge como abogada, hasta que la pandemia nos hizo pausar y reconectar con un deseo más profundo: crear algo propio, desde cero.\n\nEntre mudanzas, tableros de inspiración y muchas ideas, diseñamos nuestra primera lámpara. Ahí nació Nervo: diseño, calidez y materiales naturales para transformar casas en hogares.", al: "izq", tam: 15 },
      { t: "botones", b1: "Conocé nuestra historia", l1: TIENDA + "/quienes-somos/", b2: "Escribinos", l2: WA, al: "centro", bs: "linea" },
      { t: "productos", tit: "Combina con tu compra", items: [], auto: true, num: false },
      { t: "frase", txt: "Solo queda esperar a que llegue a tu casa.", al: "centro", tam: 20 },
      { t: "pie" }];
  }
  function predetMin(d){
    if (d.tipo === "carrito" || d.tipo === "primera" || d.tipo === "opinion" || d.tipo === "seguimiento" || d.tipo === "visita") return predetAuto(d);
    var m = MIN0[d.tipo] || MIN0.otro, B = [
      { t: "logo", al: "izq", sub: "Tienda online\n{Mes} {año}" },
      { t: "banner", foto: "", ancho: 64, al: "centro", pie: "", link: TIENDA },
      { t: "titulo", et: m.et, a: m.a, b: m.b, al: "izq", tam: 40 },
      { t: "texto", txt: m.txt, al: "izq", tam: 15 }
    ];
    if (m.cupon) B.push({ t: "cupon", cod: "NERVO10", txt: "10% off extra en toda la tienda", hasta: "Válido hasta el domingo" });
    B.push({ t: "productos", tit: m.tit, items: [], auto: true, num: false },
      { t: "frase", txt: "tejidas a mano en nuestro taller de córdoba.", al: "centro", tam: 20 },
      { t: "botones", b1: (m.b1 || ["Ver la tienda", TIENDA])[0], l1: (m.b1 || ["", TIENDA])[1], b2: (m.b2 || ["Escribinos", WA])[0], l2: (m.b2 || ["", WA])[1], al: "centro" },
      { t: "condiciones", items: clon(CONDMIN) },
      { t: "pie" });
    return B;
  }
  var BQ = {
    logo: ["▦", "Logo"], banner: ["▭", "Banner"], titulo: ["T", "Título"], texto: ["¶", "Texto"], productos: ["▤", "Lámparas"],
    frase: ["❝", "Frase"], cupon: ["✂", "Cupón"], botones: ["⬚", "Botones"], condiciones: ["☰", "Condiciones"], espacio: ["↕", "Espacio"], linea: ["—", "Línea"], pie: ["▁", "Pie"], pedido: ["▣", "Lo que eligió"], guia: ["📦", "Código de seguimiento"]
  };
  function clon(o){ return JSON.parse(JSON.stringify(o)); }
  function hex(v, def){ v = String(v || "").trim(); if (/^[0-9a-f]{6}$/i.test(v)) v = "#" + v; return /^#[0-9a-f]{6}$/i.test(v) ? v : def; }
  /* marca nueva en todo lo que no es automático. d.marca = ya convertido (lo que elijan después se respeta) */
  var NV0 = { fondo: "#FBF9F6", afuera: "#F2EEE8", tinta: "#35261E", texto: "#5A483D", acento: "#6A4531", linea: "#DDD0C0", logo: "" };
  function viejo(d){ return !d.auto && !d.marca; }
  function estilo(d){
    var e = d.estilo || {}, o = {}, D0 = d.auto ? EST0 : NV0, V = viejo(d);
    Object.keys(EST0).forEach(function(k){
      if (k === "logo"){ o.logo = d.auto ? e.logo || "" : !e.logo || /\/logo-n-/.test(e.logo) ? NERVO_PNG : e.logo; return; }
      var x = hex(e[k], D0[k]); o[k] = V && x.toUpperCase() === EST0[k] ? NV0[k] : x;
    });
    return o;
  }
  function alDia(B){
    B = clon(B); var tapa = false;
    B.forEach(function(b){
      if (b.t !== "logo" && !tapa){ tapa = true; if (b.t === "banner" && b.lg == null){ b.lg = "menu"; b.ancho = 100; } }
      if (b.t === "banner" && /^En tapa · /.test(b.pie || "")) b.pie = "";
      if (b.t === "titulo" && (+b.tam || 40) === 40) b.tam = 30;
      if (b.t === "botones" && !b.bs) b.bs = "redondo";
    });
    return B;
  }
  function modernizar(d){ if (!viejo(d)) return; var B = bloquesDe(d), e = estilo(d); d.bloques = B; d.estilo = e; d.marca = 2; }
  function sinEmoji(s){ return String(s || "").replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{1F000}-\u{1F2FF}]/gu, "").replace(/\s+/g, " ").trim(); }
  var TAPAMAY = { novedades: "col_arezzo_tostado", reposicion: "col_parma_ch" };
  function predet(d){
    if (canalDe(d) === "min") return predetMin(d);
    var t = d.tipo || "otro", P = PLANT[t] || PLANT.blanco, tt = TIT0[t] || TIT0.otro;
    var propio = t !== "catalogo" && d.titulo && (!P.d || d.titulo !== P.d.titulo);
    var a = propio ? sinEmoji(d.titulo) : tt[0], b = propio ? "" : tt[1];
    if (!a){ a = sinEmoji(d.titulo) || "Nervo Design"; b = ""; }
    var prods = (d.productos || []).filter(function(p){ return p && p.foto; }).map(function(p){ return { id: p.id, nombre: p.nombre, foto: p.foto, tag: p.tag || "", link: p.link || "" }; });
    return [
      { t: "logo", al: "izq", sub: "Mayorista\n{Mes} {año}" },
      { t: "banner", foto: banner(d) || (TAPAMAY[t] ? WEB + "/" + TAPAMAY[t] + ".webp" : ""), ancho: 100, al: "centro", pie: "", link: d.bannerLink || "" },
      { t: "titulo", et: d.etiqueta || TIPO[t] || "", a: a, b: b, al: "izq", tam: 40 },
      { t: "texto", txt: String(d.texto || "").replace(/no tiene mínimo\.?(\s*)$/, "no tiene mínimo dentro de los 3 meses.$1"), al: "izq", tam: 15 },
      { t: "productos", tit: t === "oferta" ? "En oferta" : "Selección del mes", items: prods, auto: !prods.length, num: true }].concat(t === "oferta" ? [{ t: "cupon", cod: "MAYO10", txt: "10% off en este pedido", hasta: "Válido hasta el viernes" }] : []).concat([
      { t: "frase", txt: "tejidas a mano en nuestro taller de córdoba.", al: "centro", tam: 20 },
      { t: "botones", b1: d.boton1 || "Ver catálogo completo", l1: d.link1 || WEB, b2: d.boton2 || "", l2: d.link2 || "", al: "centro" },
      { t: "condiciones", items: clon(COND0) },
      { t: "pie" }
    ]);
  }
  function nuevoBloque(t){
    var M = {
      logo: { t: "logo", al: "izq", sub: (ED_CANAL === "min" ? "Tienda online" : "Mayorista") + "\n{Mes} {año}" }, banner: { t: "banner", foto: "", ancho: 100, al: "centro", pie: "", link: "", auto: false },
      titulo: { t: "titulo", et: "", a: "Título", b: "en fino", al: "izq", tam: 34 }, texto: { t: "texto", txt: "Escribí acá…", al: "izq", tam: 15 },
      productos: { t: "productos", tit: "Selección del mes", items: [], auto: false, num: ED_CANAL !== "min" }, cupon: { t: "cupon", cod: "NERVO10", txt: "10% off en toda la tienda", hasta: "Válido hasta el domingo" }, frase: { t: "frase", txt: "una frase corta.", al: "centro", tam: 20 },
      botones: ED_CANAL === "min" ? { t: "botones", b1: "Ver la tienda", l1: TIENDA, b2: "", l2: "", al: "centro", bs: "redondo" } : { t: "botones", b1: "Ver catálogo", l1: WEB, b2: "", l2: "", al: "centro", bs: "redondo" }, condiciones: { t: "condiciones", items: clon(ED_CANAL === "min" ? CONDMIN : COND0) },
      espacio: { t: "espacio", alto: 24 }, linea: { t: "linea" }, pie: { t: "pie" }
    };
    return clon(M[t]);
  }
  function visibles(B){ return B.filter(function(b){ return !b.oculto || b.t === "pie"; }); }
  function bloquesDe(d){ var B = (d.bloques && d.bloques.length) ? d.bloques : predet(d); return viejo(d) ? alDia(B) : B; }
  function fechaTxt(s){ var f = FECHAFIJA || new Date(), M = MES[f.getMonth()]; return String(s || "").replace(/\{Mes\}/g, M.charAt(0).toUpperCase() + M.slice(1)).replace(/\{año\}/g, f.getFullYear()); }

  var RETAIL = /^https?:\/\/(www\.)?nervodesign\.com/i;
  function mailBloques(d, c){
    var E = estilo(d), F = "font-family:'Outfit','Helvetica Neue',Helvetica,Arial,sans-serif;";
    var T = function(s){ return esc(fechaTxt(reemplazar(s, c))); };
    var AL = { izq: "left", centro: "center", der: "right" }, al = function(b){ return AL[b.al] || "left"; };
    var B = visibles(bloquesDe(d)), o = [], mq = [], PX = 34;
    var logo = E.logo || "https://nervodesign.github.io/tablero-nervo/img/n-nuevo.png";
    B = B.map(function(b){ return b.t === "banner" && /^En tapa · /.test(b.pie || "") ? Object.assign({}, b, { pie: "" }) : b; });
    var TP = tapaDe(B), MP = conMenu(B);
    function unaParte(b, i){
      var k = "b" + i;
      if (b.t === "logo" && (i < TP || i < MP)) return; /* el logo ya va sobre la foto o con el menú */
      if (i === MP){
        var mn = menuDe(b, canalDe(d)).filter(function(x){ return x && x[0] && x[1] && !(canalDe(d) !== "min" && RETAIL.test(x[1])); });
        var lm = '<a href="' + (canalDe(d) === "min" ? TIENDA : WEB) + '"><img src="' + esc(NERVO_PNG) + '" width="50" alt="Nervo" style="width:50px;height:auto;display:' + (b.ml === "centro" ? "inline-block" : "block") + '"></a>', FM = F + 'font-size:12px;line-height:1.5;color:' + E.tinta,
          me = mn.map(function(x, j){ return '<a href="' + esc(x[1]) + '" style="color:' + E.tinta + ';white-space:nowrap;' + (b.ml === "centro" ? 'margin:0 8px' : j ? 'margin-left:14px' : '') + '">' + T(x[0]) + '</a>'; }).join(" ");
        if (b.ml === "centro") o.push('<tr><td class="px" align="center" style="padding:18px ' + PX + 'px 14px;text-align:center;' + FM + '">' + lm + (me ? '<div style="padding-top:8px">' + me + '</div>' : '') + '</td></tr>');
        else { var tl = '<td align="' + (b.ml === "der" ? "right" : "left") + '" valign="middle" width="56">' + lm + '</td>', tm = '<td align="' + (b.ml === "der" ? "left" : "right") + '" valign="middle" style="text-align:' + (b.ml === "der" ? "left" : "right") + ';' + FM + '">' + me + '</td>';
          o.push('<tr><td class="px" style="padding:15px ' + PX + 'px 14px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' + (b.ml === "der" ? tm + tl : tl + tm) + '</tr></table></td></tr>'); }
      }
      if (b.t === "logo"){
        var sub = String(b.sub || "").split(/\n/).map(function(x, j){ return j ? T(x) : '<b style="color:' + E.tinta + ';font-weight:400">' + T(x) + '</b>'; }).join("<br>");
        var RL = d.auto ? E.tinta : E.linea, im = !d.auto ? '<img src="' + esc(logo) + '" width="64" alt="Nervo" style="width:64px;height:auto;display:inline-block">' : '<img src="' + esc(logo) + '" height="36" alt="Nervo Design" style="height:36px;width:auto;display:inline-block">';
        var sb = '<span style="' + F + 'font-size:13px;line-height:1.45;font-weight:300;color:' + E.texto + '">' + sub + '</span>';
        if (b.al === "centro") o.push('<tr><td align="center" style="padding:26px ' + PX + 'px 16px">' + im + (sub ? '<br><div style="margin-top:8px">' + sb + '</div>' : '') + '</td></tr>');
        else {
          var L1 = b.al === "der" ? sb : im, R1 = b.al === "der" ? im : sb;
          o.push('<tr><td class="px" style="padding:24px ' + PX + 'px 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="left" valign="middle">' + L1 + '</td><td align="right" valign="middle" style="text-align:right">' + R1 + '</td></tr></table></td></tr>');
        }
      } else if (b.t === "banner"){
        if (!b.foto) return;
        var an = Math.max(20, Math.min(100, +b.ancho || 100)), w = Math.round(600 * an / 100), pad = an < 100 ? "18px " + PX + "px 0" : "0";
        var img = '<img src="' + esc(fotoTapa(b) && (i === TP || conTexto(b)) ? fotoTapa(b) : b.foto) + '" width="' + w + '" alt="' + esc([vt(b, "tt"), vt(b, "ds"), conDer(b) ? vt(b, "dr") : "", vt(b, "bt")].filter(Boolean).map(function(x){ return x.replace(/\s*\n+\s*/g, ", ").replace(/[.\s]+$/, ""); }).join(". ") || fechaTxt(reemplazar(b.pie || "Nervo Design", c))) + '" style="width:' + w + 'px;max-width:100%;height:auto;display:inline-block">';
        if (b.link) img = '<a href="' + esc(b.link) + '">' + img + '</a>';
        o.push('<tr><td align="' + al(b) + '" style="padding:' + pad + ';font-size:0;line-height:0">' + img + '</td></tr>');
        if (conTexto(b) && !fotoTapa(b)) o.push('<tr><td class="px" style="padding:22px ' + PX + 'px 4px;text-align:' + (AL[b.ta] || "left") + ';' + F + 'color:' + E.tinta + '">' + /* si la foto con texto todavía no está lista, el texto va abajo: nunca se pierde */
          (vt(b, "tt") ? '<div style="font-size:30px;line-height:1.15;font-weight:300">' + esc(vt(b, "tt")) + '</div>' : '') + (vt(b, "ds") ? '<div style="font-size:15px;line-height:1.5;padding-top:8px">' + esc(vt(b, "ds")) + '</div>' : '') +
          (vt(b, "bt") ? '<div style="padding-top:14px"><a href="' + esc(b.link || (canalDe(d) === "min" ? TIENDA : WEB)) + '" style="display:inline-block;background:' + E.tinta + ';color:' + E.fondo + ';padding:13px 22px;font-size:14px">' + esc(vt(b, "bt")) + '</a></div>' : '') + '</td></tr>');
        if (b.pie) o.push('<tr><td class="px" align="' + al(b) + '" style="padding:8px ' + PX + 'px 0;' + F + 'font-size:13px;font-weight:300;color:' + E.acento + '">' + T(b.pie) + '</td></tr>');
      } else if (b.t === "titulo"){
        var tam = +b.tam || 40;
        var lt = T((b.a || "") + " " + (b.b || "")).length;
        mq.push("." + k + "{font-size:" + (d.auto ? Math.round(tam * .78) : Math.max(19, Math.min(Math.round(tam * .85), Math.floor(335 / (lt * .5))))) + "px!important}");
        o.push('<tr><td class="px" align="' + al(b) + '" style="padding:36px ' + PX + 'px 4px;text-align:' + al(b) + '">' +
          (b.et ? /* dis2 */ '<p style="margin:0 0 6px;' + F + 'font-size:14px;line-height:1.4;font-weight:300;color:' + E.texto + '">' + T(b.et) + '</p>' : '') +
          '<h1 class="' + k + '" style="margin:0;' + F + 'font-size:' + tam + 'px;line-height:' + (d.auto ? 1.2 : 1.15) + ';letter-spacing:' + (d.auto ? -.3 : -.5) + 'px;font-weight:' + (d.auto ? 500 : 300) + ';color:' + hex(b.col, E.tinta) + '">' + T(b.a) +
          (b.b ? ' <span style="font-weight:300;color:' + hex(b.col2, hex(b.col, E.tinta)) + '">' + T(b.b) + '</span>' : '') + '</h1></td></tr>');
      } else if (b.t === "texto"){
        var ts = +b.tam || 15;
        o.push('<tr><td class="px" align="' + al(b) + '" style="padding:14px ' + PX + 'px 4px;text-align:' + al(b) + '">');
        String(b.txt || "").split(/\n{2,}/).forEach(function(p){ if (p.trim()) o.push('<p style="margin:0 0 10px;' + F + 'font-size:' + ts + 'px;line-height:1.6;font-weight:300;color:' + hex(b.col, E.texto) + '">' + T(p).replace(/\n/g, "<br>") + '</p>'); });
        o.push('</td></tr>');
      } else if (b.t === "productos"){
        var P = (b.items || []).filter(function(p){ return p && p.foto; }); if (!P.length) return;
        var nc = P.length === 4 ? 2 : Math.min(P.length, 3), cw = Math.floor(100 / nc), iw = Math.floor((600 - PX * 2 - (nc - 1) * 12) / nc);
        if (b.tit) o.push('<tr><td class="px" align="' + al(b) + '" style="padding:34px ' + PX + 'px 0;text-align:' + al(b) + ';' + F + 'font-size:20px;line-height:1.3;font-weight:400;color:' + E.tinta + '">' + T(b.tit) + '</td></tr>');
        if (b.cel === "grande" && P.length > 2) mq.push("." + k + "g{width:100%!important;max-width:none!important}");
        o.push('<tr><td class="px gp" align="' + al(b) + '" style="text-align:' + al(b) + ';padding:14px ' + (PX - 6) + 'px 0">');
        P.forEach(function(p, j){
          var l = esc((canalDe(d) !== "min" && RETAIL.test(p.link || "") ? WEB : p.link) || (canalDe(d) === "min" ? TIENDA : (p.id ? WEB + "/?p=" + encodeURIComponent(p.id) : "") || d.link1 || WEB));
          /* SIN PRECIOS en ningún mail, aunque la campaña los tenga guardados de antes */
          var tgH = p.tag && !(p.tag === "Oferta" && p.antes) ? '<p style="margin:2px 0 0;' + F + 'font-size:13px;font-weight:300;color:' + E.acento + '">' + esc(p.tag) + '</p>' : '';
          var gr = b.cel === "grande" && P.length > 2 && (j === 0 || (P.length % 2 === 0 && j === P.length - 1)); /* en el celu, la primera va grande */
          o.push('<div class="' + (gr ? k + "g" : "pc") + '" style="display:inline-block;vertical-align:top;width:' + cw + '%;max-width:' + (iw + 12) + 'px;box-sizing:border-box;padding:0 6px 24px">' +
            '<a href="' + l + '"><img src="' + esc(p.foto) + '" width="' + iw + '" alt="' + esc(p.nombre) + '" style="width:100%;height:auto;display:block;background:' + E.linea + '"></a>' +
            '<p style="margin:10px 0 0;' + F + 'font-size:14px;line-height:1.35;font-weight:400;color:' + E.tinta + '">' + esc(p.nombre) + '</p>' +
            tgH + '</div>');
        });
        o.push('</td></tr>');
      } else if (b.t === "pedido"){ /* los productos de esa persona; en la vista previa van de ejemplo */
        var PD = ((c && c.items && c.items.length ? c.items : b.ej) || []).filter(function(p){ return p && p.nombre; }); if (!PD.length) return;
        o.push('<!--PEDIDO--><tr><td class="px" style="padding:26px ' + PX + 'px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td colspan="2" align="' + al(b) + '" style="text-align:' + al(b) + ';padding:0 0 9px;' + F + 'font-size:20px;font-weight:300;color:' + E.tinta + '">' + T(b.tit) + '</td><td align="right" valign="bottom" style="padding:0 0 9px;' + F + 'font-size:12.5px;color:' + E.texto + ';white-space:nowrap">' + (d.tipo === "primera" ? "N° " + esc(c && c.pedido || "1234") : "") + '</td></tr>');
        PD.forEach(function(p){ p = Object.assign({}, p, { precio: "" });
          var vi = d.tipo === "visita", A = vi ? '<a href="' + esc(p.link || TIENDA) + '" style="color:' + E.tinta + ';text-decoration:none">' : "", Z = vi ? "</a>" : "";
          o.push('<!--ITEM--><tr><td width="92" valign="middle" style="width:92px;padding:14px 0;border-bottom:1px solid ' + E.linea + '">' + A + '<img src="' + esc(p.foto) + '" width="76" height="92" alt="' + esc(p.nombre) + '" style="width:76px;height:92px;object-fit:cover;display:block;background:' + E.linea + '">' + Z + '</td><td valign="middle" style="padding:14px 8px 14px 0;border-bottom:1px solid ' + E.linea + ';' + F + 'font-size:15px;line-height:1.35;font-weight:400;color:' + E.tinta + '">' + A + esc(p.nombre) + '<br><span style="font-size:12.5px;color:' + E.texto + (vi ? ';text-decoration:underline' : '') + '">' + (vi ? "Ver producto" : p.cantTxt || (+p.cant || 1) + ((+p.cant || 1) === 1 ? ' unidad' : ' unidades')) + '</span>' + Z + '</td><td align="right" valign="middle" style="padding:14px 0;border-bottom:1px solid ' + E.linea + ';' + F + 'font-size:14px;color:' + E.tinta + ';white-space:nowrap">' + esc(p.precio || "") + (p.precio && +p.cant > 1 ? ' <span style="font-size:11.5px;color:' + E.texto + '">c/u</span>' : '') + '</td></tr><!--/ITEM-->');
        });
        o.push('</table></td></tr><!--/PEDIDO-->');
      } else if (b.t === "frase"){
        var fs = +b.tam || 20;
        mq.push("." + k + "{font-size:" + Math.round(fs * .8) + "px!important}");
        o.push('<tr><td class="px" style="padding:22px ' + PX + 'px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td class="' + k + '" align="' + al(b) + '" style="padding:14px 0 6px;' + F + 'font-size:' + fs + 'px;line-height:1.3;font-weight:300;letter-spacing:-.2px;color:' + hex(b.col, E.acento) + ';text-align:' + al(b) + '">' + T(b.txt) + '</td></tr></table></td></tr>');
      } else if (b.t === "guia"){ /* el código de cada persona; en la vista previa va de ejemplo */
        o.push('<tr><td class="px" align="center" style="padding:24px ' + PX + 'px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ' + E.linea + '"><tr><td align="' + (AL[b.al] || "center") + '" style="text-align:' + (AL[b.al] || "center") + ';padding:18px 8px;' + F + 'color:' + E.texto + '">' +
          '<p style="margin:0 0 6px;font-size:14px;font-weight:400">' + T(b.tit) + '</p>' +
          '<p style="margin:0;font-size:21px;line-height:1.2;font-weight:500;letter-spacing:1.5px;color:' + E.tinta + '">' + esc(c && c.guia || "999012345678") + '</p>' +
          '<p style="margin:8px 0 0;font-size:13.5px">' + esc(c && c.transporte || "Vía Cargo") + '</p></td></tr></table></td></tr>');
      } else if (b.t === "cupon"){
        if (!b.cod && !b.txt) return;
        o.push('<tr><td class="px" align="center" style="padding:24px ' + PX + 'px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px dashed ' + E.acento + '"><tr><td align="' + (AL[b.al] || "center") + '" style="text-align:' + (AL[b.al] || "center") + ';padding:18px 16px;' + F + 'color:' + E.texto + '">' +
          '<p style="margin:0 0 6px;font-size:14px;font-weight:300">' + (b.cod ? "Tu código" : "") + '</p>' +
          (b.cod ? '<p style="margin:0;font-size:26px;line-height:1.1;font-weight:600;letter-spacing:4px;color:' + E.tinta + '">' + T(b.cod) + '</p>' : '') +
          (b.txt ? '<p style="margin:10px 0 0;font-size:14px;line-height:1.4;color:' + E.tinta + '">' + T(b.txt) + '</p>' : '') +
          (b.hasta ? '<p style="margin:4px 0 0;font-size:11.5px;color:' + E.texto + ';opacity:.8">' + T(b.hasta) + '</p>' : '') + '</td></tr></table></td></tr>');
      } else if (b.t === "botones"){
        var bt = [];
        var bs = b.bs || "clasico";
        if (bs === "clasico"){
          if (b.b1) bt.push('<a href="' + esc(b.l1 || WEB) + '" style="display:block;background:' + E.tinta + ';color:' + E.fondo + ';' + F + 'font-size:15px;font-weight:400;padding:15px 14px;text-align:center">' + T(b.b1) + '</a>');
          if (b.b2) bt.push('<a href="' + esc(b.l2 || WA) + '" style="display:block;border:1px solid ' + E.tinta + ';color:' + E.tinta + ';' + F + 'font-size:15px;font-weight:400;padding:14px 14px;text-align:center">' + T(b.b2) + '</a>');
        } else {
          [[b.b1, b.l1 || WEB], [b.b2, b.l2 || WA]].forEach(function(x, j){
            if (!x[0]) return;
            var ll = (bs === "lleno" || bs === "redondo") && !j, rd = bs === "redondo" ? 26 : bs === "discreto" ? 20 : 0, li2 = bs === "linea" || (j && b.b1);
            bt.push('<div class="' + k + 'b" style="display:inline-block;margin:0 8px 8px"><a href="' + esc(x[1]) + '" style="display:inline-block;' + F + 'font-weight:400;' + (li2 ? 'font-size:15px;padding:12px 2px 3px;border-bottom:1px solid ' + E.tinta + ';color:' + E.tinta : (bs === "discreto" ? 'font-size:13px;padding:9px 20px;' : 'font-size:15px;padding:14px 28px;') + 'border:1px solid ' + E.tinta + ';border-radius:' + rd + 'px;' + (ll ? 'background:' + E.tinta + ';color:' + E.fondo : 'color:' + E.tinta)) + '">' + T(x[0]) + '</a></div>');
          });
        }
        if (!bt.length) return;
        if (bs !== "clasico"){
          mq.push("." + k + "b{display:block!important;margin:0 0 10px!important}"); var ab = AL[b.al] || "center"; if (ab !== "center") bt = bt.map(function(x){ return x.replace("margin:0 8px 8px", ab === "left" ? "margin:0 16px 8px 0" : "margin:0 0 8px 16px"); });
          o.push('<tr><td class="px" align="' + ab + '" style="padding:22px ' + PX + 'px 4px;text-align:' + ab + '">' + bt.join("") + '</td></tr>'); return;
        }
        var tw = bt.length === 1 ? "60%" : "100%";
        o.push('<tr><td class="px" align="' + al(b) + '" style="padding:22px ' + PX + 'px 4px"><table role="presentation" class="bw" width="' + tw + '" cellpadding="0" cellspacing="0" style="width:' + tw + '"><tr>' +
          bt.map(function(x, j){ return '<td class="col" valign="top" width="' + Math.floor(100 / bt.length) + '%" style="padding:0 ' + (j < bt.length - 1 ? "5px" : "0") + ' 8px ' + (j ? "5px" : "0") + '">' + x + '</td>'; }).join("") + '</tr></table></td></tr>');
      } else if (b.t === "condiciones"){
        var C2 = (b.items || []).filter(function(x){ return x && (x[0] || x[1]); }); if (!C2.length) return;
        if (b.ap) mq.push("." + k + "c{display:block!important;width:auto!important}." + k + "s{display:block!important;width:auto!important;height:8px!important}");
        o.push('<tr><td class="px" style="padding:26px ' + PX + 'px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' +
          C2.map(function(x, j){ return (j ? '<td class="' + k + 's" width="8" style="width:8px;font-size:0;line-height:0">&nbsp;</td>' : '') + '<td class="' + k + 'c" valign="top" width="' + Math.floor(94 / C2.length) + '%" align="' + (AL[b.al] || "center") + '" style="text-align:' + (AL[b.al] || "center") + ';padding:' + (b.ap ? "14px 16px" : "14px 8px") + ';background:' + E.afuera + ';border-radius:8px;' + F + 'font-size:' + (b.ap ? 13.5 : 12.5) + 'px;line-height:1.45;color:' + E.texto + '"><span style="display:block;font-size:13.5px;font-weight:500;color:' + E.tinta + ';margin-bottom:3px">' + T(x[0]) + '</span>' + T(x[1]) + '</td>'; }).join("") + '</tr></table></td></tr>');
      } else if (b.t === "espacio"){
        var ha = Math.max(4, Math.min(120, +b.alto || 24));
        o.push('<tr><td style="height:' + ha + 'px;line-height:' + ha + 'px;font-size:0">&nbsp;</td></tr>');
      } else if (b.t === "linea"){
        o.push('<tr><td class="px" style="padding:12px ' + PX + 'px"><div style="height:1px;line-height:1px;font-size:0;background:' + E.linea + '">&nbsp;</div></td></tr>');
      } else if (b.t === "pie"){
        var pieMail = canalDe(d) === "min", li = function(u, t){ return '<a href="' + esc(u) + '" style="color:' + E.tinta + ';white-space:nowrap">' + t + '</a>'; };
        o.push('<tr><td class="' + (b.al && b.al !== "centro" ? "px" : "gp") + '" align="' + (AL[b.al] || "center") + '" style="text-align:' + (AL[b.al] || "center") + ';padding:32px ' + (b.al && b.al !== "centro" ? PX : 20) + 'px 30px;' + F + 'font-size:12px;line-height:1.9;color:' + E.texto + '">' +
          '<img src="' + esc(NERVO_PNG) + '" width="50" alt="Nervo" style="width:50px;height:auto;display:inline-block;margin-bottom:10px"><br>' +
          (pieMail ? li(TIENDA, "www.nervodesign.com") : li(WEB, "Catálogo mayorista")) + ' &nbsp;·&nbsp; ' + li(WA, "WhatsApp") + '' + '<br>' +
          'Tu casa, tu refugio · Córdoba, Argentina<br>' +
          '<span style="font-size:11px">' + (pieMail ? 'Te escribimos porque sos cliente o te suscribiste.' : 'Te escribimos porque sos cliente mayorista.') + '</span><br>' +
          '<a href="' + esc(d.bajaLink || BAJA) + '" style="display:inline-block;padding:8px 6px;font-size:11px;color:' + E.texto + ';text-decoration:underline;white-space:nowrap">No quiero recibir más mails</a></td></tr>');
      }
    }
    B.forEach(function(b, i){ var n0 = o.length; unaParte(b, i); if (ENPV) for (var j = n0; j < o.length; j++) o[j] = o[j].replace(/^(<!--PEDIDO-->)?<tr>/, function(_, a){ return (a || "") + '<tr data-b="' + (i === MP && j === n0 ? "@logo" : esc(b.uid || "")) + '">'; }); });
    var h0 = [];
    h0.push('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>' + T(d.asunto) + '</title>');
    h0.push('<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">');
    h0.push('<style>body{margin:0;padding:0;background:' + E.afuera + '}a{text-decoration:none}img{border:0}@media(max-width:620px){.w{width:100%!important}.px{padding-left:20px!important;padding-right:20px!important}.gp{padding-left:14px!important;padding-right:14px!important}.pc{width:50%!important;max-width:none!important}.col{display:block!important;width:100%!important;padding:0 0 8px!important}.ap{padding:12px 0 4px!important}.bw{width:100%!important}' + mq.join("") + '}</style></head>');
    h0.push('<body style="margin:0;padding:0;background:' + E.afuera + '">');
    if (d.preheader) h0.push('<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:' + E.afuera + '">' + T(d.preheader) + '&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>');
    h0.push('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' + E.afuera + '"><tr><td align="center" style="padding:0">');
    h0.push('<table role="presentation" class="w" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:' + E.fondo + '">');
    var cuerpo = o.join(""); if (canalDe(d) !== "min") cuerpo = cuerpo.replace(/href="https?:\/\/(www\.)?nervodesign\.com[^"]*"/gi, 'href="' + WEB + '"');
    return (h0.join("") + cuerpo + '</table></td></tr></table></body></html>').split("{carrito}").join(esc(c && c.carrito || TIENDA)).split("{seguir}").join(esc(c && c.seguir || "https://viacargo.com.ar/seguimiento-de-envio/"));
  }

  /* catálogo completo del tablero (con todas las fotos de cada lámpara) */
  var CAT2 = null;
  var CAT3 = null;
  function filaMin(p, vivo){
    var g = (p.fotos || []).map(function(u){ return u + "-640-0.webp"; }), a = vivo ? p.antes || "" : "";
    return { id: String(p.id), nombre: p.nombre, fotos: g, foto: g[0] || "", tag: a ? "Oferta" : "", precio: vivo && p.precio ? (p.desde ? "Desde " : "") + p.precio : "", antes: a, link: p.link || TIENDA, stock: p.stock };
  }
  function tiendaHoy(ids){ /* productos como están ahora en la tienda; sin ids, todos */
    return SB().functions.invoke("automaticos", { body: ids ? { accion: "catalogo", ids: ids } : { accion: "catalogo" } }).then(function(r){
      var x = r.data || {}; if (r.error || x.modo !== "listo" || !Array.isArray(x.p)) throw new Error("sin tienda");
      return x.p.map(function(p){ return filaMin(p, true); });
    });
  }
  function catMin(){
    if (CAT3 && Date.now() - CAT3.t < 3e5) return Promise.resolve(CAT3);
    return tiendaHoy().then(function(L){ L = L.filter(function(p){ return p.foto; }); if (!L.length) throw new Error("vacío"); L.t = Date.now(); return CAT3 = L; }).catch(function(){
      return fetch(CATMIN).then(function(r){ return r.json(); }).then(function(j){ return (j && j.p || []).map(function(p){ return filaMin(p, false); }).filter(function(p){ return p.foto; }); }).catch(function(){ return []; });
    });
  }
  function sacaPrecio(p){ if (!p) return; if (p.tag === "Oferta" && p.antes) p.tag = ""; delete p.precio; delete p.antes; delete p.pm; delete p.mano; }
  /* mira en la tienda que lo elegido siga a la venta. Si no contesta, no frena nada */
  function preciosDeHoy(d){
    var I = [], R = { cambio: 0, sin: [] };
    if (canalDe(d) !== "min") return Promise.resolve(R);
    visibles(d.bloques || []).forEach(function(b){ if (b.t === "productos") (b.items || []).forEach(function(p){ if (p && /^\d+$/.test(p.id || "")) I.push(p); }); });
    if (!I.length) return Promise.resolve(R);
    return tiendaHoy(I.map(function(p){ return p.id; }).filter(function(x, i, L){ return L.indexOf(x) === i; })).then(function(L){
      I.forEach(function(p){ var q = L.filter(function(x){ return x.id === p.id; })[0]; if (!q || q.stock === 0) R.sin.push(p.nombre); });
      return R;
    }, function(){ return R; });
  }
  function sinStock(R){ return R.sin.length ? "Ojo: " + R.sin.join(", ") + (R.sin.length > 1 ? " no están" : " no está") + " a la venta ahora en la tienda." : ""; }
  function catalogo2(){
    if (ED_CANAL === "min") return catMin();
    if (CAT2) return Promise.resolve(CAT2);
    return fetch(CATFN, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ tipo: "catalogo" }) }).then(function(r){ return r.json(); }).then(function(j){
      var L = (j && j.p || []).filter(function(p){ return p && p.nombre && p.activo !== "NO"; }).sort(function(a, b){ return (+a.orden || 999) - (+b.orden || 999); });
      CAT2 = L.map(function(p){
        var g = (p.galeria || []).map(function(x){ return x && x.u; }).filter(Boolean);
        if (!g.length && p.foto) g = [WEB + "/" + p.foto + ".webp"];
        var bd = String(p.badge || "").toLowerCase();
        return { id: p.id, nombre: p.nombre, fotos: g, foto: g[0] || "", tag: bd === "nuevo" ? "Nuevo" : bd === "best" ? "Best seller" : "" };
      }).filter(function(p){ return p.foto; });
      return CAT2;
    }).catch(function(){
      return catalogo().then(function(L){ CAT2 = L.map(function(p){ return { id: p.id, nombre: p.nombre, fotos: [p.foto], foto: p.foto, tag: "" }; }); return CAT2; });
    });
  }
  function itemDe(p){
    var o = { id: p.id, nombre: p.nombre, foto: p.foto, tag: p.tag || "", link: "" };
    if (ED_CANAL === "min"){ o.link = p.link || ""; o.tag = ""; }
    return o;
  }
  function porDefecto(L, tipo){
    if (ED_CANAL === "min"){
      var S0 = L.filter(function(p){ return p.stock !== 0 && /^(colgante|velador|aplique)/i.test(p.nombre) && !/preventa/i.test(p.nombre); });
      if (tipo === "novedades") S0 = S0.slice().sort(function(a, b){ return (+b.id || 0) - (+a.id || 0); });
      var of = S0.filter(function(p){ return p.antes; }), ot = S0.filter(function(p){ return !p.antes; });
      return (tipo === "oferta" ? of.concat(ot) : ot.concat(of)).slice(0, 4).map(itemDe);
    }
    var n = L.filter(function(p){ return p.tag === "Nuevo"; }), b = L.filter(function(p){ return p.tag === "Best seller"; });
    var out = n.concat(b); if (out.length < 4) out = out.concat(L.filter(function(p){ return out.indexOf(p) < 0; }));
    return out.slice(0, 4).map(function(p){ return { id: p.id, nombre: p.nombre, foto: p.foto, tag: p.tag, link: "" }; });
  }
  /* el logo "n." en PNG (Gmail no muestra SVG): se arma una vez y se guarda en las fotos de mails */
  var LOGOPNG = null;
  function logoPNG(){
    if (LOGOPNG) return LOGOPNG;
    LOGOPNG = new Promise(function(ok, mal){
      var img = new Image(); img.crossOrigin = "anonymous";
      img.onload = function(){
        var H = 240, W = Math.round(img.naturalWidth * H / img.naturalHeight) || 284, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
        cv.getContext("2d").drawImage(img, 0, 0, W, H);
        cv.toBlob(function(bl){
          var path = "marca/logo-n-" + Date.now().toString(36) + ".png";
          SB().storage.from("mails").upload(path, bl, { contentType: "image/png", upsert: false }).then(function(r){ if (r.error) return mal(r.error); ok(SB().storage.from("mails").getPublicUrl(path).data.publicUrl); }, mal);
        }, "image/png");
      };
      img.onerror = function(){ mal(new Error("logo")); };
      img.src = LOGO_N + "?v=1";
    });
    LOGOPNG.catch(function(){ LOGOPNG = null; });
    return LOGOPNG;
  }

  /* ---------- editor de bloques ---------- */
  function editorBloques(ef, d, cambio, sec){
    d.estilo = d.estilo || {}; Object.keys(EST0).forEach(function(k){ if (d.estilo[k] == null) d.estilo[k] = EST0[k]; });
    if (!d.estilo.logo) logoPNG().then(function(u){ d.estilo.logo = u; cambio(); }, function(){});
    var ABIERTO = ef._abre != null ? ef._abre : -1; ef._ab = function(){ return ABIERTO; }; ef._ir = function(i){ ABIERTO = i; pintarB(); };

    function colorIn(lbl, obj, key, def, alCambiar){
      var l = h("label", null, lbl), w = h("div", "q-col"), sw = h("input"), tx = h("input");
      sw.type = "color"; tx.type = "text"; tx.placeholder = def; tx.maxLength = 7;
      function pon(){ var v = hex(obj[key], def); sw.value = v.toLowerCase(); tx.value = obj[key] ? v.toUpperCase() : ""; }
      sw.oninput = function(){ obj[key] = sw.value.toUpperCase(); tx.value = obj[key]; (alCambiar || cambio)(); };
      tx.oninput = function(){ var v = hex(tx.value, ""); if (v){ obj[key] = v.toUpperCase(); sw.value = v.toLowerCase(); (alCambiar || cambio)(); } else if (!tx.value.trim()){ obj[key] = ""; sw.value = def.toLowerCase(); (alCambiar || cambio)(); } };
      pon(); l._pon = pon; w.append(sw, tx); l.append(w); return l;
    }
    function alin(b, def, k, nom){ /* ali2 */ k = k || "al";
      var s = h("div", "q-seg q-al");
      [["izq", "Izquierda"], ["centro", "Centro"], ["der", "Derecha"]].forEach(function(x){ s.append(btn((b[k] || def || "izq") === x[0] ? "q-on" : "", x[1], function(){ b[k] = x[0]; [].forEach.call(s.children, function(c){ c.className = ""; }); this.className = "q-on"; cambio(); })); });
      var l = h("div", "q-ll"); l.append(h("span", null, nom || "Alineación"), s); return l;
    }
    function tama(b, def){
      var l = h("label", null, "Tamaño de letra"), w = h("div", "q-num"), i = h("input"); i.type = "number"; i.min = 9; i.max = 80; i.value = b.tam || def;
      function set(v){ v = Math.max(9, Math.min(80, +v || def)); b.tam = v; i.value = v; cambio(); }
      i.oninput = function(){ if (+i.value >= 9) { b.tam = +i.value; cambio(); } };
      w.append(btn("", "−", function(){ set((+i.value || def) - 1); }), i, btn("", "+", function(){ set((+i.value || def) + 1); })); l.append(w); return l;
    }
    function txt(l0, b, k, area, ph){ var l = h("label", null, l0), i = area ? h("textarea") : h("input"); if (!area) i.type = "text"; i.value = b[k] || ""; if (ph) i.placeholder = ph; i.oninput = function(){ b[k] = i.value; cambio(); }; l.append(i); return l; }

    // foto principal: es la primera parte "Banner" del mail
    var sf = sec("3 · Foto principal"), fb = h("div", "q-foto"); sf.append(fb);
    function bFoto(crear){
      var b = d.bloques.filter(function(x){ return x.t === "banner"; })[0];
      if (!b && crear){ b = nuevoBloque("banner"); var i = d.bloques.map(function(x){ return x.t; }).indexOf("logo"); d.bloques.splice(i + 1, 0, b); if (ABIERTO > i) ABIERTO++; }
      return b;
    }
    function fotoPropia(b, u){ b.foto = u; b.auto = false; b.ancho = 100; if (/^En tapa · /.test(b.pie || "")) b.pie = ""; }
    var tSub = null, tTxt = null;
    function pintarFoto(){
      var b = bFoto(), hay = !!(b && b.foto), mi = h("div", "q-fm"), tx = h("div", "q-ft"), ac = h("div", "q-fa"); fb.innerHTML = "";
      if (hay){ var im = h("img"); im.src = b.foto; im.alt = ""; mi.append(im); } else mi.append(h("span", null, "Sin foto"));
      ac.append(btn("q-pri", "Subir mi foto", function(){ subir(function(u){ fotoPropia(bFoto(true), u); pintarB(); cambio(); }); }),
        btn("q-sec", "Elegir del catálogo", function(){ elegirFoto(function(u, p){ var x = bFoto(true); if (!p) fotoPropia(x, u); else { x.foto = u; x.auto = false; } pintarB(); cambio(); }); }));
      tx.append(h("p", null, "Tu diseño en JPG o PNG:"), h("p", null, "Vertical: 1200 × 1500 px"), h("p", null, "Apaisada: 1200 × 800 px"));
      fb.append(mi, tx, ac);
      if (!hay) return;
      var tz = h("div", "q-ll q-tz"); var tcb = h("div", "q-tzc"), ot = b.ot || {}, todoNo = !!(ot.tt && ot.ds && ot.bt); tcb.append(h("span", null, "Texto sobre la foto (opcional)"), btn("q-todo", todoNo ? "Mostrar todo" : "Ocultar todo", function(){ b.ot = todoNo ? {} : { tt: 1, ds: 1, bt: 1, dr: 1 }; pintarB(); cambio(); })); tz.append(tcb);
      var ES = [["web", "Portada", "Como la web"], ["titular", "Titular", "Centrado"], ["editorial", "Editorial", "Dos columnas"], ["saludo", "Saludo", "Título grande"]], ex = h("div", "q-es");
      ES.forEach(function(x){ var k = btn("q-e1 q-e-" + x[0] + (b.te === x[0] ? " q-on" : ""), "", function(){ if (b.te === x[0]) return; b.te = x[0]; delete b.bs; if (x[0] === "titular" && b.ty == null) b.tp = "arriba"; else if (b.ty == null) b.tp = "abajo"; pintarB(); asegurarTapa(); cambio(); }), m = h("span", "q-em");
        m.innerHTML = { web: "<i>Vuelven las</i><i>más pedidas</i><u></u>", titular: "<b>VUELVEN LIGURIA</b><i>Para tu cocina</i>", editorial: "<span><b>ALGHERO</b><i>PAPEL</i><i>70 CM</i></span><hr><b>LUZ SUAVE</b>", saludo: "<b>FELICES</b><i>FIESTAS</i>" }[x[0]]; m.setAttribute("aria-hidden", "true");
        k.append(m, h("strong", null, x[1]), h("small", null, x[2])); k.setAttribute("aria-pressed", b.te === x[0] ? "true" : "false"); ex.append(k); });
      var AY = { web: ["Título. Ej: Vuelven las más pedidas.", "Descripción. Ej: Liguria, en rattan y madera maciza."], titular: ["Título. Ej: Y... vuelven las Liguria", "Descripción. Ej: Ideales para barras de cocina"], editorial: ["Producto. Ej: Colgante Alghero.", "Datos, uno por renglón. Ej: Papel de arroz"], saludo: ["Saludo. Ej: Felices fiestas", "Texto chico, en renglones. Ej: Gracias por elegirnos"] }[b.te] || ["Título", "Descripción"];
      tz.append(h("span", "q-est", "Estilo"), ex);
      [["tt", AY[0], 60], ["ds", AY[1], 140]].concat(conDer(b) ? [["dr", "Frase de la derecha. Ej: Tu casa, tu refugio", 60]] : [], [["bt", "Texto del botón", 28]]).forEach(function(x){
        var i = x[0] === "ds" ? h("textarea") : h("input"); if (x[0] !== "ds") i.type = "text"; else i.rows = 2;
        i.value = b[x[0]] || ""; i.placeholder = x[1]; i.maxLength = x[2]; i.setAttribute("aria-label", x[1]);
        i.oninput = function(){ if (!b.te && !conTexto(b) && i.value.trim()){ b.te = "web"; delete b.bs; var e1 = ex.querySelector(".q-e-web"); if (e1) e1.classList.add("q-on"); } b[x[0]] = i.value; clearTimeout(tTxt); tTxt = setTimeout(function(){ asegurarTapa(); cambio(); verTz(); }, 350); };
        var fl = h("div", "q-tf" + (ot[x[0]] ? " q-no" : "")); var et = h("span", "q-et", x[0] === "bt" ? "Botón" : x[1].split(/\.? Ej: /)[0]), ca = h("div", "q-ca"); i.placeholder = x[1].indexOf("Ej: ") >= 0 ? x[1].split("Ej: ")[1] : "Ej: Ver más"; ca.append(et, i); fl.append(ca, ojito(!ot[x[0]], x[1].toLowerCase(), function(){ var n = Object.assign({}, b.ot || {}); if (n[x[0]]) delete n[x[0]]; else n[x[0]] = 1; b.ot = n; pintarB(); cambio(); })); tz.append(fl);
      });
      fb.append(tz);
      var oz = h("div", "q-oz"); fb.append(oz);
      function verTz(){ oz.hidden = !conTexto(b); }
      function opz(t, k, L, def){
        var sg = h("div", "q-seg q-lg"), ll = h("div", "q-ll");
        L.forEach(function(x){ sg.append(btn((b[k] || def) === x[0] ? "q-on" : "", x[1], function(){ b[k] = x[0]; pintarB(); cambio(); })); });
        ll.append(h("span", null, t), sg); oz.append(ll);
      }
      var lt = h("div", "q-ll"), lts = h("div", "q-seg q-lg"), alt = h("input", "q-alt"), alb = h("div", "q-altb"), LT = [["arriba", "Arriba", 0], ["centro", "Centro", 50], ["abajo", "Abajo", 97]];
      function verLt(){ [].forEach.call(lts.children, function(x, i){ x.className = b.ty == null && (b.tp || "abajo") === LT[i][0] ? "q-on" : ""; }); }
      LT.forEach(function(x){ lts.append(btn("", x[1], function(){ b.tp = x[0]; delete b.ty; alt.value = x[2]; verLt(); asegurarTapa(); cambio(); })); }); verLt();
      alt.type = "range"; alt.min = 0; alt.max = 100; alt.step = 1; alt.value = b.ty != null ? b.ty : LT.filter(function(x){ return x[0] === (b.tp || "abajo"); })[0][2]; alt.setAttribute("aria-label", "Subir o bajar el texto");
      alt.oninput = function(){ b.ty = +alt.value; verLt(); clearTimeout(tTxt); tTxt = setTimeout(function(){ asegurarTapa(); cambio(); }, 200); };
      alb.append(h("small", null, "Más arriba"), alt, h("small", null, "Más abajo")); lt.append(h("span", null, "Lugar del texto"), lts, alb); oz.append(lt);
      if (b.te){
        var ta = h("div", "q-ll"), tr = h("input", "q-alt"), tw = h("div", "q-altb"); tr.type = "range"; tr.min = 60; tr.max = 150; tr.step = 5; tr.value = b.tz || 100; tr.setAttribute("aria-label", "Tamaño del texto");
        tr.oninput = function(){ b.tz = +tr.value; clearTimeout(tTxt); tTxt = setTimeout(function(){ asegurarTapa(); cambio(); }, 200); };
        tw.append(h("small", null, "Más chico"), tr, h("small", null, "Más grande")); ta.append(h("span", null, "Tamaño del texto"), tw); oz.append(ta);
      }
      opz("Hacia dónde va el texto", "ta", [["izq", "Izquierda"], ["centro", "Centro"], ["der", "Derecha"]], b.te === "titular" ? "centro" : "izq"); var llTa = oz.lastChild;
      opz("Color del texto", "tc", [["auto", "Auto"], ["claro", "Blanco"], ["oscuro", "Oscuro"]], "auto"); verTz();
      var lk = h("div", "q-ll q-lk"), li = h("input"), la = h("label", null, "Al tocar la foto, lleva a"), lc = h("div", "q-pc");
      li.type = "text"; li.inputMode = "url"; li.value = b.link || ""; li.placeholder = "https://";
      li.oninput = function(){ b.link = li.value.trim(); cambio(); };
      li.onchange = function(){ var v = li.value.trim(); if (v && !/^(https?:|mailto:)/i.test(v) && /^[^\s]+\.[^\s]+$/.test(v)) v = "https://" + v; b.link = v; pintarB(); cambio(); };
      (ED_CANAL === "min" ? [["Tienda", TIENDA], ["Novedades", TIENDA + "/novedades/"], ["WhatsApp", WA]] : [["Catálogo", WEB], ["WhatsApp", WA]]).forEach(function(x){
        lc.append(btn(b.link === x[1] ? "q-on" : "", x[0], function(){ b.link = x[1]; pintarB(); cambio(); }));
      });
      la.append(li); lk.append(la, lc, h("p", "q-hint", "Se puede tocar toda la foto, también el botón.")); fb.append(lk);
      var tb = h("div", "q-ll"), tbl = h("div", "q-pc q-tb"); (b.te ? [["mocka", "Nervo"]] : []).concat(TIPOSB).forEach(function(x){ tbl.append(btn((b.bs || (b.te ? "mocka" : "lleno")) === x[0] ? "q-on" : "", x[1], function(){ b.bs = x[0]; pintarB(); cambio(); })); });
      tb.append(h("span", null, "Tipo de botón"), tbl); oz.append(tb);
      var verTz0 = verTz; verTz = function(){ verTz0(); tb.hidden = !vt(b, "bt") || conDer(b); llTa.hidden = b.te === "editorial" && !!vt(b, "dr"); }; verTz();
      function opc(t, L, es){
        var sg = h("div", "q-seg q-lg"), ll = h("div", "q-ll");
        L.forEach(function(x){ sg.append(btn(es(x[0]) ? "q-on" : "", x[1], function(){ b.lg = x[0]; if (x[0] !== "no") b.ancho = 100; pintarB(); cambio(); })); });
        ll.className = "q-ll q-lgm"; ll.append(h("span", null, t), sg); fb.append(ll);
      }
      var lg = b.lg || "no", enFoto = lg !== "no" && lg !== "menu";
      opc("Arriba del mail", [["auto", "Logo en la foto"], ["menu", "Logo y menú"], ["no", "Clásico"]], function(k){ return k === "auto" ? enFoto : k === lg; });
      if (enFoto) opc("Color del logo", [["auto", "Auto"], ["claro", "Blanco"], ["oscuro", "Oscuro"]], function(k){ return k === lg; });
      if (lg === "menu"){
        var lml = alin(b, "izq", "ml", "Logo"); lml.className = "q-ll q-lgm"; fb.append(lml);
        var mm = h("div", "q-ll q-mn q-lgm"); mm.append(h("span", null, "Menú (texto y a dónde lleva). Dejá vacío el que no quieras."));
        var ML = clon(menuDe(b, ED_CANAL)); while (ML.length < 3) ML.push(["", ""]);
        ML.forEach(function(x){
          var r = h("div", "q-mr"), i1 = h("input"), i2 = h("input"); i1.type = i2.type = "text"; i1.value = x[0]; i2.value = x[1]; i1.maxLength = 14; i1.placeholder = "Texto"; i2.placeholder = "https://"; i1.setAttribute("aria-label", "Texto del menú"); i2.setAttribute("aria-label", "Link del menú");
          i1.oninput = i2.oninput = function(){ x[0] = i1.value.trim(); x[1] = i2.value.trim(); b.menu = ML; cambio(); };
          r.append(i1, i2); mm.append(r);
        });
        fb.append(mm);
      }
      if (b.lg && b.lg !== "no" && d.bloques.filter(function(x){ return x.t !== "logo"; })[0] !== b) fb.append(h("p", "q-hint q-ll q-lgm", "Para que salga así, la foto tiene que ser la primera parte del mail."));
    }
    function asegurarTapa(){
      d.bloques.forEach(function(x){ if (x.t === "banner" && /^En tapa · /.test(x.pie || "")) x.pie = ""; });
      var b = bFoto(); if (!b || !b.foto) return;
      if (b.lg == null && !(d.historial || []).some(function(x){ return !x.prueba; })){ b.lg = "menu"; b.ancho = 100; }
      if (!(logoEnFoto(b) || conTexto(b)) || b.lgDe === claveTapa(b)) return;
      var k = claveTapa(b);
      armarTapa(b).then(function(){ if (claveTapa(b) === k) cambio(); }, function(){});
      clearTimeout(tSub); tSub = setTimeout(function(){
        if (claveTapa(b) !== k) return;
        subirTapa(b).then(function(u){ if (claveTapa(b) !== k || b.lgDe === k) return; b.lgFoto = u; b.lgDe = k; cambio(); }, function(){ toast("No se pudo preparar la foto. Fijate la conexión y volvé a abrir el mail."); });
      }, 1200);
    }

    // estilo general
    var s3 = sec("4 · Colores del mail");
    var g3 = h("div", "q-two");
    g3.append(colorIn("Fondo del mail", d.estilo, "fondo", EST0.fondo), colorIn("Fondo de afuera", d.estilo, "afuera", EST0.afuera),
      colorIn("Letra principal", d.estilo, "tinta", EST0.tinta), colorIn("Letra fina y detalles", d.estilo, "acento", EST0.acento),
      colorIn("Texto común", d.estilo, "texto", EST0.texto), colorIn("Líneas", d.estilo, "linea", EST0.linea));
    var pals = h("div", "q-pal");
    [["Marfil", "#FBF9F6", "#F2EEE8", "#35261E", "#5A483D", "#6A4531", "#DDD0C0"], ["Arena", "#F1E9DF", "#DDD0C0", "#35261E", "#4F4036", "#55523A", "#CFBFAD"], ["Claro", "#FFFFFF", "#F5F0E9", "#35261E", "#5A483D", "#55523A", "#DDD0C0"]].forEach(function(x){
      var K = ["fondo", "afuera", "tinta", "texto", "acento", "linea"], b = btn("", null, function(){ K.forEach(function(k, i){ d.estilo[k] = x[i + 1]; }); [].forEach.call(g3.children, function(c){ if (c._pon) c._pon(); }); cambio(); verPal(); }), m = h("span");
      [1, 2, 3, 5].forEach(function(i){ var c = h("i"); c.style.setProperty("background", x[i], "important"); m.append(c); }); b._es = function(){ return K.every(function(k, i){ return hex(d.estilo[k], "").toUpperCase() === x[i + 1]; }); }; b.append(m, h("b", null, x[0])); pals.append(b);
    });
    function verPal(){ [].forEach.call(pals.children, function(b){ b.className = b._es() ? "q-on" : ""; }); }
    g3.addEventListener("input", verPal); verPal(); g3.className = "q-cxc";
    s3.append(h("p", "q-hint", "Elegí una combinación de Nervo, o cambiá un color solo."), pals, g3, h("p", "q-hint", "Escribí el código del color (ej: #F3E8DF) o tocá el cuadradito para elegirlo."));

    var sal = sec("Alinear todo el mail"), sgT = h("div", "q-seg q-al");
    [["izq", "Izquierda"], ["centro", "Centro"], ["der", "Derecha"]].forEach(function(x){ sgT.append(btn("", x[1], function(){ d.bloques.forEach(function(y){ if (["titulo", "texto", "frase", "productos", "botones", "condiciones", "cupon", "guia"].indexOf(y.t) >= 0) y.al = x[0]; }); pintarB(); cambio(); verAl(); })); });
    function verAl(){ var L = d.bloques.filter(function(y){ return ["titulo", "texto", "productos", "frase", "botones"].indexOf(y.t) >= 0; }); [].forEach.call(sgT.children, function(c, i){ var v = ["izq", "centro", "der"][i]; c.className = L.length && L.every(function(y){ return (y.al || (y.t === "botones" ? "centro" : "izq")) === v; }) ? "q-on" : ""; }); }
    sal.append(sgT, h("p", "q-hint", "Mueve todas las partes juntas. Después podés cambiar una sola desde Contenido.")); verAl(); ef._verAl = verAl;
    // bloques
    var s4 = sec("5 · Partes del mail", btn("q-sec", "Volver al predeterminado", function(){
      if (!confirm("¿Volver al diseño predeterminado? Se pierden los cambios de diseño de este mail.")) return;
      d.bloques = predet(d); d.estilo = clon(EST0); delete d.marca; modernizar(d); llenarAuto(); pintarB(); cambio(); toast("Listo, volvió al predeterminado");
    }));
    var volverP = s4.querySelector("h5 .q-sec"); if (volverP) s3.append(volverP);
    var lb = h("div", "q-bl"); s4.append(lb);
    var add = btn("q-sec q-add", "+ Agregar una parte", function(){
      var P = popup("¿Qué parte querés sumar?"), g = h("div", "q-tp");
      ["banner", "titulo", "texto", "productos", "cupon", "frase", "botones", "condiciones", "espacio", "linea", "logo"].forEach(function(t){
        var b = btn("", null, function(){ P.p.remove(); d.bloques.push(nuevoBloque(t)); ABIERTO = d.bloques.length - 1; pintarB(); cambio(); });
        b.append(h("span", null, BQ[t][0]), h("b", null, BQ[t][1])); g.append(b);
      });
      P.i.append(g);
    });
    s4.append(add, h("p", "q-hint", "Con las flechas cambiás el orden. ⧉ duplica la parte y ✕ la saca."));

    function resumen(b){
      if (b.t === "titulo") return fechaTxt((b.a || "") + " " + (b.b || ""));
      if (b.t === "texto" || b.t === "frase") return String(b.txt || "").slice(0, 60);
      if (b.t === "banner") return b.foto ? (b.pie || "Con foto") + " · " + (b.ancho || 100) + "%" : "Sin foto";
      if (b.t === "productos") return (b.items || []).length + (ED_CANAL === "min" ? " productos" : " lámparas");
      if (b.t === "pedido") return "Se completa solo con lo de cada persona";
      if (b.t === "guia") return "Se completa solo con el envío de cada persona";
      if (b.t === "cupon") return [b.cod, b.txt].filter(Boolean).join(" · ");
      if (b.t === "botones") return [b.b1, b.b2].filter(Boolean).join(" · ");
      if (b.t === "condiciones") return (b.items || []).map(function(x){ return x[0]; }).join(" · ");
      if (b.t === "espacio") return (b.alto || 24) + " px";
      return "";
    }
    function pintarB(){
      marcarPartes(d); asegurarTapa(); pintarFoto(); lb.innerHTML = "";
      d.bloques.forEach(function(b, i){
        var cd = h("div", "q-bk" + (ABIERTO === i ? " q-op" : "")), hd = h("div", "q-bh");
        var nm = h("div", "q-bn"); nm.append(h("i", null, (BQ[b.t] || ["?"])[0]), h("b", null, (BQ[b.t] || ["", b.t])[1]), h("small", null, resumen(b)));
        nm.onclick = function(){ if (b !== bFoto()) return; ABIERTO = ABIERTO === i ? -1 : i; pintarB(); };
        var ac = h("div", "q-ba");
        ac.append(
          btn("", "↑", function(){ if (!i) return; var x = d.bloques.splice(i, 1)[0]; d.bloques.splice(i - 1, 0, x); if (ABIERTO === i) ABIERTO = i - 1; pintarB(); cambio(); }),
          btn("", "↓", function(){ if (i >= d.bloques.length - 1) return; var x = d.bloques.splice(i, 1)[0]; d.bloques.splice(i + 1, 0, x); if (ABIERTO === i) ABIERTO = i + 1; pintarB(); cambio(); }),
          btn("", "⧉", function(){ d.bloques.splice(i + 1, 0, clon(b)); ABIERTO = i + 1; pintarB(); cambio(); toast("Parte duplicada"); }),
          btn("", "✕", function(){ if (!confirm("¿Sacar esta parte del mail?")) return; d.bloques.splice(i, 1); ABIERTO = -1; pintarB(); cambio(); }));
        [].forEach.call(ac.children, function(x, j){ x.setAttribute("aria-label", ["Subir", "Bajar", "Duplicar", "Sacar"][j]); }); ac.children[0].title = "Subir"; ac.children[1].title = "Bajar"; ac.children[2].title = "Duplicar"; ac.children[3].title = "Sacar";
        if (b.t !== "pie") ac.insertBefore(ojito(!b.oculto, "esta parte", function(){ if (b.oculto) delete b.oculto; else b.oculto = true; pintarB(); cambio(); }), ac.firstChild);
        if (b.oculto && b.t !== "pie") cd.className += " q-oc";
        hd.append(nm, ac); cd.append(hd);
        if (ABIERTO === i){ var bd = h("div", "q-bb"); campos(b, bd); cd.append(bd); }
        cd.setAttribute("data-u", b.uid); lb.append(cd);
      });
      if (ef._al) ef._al(ABIERTO); if (ef._verAl) ef._verAl();
    }
    function campos(b, bd){
      if (b.t === "logo"){
        bd.append(alin(b), txt("Texto al lado del logo (un renglón por línea)", b, "sub", true, "Mayorista\n{Mes} {año}"), h("p", "q-hint", "{Mes} y {año} se completan solos."));
      } else if (b.t === "banner"){
        var pv = h("div", "q-drop"); bd.append(pv);
        function pp(){ pv.innerHTML = ""; if (b.foto){ var im = h("img"); im.src = b.foto; im.style.width = (b.ancho || 100) + "%"; im.style.margin = "0 auto 8px"; pv.append(im); } else pv.append(h("span", null, "Todavía no tiene foto")); }
        pp();
        var r1 = h("div", "q-pc");
        r1.append(btn("", "Elegir del catálogo", function(){ elegirFoto(function(u, p){ b.foto = u; pp(); pintarB(); cambio(); }); }),
          btn("", "Subir una foto", function(){ subir(function(u){ fotoPropia(b, u); pp(); pintarB(); cambio(); }); }));
        bd.append(r1);
        var l = h("label", null, "Ancho del banner: " + (b.ancho || 100) + "%"), rg = h("input"); rg.type = "range"; rg.min = 30; rg.max = 100; rg.step = 5; rg.value = b.ancho || 100;
        rg.oninput = function(){ b.ancho = +rg.value; l.firstChild.textContent = "Ancho del banner: " + rg.value + "%"; pp(); cambio(); }; l.append(rg); bd.append(l);
        bd.append(alin(b), txt("Texto chiquito abajo de la foto (opcional)", b, "pie", false, "Ej: Colgante Ravenna"), txt("Al tocar la foto va a… (opcional)", b, "link", false, WEB));
      } else if (b.t === "titulo"){
        bd.append(txt("Etiqueta chiquita de arriba", b, "et", false, "Catálogo del mes"), txt("Título (letra gruesa)", b, "a", false, "Ya está el catálogo"), txt("Sigue en letra fina (opcional)", b, "b", false, "de {mes}"),
          alin(b), tama(b, 40));
        var g = h("div", "q-two"); g.append(colorIn("Color letra gruesa", b, "col", estilo(d).tinta), colorIn("Color letra fina", b, "col2", estilo(d).acento)); bd.append(g);
        bd.append(h("p", "q-hint", "{nombre} y {mes} se completan solos."));
      } else if (b.t === "texto"){
        bd.append(txt("Texto", b, "txt", true, "Hola {nombre}! …"), h("p", "q-hint", "Dejá una línea en blanco para separar párrafos. {nombre} se cambia por el nombre de cada cliente."), alin(b), tama(b, 15), colorIn("Color", b, "col", estilo(d).texto));
      } else if (b.t === "cupon"){
        bd.append(txt("Código", b, "cod", false, "NERVO10"), txt("Qué da", b, "txt", false, "10% off en toda la tienda"), txt("Hasta cuándo (opcional)", b, "hasta", false, "Válido hasta el domingo"), alin(b, "centro"),
          h("p", "q-hint", ED_CANAL === "min" ? "Acordate de crear el mismo cupón en Tienda Nube (Descuentos → Cupones)." : "Poné el código que van a usar en el pedido."));
      } else if (b.t === "frase"){
        bd.append(txt("Frase", b, "txt", false), alin(b), tama(b, 20), colorIn("Color", b, "col", estilo(d).acento));
      } else if (b.t === "botones"){
        var tpb, tpl = h("div", "q-pc q-tb"); [["clasico", "Clásico"]].concat(TIPOSB).forEach(function(x){ tpl.append(btn((b.bs || "clasico") === x[0] ? "q-on" : "", x[1], function(){ b.bs = x[0]; pintarB(); cambio(); })); }); tpb = h("div", "q-tbl"); tpb.append(h("span", null, "Tipo de botón"), tpl); bd.append(tpb);
        var g1 = h("div", "q-two"); g1.append(txt("Botón oscuro", b, "b1"), txt("Lleva a", b, "l1", false, WEB));
        var g2 = h("div", "q-two"); g2.append(txt("Botón claro (opcional)", b, "b2"), txt("Lleva a", b, "l2", false, WA));
        var at = h("div", "q-pc"); at.append(h("span", "q-hint", "Atajos:"));
        (ED_CANAL === "min" ? [["Tienda", TIENDA], ["WhatsApp", WA]] : [["Catálogo", WEB], ["WhatsApp", WA]]).forEach(function(x){ at.append(btn("", x[0], function(){ b.l1 = x[1]; pintarB(); cambio(); })); });
        bd.append(g1, g2, at, alin(b, "centro"));
      } else if (b.t === "condiciones"){
        var ls = h("div", "q-pl");
        function pc(){
          ls.innerHTML = "";
          b.items.forEach(function(x, j){
            var r = h("div", "q-ci"), a = h("input"), t = h("input"); a.type = t.type = "text"; a.value = x[0] || ""; t.value = x[1] || ""; a.placeholder = "Título"; t.placeholder = "Texto";
            a.oninput = function(){ x[0] = a.value; cambio(); }; t.oninput = function(){ x[1] = t.value; cambio(); };
            r.append(a, t, btn("q-rm", "×", function(){ b.items.splice(j, 1); pc(); cambio(); })); ls.append(r);
          });
        }
        pc(); bd.append(ls, btn("q-sec", "+ Sumar condición", function(){ b.items.push(["", ""]); pc(); cambio(); }), alin(b, "centro"));
      } else if (b.t === "productos"){
        bd.append(txt("Título de la sección", b, "tit", false, "Selección del mes"));
        var pl = h("div", "q-pl"); bd.append(pl);
        function pp2(){
          pl.innerHTML = "";
          if (!b.items.length) pl.append(h("p", "q-hint", b.auto ? "Cargando las lámparas del catálogo…" : "Sumá lámparas del catálogo."));
          b.items.forEach(function(p, j){
            var r = h("div", "q-pi"), im = h("img"); im.src = p.foto; im.title = "Cambiar foto"; im.style.cursor = "pointer";
            im.onclick = function(){ elegirFoto(function(u){ p.foto = u; pp2(); cambio(); }, p.id); };
            var mid = h("div"), nmI = h("input"); nmI.type = "text"; nmI.value = p.nombre || ""; nmI.oninput = function(){ p.nombre = nmI.value; cambio(); };
            var tg = h("input"); tg.type = "text"; tg.placeholder = "Etiqueta (Nuevo, Best seller…)"; tg.value = p.tag || ""; tg.oninput = function(){ p.tag = tg.value; cambio(); };
            var fb = btn("q-mini", "Cambiar foto", function(){ elegirFoto(function(u){ p.foto = u; pp2(); cambio(); }, p.id); });
            var lk = h("input"); lk.type = "url"; lk.placeholder = "Link (vacío = la ficha de este producto)"; lk.value = p.link || ""; lk.oninput = function(){ p.link = lk.value.trim(); cambio(); };
            mid.append(nmI, tg, lk, fb);
            var mv = h("div", "q-ba");
            mv.append(btn("", "↑", function(){ if (!j) return; b.items.splice(j - 1, 0, b.items.splice(j, 1)[0]); pp2(); cambio(); }),
              btn("", "↓", function(){ if (j >= b.items.length - 1) return; b.items.splice(j + 1, 0, b.items.splice(j, 1)[0]); pp2(); cambio(); }),
              btn("", "✕", function(){ b.items.splice(j, 1); pp2(); cambio(); }));
            r.append(im, mid, mv); pl.append(r);
          });
        }
        pp2(); b._pintar = pp2;
        var sw = h("div", "q-ll"), swg = h("div", "q-seg q-lg"); sw.append(h("span", null, "Cómo se ven en el celu"), swg); /* de a dos (como siempre) o una grande y dos */
        [["", "De a dos"], ["grande", "Una grande y dos"]].forEach(function(x){ var bb = btn((b.cel || "") === x[0] ? "q-on" : "", x[1], function(){ b.cel = x[0]; [].forEach.call(swg.children, function(y){ y.className = y === bb ? "q-on" : ""; }); cambio(); }); swg.append(bb); });
        var r2 = h("div", "q-pc"); r2.append(btn("", "+ Sumar lámpara", function(){
          elegirProd2(function(p){ b.items.push(itemDe(p)); pp2(); pintarB(); cambio(); });
        }));
        bd.append(r2, sw, alin(b, "izq", "al", "Título y nombres"), h("p", "q-hint", ED_CANAL === "min" ? "Cada producto lleva a su página en la tienda. Tocá la foto para elegir otra. Los mails salen sin precios." : "Tocá la foto para elegir otra de esa lámpara. "));
      } else if (b.t === "guia"){
        bd.append(txt("Título", b, "tit", false), alin(b, "centro"), h("p", "q-hint", "El código y el transporte se completan solos con los de cada persona. Lo que ves ahora es un ejemplo."));
      } else if (b.t === "pedido"){
        bd.append(txt("Título", b, "tit", false), alin(b, "izq", "al", "Título"), h("p", "q-hint", d.tipo === "visita" ? "Acá van hasta 3 productos que miró cada persona, con el link. Lo que ves ahora es un ejemplo." : "Acá van la foto, el nombre y la cantidad de lo que eligió cada persona. Lo que ves ahora es un ejemplo."));
      } else if (b.t === "espacio"){
        var l2 = h("label", null, "Alto: " + (b.alto || 24) + " px"), rg2 = h("input"); rg2.type = "range"; rg2.min = 4; rg2.max = 120; rg2.step = 4; rg2.value = b.alto || 24;
        rg2.oninput = function(){ b.alto = +rg2.value; l2.firstChild.textContent = "Alto: " + rg2.value + " px"; cambio(); }; l2.append(rg2); bd.append(l2);
      } else if (b.t === "linea"){
        bd.append(h("p", "q-hint", "Una línea finita para separar. El color se cambia en \"Colores del mail\" → Líneas."));
      } else if (b.t === "pie"){
        bd.append(alin(b, "centro"), h("p", "q-hint", "Va solo: logo, links al catálogo, WhatsApp y tienda, y el link para darse de baja (así no es spam)."));
      }
    }
    function subir(listo){
      var fi = h("input"); fi.type = "file"; fi.accept = "image/*";
      fi.onchange = function(){ var f = fi.files[0]; if (!f) return; toast("Subiendo foto…"); subirFoto(f).then(function(u){ listo(u); toast("Foto cargada"); }, function(e){ toast("No se pudo subir: " + (e && e.message || e)); }); };
      fi.click();
    }
    function elegirProd2(listo){
      var P = popup("Elegí una lámpara"), q = h("input"); q.placeholder = "Buscar…"; P.hd.insertBefore(q, P.hd.children[1]);
      var g = h("div", "q-ig"); P.i.append(g); g.append(h("p", "q-hint", "Cargando catálogo…"));
      catalogo2().then(function(L){
        function lleno(){
          g.innerHTML = ""; var qq = N(q.value);
          L.filter(function(p){ return !qq || N(p.nombre).indexOf(qq) >= 0; }).forEach(function(p){
            var b = btn("", null, function(){ P.p.remove(); listo(p); }), im = h("img"); im.src = p.foto; im.loading = "lazy";
            b.append(im, h("span", null, p.nombre + (p.tag ? " · " + p.tag : ""))); g.append(b);
          });
        }
        q.oninput = lleno; lleno();
      });
    }
    function elegirFoto(listo, idProd){
      var P = popup(idProd ? "Elegí la foto" : "Elegí una foto del catálogo"), q = h("input"); q.placeholder = "Buscar lámpara…"; P.hd.insertBefore(q, P.hd.children[1]);
      var g = h("div", "q-ig"); P.i.append(g); g.append(h("p", "q-hint", "Cargando fotos…"));
      var up = btn("q-sec", "Subir otra", function(){ P.p.remove(); subir(function(u){ listo(u, null); }); }); P.hd.insertBefore(up, P.hd.lastChild);
      catalogo2().then(function(L){
        function lleno(){
          g.innerHTML = ""; var qq = N(q.value);
          var M = L.filter(function(p){ return qq ? N(p.nombre).indexOf(qq) >= 0 : (idProd ? p.id === idProd : true); });
          if (!M.length) M = L;
          M.forEach(function(p){
            p.fotos.forEach(function(u, k){
              if (!qq && !idProd && k > 0) return;
              var b = btn("", null, function(){ P.p.remove(); listo(u, p); }), im = h("img"); im.src = u; im.loading = "lazy";
              b.append(im, h("span", null, p.nombre + (p.fotos.length > 1 ? " · " + (k + 1) : ""))); g.append(b);
            });
          });
          if (!qq && !idProd) g.append(h("p", "q-hint", "Buscá una lámpara para ver todas sus fotos."));
        }
        q.oninput = lleno; lleno();
      });
    }
    function llenarAuto(){
      var pend = visibles(d.bloques).filter(function(b){ return (b.t === "pedido" && !(b.ej || []).length) || (b.t === "productos" && b.auto && !(b.items || []).length) || (b.t === "banner" && !b.foto && b.auto !== false); });
      if (!pend.length) return;
      catalogo2().then(function(L){
        if (!L.length) return;
        var def = porDefecto(L, d.tipo), cambiado = false;
        d.bloques.forEach(function(b){
          if (b.t === "pedido" && !(b.ej || []).length){ b.ej = L.filter(function(p){ return p.stock !== 0 && /^(colgante|velador)/i.test(p.nombre) && !/preventa/i.test(p.nombre) && !def.some(function(x){ return x.id === p.id || x.nombre === p.nombre; }); }).slice(0, 2).map(function(p, i){ return { nombre: p.nombre, foto: p.foto, precio: String(p.precio || "").replace(/^Desde /, ""), cant: d.tipo === "visita" ? 1 : i + 1, link: p.link }; }); cambiado = true; }
          else if (b.t === "productos" && b.auto && !(b.items || []).length){ b.items = clon(def); b.auto = false; cambiado = true; if (b._pintar) b._pintar(); }
          else if (b.t === "banner" && !b.foto && b.auto !== false){
            var p = L.filter(function(x){ return x.id === (def[0] || {}).id; })[0] || L[0];
            b.foto = p.fotos[0]; b.auto = false; cambiado = true;
          }
        });
        if (cambiado){ pintarB(); cambio(); }
      });
    }
    pintarB(); llenarAuto();
  }

  /* ---------- datos ---------- */
  function cargar(){
    return Promise.all([SB().from("mail_campanas").select("*").order("orden"), cargarProgMay()]).then(function(z){ return z[0]; }).then(function(r){ if (r.error){ toast("No se pudieron leer los mails"); ROWS = []; return; } ROWS = r.data || []; var M = { activos: "act", enfriando: "dor", dormidos: "dor", nuevos: "con" }; ROWS.forEach(function(x){ x.datos = x.datos || {}; marcarPartes(x.datos); fijo(x, x.datos, x.cambiado); conectarDos(); if (!x.datos.tipo) x.datos.tipo = tipoDe(x); if (M[x.datos.para]) x.datos.para = M[x.datos.para]; }); });
  }
  /* ---------- editar de a dos: se junta lo de cada una, parte por parte ---------- */
  function igual(a, b){
    if (a === b) return true; if (a == null || b == null) return a == null && b == null; if (typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
    var K = {}; Object.keys(a).concat(Object.keys(b)).forEach(function(k){ K[k] = 1; }); return Object.keys(K).every(function(k){ return igual(a[k], b[k]); });
  }
  function marcarPartes(d){ /* cada parte lleva su marca: las viejas por orden (igual en los dos aparatos), las nuevas única */
    var V = {}, N0 = {}; (d.bloques || []).forEach(function(b){ if (b.uid && !V[b.uid]){ V[b.uid] = 1; return; } var rep = !!b.uid, n = N0[b.t] = (N0[b.t] || 0) + 1, u = b.t + n; if (rep || V[u]) u = b.t + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); b.uid = u; V[u] = 1; }); return d;
  }
  function juntar3(o, m, s){ /* o: cómo estaba, m: lo mío, s: lo guardado por la otra */
    var r = {}, K = {}; o = o || {}; [m, s].forEach(function(x){ Object.keys(x || {}).forEach(function(k){ K[k] = 1; }); });
    Object.keys(K).forEach(function(k){
      var a = o[k], x = m[k], y = s[k], v;
      if (igual(x, a)) v = y; else if (igual(y, a) || igual(x, y)) v = x;
      else if (k === "bloques") v = juntarPartes(a || [], x || [], y || []);
      else if (k === "historial"){ v = (x || []).filter(function(q){ return !(a || []).some(function(w){ return igual(w, q); }) && !(y || []).some(function(w){ return igual(w, q); }); }).concat(y || []); }
      else if (x && y && typeof x === "object" && typeof y === "object" && !Array.isArray(x) && !Array.isArray(y)) v = juntar3(a, x, y);
      else v = x;
      if (v !== undefined) r[k] = v;
    });
    return r;
  }
  function juntarPartes(o, m, s){
    var de = function(L){ var r = {}; L.forEach(function(b){ r[b.uid] = b; }); return r; }, O = de(o), M = de(m), S0 = de(s), or = function(L){ return L.map(function(b){ return b.uid; }).filter(function(u){ return O[u] && M[u] && S0[u]; }).join(); };
    var guia = or(m) !== or(o) ? m : s, otra = guia === m ? s : m, R = [];
    function va(u){ var a = O[u], x = M[u], y = S0[u]; if (x && y) return juntar3(a, x, y); if (!a) return x || y; if (!x && !y) return null; return x ? (igual(x, a) ? null : x) : (igual(y, a) ? null : y); }
    guia.forEach(function(b){ var v = va(b.uid); if (v) R.push(v); });
    otra.forEach(function(b, i){ if (R.some(function(r){ return r.uid === b.uid; }) || guia.some(function(g){ return g.uid === b.uid; })) return; var v = va(b.uid); if (!v) return; var p = i ? R.findIndex(function(r){ return r.uid === otra[i - 1].uid; }) : -1; R.splice(p + 1, 0, v); });
    return R;
  }
  function volcar(d, n){ /* cambia el mail abierto sin soltar las partes que ya están en pantalla */
    var P = {}; (d.bloques || []).forEach(function(b){ P[b.uid] = b; });
    function pasa(a, b){ Object.keys(a).forEach(function(k){ if (!(k in b) && k.charAt(0) !== "_") delete a[k]; }); Object.keys(b).forEach(function(k){ if (!igual(a[k], b[k])) a[k] = b[k]; }); return a; }
    var nb = (n.bloques || []).map(function(b){ return P[b.uid] ? pasa(P[b.uid], b) : b; }), x = Object.assign({}, n); delete x.bloques; var bl = d.bloques; pasa(d, Object.assign({}, x, bl ? { bloques: bl } : {}));
    if (n.bloques){ if (bl){ bl.length = 0; nb.forEach(function(b){ bl.push(b); }); } else d.bloques = nb; }
  }
  function limpio(d){ return JSON.parse(JSON.stringify(d, function(k, v){ return k.charAt(0) === "_" ? undefined : v; })); }
  function fijo(row, d, c){ Object.defineProperty(row, "_o", { value: JSON.stringify(d), writable: true, configurable: true }); Object.defineProperty(row, "_c", { value: c === undefined ? null : c, writable: true, configurable: true }); }
  function entra(row, z){ /* z: lo que está guardado. Devuelve true si trajo algo nuevo */
    var s = marcarPartes(z.datos || {}); marcarPartes(row.datos); var mio = limpio(row.datos), n = juntar3(row._o ? JSON.parse(row._o) : s, mio, s); fijo(row, s, z.cambiado); row.cambiado = z.cambiado; row.por = z.por;
    if (igual(n, mio)) return false; volcar(row.datos, n); return true;
  }
  function traer(row){ return SB().from("mail_campanas").select("cambiado").eq("id", row.id).then(function(r){ /* primero solo la hora: casi no consume */ return r.error || !r.data || !r.data[0] || r.data[0].cambiado === row._c ? {} : SB().from("mail_campanas").select("datos,cambiado,por").eq("id", row.id); }).then(function(r){ if (r.error || !r.data || !r.data[0]) return false; var hay = entra(row, r.data[0]); if (hay && EDV && EDV.row === row) EDV.llego(); return hay; }, function(){ return false; }); }
  function guardar(row){ var q = (row._q || Promise.resolve()).catch(function(){}).then(function(){ return guardar1(row, 0); }); Object.defineProperty(row, "_q", { value: q, writable: true, configurable: true }); return q; }
  function guardar1(row, vez){
    marcarPartes(row.datos); var d = limpio(row.datos), ahora = new Date().toISOString();
    if (row._c !== undefined && igual(d, JSON.parse(row._o))) return Promise.resolve();
    function mal(r){ toast("No se pudo guardar: " + r.error.message); throw r.error; }
    function bien(c){ fijo(row, d, c); row.cambiado = c; row.por = SOY; if (RES){ var rs = JSON.parse(JSON.stringify(resumen(row))), ix = RES.findIndex(function(x){ return x.id === row.id; }); if (ix >= 0) RES[ix] = rs; else RES.push(rs); } avisarDos(row.id); }
    if (row._c === undefined) return SB().from("mail_campanas").insert({ id: row.id, orden: row.orden || 0, datos: d, cambiado: ahora, por: SOY }).select("cambiado").then(function(r){ if (r.error && r.error.code === "23505") return SB().from("mail_campanas").select("datos,cambiado,por").eq("id", row.id).then(function(z){ if (z.error || !z.data || !z.data[0]) mal(r); entra(row, z.data[0]); return guardar1(row, vez + 1); }); if (r.error) mal(r); bien(r.data && r.data[0] ? r.data[0].cambiado : ahora); });
    var up = SB().from("mail_campanas").update({ orden: row.orden || 0, datos: d, cambiado: ahora, por: SOY }).eq("id", row.id); return (row._c === null ? up.is("cambiado", null) : up.eq("cambiado", row._c)).select("cambiado").then(function(r){
      if (r.error) mal(r); if (r.data && r.data.length) return bien(r.data[0].cambiado);
      if (vez > 5) mal({ error: new Error("probá de nuevo en unos segundos") });
      return SB().from("mail_campanas").select("datos,cambiado,por").eq("id", row.id).then(function(z){ if (z.error) mal(z); if (!z.data || !z.data[0]) mal({ error: new Error("este mail ya no está") }); /* la otra guardó antes: se junta y se guarda todo */
        if (entra(row, z.data[0]) && EDV && EDV.row === row) EDV.llego(); return guardar1(row, vez + 1); });
    });
  }
  /* aviso entre aparatos y quién está en cada mail */
  var EDV = null, DOS = null, YOD = Math.random().toString(36).slice(2, 9), GENTE = [], tLista = null;
  function avisarDos(id){ try { if (DOS) DOS.send({ type: "broadcast", event: "mail", payload: { id: id, de: YOD } }); } catch(e){} }
  function presente(){ try { if (DOS && DOS._ya) DOS.track({ id: EDV ? EDV.row.id : "", de: YOD, m: SOY }); } catch(e){} }
  function conectarDos(){
    if (DOS || !SOY || !SB().channel) return;
    try {
      DOS = SB().channel("nervo-mails", { config: { presence: { key: YOD } } });
      DOS.on("broadcast", { event: "mail" }, function(p){ var x = p.payload || {}; if (!x.id || x.de === YOD) return; var r = (ROWS || []).find(function(q){ return q.id === x.id; }); if (r && (!EDV || EDV.row === r)) traer(r).then(function(hay){ if (hay && !EDV) relista(); }); else if (!r) nuevoAfuera(x.id); });
      DOS.on("presence", { event: "sync" }, function(){ var s = DOS.presenceState(); GENTE = []; Object.keys(s).forEach(function(k){ var x = s[k][s[k].length - 1]; if (x && x.de !== YOD && x.id) GENTE.push(x); }); if (EDV) EDV.gente(); });
      DOS.subscribe(function(s){ DOS._ya = s === "SUBSCRIBED"; if (DOS._ya) presente(); });
    } catch(e){ DOS = null; }
  }
  function relista(){ clearTimeout(tLista); tLista = setTimeout(function(){ if (!EDV && document.getElementById("nvml") && !document.querySelector(".nvmp") && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "")){ var y = scrollY; pintar(); scrollTo(0, y); } }, 600); }
  function nuevoAfuera(id){ if (!ROWS) return; SB().from("mail_campanas").select("*").eq("id", id).then(function(r){ var x = r.data && r.data[0]; if (!x || ROWS.some(function(q){ return q.id === id; })) return; x.datos = x.datos || {}; marcarPartes(x.datos); fijo(x, x.datos, x.cambiado); if (!x.datos.tipo) x.datos.tipo = tipoDe(x); ROWS.push(x); if (!EDV) relista(); }, function(){}); }
  setInterval(function(){ if (EDV && !document.hidden && EDV.E.isConnected) traer(EDV.row); }, 6000); /* por si se corta el aviso */
  document.addEventListener("visibilitychange", function(){ if (!document.hidden && EDV) traer(EDV.row); });
  function historialTodo(){
    var H = []; (ROWS || []).forEach(function(r){ if (canalDe(r.datos) !== CANAL) return; histDe(r).forEach(function(x){ H.push({ f: x.f, n: x.n, prueba: x.prueba, por: x.por, para: x.para, camp: r.datos.nombre || r.id, sim: x.sim, rid: r.id }); }); });
    return H.sort(function(a, b){ return a.f < b.f ? 1 : -1; });
  }

  /* ---------- pantalla principal ---------- */
  function pintar(){
    var box = document.getElementById("nvml"); if (!box) return;
    box.innerHTML = "";
    if (!ROWS){ box.append(h("p", "q-note", "Cargando…")); return; }
    var cn = h("div", "q-canal");
    [["min", "Minoristas"], ["may", "Mayoristas"]].forEach(function(x){ cn.append(btn(CANAL === x[0] ? "q-on" : "", x[1], function(){ if (CANAL === x[0]) return; ponerCanal(x[0]); BUS = ""; pintar(); })); });
    box.append(cn);
    if (CANAL === "min") return pintarMin(box);
    solapas(box);
    var T = todos(), sus = suscriptos().length, bajas = T.filter(function(c){ return conMail(c) && c.mailbaja; }).length, sin = T.filter(function(c){ return !conMail(c); }).length;
    if (VISTA === "camp") tarjetaMes(box);
    box.append(h("p", "q-note", sus + " reciben mails · " + bajas + (bajas === 1 ? " bloqueado" : " bloqueados") + " · " + sin + " sin mail cargado"));
    var NB = T.filter(function(c){ return c.mailbaja && c.mailbajapor === "persona" && c.mailbaja >= new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10); });
    if (NB.length && !(VISTA === "dest" && FIL === "baja")){ var av = h("p", "q-note"); av.append(h("b", null, NB.length === 1 ? (NB[0].nombre || "Un cliente") + " pidió no recibir más mails. " : NB.length + " clientes pidieron no recibir más mails. "), btn("", "Ver", function(){ VISTA = "dest"; FIL = "baja"; BUS = ""; pintar(); })); av.lastChild.style.cssText = "border:0;background:none;padding:6px 4px;font:inherit;font-weight:500;color:#A83258;text-decoration:underline;text-underline-offset:3px;cursor:pointer"; box.append(av); }
    if (VISTA === "camp") pintarCamp(box); else if (VISTA === "dest") pintarDest(box); else pintarHist(box);
  }
  /* ---------- carpetas por mes: se acomodan solas ---------- */
  var CARP = {}; /* carpeta abierta en cada canal */
  function esBase(r){ var d = r.datos; return !d.auto && (d.base === true || (d.base !== false && /^\s*base(?![a-záéíóúñ])/i.test(d.nombre || ""))); }
  function enviosDe(r){ return histDe(r).filter(function(x){ return !x.prueba && +x.n > 0; }); }
  function mesEnNombre(r){
    var n = String(r.datos.nombre || "").toLowerCase(), m = n.match(new RegExp("(?:^|[^a-záéíóúñ])(" + MES.join("|") + ")(?![a-záéíóúñ])")), f = !m && n.match(/(?:^|[^\d\/])(?:0?[1-9]|[12]\d|3[01])\/(0?[1-9]|1[0-2])(?![\d\/])/); if (f) m = [0, MES[f[1] - 1]]; if (!m) return "";
    var c = new Date(r.creado || parseInt(String(r.id).replace(/^mc_/, ""), 36) || Date.now()); if (isNaN(c) || c.getFullYear() < 2020 || c.getFullYear() > 2100) c = new Date();
    var i = MES.indexOf(m[1]), y = n.match(/\b(20\d\d)\b/); return (y ? +y[1] : c.getFullYear() + (i < c.getMonth() ? 1 : 0)) + "-" + ("0" + (i + 1)).slice(-2);
  }
  function carpetaDe(r){
    var d = r.datos, E, p; if (d.auto) return "auto"; if (esBase(r)) return "base"; if (d.carpetaFija && d.carpeta) return d.carpeta;
    if ((E = enviosDe(r)).length) return String(E[E.length - 1].f).slice(0, 7);
    if ((p = progVivo(r))) return diaCba(p.cuando).slice(0, 7);
    return (d.fecha || "").slice(0, 7) || d.carpeta || d.mes || mesEnNombre(r) || "sin";
  }
  function mesTxt(k){ var p = String(k).split("-"), m = MES[p[1] - 1] || ""; return m.charAt(0).toUpperCase() + m.slice(1) + " " + p[0]; }
  function carpTxt(k){ return k === "base" ? "Bases" : k === "auto" ? "Automáticos" : k === "sin" ? "Sin mes" : mesTxt(k); }
  function mesMas(k, n){ var p = k.split("-"), x = new Date(+p[0], p[1] - 1 + n, 1); return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2); }
  /* el cartel: verde enviado, amarillo programado, rosa para programar */
  function estadoDe(r){
    var d = r.datos, p = progVivo(r), x = progFallo(r), E = enviosDe(r);
    if (d.auto) return prendido(r) ? ["ok", "Encendido"] : ["off", "Apagado"];
    if (p) return ["prog", p.estado === "mandando" ? "Saliendo ahora" : "Programado · " + cuandoTxt(p.cuando, true)];
    if (x) return ["mal", x.estado === "vencido" || pasada(x) ? "No salió" : "Envío incompleto"];
    if (E.length && !(d.fecha && d.fecha > E[0].f)) return ["ok", "Enviado · " + fc(E[0].f).slice(0, 5)];
    if (esBase(r)) return ["base", "Base"];
    return ["falta", d.fecha ? "Para mandar · " + fc(d.fecha).slice(0, 5) : "Para programar"];
  }
  function elegirMes(titulo, k, lineas, si){
    var s = h("select"), l = h("label", null, "Mes"), k0 = claveMes(), L = []; for (var i = 0; i < 13; i++) L.push(mesMas(k0, i)); if (L.indexOf(k) < 0) L.unshift(k);
    L.forEach(function(x){ var o = h("option", null, mesTxt(x)); o.value = x; s.append(o); }); s.value = k; l.append(s);
    return preguntar(titulo, lineas.concat(l), [[si, 1, "q-pri"], ["Cancelar", null]]).then(function(v){ return v ? s.value : null; });
  }
  function moverA(r){
    var s = h("select", "q-mov"), k = carpetaDe(r), k0 = claveMes(), L = ["base"], i; s.setAttribute("aria-label", "Carpeta");
    for (i = -1; i < 12; i++) L.push(mesMas(k0, i)); if (L.indexOf(k) < 0) L.splice(1, 0, k);
    L.forEach(function(x){ var o = h("option", null, x === "sin" ? "Elegí la carpeta" : "Carpeta: " + carpTxt(x)); o.value = x; s.append(o); }); s.value = k;
    s.onchange = function(){ var d = r.datos, v = s.value; if (v === "sin") return; if (v === "base" && progVivo(r)){ s.value = k; return toast("Está programada: primero cancelá el envío"); } d.base = v === "base"; if (v === "base"){ delete d.carpeta; delete d.carpetaFija; d.fecha = ""; d.hora = ""; } else { d.carpeta = v; d.carpetaFija = true; } guardar(r).then(function(){ avisarMin(r); toast("Pasó a " + carpTxt(v)); CARP[CANAL] = v; pintar(); }, function(){}); };
    return s;
  }
  /* arranca en el mes de hoy; si no hay nada, en el próximo que tenga mails */
  function carpetaAbierta(K){
    var c = CARP[CANAL]; if (K.indexOf(c) >= 0) return c;
    var k0 = claveMes(), M = K.filter(function(x){ return /^\d/.test(x); }).sort(), F = M.filter(function(x){ return x >= k0; });
    return F[0] || M[M.length - 1] || K[0];
  }
  function pintarCarpetas(box, L){
    var G = {}; L.forEach(function(r){ var k = carpetaDe(r); (G[k] = G[k] || []).push(r); });
    if (CANAL === "min") G.auto = G.auto || [];
    var M = Object.keys(G).filter(function(x){ return /^\d/.test(x); }).sort().reverse(), K = ["base"].concat(M, G.sin ? ["sin"] : [], G.auto ? ["auto"] : []); G.base = G.base || [];
    var ab = carpetaAbierta(G.base.length ? K : K.slice(1).length ? K.slice(1) : K), fila = h("div", "q-cps");
    K.forEach(function(k){
      var b = btn("q-cp" + (k === ab ? " q-on" : ""), null, function(){ CARP[CANAL] = k; pintar(); }), n = G[k].length, C = {}, e = h("span", "q-cpe"); b.setAttribute("aria-pressed", k === ab ? "true" : "false");
      G[k].forEach(function(r){ var x = estadoDe(r)[0]; C[x] = (C[x] || 0) + 1; });
      b.append(h("b", null, carpTxt(k)), h("small", null, n + (n === 1 ? " mail" : " mails")));
      if (k !== "base") [["ok", k === "auto" ? "encendido" : "enviado"], ["prog", "programado"], ["falta", "para programar"], ["mal", "con problema"], ["off", "apagado"]].forEach(function(x){ if (!C[x[0]]) return; var s = h("i", "q-e-" + x[0], String(C[x[0]])), q = x[1] + (C[x[0]] > 1 && !/^(para|con)/.test(x[1]) ? "s" : ""); s.title = C[x[0]] + " " + q; s.setAttribute("aria-label", C[x[0]] + " " + q); e.append(s); });
      b.append(e); fila.append(b);
    });
    box.append(fila);
    if (ab !== "auto" && ab !== "base"){ var ley = h("p", "q-ley"); [["ok", "Enviado"], ["prog", "Programado"], ["falta", "Para programar"]].forEach(function(x){ var s = h("span"); s.append(h("i", "q-e-" + x[0]), x[1]); ley.append(s); }); box.append(ley); }
    var tx = ab === "base" ? "Son tus moldes: no se mandan. Tocá Duplicar y elegí el mes." : ab === "auto" ? "Salen solos cuando pasa algo en la tienda. " + (ROWS.some(prendido) ? "Los encendidos lo dicen en su tarjeta." : "Hoy están todos apagados: no se manda ninguno.") : ab === "sin" ? "Elegí en cada uno a qué mes va." : "";
    if (tx) box.append(h("p", "q-note", tx));
    return { k: ab, L: G[ab] };
  }
  function pintarCamp(box){
    var g = h("div", "q-grid"), ES_M = CANAL === "min";
    var L = ROWS.filter(function(r){ return canalDe(r.datos) === CANAL && (VER_ARCH ? r.datos.archivado : !r.datos.archivado); }), AB = VER_ARCH ? { k: "", L: L } : pintarCarpetas(box, L);
    AB.L.forEach(function(r){
      var d = r.datos, cc = h("div", "q-cc"), th = h("div", "q-th"), fr = h("iframe");
      fr.setAttribute("loading", "lazy"); fr.setAttribute("tabindex", "-1"); fr.srcdoc = conFecha(r, function(){ return mailHTML(d, ejemplo(d)); }); th.append(fr); th.onclick = function(){ editar(r); };
      var cb = h("div", "q-cb"), chips = h("div", "q-chips");
      chips.append(h("span", "q-chip", TIPO[tipoDe(r)] || "Otro"));
      var es = estadoDe(r); th.append(h("span", "q-cartel q-e-" + es[0], es[1]));
      if (d.archivado) chips.append(h("span", "q-chip", "Archivada"));
      if (CANAL === "min"){ if (!d.auto) chips.append(h("span", "q-chip", (GRMIN[d.para] || "Todos") + " · " + destinatarios(d).length)); }
      else chips.append(h("span", "q-chip", (GR[d.para] || "Todos") + " · " + destinatarios(d).length));
      var ult = histDe(r).filter(function(x){ return !x.prueba; })[0];
      cb.append(h("h4", null, d.nombre || "Sin nombre"), h("div", "q-as", conFecha(r, function(){ return reemplazar(d.asunto, ejemplo(d)); }) || "Sin asunto"), chips,
        h("div", "q-as", d.auto && prendido(r) && AUT[d.auto].error ? "Atención: " + AUT[d.auto].error : d.auto && AUTN[d.auto] ? "Se mandó " + AUTN[d.auto] + (AUTN[d.auto] === 1 ? " vez" : " veces") : ult ? "Último envío: " + fc(ult.f) + " a " + ult.n : "Todavía no se mandó"));
      if (!d.auto && !d.archivado) cb.append(moverA(r));
      var a = h("div", "q-acts");
      a.append(btn("", "Editar", function(){ editar(r); }), btn("", "Duplicar", function(){ duplicar(r); }),
        btn("", d.archivado ? "Recuperar" : "Archivar", function(){ if (d.auto && prendido(r)) return toast("Está encendido: primero apagalo"); if (progVivo(r)) return toast("Está programada: primero cancelá el envío"); d.archivado = !d.archivado; if (d.archivado) d.activo = false; guardar(r).then(function(){ return avisarMin(r); }).then(pintar); }));
      cb.append(a); cc.append(th, cb); g.append(cc);
    });
    if (!VER_ARCH){ var AU = AB.k === "auto", nw = btn("q-new", null, function(){ elegirPlantilla(AU); }); nw.append(h("b", null, "+"), h("span", null, AU ? "Sumar automático" : AB.k === "base" ? "Nueva base" : "Nueva campaña")); g.append(nw); }
    box.append(g);
    var arch = ROWS.filter(function(r){ return canalDe(r.datos) === CANAL && r.datos.archivado; }).length;
    if (arch || VER_ARCH){ var p = h("p", "q-note"); p.append(btn("q-sec", VER_ARCH ? "← Volver a las campañas" : "Ver archivadas (" + arch + ")", function(){ VER_ARCH = !VER_ARCH; pintar(); })); box.append(p); }
    box.append(h("p", "q-note", ES_M || PROGM ? "Una campaña sale solo si apretás Enviar o si la programás con día y hora." : "Ningún mail sale solo: se manda cuando entrás a la campaña, apretás Enviar y confirmás."));
  }
  function ponerCanal(c){ CANAL = c; try { localStorage.setItem("nvml-canal", c); } catch(e){} if (c === "min" && !CONT) cargarMin().then(pintar); }
  function solapas(box){
    var bar = h("div", "q-bar"), t = h("div", "q-tabs");
    [["camp", "Campañas"], ["dest", "Personas"], ["hist", "Enviados"]].forEach(function(x){ t.append(btn(VISTA === x[0] ? "q-on" : "", x[1], function(){ VISTA = x[0]; BUS = ""; pintar(); })); });
    bar.append(t); box.append(bar);
  }
  function pintarMin(box){
    solapas(box);
    if (!CONT){ box.append(h("p", "q-note", "Cargando contactos…")); return; }
    var T = contactosMin(), re = T.filter(recibeMin).length, ba = T.filter(function(c){ return c.baja; }).length;
    if (VISTA === "camp") tarjetaMes(box);
    box.append(h("p", "q-note q-est", re + " reciben mails · " + (T.length - re - ba) + " sin permiso · " + ba + (ba === 1 ? " bloqueado" : " bloqueados") + ". " + textoEstado()));
    if (VISTA === "camp") pintarCamp(box); else if (VISTA === "dest") pintarDestMin(box); else pintarHist(box);
  }
  var FIL = "todos", BUS = "";
  function pintarDest(box){
    var b = h("div", "q-box"), inp = h("input", "q-bus"); inp.type = "search"; inp.placeholder = "Buscar por nombre o mail"; inp.setAttribute("aria-label", "Buscar cliente"); inp.value = BUS;
    var sg = h("div", "q-fil");
    [["todos", "Todos"], ["act", "Activos"], ["con", "En contacto"], ["dor", "Para activar"], ["baja", "Bloqueados"], ["sin", "Sin mail"]].forEach(function(x){ sg.append(btn(FIL === x[0] ? "q-on" : "", x[1], function(){ FIL = x[0]; pintar(); })); });
    box.append(inp, sg);
    var lista = h("div"); b.append(lista); box.append(b);
    function fila(c){
      var r = h("div", "q-fr"), g = grupoDe(c);
      r.append(h("b", null, c.nombre || "Sin nombre"));
      if (conMail(c)) r.append(h("span", "q-ml", c.email));
      else { var m = h("input"); m.type = "email"; m.placeholder = "Cargar mail…"; m.onchange = function(){ var v = m.value.trim(); if (!v) return; if (!conMail({ email: v })){ toast("Ese mail no parece válido"); return; } guardarCli(c, { email: v }); toast("Mail guardado"); pintar(); }; var w = h("span", "q-ml"); w.append(m); r.append(w); }
      r.append(h("span", "q-chip q-gq " + (g === "act" ? "q-ok" : g === "con" ? "q-am" : ""), GR[g]));
      if (conMail(c)){
        var s = h("span", "q-sw" + (c.mailbaja ? "" : " q-on")); s.append(h("i"), h("span", null, c.mailbaja ? (c.mailbajapor === "persona" ? "Pidió la baja · " + fc(c.mailbaja).slice(0, 5) : "No mandar") : "Recibe mails"));
        s.onclick = function(){
          var baja = !c.mailbaja;
          if (baja && !confirm(c.nombre + " pasa a Bloqueados: no aparece más para enviar. ¿Seguimos?")) return;
          var LG = J(c.log); LG.unshift([hoy(), baja ? "Se dio de baja de los mails" : "Volvió a recibir mails", "mail", SOY]); /* todo en un solo guardado: antes salían dos y uno podía pisar al otro */
          guardarCli(c, { mailbaja: baja ? hoy() : "", mailbajapor: "", log: JSON.stringify(LG.slice(0, 200)) }); pintar();
        };
        r.append(s);
      } else r.append(h("span", "q-chip q-no", "Falta el mail"));
      return r;
    }
    function lleno(){
      lista.innerHTML = "";
      var q = N(BUS), L = todos().filter(function(c){
        if (q && N(c.nombre + " " + (c.email || "")).indexOf(q) < 0) return false;
        if (FIL === "sin") return !conMail(c);
        if (FIL === "baja") return conMail(c) && c.mailbaja;
        if (conMail(c) && c.mailbaja) return FIL === "todos" && !!q;
        if (FIL === "todos") return true;
        return grupoDe(c) === FIL;
      }).sort(function(a, b){ return conMail(b) - conMail(a) || String(a.nombre).localeCompare(String(b.nombre)); });
      if (!L.length) lista.append(h("p", "q-note", "No hay clientes con ese filtro.")); else L.forEach(function(c){ lista.append(fila(c)); });
    }
    inp.oninput = function(){ BUS = inp.value; lleno(); };
    lleno();
    box.append(h("p", "q-note", "Quien toca “No quiero recibir más mails” pasa solo a Bloqueados y no le llega nada más. También podés apagarlo vos acá. Cada mail que se manda queda anotado en la ficha del cliente."));
  }
  function pintarHist(box){
    var b = h("div", "q-box"), H = historialTodo();
    if (!H.length) b.append(h("p", "q-note", "Todavía no se mandó ningún mail" + (CANAL === "min" ? " a minoristas" : "") + ". Las pruebas y los envíos van a aparecer acá."));
    H.forEach(function(x){ var r = h("div", "q-hi"); r.append(h("b", null, x.camp), h("span", "q-chip " + (x.prueba ? "" : "q-ok"), x.prueba ? "Prueba" : (x.sim ? "Simulacro a " : "Enviado a ") + x.n), h("span", "q-hf", fc(x.f) + (x.para ? " · " + ((CANAL === "min" ? GRMIN : GR)[x.para] || x.para) : "") + (x.por ? " · " + String(x.por).split("@")[0] : ""))); if (CANAL === "min" && !x.prueba){ r.style.cursor = "pointer"; r.title = "Ver a quién le llegó"; r.onclick = function(){ detalleMin(x.rid, x.camp); }; } b.append(r); });
    box.append(b);
  }

  /* ---------- nueva / duplicar ---------- */
  function popup(titulo){
    var p = h("div", "nvmp"), i = h("div", "q-in"), hd = h("div", "q-ih");
    hd.append(h("b", null, titulo)); hd.style.justifyContent = "space-between";
    var x = btn("q-x", "×", function(){ p.remove(); }); hd.append(x);
    i.append(hd); p.append(i); p.onclick = function(e){ if (e.target === p) p.remove(); };
    document.body.append(p); return { p: p, i: i, hd: hd };
  }
  function elegirPlantilla(auto){
    var P = popup(auto ? "¿Qué automático querés sumar?" : CANAL === "min" ? "¿Qué mail querés armar para minoristas?" : "¿Qué mail querés armar para mayoristas?"), g = h("div", "q-tp"), PL = CANAL === "min" ? PLANTMIN : PLANT;
    Object.keys(PL).filter(function(k){ return CANAL !== "min" || !!PL[k].d.auto === !!auto; }).forEach(function(k){ var t = PL[k], b = btn("", null, function(){ P.p.remove(); crear(k); }); b.append(h("span", null, t.ic), h("b", null, t.nombre), h("small", null, t.desc)); g.append(b); });
    P.i.append(g);
  }
  function crear(k){
    var t = (CANAL === "min" ? PLANTMIN : PLANT)[k], d = JSON.parse(JSON.stringify(t.d)); d.nombre = t.nombre; d.canal = CANAL; d.activo = false; d.productos = []; d.banner = ""; d.historial = [];
    if (!d.auto){ var kc = CARP[CANAL]; if (kc === "base") d.base = true; else d.carpeta = /^\d/.test(kc || "") && kc >= claveMes() ? kc : claveMes(); }
    var row = { id: "mc_" + Date.now().toString(36), orden: (ROWS.length + 1) * 10, datos: d };
    ROWS.push(row); guardar(row).then(function(){ pintar(); editar(row); });
  }
  function duplicar(r){
    if (r.datos.auto) return copiar(r, "");
    var k0 = claveMes(), k = carpetaDe(r); k = /^\d/.test(k) ? (mesMas(k, 1) > k0 ? mesMas(k, 1) : k0) : new Date().getDate() > 20 ? mesMas(k0, 1) : k0;
    elegirMes("¿Para qué mes es la copia?", k, ["Se arma una copia de \"" + (r.datos.nombre || "Campaña") + "\" en la carpeta de ese mes. La original no cambia."], "Duplicar").then(function(v){ if (v) copiar(r, v); });
  }
  function copiar(r, k){
    var d = JSON.parse(JSON.stringify(r.datos)), n = d.nombre || "Campaña"; d.activo = false; d.archivado = false; d.fecha = ""; d.hora = ""; d.avisada = ""; d.historial = [];
    if (k){
      ["mes", "tema", "carpetaFija", "base"].forEach(function(x){ delete d[x]; }); d.carpeta = k;
      n = n.replace(/^\s*(base|\d{1,2}\/\d{1,2})\s*[-·:|–—]*\s*/i, "").replace(/\s*\(copia\)/gi, "").replace(new RegExp("\\s*[-·–—]?\\s*(de\\s+)?(" + MES.join("|") + ")(\\s+20\\d\\d)?(\\s+\\d{1,2}\\/\\d{1,2})?\\s*$", "i"), "").trim() || "Campaña";
      d.nombre = n + " · " + mesTxt(k);
    } else d.nombre = n + " (copia)";
    var row = { id: "mc_" + Date.now().toString(36), orden: (ROWS.length + 1) * 10, datos: d };
    guardar(row).then(function(){ ROWS.push(row); if (k) CARP[CANAL] = k; pintar(); toast(k ? "Lista en " + mesTxt(k) : "Copia lista"); }, function(){});
  }

  /* ---------- logo sobre la foto principal ---------- */
  var NERVO_D = "M462.60 50.34L462.46 47.91L462.20 45.50L461.82 43.10L461.32 40.72L460.48 37.59L459.71 35.28L458.83 33.00L457.84 30.76L456.74 28.57L455.53 26.44L454.22 24.36L452.80 22.34L450.77 19.76L449.13 17.90L447.41 16.12L445.59 14.41L443.69 12.79L441.72 11.26L439.67 9.82L437.56 8.47L434.64 6.83L432.38 5.71L430.07 4.69L427.72 3.78L425.31 2.97L422.87 2.28L420.40 1.69L417.91 1.22L414.55 0.76L412.02 0.55L409.48 0.46L406.93 0.48L404.39 0.61L401.86 0.86L399.34 1.22L396.84 1.69L394.38 2.28L391.94 2.97L389.54 3.78L386.41 5.01L384.11 6.06L381.87 7.22L379.69 8.47L377.57 9.82L375.53 11.26L373.55 12.79L371.66 14.41L369.26 16.70L367.57 18.50L365.96 20.39L364.45 22.34L363.03 24.36L361.72 26.44L360.51 28.57L359.41 30.76L358.11 33.75L357.27 36.03L356.54 38.36L355.93 40.71L355.43 43.10L355.05 45.50L354.79 47.91L354.63 51.14L354.65 53.57L354.79 55.99L355.05 58.41L355.43 60.81L355.92 63.19L356.77 66.32L357.53 68.63L358.41 70.91L359.41 73.14L360.51 75.33L361.72 77.47L363.03 79.55L364.44 81.57L366.48 84.15L368.12 86.01L369.84 87.79L371.66 89.49L373.55 91.11L375.53 92.65L377.57 94.09L379.69 95.44L382.61 97.08L384.86 98.20L387.17 99.22L389.53 100.13L391.94 100.93L394.38 101.63L396.84 102.21L399.34 102.69L402.69 103.14L405.23 103.35L407.77 103.45L410.32 103.43L412.86 103.29L415.39 103.05L417.90 102.69L420.40 102.21L422.87 101.63L425.31 100.93L427.71 100.13L430.84 98.89L433.14 97.84L435.38 96.69L437.56 95.44L439.67 94.09L441.72 92.65L443.69 91.11L445.59 89.49L447.99 87.21L449.68 85.40L451.29 83.52L452.80 81.57L454.22 79.55L455.53 77.47L456.74 75.33L457.84 73.15L459.14 70.16L459.98 67.87L460.71 65.55L461.32 63.19L461.82 60.81L462.20 58.41L462.52 55.19L462.62 52.77ZM443.99 33.26L445.02 35.25L445.98 37.28L446.84 39.34L447.86 42.13L448.53 44.25L449.11 46.38L449.59 48.53L449.99 50.69L450.29 52.85L450.51 55.01L450.63 57.16L450.64 60.00L450.54 62.12L450.35 64.21L450.06 66.28L449.54 68.98L449.04 70.96L448.45 72.91L447.78 74.81L446.74 77.25L445.87 79.02L444.91 80.73L443.87 82.38L442.75 83.97L441.56 85.48L440.29 86.91L438.95 88.27L437.07 89.94L435.58 91.11L434.03 92.19L432.42 93.18L430.76 94.07L428.48 95.12L426.72 95.80L424.90 96.38L423.06 96.86L420.56 97.34L418.65 97.58L416.71 97.73L414.76 97.77L412.79 97.71L410.81 97.55L408.83 97.29L406.85 96.93L404.23 96.29L402.26 95.70L400.31 95.00L398.38 94.22L395.84 93.02L393.97 92.02L392.13 90.93L390.32 89.75L387.99 88.05L386.29 86.68L384.63 85.23L383.04 83.71L381.49 82.12L380.01 80.46L378.59 78.74L377.24 76.96L375.55 74.50L374.36 72.60L373.25 70.65L372.22 68.66L371.27 66.63L370.41 64.57L369.63 62.48L368.93 60.36L368.32 58.23L367.81 56.09L367.38 53.93L366.95 51.06L366.74 48.90L366.62 46.75L366.60 44.62L366.67 42.49L366.83 40.39L367.08 38.32L367.43 36.27L367.86 34.25L368.39 32.28L369.01 30.36L369.71 28.48L370.51 26.65L371.38 24.88L372.34 23.17L373.38 21.52L374.88 19.43L376.10 17.95L377.39 16.54L378.75 15.21L380.18 13.96L381.67 12.80L383.22 11.72L384.82 10.73L386.49 9.83L388.77 8.79L390.53 8.11L392.34 7.53L394.18 7.05L396.07 6.67L397.97 6.39L399.90 6.21L401.84 6.14L404.45 6.19L406.43 6.35L408.41 6.62L410.39 6.98L412.36 7.44L414.33 8.00L416.29 8.66L418.23 9.42L420.15 10.27L422.04 11.21L423.90 12.24L425.73 13.36L427.52 14.57L429.26 15.86L430.97 17.23L432.62 18.67L434.73 20.71L436.26 22.33L437.72 24.01L439.11 25.75L440.44 27.55L441.70 29.40L442.89 31.31ZM277.93 1.95L277.80 1.99L277.71 2.08L277.68 2.20L277.70 2.37L278.78 3.89L280.27 6.19L281.79 8.69L283.34 11.37L284.81 14.05L286.34 16.99L287.54 19.42L288.70 21.91L323.61 103.18L323.70 103.28L323.84 103.32L329.38 103.30L329.50 103.17L351.13 53.62L351.15 50.23L351.30 47.63L351.70 44.21L352.14 41.64L352.93 38.28L353.67 35.78L354.84 32.51L355.85 30.11L356.99 27.75L358.24 25.45L359.60 23.21L361.07 21.04L362.64 18.93L364.90 16.23L367.33 13.68L369.89 11.30L371.18 8.93L372.73 6.32L374.29 3.98L375.58 2.39L375.62 2.26L375.60 2.09L375.50 1.99L375.37 1.95L358.30 1.95L358.17 1.99L358.08 2.08L358.05 2.32L358.23 2.75L358.40 3.33L358.59 4.45L358.63 5.95L358.55 7.47L358.38 8.99L358.10 10.51L357.62 12.38L357.11 13.89L353.85 22.17L330.45 76.41L330.35 76.52L330.22 76.56L330.08 76.52L329.99 76.41L306.88 21.39L305.33 17.38L304.53 15.02L303.91 12.91L303.47 11.00L303.11 8.90L302.93 7.19L302.87 5.36L303.00 3.49L303.11 2.86L303.26 2.32L303.22 2.06L303.01 1.95ZM207.51 101.70L207.58 101.88L207.76 101.95L229.82 101.95L229.97 101.90L230.06 101.77L230.06 101.55L229.53 99.38L229.08 97.00L228.74 94.81L228.43 92.26L228.11 88.97L227.89 86.07L227.54 78.81L227.40 73.10L227.34 66.59L227.33 31.54L227.39 27.95L227.51 25.64L227.56 25.37L230.94 22.60L234.76 19.74L238.03 17.54L241.30 15.61L242.78 14.83L244.25 14.14L245.71 13.52L247.17 12.99L248.61 12.53L250.01 12.18L251.13 11.96L252.49 11.79L253.82 11.72L255.04 11.74L256.39 11.84L257.67 12.03L258.87 12.31L259.99 12.68L261.03 13.13L261.69 13.49L262.59 14.08L263.43 14.77L264.42 15.77L265.09 16.60L265.86 17.77L266.37 18.73L266.80 19.75L267.29 21.15L267.42 21.23L268.69 21.53L268.87 21.50L268.99 21.34L273.66 3.14L273.65 2.98L273.56 2.87L270.60 1.63L268.58 0.97L266.40 0.47L264.05 0.15L262.50 0.05L260.79 0.00L259.59 0.01L258.10 0.09L256.98 0.21L255.50 0.44L254.02 0.75L252.90 1.03L251.43 1.49L249.96 2.00L247.04 3.19L244.16 4.60L241.32 6.20L238.87 7.74L236.12 9.65L232.10 12.72L228.35 15.75L228.20 15.80L228.01 15.71L227.95 15.53L228.18 12.42L228.48 9.62L228.79 7.54L229.15 5.69L229.55 4.02L230.06 2.35L230.06 2.14L229.95 2.00L229.82 1.95L207.76 1.95L207.55 2.06L207.51 2.36L208.11 4.75L208.63 7.42L209.14 10.98L209.60 16.14L209.98 23.02L210.21 29.01L210.32 35.95L210.34 63.77L210.29 70.59L210.15 76.62L209.89 82.86L209.54 88.57L209.21 92.26L208.81 95.39L208.25 98.47L207.51 101.55ZM149.98 54.19L150.10 54.11L150.20 53.93L150.31 53.86L199.11 38.94L199.23 38.86L199.28 38.71L198.76 36.81L198.00 34.51L197.43 32.99L196.49 30.76L195.81 29.30L194.71 27.15L193.50 25.05L192.64 23.68L191.27 21.69L190.31 20.39L188.79 18.51L187.73 17.29L186.08 15.54L184.92 14.41L183.14 12.79L181.27 11.26L179.99 10.29L178.02 8.91L175.98 7.63L174.58 6.82L172.45 5.71L171.00 5.02L168.79 4.07L166.54 3.23L165.01 2.73L162.70 2.07L161.14 1.69L158.78 1.22L157.20 0.97L154.82 0.68L152.42 0.51L150.81 0.46L147.61 0.51L145.22 0.68L142.83 0.97L140.46 1.36L138.11 1.88L135.78 2.50L133.49 3.23L131.24 4.07L128.30 5.35L126.15 6.44L124.05 7.62L122.01 8.91L120.03 10.29L118.12 11.76L116.28 13.32L114.52 14.97L112.29 17.29L110.72 19.12L109.23 21.03L107.83 23.00L106.53 25.04L105.32 27.14L104.21 29.30L103.21 31.50L102.03 34.50L101.27 36.81L100.61 39.14L100.07 41.51L99.64 43.90L99.32 46.30L99.11 48.72L99.02 51.14L99.04 53.57L99.11 55.19L99.32 57.60L99.64 60.01L99.92 61.60L100.42 63.97L101.04 66.32L101.51 67.87L102.30 70.15L102.89 71.66L103.86 73.88L104.94 76.05L105.71 77.47L106.95 79.54L108.28 81.56L109.23 82.87L110.71 84.78L111.76 86.01L113.38 87.79L115.10 89.49L116.28 90.58L118.12 92.14L120.03 93.62L121.35 94.55L123.36 95.86L124.74 96.69L126.85 97.84L129.02 98.89L131.23 99.84L132.74 100.41L135.01 101.18L137.32 101.83L139.67 102.38L141.24 102.69L143.62 103.05L146.01 103.29L148.41 103.43L150.01 103.45L152.41 103.40L154.01 103.29L156.40 103.05L158.78 102.69L160.35 102.38L162.69 101.84L164.24 101.41L166.53 100.68L168.78 99.84L170.27 99.22L172.45 98.20L174.58 97.08L175.97 96.28L178.01 95.00L179.34 94.09L181.27 92.65L183.13 91.12L184.34 90.04L186.07 88.37L187.73 86.62L188.79 85.40L190.31 83.52L191.27 82.22L192.64 80.23L193.91 78.17L194.98 76.24L195.00 76.11L194.96 75.99L194.84 75.90L194.72 75.89L187.35 77.57L187.27 77.67L186.60 79.20L185.76 80.88L184.85 82.50L183.85 84.05L182.78 85.53L181.64 86.93L180.42 88.26L179.57 89.11L178.25 90.29L176.86 91.40L175.42 92.42L173.91 93.35L172.88 93.92L171.29 94.69L169.65 95.37L167.97 95.96L166.25 96.44L164.50 96.83L163.30 97.03L161.49 97.25L159.66 97.37L157.81 97.39L156.56 97.35L154.68 97.20L152.79 96.95L150.89 96.60L149.62 96.31L147.72 95.80L145.83 95.19L143.95 94.48L142.70 93.96L140.84 93.10L139.00 92.14L137.18 91.09L134.81 89.57L133.06 88.33L130.80 86.55L129.15 85.12L127.03 83.10L125.49 81.51L124.01 79.85L122.59 78.13L120.79 75.75L119.51 73.89L117.92 71.35L116.80 69.39L115.43 66.72L114.75 65.26L114.73 65.10L114.79 64.98L114.91 64.91ZM184.96 37.97L184.97 38.18L184.81 38.31L112.99 60.27L112.83 60.24L112.72 60.12L111.94 57.70L111.18 54.86L110.71 52.72L110.33 50.58L110.04 48.44L109.75 44.89L109.69 42.79L109.72 40.71L109.85 38.64L110.06 36.61L110.36 34.61L110.61 33.30L111.05 31.37L111.59 29.49L112.20 27.65L112.91 25.87L113.69 24.15L114.26 23.02L115.18 21.41L116.17 19.86L117.24 18.38L118.00 17.43L119.19 16.08L120.45 14.81L121.77 13.61L123.16 12.51L124.61 11.49L126.11 10.56L127.15 9.99L128.74 9.21L130.37 8.53L132.05 7.95L133.78 7.46L135.52 7.08L136.72 6.87L138.53 6.65L140.36 6.53L142.22 6.51L144.09 6.60L145.97 6.78L147.24 6.96L149.13 7.30L151.03 7.75L152.93 8.30L154.82 8.94L156.70 9.68L157.95 10.23L159.80 11.12L161.63 12.11L163.44 13.18L165.22 14.34L166.96 15.58L168.66 16.90L170.32 18.30L173.00 20.81L174.53 22.40L176.01 24.06L178.35 26.96L179.67 28.78L180.92 30.64L182.11 32.56L183.22 34.51L184.26 36.51ZM0.00 101.70L0.07 101.88L0.25 101.95L22.31 101.95L22.43 101.92L22.53 101.83L22.55 101.55L22.02 99.38L21.57 97.00L21.24 94.81L20.93 92.26L20.61 88.97L20.39 86.07L20.04 78.81L19.88 71.86L19.82 63.77L19.82 40.14L20.03 27.38L20.10 27.27L21.29 26.20L23.59 24.26L25.63 22.65L27.74 21.09L29.88 19.61L32.02 18.24L34.16 16.96L36.29 15.78L38.42 14.71L40.51 13.76L42.58 12.94L44.62 12.23L46.25 11.77L47.81 11.43L49.30 11.22L50.97 11.13L52.47 11.18L54.58 11.42L55.95 11.70L57.86 12.27L59.10 12.78L60.81 13.70L61.91 14.45L63.43 15.71L64.84 17.18L65.70 18.29L66.49 19.51L67.19 20.82L68.10 22.97L68.61 24.54L69.04 26.21L69.39 27.99L69.78 30.86L69.93 32.89L70.01 35.03L70.02 65.90L69.87 75.48L69.71 79.86L69.47 84.74L69.19 88.96L68.93 91.91L68.66 94.20L68.36 96.22L67.79 99.16L67.19 101.55L67.21 101.80L67.30 101.91L67.44 101.95L89.50 101.95L89.69 101.86L89.74 101.74L89.74 101.55L89.21 99.38L88.71 96.75L88.15 92.59L87.63 86.93L87.28 80.38L87.11 74.30L87.02 67.28L87.01 30.08L86.91 27.62L86.67 25.18L86.37 23.24L86.09 21.79L85.36 18.91L84.58 16.59L84.03 15.26L83.42 13.96L82.74 12.71L81.99 11.50L80.62 9.57L79.70 8.48L78.73 7.44L76.95 5.84L75.39 4.67L74.15 3.86L72.83 3.11L71.46 2.41L70.49 1.99L68.99 1.44L67.40 0.98L65.75 0.60L64.01 0.32L62.19 0.12L60.30 0.02L58.55 0.00L57.25 0.05L55.50 0.19L53.73 0.44L51.96 0.78L50.18 1.22L48.38 1.75L46.59 2.36L44.37 3.20L40.85 4.73L39.11 5.59L36.95 6.73L34.83 7.95L33.15 8.97L29.86 11.15L25.90 14.03L23.27 16.05L20.87 17.98L20.70 18.04L20.52 17.95L20.46 17.77L21.22 9.57L21.50 7.28L21.78 5.52L22.12 3.95L22.55 2.35L22.55 2.14L22.46 2.00L22.31 1.95L1.21 1.95L1.02 2.06L0.89 2.40L0.73 2.64L0.27 2.96L0.22 3.16L0.74 5.43L1.22 7.96L1.51 10.01L1.74 11.99L2.20 17.83L2.57 25.10L2.74 30.81L2.82 36.63L2.83 65.20L2.78 71.23L2.63 77.18L2.36 83.34L2.00 88.96L1.67 92.59L1.26 95.67L0.70 98.70L0.01 101.55Z", TAPAS = {};
  var NERVO_PNG = (location.hostname === "localhost" ? location.origin + "/" : "https://nervodesign.github.io/tablero-nervo/") + "img/nervo-mail.png";
  function menuDe(b, canal){ return b.menu || (canal === "min" ? [["Novedades", TIENDA + "/novedades/"], ["Lámparas", TIENDA + "/iluminacion/lamparas/"], ["Veladores", TIENDA + "/iluminacion/veladores/"]] : [["Catálogo", WEB], ["WhatsApp", WA]]); }
  function conMenu(B){ for (var i = 0; i < B.length; i++){ if (B[i].t === "logo") continue; return B[i].t === "banner" && B[i].foto && B[i].lg === "menu" ? i : -1; } return -1; }
  var LOC = {}, ENPV = false, FOTOS = {};
  function txTapa(v){ return fechaTxt(String(v || "").replace(/,?\s*\{nombre\}/g, "").replace(/\{mes\}/g, MES[new Date().getMonth()])).trim(); }
  var TIPOSB = [["lleno", "Lleno"], ["redondo", "Redondeado"], ["borde", "Con borde"], ["linea", "Subrayado"], ["discreto", "Discreto"]];
  function vt(b, k){ return b.ot && b.ot[k] ? "" : txTapa(b[k]); }
  function conTexto(b){ return !!(vt(b, "tt") || vt(b, "ds") || vt(b, "bt")); }
  function logoEnFoto(b){ return !!b.lg && b.lg !== "no" && b.lg !== "menu"; }
  function conDer(b){ return b.te === "editorial" || b.te === "saludo"; } /* los que llevan frase a la derecha */
  function claveTapa(b){ return (b.foto || "") + "|" + (logoEnFoto(b) ? b.lg : "no") + "|2" + (conTexto(b) ? "|" + JSON.stringify([vt(b, "tt"), vt(b, "ds"), vt(b, "bt"), b.tp || "abajo", b.tc || "auto", b.bs || "lleno", 3].concat(b.ty == null ? [] : [+b.ty], b.te ? [b.te, +b.tz || 100, conDer(b) ? vt(b, "dr") : "", "n1"] : [], b.ta ? ["ta-" + b.ta] : [])) : ""); }
  function fotoTapa(b){ /* la foto ya armada con logo y/o texto; "" si todavía no está */
    if (!b.foto || !(logoEnFoto(b) || conTexto(b))) return "";
    var k = claveTapa(b); return ENPV && LOC[k] ? LOC[k].url : b.lgFoto && b.lgDe === k ? b.lgFoto : "";
  }
  function tapaDe(B){ /* solo si la foto va arriba de todo y de borde a borde */
    for (var i = 0; i < B.length; i++){ var b = B[i]; if (b.t === "logo") continue; return b.t === "banner" && b.foto && logoEnFoto(b) && (+b.ancho || 100) >= 100 && fotoTapa(b) ? i : -1; }
    return -1;
  }
  function leerFoto(u){
    if (!FOTOS[u]){
      FOTOS[u] = new Promise(function(ok, mal){ var img = new Image(); img.crossOrigin = "anonymous"; img.onload = function(){ ok(img); }; img.onerror = function(){ mal(new Error("No pude leer la foto")); }; img.src = u + (/^https?:/.test(u) ? (u.indexOf("?") < 0 ? "?" : "&") + "tapa=1" : ""); });
      FOTOS[u].catch(function(){ delete FOTOS[u]; });
    }
    return FOTOS[u];
  }
  function claridad(cx, x, y, w, h){ var q = cx.getImageData(x, y, Math.max(1, w), Math.max(1, h)).data, t = 0, t2 = 0, n = 0; for (var i = 0; i < q.length; i += 64){ var l = .299 * q[i] + .587 * q[i + 1] + .114 * q[i + 2]; t += l; t2 += l * l; n++; } var m = t / n; return { m: m, d: Math.sqrt(Math.max(0, t2 / n - m * m)) }; }
  function velo(cx, x, y, w, h){ /* cuánto filtro hace falta para letra blanca (n) y para letra oscura (c) */
    var q = cx.getImageData(x, y, Math.max(1, w), Math.max(1, h)).data, L = [], t = 0, t2 = 0;
    for (var i = 0; i < q.length; i += 52){ var l = .299 * q[i] + .587 * q[i + 1] + .114 * q[i + 2]; L.push(l); t += l; t2 += l * l; }
    L.sort(function(a, b){ return a - b; });
    var N = L.length, m = t / N, d = Math.sqrt(Math.max(0, t2 / N - m * m)), hi = L[Math.floor(N * .96)], lo = L[Math.floor(N * .04)], tx = d > 26 ? 1 - 26 / d : 0;
    var n = hi > 108 ? (hi - 108) / (hi - 28) : 0, c = lo < 172 ? (172 - lo) / (240 - lo) : 0;
    return { n: Math.min(.9, Math.max(n, tx)), c: Math.min(.92, Math.max(c, tx)), m: m };
  }
  function renglones(cx, t, max){ var L = [], r = ""; String(t).split(/\s+/).forEach(function(p){ var x = r ? r + " " + p : p; if (r && cx.measureText(x).width > max){ L.push(r); r = p; } else r = x; }); if (r) L.push(r); return L; }
  function estiloTapa(cx, b, W, H, tope){ /* los estilos de Nervo: web, titular, editorial y saludo */
    var te = b.te, z = Math.max(.6, Math.min(1.6, (+b.tz || 100) / 100)), M = 84, AN = W - 2 * M, FF = 'Outfit, "Helvetica Neue", Arial, sans-serif', May = function(s){ return s.toLocaleUpperCase("es"); };
    var tt = vt(b, "tt"), ds = vt(b, "ds"), bt = vt(b, "bt"), dr = conDer(b) ? vt(b, "dr") : "", L, alto;
    function enX(w, a){ a = b.ta || a; return a === "centro" ? (W - w) / 2 : a === "der" ? W - M - w : M; }
    function fuente(p, s){ cx.font = p + " " + s + "px " + FF; }
    function ancho(s, l){ return cx.measureText(s).width + l * Math.max(0, s.length - 1); }
    function letras(s, x, y, l, al){ if (al === "c") x -= ancho(s, l) / 2; cx.textAlign = "left"; for (var i = 0; i < s.length; i++) cx.fillText(s[i], x + cx.measureText(s.slice(0, i + 1)).width - cx.measureText(s[i]).width + l * i, y); }
    function cortar(s, max, l){ var R = []; String(s).split(/\n+/).forEach(function(p){ var r = ""; p.trim().split(/\s+/).forEach(function(w){ var x = r ? r + " " + w : w; if (r && ancho(x, l) > max){ R.push(r); r = w; } else r = x; }); if (r) R.push(r); }); return R; }
    /* L: renglones {s, p: peso, t: tamaño, l: espacio entre letras, x, y, al}; F: líneas finas; B: botón */
    function armar(e){
      L = []; var F = [], B = null, y = 0, k = z * e;
      function pone(s, p, tam, inter, l, al, x, max){ fuente(p, tam); if (b.ta){ al = b.ta === "centro" ? "c" : ""; x = al ? W / 2 : M; } cortar(s, max || AN, l * tam).forEach(function(r){ var wr = ancho(r, l * tam); L.push({ s: r, p: p, t: tam, l: l * tam, al: al, x: b.ta === "der" ? W - M - wr : x, y: y + tam * .8, w: wr }); y += tam * inter; }); }
      function fila(a, d){ /* dos columnas unidas por una línea fina */
        var tam = 40 * k, l = -.03 * tam, izq = [], der = [], wi = 0, wd = 0;
        if (d){ fuente(600, tam); var mx = AN * .42, R = cortar(May(d), mx, l), n0, R2; if (R.length === 1 && ancho(R[0], l) > AN * .3) R = cortar(May(d), mx = ancho(R[0], l) - 1, l); if (R.length === 2 && /^[^,\n]+, [^,]+$/.test(d)){ var R3 = May(d).split(/, /); R3[0] += ","; if (R3.every(function(s){ return ancho(s, l) <= AN * .42; })) R = R3; } n0 = 0; if (!R3) n0 = R.length; while (mx > 60 && (R2 = cortar(May(d), mx -= 12, l)).length === n0 && R2.every(function(s){ return ancho(s, l) <= mx; })) R = R2; /* renglones parejos */
          R.forEach(function(r){ der.push([r, 600, ancho(r, l)]); }); }
        der.forEach(function(r){ wd = Math.max(wd, r[2]); });
        a.forEach(function(x){ fuente(x[1], tam); cortar(May(x[0]), der.length ? AN - wd - 130 : AN, l).forEach(function(r){ izq.push([r, x[1], ancho(r, l)]); }); });
        var n = Math.max(izq.length, der.length); izq.forEach(function(r){ wi = Math.max(wi, r[2]); });
        [[izq, M], [der, W - M - wd]].forEach(function(c){ var y0 = y + (n - c[0].length) * tam / 2; c[0].forEach(function(r, i){ L.push({ s: r[0], p: r[1], t: tam, l: l, x: der.length ? c[1] : enX(r[2]), y: y0 + i * tam + tam * .85, w: r[2] }); }); });
        var x1 = izq.length ? M + wi + 40 : M, x2 = der.length ? W - M - wd - 32 : 0; if (der.length && izq.length && x2 - x1 > 40) F.push([x1, y + n * tam / 2, x2 - x1]);
        y += n * tam;
      }
      if (te === "web"){
        if (tt) pone(tt, 300, 92 * k, 1.12, -.03, "", M - 4 * k); if (tt && ds) y += 20 * k; if (ds) pone(ds, 300, 44 * k, 1.35, -.005, "", M);
        if (bt){ y += tt || ds ? 38 * k : 0; B = { al: "", h: 100 * k, t: 40 * k }; }
      } else if (te === "titular"){
        if (tt) pone(May(tt), 600, 62 * k, 1.12, -.015, "c", W / 2); if (tt && ds) y += 12 * k; if (ds) pone(ds, 300, 44 * k, 1.12, -.01, "c", W / 2, AN * .74);
        if (bt){ y += 36 * k; B = { al: "c", h: 88 * k, t: 38 * k }; }
      } else {
        var dl = ds ? ds.split(/\n+/) : [];
        if (te === "saludo"){
          var w = tt.split(/\n+/).length > 1 ? tt.split(/\n+/) : tt.split(/\s+/), a = w.shift() || "", r = w.join(" ");
          if (a) pone(May(a), 600, 144 * k, .97, -.045, "", M - 8 * k); if (r) pone(May(r), 300, 144 * k, .97, -.045, "", M - 8 * k);
          if (tt && (ds || dr)) y += 58 * k;
          if (ds || dr) fila(dl.map(function(x, i){ return [x, i || dl.length < 2 ? 300 : 600]; }), dr);
        } else if (tt || ds || dr) fila((tt ? [[tt, 600]] : []).concat(dl.map(function(x){ return [x, 300]; })), dr);
        if (bt){ y += tt || ds || dr ? 44 * k : 0; B = { al: te === "saludo" ? "" : "c", h: 70 * k, t: 42 * k, sub: 1 }; }
      }
      if (B){ B.y = y; y += B.h; } alto = y; return { F: F, B: B };
    }
    var e = 1, lugar = H - tope - 60, A; for (;;){ A = armar(e); if (alto <= lugar || e < .45) break; e -= .05; }
    var pos = b.ty != null ? Math.max(0, Math.min(100, +b.ty)) / 100 : b.tp === "arriba" ? 0 : b.tp === "centro" ? .5 : 1, y0 = tope + Math.max(0, H - 72 - alto - tope) * pos;
    /* color: blanco, salvo foto muy clara; la sombra es pareja y suave, sin franja */
    var c = velo(cx, M, Math.max(0, Math.round(y0)), Math.round(AN), Math.max(20, Math.min(H - Math.round(y0), Math.round(alto)))), tc = b.tc || "auto", osc = tc === "oscuro", col = osc ? "#35261E" : "#FFFFFF";
    var f = osc ? Math.min(.45, c.c * .6) : Math.min(.55, Math.max(.12, (c.m - 70) / 210)), tono = osc ? "rgba(245,240,233," : "rgba(38,28,22,", RP = H * .34, g = cx.createLinearGradient(0, 0, 0, H);
    for (var q = 0; q <= 60; q++){ var yy = H * q / 60, su = (yy - (y0 - RP)) / RP, ba = (y0 + alto + RP - yy) / RP; if (pos > .7) ba = 1; if (pos < .3) su = 1; su = Math.max(0, Math.min(1, su)); ba = Math.max(0, Math.min(1, ba)); su = su * su * (3 - 2 * su); ba = ba * ba * (3 - 2 * ba); g.addColorStop(q / 60, tono + (f * su * ba).toFixed(3) + ")"); }
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    cx.save(); cx.textBaseline = "alphabetic"; cx.fillStyle = col; if (!osc){ cx.shadowColor = "rgba(38,28,22,.38)"; cx.shadowBlur = 16; }
    L.forEach(function(r){ fuente(r.p, r.t); letras(r.s, r.x, y0 + r.y, r.l, r.al); });
    A.F.forEach(function(r){ cx.fillRect(r[0], y0 + r[1] - 1, r[2], 2); });
    if (A.B){
      var B = A.B, bs = b.bs || (B.sub ? "linea" : "mocka"), by = y0 + B.y; if (B.sub || bs === "linea"){ var tx = B.sub ? May(bt) : bt; fuente(400, B.t); var aw = ancho(tx, -.02 * B.t), bx = enX(aw, B.al && "centro"); letras(tx, bx, by + B.t * .85, -.02 * B.t); cx.fillRect(bx, by + B.t * 1.12, aw, 2.5); }
      else {
        cx.shadowColor = "transparent"; var ch = bs === "discreto", re = ch || bs === "borde"; fuente(ch ? 400 : 500, B.t); var hh = ch ? B.h * .84 : B.h, bw = Math.min(AN, ancho(bt, 0) + hh * 1.2), xx = enX(bw, B.al && "centro"), rr = bs === "redondo" || ch ? hh / 2 : bs === "mocka" ? 14 : 0;
        cx.beginPath(); cx.moveTo(xx + rr, by); cx.arcTo(xx + bw, by, xx + bw, by + hh, rr); cx.arcTo(xx + bw, by + hh, xx, by + hh, rr); cx.arcTo(xx, by + hh, xx, by, rr); cx.arcTo(xx, by, xx + bw, by, rr); cx.closePath();
        if (re){ cx.lineWidth = 2.5; cx.strokeStyle = col; cx.stroke(); } else { cx.fillStyle = bs === "mocka" ? "#6A4531" : osc ? "#35261E" : "#F5F0E9"; cx.fill(); cx.fillStyle = bs === "mocka" || osc ? "#FFFFFF" : "#35261E"; }
        cx.textAlign = "center"; cx.fillText(bt, xx + bw / 2, by + hh / 2 + B.t * .35, bw - 20);
      }
    }
    cx.restore();
  }
  function armarTapa(b){ /* dibuja y devuelve { url, bl } */
    var k = claveTapa(b), modo = logoEnFoto(b) ? b.lg : "", tt = vt(b, "tt"), ds = vt(b, "ds"), bt = vt(b, "bt"), pos = b.tp || "abajo", tc = b.tc || "auto";
    if (LOC[k]) return Promise.resolve(LOC[k]);
    var letra = document.fonts && document.fonts.load ? Promise.all(["300 90px Outfit", "300 46px Outfit", "400 44px Outfit", "500 44px Outfit", "600 44px Outfit"].map(function(f){ return document.fonts.load(f); })).catch(function(){}) : Promise.resolve();
    return Promise.all([leerFoto(b.foto), letra]).then(function(R){
      var img = R[0], W = 1200, H = Math.round(img.naturalHeight * W / img.naturalWidth), cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      var cx = cv.getContext("2d"), M = 68, FF = 'Outfit, "Helvetica Neue", Arial, sans-serif'; cx.fillStyle = "#fff"; cx.fillRect(0, 0, W, H); cx.drawImage(img, 0, 0, W, H);
      if (b.te && conTexto(b)) estiloTapa(cx, b, W, H, modo ? 170 : 68);
      else if (tt || ds || bt){
        var e = 1, A, D, alto, tope = modo ? 170 : M, lugar = H - tope - M;
        for (;;){
          cx.font = "300 " + Math.round(96 * e) + "px " + FF; A = tt ? renglones(cx, tt, W - 2 * M) : [];
          cx.font = "300 " + Math.round(46 * e) + "px " + FF; D = ds ? renglones(cx, ds, Math.min(900, W - 2 * M)) : [];
          alto = A.length * 104 * e + (A.length && D.length ? 22 * e : 0) + D.length * 62 * e + (bt ? (A.length || D.length ? 42 * e : 0) + 116 * e : 0);
          if (alto <= lugar || e < .5) break; e -= .05;
        }
        var y = pos === "arriba" ? tope : pos === "centro" ? Math.max(tope, (H - alto) / 2) : H - M - alto; if (b.ty != null) y = tope + Math.max(0, H - 30 - alto - tope) * Math.max(0, Math.min(100, +b.ty)) / 100; var an = bt ? 420 : 0;
        cx.font = "300 " + Math.round(96 * e) + "px " + FF; A.forEach(function(t){ an = Math.max(an, cx.measureText(t).width); });
        cx.font = "300 " + Math.round(46 * e) + "px " + FF; D.forEach(function(t){ an = Math.max(an, cx.measureText(t).width); });
        var XX = function(w){ return b.ta === "centro" ? (W - w) / 2 : b.ta === "der" ? W - M - w : M; };
        var c = velo(cx, Math.max(0, Math.round(XX(Math.min(an, W - 2 * M))) - 10), Math.max(0, Math.round(y)), Math.min(W - M, Math.round(an) + 20), Math.min(H, Math.round(alto)));
        var oscuro = tc === "oscuro" || (tc === "auto" && c.m > 135 && c.c <= c.n + .12), col = oscuro ? "#35261E" : "#FFFFFF", f = oscuro ? c.c : c.n, tono = oscuro ? "rgba(245,240,233," : "rgba(38,26,20,";
        if (f > .02){ /* parejo detrás del texto y se va de a poco hacia el resto de la foto */
          var g = cx.createLinearGradient(0, 0, 0, H), RP = 240;
          for (var q = 0; q <= 60; q++){ var yy = H * q / 60, su = Math.max(0, Math.min(1, (yy - (y - RP - 10)) / RP)), ba = Math.max(0, Math.min(1, (y + alto + 10 + RP - yy) / RP)); su = su * su * (3 - 2 * su); ba = ba * ba * (3 - 2 * ba); g.addColorStop(q / 60, tono + (f * su * ba).toFixed(3) + ")"); }
          cx.fillStyle = g; cx.fillRect(0, 0, W, H);
        }
        cx.fillStyle = col; cx.textBaseline = "alphabetic"; cx.textAlign = "left";
        cx.font = "300 " + Math.round(96 * e) + "px " + FF; A.forEach(function(t){ cx.fillText(t, XX(cx.measureText(t).width) - (b.ta && b.ta !== "izq" ? 0 : 4), y + 82 * e); y += 104 * e; });
        if (A.length && D.length) y += 22 * e;
        cx.font = "300 " + Math.round(46 * e) + "px " + FF; D.forEach(function(t){ cx.fillText(t, XX(cx.measureText(t).width), y + 45 * e); y += 62 * e; });
        if (bt){
          if (A.length || D.length) y += 42 * e;
          var bs = b.bs || "lleno", chico = bs === "discreto", fs = Math.round((chico ? 36 : 44) * e), bh = (chico ? 84 : 116) * e, relleno = bs === "lleno" || bs === "redondo";
          cx.font = (chico ? "300 " : "400 ") + fs + "px " + FF; var tw = cx.measureText(bt).width, bw = Math.min(W - 2 * M, tw + (chico ? 80 : 112) * e), rr = bs === "redondo" || chico ? bh / 2 : 0;
          var X0 = XX(bs === "linea" ? Math.min(tw, W - 2 * M) : bw);
          if (bs === "linea"){ cx.fillStyle = col; cx.fillText(bt, X0, y + 60 * e); cx.fillRect(X0, y + 78 * e, Math.min(tw, W - 2 * M), 3); }
          else {
            var k0 = relleno ? 0 : 1.5; cx.beginPath(); cx.moveTo(X0 + rr, y + k0); cx.arcTo(X0 + bw, y + k0, X0 + bw, y + bh, rr); cx.arcTo(X0 + bw, y + bh, X0, y + bh, rr); cx.arcTo(X0, y + bh, X0, y + k0, rr); cx.arcTo(X0, y + k0, X0 + bw, y + k0, rr); cx.closePath();
            if (relleno){ cx.fillStyle = oscuro ? "#35261E" : "#F5F0E9"; cx.fill(); cx.fillStyle = oscuro ? "#F5F0E9" : "#35261E"; } else { cx.lineWidth = chico ? 2 : 3; cx.strokeStyle = col; cx.stroke(); cx.fillStyle = col; }
            cx.textAlign = "center"; cx.fillText(bt, X0 + bw / 2, y + bh / 2 + fs * .34, bw - 30);
          }
        }
      }
      if (modo){
        var w = 124, z = w / 462.6, lc = modo === "claro" || (modo === "auto" && claridad(cx, M, 60, w, Math.min(40, H - 60)).m < 140) ? "#FFFFFF" : "#35261E";
        cx.save(); cx.translate(M, 60); cx.scale(z, z); cx.fillStyle = lc; cx.fill(new Path2D(NERVO_D), "evenodd"); cx.restore();
      }
      return new Promise(function(ok, mal){ cv.toBlob(function(bl){ if (!bl) return mal(new Error("foto")); var K = Object.keys(LOC); if (K.length > 24){ URL.revokeObjectURL(LOC[K[0]].url); delete LOC[K[0]]; } LOC[k] = { bl: bl, url: URL.createObjectURL(bl) }; ok(LOC[k]); }, "image/jpeg", .88); });
    });
  }
  function subirTapa(b){
    var k = claveTapa(b);
    if (TAPAS[k]) return TAPAS[k];
    TAPAS[k] = armarTapa(b).then(function(x){
      var path = "tapas/" + hoy().slice(0, 7) + "-" + Date.now().toString(36) + ".jpg";
      return SB().storage.from("mails").upload(path, x.bl, { contentType: "image/jpeg", upsert: false }).then(function(r){ if (r.error) throw r.error; return SB().storage.from("mails").getPublicUrl(path).data.publicUrl; });
    });
    TAPAS[k].catch(function(){ delete TAPAS[k]; });
    return TAPAS[k];
  }

  /* ---------- subir fotos (se achican antes de subir) ---------- */
  function subirFoto(file){
    return new Promise(function(ok, mal){
      if (!/^image\//.test(file.type)) return mal(new Error("Tiene que ser una imagen"));
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function(){
        var W = Math.min(1200, img.naturalWidth), H = Math.round(img.naturalHeight * W / img.naturalWidth);
        var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, W, H); cx.drawImage(img, 0, 0, W, H);
        URL.revokeObjectURL(url);
        cv.toBlob(function(bl){
          var path = hoy().slice(0, 7) + "/" + Date.now().toString(36) + "-" + N(file.name.replace(/\.[^.]+$/, "")).replace(/[^a-z0-9]+/g, "-").slice(0, 40) + ".jpg";
          SB().storage.from("mails").upload(path, bl, { contentType: "image/jpeg", upsert: false }).then(function(r){
            if (r.error) return mal(r.error);
            ok(SB().storage.from("mails").getPublicUrl(path).data.publicUrl);
          }, mal);
        }, "image/jpeg", 0.86);
      };
      img.onerror = function(){ mal(new Error("No pude leer la imagen")); };
      img.src = url;
    });
  }

  /* ---------- automáticos: interruptor ---------- */
  var AUT = null, AUTN = {};
  function cargarAuto(){
    return Promise.all([SB().from("mail_auto").select("tipo,encendido,campana,desde,error"), SB().from("mail_envios").select("campana,email").like("campana", "auto:%").neq("estado", "error").order("id", { ascending: false }).limit(1000)]).then(function(r){
      if (r[0].error) throw r[0].error;
      AUT = {}; (r[0].data || []).forEach(function(x){ if (x.tipo) AUT[x.tipo] = x; });
      AUTN = {}; (r[1].data || []).forEach(function(x){ var k = String(x.campana).split(":")[1]; AUTN[k] = (AUTN[k] || 0) + 1; });
    }).catch(function(){ AUT = null; });
  }
  function prendido(row){ var a = AUT && AUT[row.datos.auto]; return !!(a && a.encendido && a.campana === row.id); }
  function plantillaAuto(d){
    var x = clon(d); x.bajaLink = "{{BAJA}}";
    x.bloques.forEach(function(b){ if (b.t === "productos") (b.items || []).forEach(sacaPrecio); });
    var base = { items: [{ nombre: "ZZPRODZZ", foto: "ZZFOTOZZ", precio: "ZZPRECIOZZ", cantTxt: "ZZCANTZZ", link: "ZZLINKZZ" }], pedido: "ZZPEDIDOZZ", carrito: "ZZCARRITOZZ", lista: "ZZLISTAZZ", guia: "ZZGUIAZZ", transporte: "ZZTRANSPORTEZZ", seguir: "ZZSEGUIRZZ" };
    function una(n){ var c = Object.assign({ nombre: "", cont: n }, base), z = function(s){ return s.split("Zznombrezz").join("ZZNOMBREZZ"); }; return { asunto: z(mayus(reemplazar(x.asunto, c))), html: z(mailHTML(x, c)), texto: z(mailTexto(x, c)) }; }
    function mayus(s){ return s.replace(/^([¡¿]?)([a-záéíóúñ])/, function(_, a, l){ return a + l.toUpperCase(); }); }
    MESFIJO = "ZZMESZZ"; try { return { con: una("Zznombrezz"), sin: una("") }; } finally { MESFIJO = ""; }
  }
  function cuentaAuto(tipo){ /* solo cuenta: no manda nada */
    var p = h("p", "q-hint", "Mirando la tienda…"); p.style.fontWeight = "500";
    if (tipo === "visita"){ p.textContent = "Apagado no anota las visitas de nadie: empieza a hacerlo cuando lo encendés."; return p; }
    if (!ESTMAIL || ESTMAIL.modo !== "listo"){ p.textContent = ""; return p; }
    SB().functions.invoke("automaticos", { body: { accion: "revisar", tipo: tipo } }).then(function(r){
      var x = r.data || {}; if (r.error || x.modo !== "listo") throw new Error("x");
      p.textContent = "En los últimos 2 días le habría llegado a " + x.llegaria + (x.llegaria === 1 ? " persona" : " personas") + (x.sinPermiso ? ". " + x.sinPermiso + (x.sinPermiso === 1 ? " queda" : " quedan") + " afuera porque no " + (x.sinPermiso === 1 ? "está" : "están") + " en “Recibe mails”." : ".");
    }).catch(function(){ p.textContent = "No se pudo mirar la tienda ahora. Probá de nuevo en un rato."; });
    return p;
  }
  function faltaAuto(d){
    if (!String(d.asunto || "").trim()) return "Falta el asunto";
    var B = visibles(d.bloques || []);
    if (!B.some(function(b){ return b.t === "pie"; })) return "Falta el pie con el link de baja";
    if (B.some(function(b){ return b.t === "banner" && b.foto && (logoEnFoto(b) || conTexto(b)) && b.lgDe !== claveTapa(b); })) return "La foto se está terminando de preparar. Probá en unos segundos";
    if (d.auto === "carrito" && mailHTML(d, { carrito: "ZZCARRITOZZ" }).indexOf("ZZCARRITOZZ") < 0) return "Falta el botón que lleva al carrito";
    if (d.auto === "visita" && mailHTML(d, { items: [{ nombre: "x", link: "ZZLINKZZ" }] }).indexOf("ZZLINKZZ") < 0) return "Falta la parte con lo que miró cada persona";
    if (d.auto === "seguimiento"){ var hs = mailHTML(d, { guia: "ZZGUIAZZ", seguir: "ZZSEGUIRZZ" }); if (hs.indexOf("ZZGUIAZZ") < 0 || hs.indexOf("ZZSEGUIRZZ") < 0) return "Falta el código o el botón para seguir el envío"; }
    return "";
  }
  function subirAuto(row, campos){
    return SB().from("mail_auto").update(Object.assign({ campana: row.id, listo: plantillaAuto(row.datos), por: SOY }, campos || {})).eq("tipo", row.datos.auto).select("tipo").then(function(r){ if (r.error) throw r.error; if (!(r.data || []).length) throw new Error("no se guardó"); return cargarAuto(); });
  }
  function interruptor(row){ /* devuelve si cambió */
    var d = row.datos, on = prendido(row);
    if (on) return preguntar("¿Lo apagamos?", ["No le llega a nadie más hasta que lo vuelvas a encender.", "El diseño y lo que ya se mandó quedan guardados."], [["Sí, apagar", 1, "q-pri"], ["Dejarlo encendido", null]]).then(function(si){
      if (!si) return false;
      return SB().from("mail_auto").update({ encendido: false, por: SOY }).eq("tipo", d.auto).select("tipo").then(function(r){ if (r.error || !(r.data || []).length) throw new Error("x"); return cargarAuto(); }).then(function(){ toast("Apagado: no sale más"); return true; });
    });
    if (!AUT || !AUT[d.auto]){ toast("Este automático todavía no se puede encender"); return Promise.resolve(false); }
    var f = faltaAuto(d) || (puedeEnviar() ? "" : textoEstado()); if (f){ toast(f); return Promise.resolve(false); }
    var otro = AUT[d.auto].encendido;
    return preguntar("¿Lo encendemos?", (REGLAS[d.auto] || []).concat([d.auto === "visita" ? "Antes hay que sumar un código en Tienda Nube. Sin eso, no le llega a nadie." : d.auto === "seguimiento" ? "Empieza a contar desde ahora: a los pedidos que ya salieron no les llega nada." : d.auto === "opinion" ? "Empieza por las compras que cumplen 15 días de ahora en adelante." : "Empieza a contar desde ahora: a los carritos y compras de antes no les llega nada.", d.auto === "seguimiento" ? "Tienda Nube también manda su “Confirmación de envío” cuando se marca despachado: pueden recibir los dos." : "Antes apagá el mismo automático en Perfit, así nadie lo recibe dos veces.", otro ? "Reemplaza al que está encendido hoy." : "", ESTMAIL.modo === "prueba" ? "Tablero de prueba: no sale ningún mail de verdad." : "Sale solo desde hola@nervodesign.com."]).filter(Boolean), [["Sí, encender", 1, "q-pri"], ["Todavía no", null]]).then(function(si){
      if (!si) return false;
      return guardar(row).then(function(){ return subirAuto(row, { encendido: true }); }).then(function(){ toast("Encendido"); return true; });
    });
  }

  /* ---------- editor ---------- */
  function editar(row, vuelve){
    if (!vuelve) traer(row);
    var d = row.datos; d.productos = d.productos || []; d.historial = d.historial || [];
    ED_CANAL = canalDe(d); var ES_MIN = ED_CANAL === "min";
    var E = h("div", "nvme m-ed"), eh = h("div", "q-eh");
    var nm = h("input", "q-nm"); nm.value = d.nombre || ""; nm.placeholder = "Nombre de la campaña";
    var est = h("span", "q-st", "Se guarda solo");
    var pru = btn("q-sec", "✉ Mandar una prueba"), env = btn("q-pri", "Enviar ahora"); env.title = "Sale desde nervodesignmayorista@gmail.com";
    var cerrar = btn("q-sec q-listo", "Listo", function(){ if (MANDANDO) return; guardarYa().then(function(){ if (d.fecha) return avisarMin(row); }); if (d.auto && prendido(row)){ var fa = faltaAuto(d); if (fa){ toast("Sigue encendido con el diseño anterior. " + fa); } else subirAuto(row).then(function(){ toast("Los próximos mails ya salen con los cambios"); }, function(){ toast("Sigue encendido con el diseño anterior: no se pudieron pasar los cambios"); }); } E.remove(); if (EDV === yoEd){ EDV = null; presente(); } document.body.style.overflow = ""; pintar(); });
    var estAuto = h("p", "q-hint");
    function verAuto(){ var on = prendido(row); env.textContent = on ? "Apagar" : "Encender…"; env.className = on ? "q-sec" : "q-pri"; env.title = on ? "Deja de mandarse" : "Antes de encenderlo te pide confirmar"; estAuto.textContent = on ? "Automático · encendido. Los cambios que hagas empiezan a salir cuando cerrás este mail." : "Automático · apagado: no se manda a nadie."; }
    if (ES_MIN){ env.textContent = "Enviar…"; env.title = "Antes de mandar te muestra a cuántas personas y te pide confirmar"; if (d.auto) verAuto(); }
    var CUA = null, ERAB = null;
    function dupBase(){ cerrar.click(); duplicar(row); }
    function verBase(){
      var b = esBase(row); if (b === ERAB) return; ERAB = b; env.style.setProperty("display", b ? "none" : "", b ? "important" : "");
      if (b && d.fecha && !progVivo(row)){ d.fecha = ""; d.hora = ""; guardar(row).then(function(){ return avisarMin(row); }, function(){}); } /* le había quedado una fecha */
      if (CUA) CUA.pinta();
    }
    verBase();
    var gen = h("span", "q-dos"); gen.hidden = true; eh.append(nm, gen, est, pru, env, cerrar);
    var tVuelve = null, ultima = 0, yoEd = { row: row, E: E,
      gente: function(){ var L = GENTE.filter(function(x){ return x.id === row.id; }), otras = L.filter(function(x){ return x.m !== SOY; }); gen.hidden = !L.length; gen.innerHTML = ""; if (!L.length) return; var m = otras.length ? otras[0].m : SOY, n = /pau/i.test(m) ? "Pau" : /eug/i.test(m) ? "Euge" : "Nervo"; gen.append(h("i", null, n.charAt(0)), h("span", null, otras.length ? n + " también está acá" : "Abierto en otro aparato")); },
      llego: function(){ est.textContent = "Al día ✓"; refrescar(); yoEd.rehacer(); },
      rehacer: function(){ clearTimeout(tVuelve); tVuelve = setTimeout(function(){ /* recién cuando dejo de escribir se acomodan los casilleros */
        if (EDV !== yoEd || !E.isConnected) return; if (MANDANDO || document.querySelector(".nvmp") || Date.now() - ultima < 1500) return yoEd.rehacer();
        var CS = "input,textarea,select", T = [].slice.call(E.querySelectorAll(CS)), ac = document.activeElement, ix = T.indexOf(ac), se = null, y = ef.scrollTop, py = 0; try { se = ix >= 0 ? [ac.selectionStart, ac.selectionEnd] : null; } catch(e){} try { py = pv.contentWindow.scrollY; } catch(e){}
        editar(row, { y: y, py: py, ix: ix, se: se, n: T.length, cl: E.className, modo: MODOPV, ve: { tab: VE.tab, sel: VE.sel }, ab: ef._ab ? ef._ab() : -1, viejo: E, ed: yoEd, desde: Date.now(), ultima: function(){ return ultima; } });
      }, 500); } };
    E.addEventListener("input", function(){ ultima = Date.now(); }, true); E.addEventListener("pointerdown", function(){ ultima = Date.now(); }, true);
    var mt = h("div", "q-mtabs"), ms = h("div", "q-seg");
    var bE = btn("q-on", "Editar", function(){ E.className = "nvme m-ed"; bE.className = "q-on"; bV.className = ""; }), bV = btn("", "Ver cómo queda", function(){ E.className = "nvme m-pv"; bV.className = "q-on"; bE.className = ""; refrescar(true); });
    ms.append(bE, bV); mt.append(ms);
    var eb = h("div", "q-eb"), ef = h("div", "q-ef"), ep = h("div", "q-ep"), nv = h("div", "q-nv"), dr = h("div", "q-dr"), tbs = h("div", "q-tbs"), en2 = h("div", "q-en2");
    dr.append(tbs, ef); eb.append(nv, ep, dr); E.append(eh, mt, eb); if (vuelve) E.style.setProperty("visibility", "hidden", "important"); document.body.append(E); EDV = yoEd; presente(); yoEd.gente(); document.body.style.overflow = "hidden";

    // vista previa
    var pvt = h("div", "q-pv-top"), ps = h("div", "q-seg"), MODOPV = "q-compu", pv = h("iframe", "q-pv q-compu");
    var bC = btn("q-on", "Compu", function(){ MODOPV = "q-compu"; pv.className = "q-pv q-compu"; bC.className = "q-on"; bM.className = ""; }), bM = btn("", "Celu", function(){ MODOPV = "q-celu"; pv.className = "q-pv q-celu"; bM.className = "q-on"; bC.className = ""; });
    ps.append(bC, bM); var quien = h("span", "q-st"), asu = btn("q-asu", null, function(){ ir("@asunto"); }); asu.append(h("small", null, "Asunto"), h("b", null, "")); pvt.append(ps, quien); ep.append(pvt, asu, pv);
    if (innerWidth < 900){ MODOPV = "q-celu"; pv.className = "q-pv q-celu"; bM.className = "q-on"; bC.className = ""; }

    var tR = null, tG = null;
    function refrescar(ya){ clearTimeout(tR); tR = setTimeout(function(){ var y = pv.contentWindow ? pv.contentWindow.scrollY : 0; var c = ejemplo(d); ENPV = true; try { pv.srcdoc = _nvBlank(conFecha(row, function(){ return mailHTML(canalDe(d) === "min" ? Object.assign({}, d, { bajaLink: location.origin + location.pathname.replace(/[^\/]*$/, "") + "baja.html?t=ejemplo" }) : d, c); })); } finally { ENPV = false; } pv.onload = function(){ try { pv.contentWindow.scrollTo(0, y); } catch(e){}
      try { var D = pv.contentDocument, sy = D.createElement("style"); sy.textContent = "[data-b]{cursor:pointer}[data-b]:hover>td{box-shadow:inset 0 0 0 1px rgba(168,50,88,.45)}.nvsel>td{position:relative}.nvsel>td:after{content:'';position:absolute;inset:0;border:2px solid #A83258;pointer-events:none}"; D.head.append(sy);
        D.addEventListener("click", function(ev){ ev.preventDefault(); if (MANDANDO) return; var x = ev.target.closest && ev.target.closest("[data-b]"); if (!x) return; var u = x.getAttribute("data-b"), bf = bFo(); ir(bf && u === bf.uid ? "@foto" : u, "con", true); }); marcaPV(); } catch(e){} }; asu.lastChild.textContent = conFecha(row, function(){ return reemplazar(d.asunto, c); }) || "Falta el asunto"; quien.textContent = "Ejemplo con: " + (c.nombre || ""); }, ya ? 0 : 250); }
    function cambio(){ if (!E.isConnected && EDV && EDV.row === row) EDV.llego(); est.textContent = "Guardando…"; refrescar(); clearTimeout(tG); tG = setTimeout(guardarYa, 900); }
    function guardarYa(){ clearTimeout(tG); return guardar(row).then(function(){ est.textContent = "Todo guardado ✓"; }, function(){ est.textContent = "No se pudo guardar"; }); }
    nm.oninput = function(){ d.nombre = nm.value; cambio(); }; nm.onchange = verBase; /* si le cambian el nombre a "BASE …" o se lo sacan */

    function sec(t, extra){ t = t.replace(/^\d+ · /, ""); var s = h("div", "q-sc q-s-" + ({ "A quién y cuándo": "env", "Antes de enviar": "env", "Colores del mail": "aj", "Alinear todo el mail": "aj", "Asunto": "as", "Foto principal": "fo", "Partes del mail": "pa" }[t] || "pa")), hh = h("h5", null, t); if (extra) hh.append(extra); s.append(hh); ef.append(s); return s; }
    function campo(s, t, k, tipo, ph, hint){
      var l = h("label", null, t), i = tipo === "area" ? h("textarea") : h("input"); if (tipo !== "area") i.type = tipo || "text";
      i.value = d[k] == null ? "" : d[k]; if (ph) i.placeholder = ph; i.oninput = function(){ d[k] = tipo === "number" ? (i.value ? +i.value : "") : i.value; cambio(); };
      l.append(i); s.append(l); if (hint) s.append(h("p", "q-hint", hint)); return i;
    }

    // 1. a quién y cuándo
    var s1 = sec("1 · A quién y cuándo");
    if (ES_MIN){
      if (d.auto){ s1.append(estAuto); (REGLAS[d.auto] || []).concat("A los bloqueados no les llega nunca.").forEach(function(x){ s1.append(h("p", "q-hint", "· " + x)); }); s1.append(cuentaAuto(d.auto)); }
      else {
        var pcm = h("div", "q-pc"), cum = h("p", "q-hint"), lm = h("div", "q-lst");
        var contar = function(){ var n = destMin(d).length; cum.textContent = CONT ? (esBase(row) ? "La copia le llegaría a " : "Le llega a ") + n + " persona" + (n === 1 ? "" : "s") + " (las que aceptaron y no se dieron de baja)." : "Cargando contactos…"; };
        var pintarParaMin = function(){
          pcm.innerHTML = ""; lm.innerHTML = "";
          Object.keys(GRMIN).forEach(function(k){ var b = btn((d.para || "todos") === k ? "q-on" : "", GRMIN[k], function(){ d.para = k; pintarParaMin(); cambio(); }); if (k !== "mano") b.append(h("small", null, destMin({ para: k }).length)); pcm.append(b); });
          contar(); lm.style.display = d.para === "mano" ? "" : "none";
          if (d.para === "mano"){ d.elegidos = d.elegidos || []; contactosMin().filter(recibeMin).sort(function(a, b){ return String(a.nombre || a.email).localeCompare(String(b.nombre || b.email)); }).forEach(function(c){ var l = h("label"), ch = h("input"); ch.type = "checkbox"; ch.checked = d.elegidos.indexOf(c.id) >= 0; ch.onchange = function(){ var i = d.elegidos.indexOf(c.id); if (ch.checked && i < 0) d.elegidos.push(c.id); if (!ch.checked && i >= 0) d.elegidos.splice(i, 1); contar(); cambio(); }; l.append(ch, h("span", null, (c.nombre ? c.nombre + " · " : "") + c.email)); lm.append(l); }); }
        };
        pintarParaMin(); s1.append(pcm, cum, lm); if (!CONT) cargarMin().then(pintarParaMin);
        var tc = h("label", null, esBase(row) ? "Para mandarla" : "¿Cuándo sale? (opcional)"), cc = CUA = cuadroCuando(row, function(){ cambio(); }, function(){ refrescar(); }, dupBase); tc.style.marginTop = "14px"; s1.append(tc, cc.box); if (!PROG) cargarProg().then(cc.pinta);
      }
    } else {
    var pc = h("div", "q-pc"), cuenta = h("p", "q-hint");
    function pintarPara(){
      pc.innerHTML = "";
      ["todos", "act", "con", "dor", "mano"].forEach(function(k){ var b = btn(d.para === k || (!d.para && k === "todos") ? "q-on" : "", GR[k], function(){ d.para = k; pintarPara(); cambio(); }); if (k !== "mano") b.append(h("small", null, destinatarios({ para: k }).length)); pc.append(b); });
      var n = destinatarios(d).length; cuenta.textContent = (esBase(row) ? "La copia le llegaría a " : "Le llega a ") + n + " cliente" + (n === 1 ? "" : "s") + " (los que tienen mail y no se dieron de baja).";
      lst.style.display = d.para === "mano" ? "" : "none"; if (d.para === "mano") pintarLista();
    }
    var lst = h("div", "q-lst");
    function pintarLista(){
      lst.innerHTML = ""; d.elegidos = d.elegidos || [];
      suscriptos().sort(function(a, b){ return String(a.nombre).localeCompare(String(b.nombre)); }).forEach(function(c){
        var l = h("label"), ch = h("input"); ch.type = "checkbox"; ch.checked = d.elegidos.indexOf(c.id) >= 0;
        ch.onchange = function(){ var i = d.elegidos.indexOf(c.id); if (ch.checked && i < 0) d.elegidos.push(c.id); if (!ch.checked && i >= 0) d.elegidos.splice(i, 1); var n = destinatarios(d).length; cuenta.textContent = (esBase(row) ? "La copia le llegaría a " : "Le llega a ") + n + " cliente" + (n === 1 ? "" : "s") + "."; cambio(); };
        l.append(ch, h("span", null, c.nombre + " · " + c.email)); lst.append(l);
      });
    }
    s1.append(pc, cuenta, lst); pintarPara();
    if (PROGM){ var tm = h("label", null, esBase(row) ? "Para mandarla" : "¿Cuándo sale? (opcional)"), cm = CUA = cuadroCuando(row, function(){ cambio(); }, function(){ refrescar(); }, dupBase); tm.style.marginTop = "14px"; s1.append(tm, cm.box); }
    var dos = h("div", "q-two"); if (!PROGM) s1.append(dos);
    var ld = h("label", null, "Pensada para el día (la mandás vos)"), sd = h("select");
    var o0 = h("option", null, "Sin día fijo"); o0.value = ""; sd.append(o0);
    for (var i = 1; i <= 28; i++){ var o = h("option", null, i + " de cada mes"); o.value = i; sd.append(o); }
    sd.value = d.dia || ""; sd.onchange = function(){ d.dia = sd.value ? +sd.value : ""; if (!d.dia) d.activo = false; act.className = "q-sw" + (d.activo ? " q-on" : ""); actT.textContent = d.activo ? "Lista (la mandás vos)" : "En pausa"; cambio(); };
    ld.append(sd); dos.append(ld);
    var la = h("label", null, "Estado"), act = h("span", "q-sw" + (d.activo ? " q-on" : "")), actT = h("span", null, d.activo ? "Lista (la mandás vos)" : "En pausa");
    act.append(h("i"), actT); act.style.marginTop = "6px";
    act.onclick = function(){ if (!d.dia){ toast("Primero elegí qué día se manda"); return; } d.activo = !d.activo; act.className = "q-sw" + (d.activo ? " q-on" : ""); actT.textContent = d.activo ? "Lista (la mandás vos)" : "En pausa"; cambio(); };
    la.append(act); dos.append(la);
    }

    // 2. asunto
    var s2 = sec("2 · Asunto");
    campo(s2, "Asunto (lo primero que ven en la bandeja)", "asunto", "text", "Ej: Sumamos novedades al catálogo 🤎", "Podés usar {nombre} y {mes}. Cortito: menos de 50 letras se lee entero en el celu.");
    campo(s2, "Texto de vista previa", "preheader", "text", "Aparece al lado del asunto en Gmail");

    // 3. diseño por bloques
    if (!d.tipo) d.tipo = tipoDe(row);
    if (!d.bloques || !d.bloques.length){ d.bloques = predet(d); d.estilo = d.estilo || clon(EST0); setTimeout(cambio, 0); }
    modernizar(d); d.bloques.forEach(function(b){ if (b.t === "productos") (b.items || []).forEach(sacaPrecio); });
    var revisar = function(){}, cambio0 = cambio; cambio = function(){ cambio0(); revisar(); };
    var VE = vuelve && vuelve.ve || { tab: "con", sel: "@foto" };
    function bFo(){ return d.bloques.filter(function(x){ return x.t === "banner"; })[0]; }
    function parteDe(u){ return d.bloques.filter(function(x){ return x.uid === u; })[0]; }
    function marcaPV(baja){
      try {
        var D = pv.contentDocument, bf = bFo(), u = VE.sel === "@foto" ? bf && bf.uid : VE.sel, r = null; [].forEach.call(D.querySelectorAll("[data-b]"), function(x){ var si = VE.tab === "con" && x.getAttribute("data-b") === u; x.classList.toggle("nvsel", si); if (si && !r) r = x; });
        if (baja && r){ var q = r.getBoundingClientRect(), H = pv.contentWindow.innerHeight; if (q.top < 0 || q.bottom > H) pv.contentWindow.scrollTo({ top: Math.max(0, pv.contentWindow.scrollY + q.top - Math.max(16, (H - q.height) / 2)), behavior: "smooth" }); }
      } catch(e){}
    }
    function ir(sel, tab, sinBajar){
      VE.tab = tab || "con"; if (sel) VE.sel = sel; var i = VE.sel.charAt(0) === "@" ? -1 : d.bloques.map(function(x){ return x.uid; }).indexOf(VE.sel); if (innerWidth <= 900) bE.click();
      ef._ir(i); ef.scrollTop = 0; /* al día */ marcaPV(!sinBajar);
    }
    var IC = { "@asunto": "M3 6h18v12H3zM3 7l9 7 9-7", "@foto": "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4", "@logo": "M4 6h16M8 12h8", titulo: "M5 6h14M12 6v13", texto: "M4 7h16M4 12h16M4 17h10", productos: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", banner: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4", frase: "M6 8h4v5H6zM14 8h4v5h-4z", cupon: "M4 7h16v10H4zM14 7v10", botones: "M5 8h14a4 4 0 0 1 0 8H5a4 4 0 0 1 0-8z", condiciones: "M9 7h11M9 12h11M9 17h11M4 7h1M4 12h1M4 17h1", espacio: "M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4", linea: "M4 12h16", logo: "M5 5h14v14H5z", pie: "M4 5h16v14H4zM4 15h16", mas: "M12 5v14M5 12h14", con: "M4 6h16M4 12h16M4 18h10", aj: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4", ver: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM9.2 12a2.8 2.8 0 1 0 5.6 0 2.8 2.8 0 1 0-5.6 0", env: "M21 4 10 15M21 4l-7 17-4-6-6-4z" };
    function ico(k){ var s = h("span", "q-ic"); s.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (IC[k] || IC.texto) + '"/></svg>'; return s; }
    var NOTAB = { con: "Contenido", aj: "Ajustes", env: "Envío" };
    Object.keys(NOTAB).forEach(function(k){ var b = btn("", null, function(){ ir(null, k, true); }); b.setAttribute("data-k", k); b.append(ico(k), h("span", null, NOTAB[k])); tbs.append(b); });
    var bVer = btn("", null, function(){ bV.click(); [].forEach.call(tbs.children, function(x){ x.className = x === bVer ? "q-on" : ""; }); }); bVer.setAttribute("data-k", "ver"); bVer.append(ico("ver"), h("span", null, "Ver")); tbs.append(bVer);
    function pintarNv(){
      var bf = bFo(), L = [["@asunto", "Asunto", "@asunto"]]; if (bf && bf.foto) L.push(["@logo", "Logo y menú", "@logo"]); if (!bf) L.push(["@foto", "Foto principal", "@foto"]);
      d.bloques.forEach(function(b){ if (b === bf) L.push(["@foto", "Foto principal", "@foto", b.oculto]); else if (b.t === "logo" && bf && bf.foto && bf.lg && bf.lg !== "no") return; else L.push([b.uid, b.t === "banner" ? "Otra foto" : (BQ[b.t] || ["", b.t])[1], b.t, b.oculto && b.t !== "pie"]); });
      var x0 = nv.scrollLeft; nv.innerHTML = ""; nv.append(h("h5", null, "Partes del mail"));
      L.forEach(function(x){ var b = btn((VE.tab === "con" && VE.sel === x[0] ? "q-on" : "") + (x[3] ? " q-oc" : ""), null, function(){ ir(x[0]); }); b.append(ico(x[2]), h("span", null, x[1])); if (VE.tab === "con" && VE.sel === x[0]) b.setAttribute("aria-current", "true"); nv.append(b); });
      var m = btn("q-mas", null, function(){ ef.querySelector(".q-add").click(); }); m.append(ico("mas"), h("span", null, "Agregar parte")); nv.append(m); nv.scrollLeft = x0;
      var on = nv.querySelector(".q-on"); if (on && innerWidth <= 900) nv.scrollLeft = Math.max(0, on.offsetLeft - 60);
    }
    ef._al = function(ab){ /* después de cada cambio de partes */
      var bf = bFo(), b = d.bloques[ab]; if (b && b !== bf) VE.sel = b.uid; else if (VE.sel.charAt(0) !== "@" && !parteDe(VE.sel)) VE.sel = "@foto";
      if (VE.sel === "@logo" && !(bf && bf.foto)) VE.sel = "@foto";
      ef.setAttribute("data-t", VE.tab); ef.setAttribute("data-v", VE.sel.charAt(0) === "@" ? VE.sel.slice(1) : "parte");
      [].forEach.call(ef.querySelectorAll(".q-bk"), function(c){ var u = c.getAttribute("data-u"); c.classList.toggle("q-sel", u === VE.sel || (VE.sel === "@foto" && !!bf && u === bf.uid)); });
      [].forEach.call(tbs.children, function(x){ var si = x.getAttribute("data-k") === VE.tab; x.className = si ? "q-on" : ""; x.setAttribute("aria-pressed", si ? "true" : "false"); });
      pintarNv(); marcaPV();
    };
    if (vuelve) ef._abre = vuelve.ab; editorBloques(ef, d, cambio, sec);
    if (ES_MIN && !vuelve) preciosDeHoy(d).then(function(R){
      if (!R.cambio || !E.isConnected || MANDANDO) return;
      d.bloques.forEach(function(b){ if (b.t === "productos" && b._pintar) b._pintar(); });
      if (d.auto || progVivo(row)) refrescar(); else { cambio(); toast("Precios actualizados con los de la tienda"); }
    }, function(e){ if (E.isConnected) toast(e.message); });
    // antes de enviar: que no caiga en spam
    var sx = sec("6 · Antes de enviar"), chk = h("div", "q-chk"); sx.append(chk);
    revisar = function(){
      var a = String(d.asunto || ""), B = d.bloques || [], L = [];
      var ex = (a.match(/!/g) || []).length, may = a.replace(/[^A-ZÁÉÍÓÚÑ]/g, "").length, let2 = a.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, "").length;
      L.push([a.trim() && a.length <= 60, a.trim() ? (a.length <= 60 ? "Asunto corto (" + a.length + " letras)" : "Asunto largo (" + a.length + " letras): se corta en el celu") : "Falta el asunto"]);
      L.push([!(let2 > 6 && may / let2 > .5) && ex <= 1 && !/\b(gratis|urgente|100%|ganá|gana dinero|oferta única)\b/i.test(a), "Asunto sin MAYÚSCULAS, signos ni palabras que van a spam"]);
      L.push([!!String(d.preheader || "").trim(), d.preheader ? "Tiene texto de vista previa" : "Falta el texto de vista previa"]);
      L.push([B.some(function(b){ return b.t === "texto" && String(b.txt || "").trim().length > 40; }), "Tiene texto además de fotos (los mails de solo fotos van a spam)"]);
      L.push([B.some(function(b){ return b.t === "pie"; }), "Tiene el link para darse de baja"]);
      var malos = 0; B.forEach(function(b){ [b.link, b.l1, b.l2].concat(b.lg === "menu" ? (b.menu || []).filter(function(x){ return x[0]; }).map(function(x){ return x[1]; }) : []).concat((b.items || []).map(function(p){ return p && p.link; })).forEach(function(u){ if (u && !/^(https?:|mailto:)/.test(u)) malos++; }); });
      L.push([!malos, malos ? malos + " link" + (malos > 1 ? "s" : "") + " sin https://" : "Todos los links andan"]);
      L.push([!ES_MIN || puedeEnviar(), ES_MIN ? (puedeEnviar() ? "Sale desde hola@nervodesign.com" : textoEstado()) : "Sale desde nervodesignmayorista@gmail.com"]);
      chk.innerHTML = "";
      L.forEach(function(x){ var r = h("div", "q-ck" + (x[0] ? " q-ok" : "")); r.append(h("i", null, x[0] ? "✓" : "!"), h("span", null, x[1])); chk.append(r); });
    };
    revisar();
    if (!d.bloques) {
    // (diseño anterior, queda guardado pero ya no se muestra)
    var s3 = sec("3 · Foto del banner");
    var dr = h("div", "q-drop"), fi = h("input"); fi.type = "file"; fi.accept = "image/*"; fi.style.display = "none";
    function pintarBanner(){ dr.innerHTML = ""; var b = banner(d); if (b){ var im = h("img"); im.src = b; dr.append(im, h("span", null, "Tocá o arrastrá otra foto para cambiarla")); } else dr.append(h("span", null, "📷 Tocá acá o arrastrá la foto del banner (ideal horizontal, 1200 × 600)")); }
    function usar(file){ if (!file) return; dr.innerHTML = ""; dr.append(h("span", null, "Subiendo foto…")); subirFoto(file).then(function(u){ d.banner = u; pintarBanner(); cambio(); toast("Foto cargada"); }, function(e){ toast("No se pudo subir: " + (e && e.message || e)); pintarBanner(); }); }
    dr.onclick = function(){ fi.click(); }; fi.onchange = function(){ usar(fi.files[0]); fi.value = ""; };
    dr.ondragover = function(e){ e.preventDefault(); dr.classList.add("q-over"); }; dr.ondragleave = function(){ dr.classList.remove("q-over"); };
    dr.ondrop = function(e){ e.preventDefault(); dr.classList.remove("q-over"); usar(e.dataTransfer.files[0]); };
    s3.append(dr, fi); pintarBanner();
    var qb = btn("q-sec", "Sacar foto", function(){ d.banner = ""; d.banners = []; pintarBanner(); cambio(); }); qb.style.marginTop = "8px"; s3.append(qb);
    var lbl = h("label", null, "Al tocar el banner va a…"); lbl.style.marginTop = "10px"; s3.append(lbl);
    var bl = h("input"); bl.type = "url"; bl.value = d.bannerLink || ""; bl.placeholder = WEB; bl.oninput = function(){ d.bannerLink = bl.value.trim(); cambio(); }; lbl.append(bl);

    // 4. texto
    var s4 = sec("4 · Texto");
    campo(s4, "Etiqueta chiquita (arriba del título)", "etiqueta", "text", "Ej: Nuevos ingresos");
    campo(s4, "Título", "titulo", "text", "Ej: Sumamos novedades 🤎");
    campo(s4, "Texto", "texto", "area", "Hola {nombre}! …", "{nombre} se cambia solo por el nombre de cada cliente. Dejá una línea en blanco para separar párrafos.");

    // 5. botones
    var s5 = sec("5 · Botones");
    var b1 = h("div", "q-two"); s5.append(b1);
    var t1 = h("label", null, "Botón principal"), i1 = h("input"); i1.type = "text"; i1.value = d.boton1 || ""; i1.oninput = function(){ d.boton1 = i1.value; cambio(); }; t1.append(i1);
    var l1 = h("label", null, "Lleva a"), j1 = h("input"); j1.type = "url"; j1.value = d.link1 || ""; j1.placeholder = WEB; j1.oninput = function(){ d.link1 = j1.value.trim(); cambio(); }; l1.append(j1); b1.append(t1, l1);
    var b2 = h("div", "q-two"); s5.append(b2);
    var t2 = h("label", null, "Botón de abajo (opcional)"), i2 = h("input"); i2.type = "text"; i2.value = d.boton2 || ""; i2.oninput = function(){ d.boton2 = i2.value; cambio(); }; t2.append(i2);
    var l2 = h("label", null, "Lleva a"), j2 = h("input"); j2.type = "url"; j2.value = d.link2 || ""; j2.placeholder = WA; j2.oninput = function(){ d.link2 = j2.value.trim(); cambio(); }; l2.append(j2); b2.append(t2, l2);
    var atj = h("div", "q-pc"); atj.append(h("span", "q-hint", "Atajos para el botón principal:"));
    [["Catálogo", WEB], ["WhatsApp", WA]].forEach(function(x){ atj.append(btn("", x[0], function(){ j1.value = x[1]; d.link1 = x[1]; cambio(); })); });
    s5.append(atj);

    // 6. productos
    var s6 = sec("6 · Productos destacados", btn("q-sec", "+ Elegir", elegirProd));
    var pl = h("div", "q-pl"); s6.append(pl);
    function pintarProd(){
      pl.innerHTML = "";
      if (!d.productos.length) pl.append(h("p", "q-hint", "Opcional. Elegí productos del catálogo mayorista: salen con su foto y cada uno lleva al link que pongas."));
      d.productos.forEach(function(p, ix){
        var r = h("div", "q-pi"), im = h("img"); im.src = p.foto;
        var mid = h("div"); mid.append(h("b", null, p.nombre));
        var lk = h("input"); lk.type = "url"; lk.placeholder = "Link (si lo dejás vacío, va al catálogo)"; lk.value = p.link || ""; lk.oninput = function(){ p.link = lk.value.trim(); cambio(); };
        mid.append(lk);
        r.append(im, mid, btn("q-rm", "×", function(){ d.productos.splice(ix, 1); pintarProd(); cambio(); })); pl.append(r);
      });
    }
    function elegirProd(){
      var P = popup("Elegí productos"), q = h("input"); q.placeholder = "Buscar producto…"; P.hd.insertBefore(q, P.hd.children[1]);
      var g = h("div", "q-ig"); P.i.append(g); g.append(h("p", "q-hint", "Cargando catálogo…"));
      var listo = btn("q-pri", "Listo", function(){ P.p.remove(); pintarProd(); cambio(); }); listo.style.cssText = "border:0;background:#3B2418;color:#fff;border-radius:999px;padding:8px 16px;font:inherit;cursor:pointer"; P.hd.insertBefore(listo, P.hd.lastChild);
      catalogo().then(function(L){
        function lleno(){
          g.innerHTML = ""; var qq = N(q.value);
          if (!L.length){ g.append(h("p", "q-hint", "No pude leer el catálogo mayorista.")); return; }
          L.filter(function(p){ return !qq || N(p.nombre).indexOf(qq) >= 0; }).forEach(function(p){
            var ya = d.productos.some(function(x){ return x.id === p.id; }), b = btn(ya ? "q-on" : "", null), im = h("img"); im.src = p.foto; im.loading = "lazy";
            b.append(im, h("span", null, p.nombre));
            b.onclick = function(){ var i = -1; d.productos.forEach(function(x, k){ if (x.id === p.id) i = k; }); if (i >= 0) d.productos.splice(i, 1); else d.productos.push({ id: p.id, nombre: p.nombre, foto: p.foto, link: "" }); b.classList.toggle("q-on", i < 0); };
            g.append(b);
          });
        }
        q.oninput = lleno; lleno();
      });
    }
    pintarProd();

    // 7. datos útiles
    var s7 = sec("7 · Recuadro de datos útiles");
    campo(s7, "Uno por renglón (opcional)", "recordar", "area", "Reposición sin mínimo\nRetiro en Córdoba: martes y jueves");

    // 8. pie
    var s8 = sec("8 · Pie del mail");
    s8.append(h("p", "q-hint", "Va solo: links al catálogo, WhatsApp y tienda, y el link para darse de baja (así no es spam). Si alguien se da de baja, pasa solo a Bloqueados."));

    }
    var sinLogo = false;
    function conLogo(f){ if ((d.estilo || {}).logo) return f(); toast("Preparando el logo…"); logoPNG().then(function(u){ d.estilo.logo = u; guardarYa(); f(); }, function(){ sinLogo = true; f(); }); }
    // prueba
    pru.onclick = function(){
      if (!/@/.test(SOY)){ toast("No encontré tu mail"); return; }
      if (!(d.estilo || {}).logo && !sinLogo) return conLogo(function(){ pru.click(); });
      if (pru.disabled) return; pru.disabled = true;
      elegirPrueba().then(function(EQ){
      if (!EQ){ pru.disabled = false; return; }
      guardarYa(); pru.textContent = "Mandando…";
      var ej = ejemplo(d), quienes = function(ids){ return EQ.filter(function(x, i){ return ids.indexOf("prueba-" + row.id + "-" + i) >= 0; }).map(function(x){ return x.nombre || x.email; }).join(", "); };
      function fin(ok){ pru.disabled = false; pru.textContent = "✉ Mandar una prueba"; var n = ok && ok.length || 0; toast(n ? "Prueba enviada a " + quienes(ok) + (n < EQ.length ? ". A los demás no salió: probá de nuevo" : "") : "No se pudo mandar la prueba"); if (n){ d.historial.unshift({ f: hoy(), n: n, prueba: true, por: SOY, para: quienes(ok) }); guardar(row); } }
      try {
        google.script.run.withSuccessHandler(function(r){ fin(r && r.ok); }).withFailureHandler(function(){ fin(false); })
          .mandarMails(conFecha(row, function(){ return JSON.stringify({ asunto: "[Prueba] " + reemplazar(d.asunto, ej), fotos: [], para: EQ.map(function(x, i){ return { id: "prueba-" + row.id + "-" + i, email: x.email, html: mailHTML(conBaja(d), ej), texto: mailTexto(conBaja(d), ej) }; }) }); }));
      } catch(e){ fin(false); }
      });
    };
    // enviar a todos los destinatarios de la campaña (de a 20, desde nervodesignmayorista@gmail.com)
    env.onclick = function(){
      if (ES_MIN && d.auto){ if (env.disabled) return; env.disabled = true; interruptor(row).catch(function(){ toast("No se pudo cambiar. Fijate la conexión y probá de nuevo."); }).then(function(){ env.disabled = false; verAuto(); }); return; }
      if (esBase(row)) return toast(NOBASE);
      if (progVivo(row)) return toast("Está programada: primero cancelá el envío");
      if (ES_MIN){ if ((d.estilo || {}).logo) return enviarMin(row, env, cerrar); env.disabled = true; return conLogo(function(){ env.disabled = false; enviarMin(row, env, cerrar); }); }
      var L = destinatarios(d).filter(conMail);
      if (!L.length){ toast("Esta campaña no tiene a quién mandarle"); return; }
      if (!d.asunto){ toast("Falta el asunto"); return; }
      if (!(d.estilo || {}).logo && !sinLogo) return conLogo(function(){ env.click(); });
      if (!window.confirm("¿Mandar \"" + conFecha(row, function(){ return reemplazar(d.asunto, L[0]); }) + "\" a " + L.length + " cliente" + (L.length > 1 ? "s" : "") + " ahora?\n\nSale desde nervodesignmayorista@gmail.com.")) return;
      guardarYa(); env.disabled = true; pru.disabled = true;
      var COD = {}, ok = 0, err = 0, i = 0, cuota = false, N = /\{nombre\}/.test(d.asunto) ? 1 : 20; /* si el asunto lleva el nombre, va de a uno */
      function lote(){
        if (i >= L.length || cuota) return fin();
        var parte = L.slice(i, i + N); i += N;
        env.textContent = "Mandando… " + Math.min(i, L.length) + " de " + L.length;
        var para = conFecha(row, function(){ return parte.map(function(c){ return { id: c.id, email: String(c.email).trim(), html: mailHTML(conBaja(d, COD[c.id]), c), texto: mailTexto(conBaja(d, COD[c.id]), c) }; }); });
        try {
          google.script.run.withSuccessHandler(function(r){ ok += (r && r.ok || []).length; err += (r && r.err || []).length; lote(); })
            .withFailureHandler(function(e){ if (/CUOTA/.test(String(e && e.message || e))) cuota = true; err += parte.length; lote(); })
            .mandarMails(JSON.stringify({ asunto: conFecha(row, function(){ return reemplazar(d.asunto, parte[0]); }), fotos: [], para: para }));
        } catch(e){ err += parte.length; lote(); }
      }
      function fin(){
        env.disabled = false; pru.disabled = false; env.textContent = "Enviar ahora";
        if (ok){ d.historial.unshift({ f: hoy(), n: ok, por: SOY, para: d.para || "todos", err: err || undefined }); guardar(row).then(function(){ if (d.fecha) return avisarMin(row); }, function(){}); }
        toast(cuota ? "Se mandaron " + ok + ". Gmail llegó al límite del día: el resto mandalo mañana." : ok ? "Listo: se mandó a " + ok + " cliente" + (ok > 1 ? "s" : "") + (err ? " (" + err + " no salieron)" : "") : "No se pudo mandar");
      }
      env.textContent = "Preparando…";
      codigosMay(L).then(function(o){ COD = o; lote(); }, function(){ env.disabled = false; pru.disabled = false; env.textContent = "Enviar ahora"; toast("No se mandó nada: no pude preparar los links de baja. Fijate la conexión y probá de nuevo."); });
    };
    if (vuelve){
      if (vuelve.cl.indexOf("m-pv") >= 0){ E.className = vuelve.cl; bV.className = "q-on"; bE.className = ""; }
      (vuelve.modo === "q-celu" ? bM : bC).click(); ef.scrollTop = vuelve.y; var listoV = false, cambiaV = function(){ if (listoV) return; listoV = true; if (!vuelve.viejo.isConnected){ E.remove(); if (EDV === yoEd){ EDV = null; presente(); } return; } if (vuelve.ultima() >= vuelve.desde){ /* tocó algo justo en el medio: sigue con la pantalla de siempre y se reintenta */ E.remove(); EDV = vuelve.ed; presente(); EDV.gente(); EDV.rehacer(); return; } E.style.removeProperty("visibility"); ef.scrollTop = vuelve.y; try { pv.contentWindow.scrollTo(0, vuelve.py); } catch(e){}
        var T2 = E.querySelectorAll("input,textarea,select"), q = vuelve.ix >= 0 && T2.length === vuelve.n ? T2[vuelve.ix] : null; vuelve.viejo.remove(); if (q){ q.focus({ preventScroll: true }); try { if (vuelve.se) q.setSelectionRange(vuelve.se[0], vuelve.se[1]); } catch(e){} } };
      setTimeout(cambiaV, 420); /* la pantalla nueva se arma atrás y recién ahí reemplaza a la otra: no titila */
    }
    ef.prepend(en2);
    function acomoda(){
      var c = innerWidth <= 900; if (c && pru.parentNode !== en2) en2.append(pru, env); else if (!c && pru.parentNode === en2){ eh.insertBefore(pru, cerrar); eh.insertBefore(env, cerrar); }
      var w = window.visualViewport; if (c && w && w.scale < 1.05){ E.style.setProperty("height", Math.round(w.height) + "px", "important"); E.style.setProperty("top", Math.round(w.offsetTop) + "px", "important"); E.classList.toggle("q-tec", innerHeight - w.height > 140); } else { E.style.removeProperty("height"); E.style.removeProperty("top"); E.classList.remove("q-tec"); }
    }
    function alCambiarTam(){ if (!E.isConnected){ removeEventListener("resize", alCambiarTam); if (window.visualViewport){ visualViewport.removeEventListener("resize", alCambiarTam); visualViewport.removeEventListener("scroll", alCambiarTam); } return; } acomoda(); }
    addEventListener("resize", alCambiarTam); if (window.visualViewport){ visualViewport.addEventListener("resize", alCambiarTam); visualViewport.addEventListener("scroll", alCambiarTam); } acomoda();
    E.tabIndex = -1; E.addEventListener("keydown", function(e){ if (e.key === "Escape" && !document.querySelector(".nvmp")) cerrar.click(); });
    refrescar(true);
  }

  /* ---------- montar en Mayoristas ---------- */
  var OBS = null, CAJA = null;
  /* ---------- los mails del mes: del 1 al 10 (los avisa Luci, los mandan ustedes) ---------- */
  var TEMAS = [
    [["Luz para las noches de verano", "Las noches largas piden una luz baja y tranquila, adentro o en la galería."], ["Renová un rincón de tu casa", "Año nuevo: a veces alcanza con cambiar una lámpara para que un ambiente se sienta otro."], ["Tu casa, tu refugio", "Empezamos el año con ganas de casa: calma, luz cálida y piezas para quedarse."]],
    [["Volver de vacaciones a una casa linda", "Volver también puede ser lindo. Te dejamos ideas para reencontrarte con tu casa."], ["Un rincón para bajar un cambio", "Un sillón, una luz suave y listo: tu lugar para cortar el día."], ["Luz cálida para cenar en casa", "Una lámpara sobre la mesa cambia la cena entera. Mirá cuáles van con la tuya."]],
    [["Arranca la rutina, que sea linda", "Volvió la rutina. Una buena luz ayuda a que la casa acompañe."], ["Ordenar, renovar, iluminar", "Un cambio chico por ambiente y la casa se siente nueva."], ["Tu lugar para trabajar en casa", "Luz pareja, cálida y sin cansar la vista: ideas para tu escritorio."]],
    [["Llega el otoño, prendé la luz cálida", "Los días se acortan y la casa se disfruta más temprano."], ["Texturas para el otoño", "Fibras, tejidos y luz suave para abrigar tus ambientes."], ["Rincones de lectura", "Una lámpara al lado del sillón y un libro. Nada más."]],
    [["Días cortos, casas cálidas", "Oscurece temprano: es el momento de pensar bien la luz de casa."], ["El living que invita a quedarse", "Luces bajas y repartidas: así se arma un living cómodo."], ["Luz al lado de la cama", "Un velador con luz suave cambia cómo termina el día."]],
    [["Invierno puertas adentro", "Afuera frío, adentro luz cálida. Te mostramos ideas para tu casa."], ["Mesa larga y luz baja", "Una colgante sobre la mesa junta a todos alrededor."], ["Abrigá tus ambientes", "Texturas y luz cálida para pasar el invierno en casa."]],
    [["Vacaciones de invierno en casa", "Más tiempo en casa: que cada rincón tenga su luz."], ["Noches de película y luz suave", "Una luz indirecta y el living queda listo."], ["Dormitorios que abrazan", "Ideas simples para que tu cuarto sea tu refugio."]],
    [["Renovar antes de la primavera", "Un cambio ahora y la casa llega lista a la primavera."], ["Pasillos y rincones con vida", "Esos lugares olvidados también merecen una linda luz."], ["Hecho para durar en tu casa", "Piezas para usar todos los días, muchos años."]],
    [["Llega la primavera a tu casa", "Más luz, más aire. Te dejamos ideas para acompañar el cambio."], ["Abrí las ventanas, cambiá la luz", "Renovar una lámpara es la forma más simple de estrenar ambiente."], ["Colores naturales para la primavera", "Fibras y tonos claros que van con todo."]],
    [["La galería vuelve a usarse", "Vuelven las tardes afuera. Prepará la luz para cuando baja el sol."], ["Cenas que se alargan", "Con la luz justa, nadie se quiere ir de la mesa."], ["Un ambiente nuevo en un día", "Cambiás la lámpara y cambia todo."]],
    [["Prepará tu casa para recibir", "Se vienen los encuentros. Que la casa esté lista."], ["La mesa de fin de año", "La luz sobre la mesa es la mitad de la decoración."], ["Llegar a fin de año con la casa linda", "Todavía estás a tiempo de renovar ese rincón."]],
    [["Fiestas con luz cálida", "Casas llenas, mesas largas y luz suave. Te dejamos ideas."], ["Noches de verano en casa", "Llegó el calor: luces bajas y ventanas abiertas."], ["Cerrar el año en tu refugio", "Un último cambio para arrancar el año con la casa como te gusta."]]
  ];
  var RES = null, RES_T = 0, RES_P = null;
  function resumen(r){ var d = r.datos || {}; return { id: r.id, canal: canalDe(d), tipo: tipoDe(r), mes: d.mes || "", arch: !!d.archivado, h: d.historial || [] }; }
  function claveMes(){ return hoy().slice(0, 7); }
  function temaN(){ var v = 0; try { v = +(localStorage.getItem("nvml-tema-" + claveMes()) || 0); } catch(e){} return TEMAS[new Date().getMonth()][v] ? v : 0; }
  function leerMes(ya){
    if (!SB() || new Date().getDate() > 10) return Promise.resolve(false);
    if (RES_P) return RES_P; if (!ya && RES && Date.now() - RES_T < 5 * 60e3) return Promise.resolve(true); if (!RES && Date.now() - RES_T < 20e3) return Promise.resolve(false);
    RES_T = Date.now();
    return RES_P = SB().from("mail_campanas").select("id,canal:datos->>canal,tipo:datos->>tipo,mes:datos->>mes,arch:datos->>archivado,h:datos->historial").then(function(r){
      if (r.error || !r.data){ RES_P = null; return false; }
      return Promise.all(["mail_programados", "mail_programados_may"].map(function(T){ return SB().from(T).select("campana,estado,cuando,enviados,n").in("estado", ["programado", "mandando", "mandado"]).gte("cuando", claveMes() + "-01T03:00:00Z"); })).then(function(q){ (q[0].data || []).concat(q[1].data || []).filter(function(x){ return !pasada(x); }).forEach(function(x){ var y = r.data.filter(function(z){ return z.id === x.campana; })[0]; if (y) y.h = (y.h || []).concat({ f: diaCba(x.cuando), n: x.estado === "mandado" ? x.enviados : x.n }); }); return r; }, function(){ return r; });
    }).then(function(r){
      RES_P = null; if (!r) return false;
      var n = r.data.map(function(x){ return resumen({ id: x.id, datos: { canal: x.canal, tipo: x.tipo, mes: x.mes, archivado: x.arch === "true", historial: x.h } }); }), c = JSON.stringify(n) !== JSON.stringify(RES); RES = n; if (c){ if (MODO && VISTA === "camp") pintar(); if (window.__nvLuMails) window.__nvLuMails(); } return true;
    }, function(){ RES_P = null; return false; });
  }
  /* ya salió: el del mes, o cualquier catálogo a mayoristas mandado este mes (las pruebas no cuentan) */
  function salio(c){ var k = claveMes(); return (RES || []).some(function(r){ return r.canal === c && r.h.some(function(x){ return !x.prueba && +x.n > 0 && String(x.f).slice(0, 7) === k; }) && (r.mes === k || (c === "may" && r.tipo === "catalogo")); }); }
  function faltanMes(){ if (!RES || new Date().getDate() > 10) return []; return ["may", "min"].filter(function(c){ return !salio(c); }); }
  function prepararMes(c){
    var k = claveMes(), m = MES[new Date().getMonth()], i = temaN(), tema = c === "min" ? TEMAS[new Date().getMonth()][i] : null;
    abrir(c, "camp");
    cargar().then(function(){
      if (!ROWS.length && RES && RES.length) return; /* no se pudo leer: ya avisó */
      var r = ROWS.filter(function(x){ var d = x.datos; return canalDe(d) === c && !d.archivado && d.mes === k && !esBase(x) && (c === "may" || d.tema === tema[0]) && !histDe(x).some(function(y){ return !y.prueba; }) && !progVivo(x); })[0];
      if (r){ pintar(); return editar(r); }
      var d, base = c === "may" && ROWS.filter(function(x){ return canalDe(x.datos) === "may" && !x.datos.archivado && tipoDe(x) === "catalogo"; }).sort(function(a, b){ return esBase(b) - esBase(a) || (String(b.cambiado || "") < String(a.cambiado || "") ? -1 : 1); })[0];
      if (base) d = clon(base.datos); else d = clon((c === "may" ? PLANT.catalogo : PLANTMIN.novedades).d);
      ["fecha", "hora", "avisada", "auto", "autoDias", "elegidos", "carpeta", "carpetaFija", "base"].forEach(function(x){ delete d[x]; });
      d.canal = c; d.tipo = c === "may" ? "catalogo" : "novedades"; d.para = "todos"; d.mes = k; d.activo = false; d.archivado = false; d.historial = []; d.productos = d.productos || []; d.banner = d.banner || "";
      d.nombre = c === "may" ? "Catálogo de " + m : "Bienvenido " + m;
      if (c === "min"){
        d.tema = tema[0]; d.asunto = "Bienvenido " + m + " 🤎 " + tema[0]; d.preheader = tema[1];
        d.bloques = predetMin(d); d.estilo = clon(EST0);
        d.bloques.forEach(function(b){ if (b.t === "titulo"){ b.et = "Bienvenido " + m; b.a = tema[0]; b.b = ""; b.tam = 34; } if (b.t === "texto") b.txt = "Hola {nombre}! " + tema[1]; if (b.t === "productos") b.tit = "Elegidas para " + m; });
      }
      var row = { id: "mc_" + Date.now().toString(36), orden: (ROWS.length + 1) * 10, datos: d };
      guardar(row).then(function(){ ROWS.push(row); CARP[c] = k; pintar(); editar(row); }, function(){});
    });
  }
  function tarjetaMes(box){
    leerMes(); if (faltanMes().indexOf(CANAL) < 0) return;
    var m = MES[new Date().getMonth()], min = CANAL === "min", c = h("div", "q-mes"), t = h("div");
    t.append(h("small", null, "Para mandar del 1 al 10 de " + m), h("b", null, min ? "Bienvenido " + m : "Catálogo de " + m), h("small", null, min ? "Elegí un tema y te lo dejo armado:" : "Con el catálogo de nervomayorista.com"));
    if (min){ var g = h("div", "q-tm"); TEMAS[new Date().getMonth()].forEach(function(x, i){ g.append(btn(i === temaN() ? "q-on" : "", x[0], function(){ elegirTema(i); pintar(); })); }); t.append(g); }
    c.append(t, btn("q-pri", "Revisar y mandar", function(){ prepararMes(CANAL); })); box.append(c);
  }
  function elegirTema(i){ try { localStorage.setItem("nvml-tema-" + claveMes(), i); } catch(e){} }
  window.__nvMailMes = { leer: leerMes, faltan: faltanMes, clave: claveMes, mes: function(){ return MES[new Date().getMonth()]; }, temas: function(){ return TEMAS[new Date().getMonth()]; }, tema: temaN, elegir: elegirTema, preparar: prepararMes };

  /* ---------- Mails es una solapa propia (usa el lugar de Mayoristas, sin mezclarse) ---------- */
  function abrir(c, v){
    if (window.__nvAbrir) window.__nvAbrir(function(){ return !!document.querySelector("main#list.nvml-on #nvml"); });
    if (c) ponerCanal(c); if (v) VISTA = v;
    if (S().tab !== "mayoristas"){ MODO = false; window.__nv.setTab("mayoristas"); }
    MODO = true; BUS = ""; if (window.__nvMayVista) window.__nvMayVista("");
    var bx = document.getElementById("nvml"); if (bx) bx.remove(); CAJA = null; montar(); window.scrollTo(0, 0);
    if (ROWS) cargar().then(pintar); if (CANAL === "min" && CONT) cargarMin().then(pintar);
  }
  window.__nvMailsAbrir = abrir;
  function montar(){
    var main = document.querySelector("main#list"); if (!main) return;
    if (OBS !== main){ OBS = main; new MutationObserver(function(){ if (MODO && !document.getElementById("nvml")) try { montar(); } catch(e){} }).observe(main, { childList: true }); }
    if (S().tab !== "mayoristas") MODO = false;
    main.classList.toggle("nvml-on", MODO); document.body.classList.toggle("nvml-b", MODO);
    var box = document.getElementById("nvml"), mb = document.getElementById("tab-mails"), mv = document.getElementById("tab-may"), t = document.getElementById("secTitle");
    if (mb && mb.getAttribute("aria-selected") !== String(MODO)) mb.setAttribute("aria-selected", String(MODO));
    if (mv && S().tab === "mayoristas" && mv.getAttribute("aria-selected") !== String(!MODO)) mv.setAttribute("aria-selected", String(!MODO));
    if (t && S().tab === "mayoristas"){ var es = /^mails/i.test(t.textContent.trim()); if (MODO && !es) t.textContent = "Mails · campañas y personas"; else if (!MODO && es) t.textContent = "Mayoristas · clientes, pedidos y catálogo"; }
    if (!MODO){ if (box) box.remove(); CAJA = null; return; }
    if (box && box.parentNode === main) return;
    var top = main.querySelector(".my-top"), nueva = !CAJA; if (box) box.remove();
    if (nueva){ CAJA = document.createElement("div"); CAJA.id = "nvml"; }
    if (top) top.after(CAJA); else main.prepend(CAJA);
    if (nueva){ pintar(); if (!ROWS) cargar().then(pintar); if (CANAL === "min" && !CONT) cargarMin().then(pintar); }
  }
  document.addEventListener("click", function(e){ if (e.target.closest && e.target.closest("#tab-may") && MODO){ MODO = false; setTimeout(montar, 0); } }, true);
  (function(){
    var s = document.createElement("style"), A = "html:not(#m1):not(#m2):not(#m3) body .nvme "; s.id = "nvtema-keep";
    var EDI = "@@ .q-eh{height:64px!important;padding:0 20px!important;gap:12px!important;background:#fff!important;border-bottom:1px solid #E4DDD8!important;flex:none!important}@@ .q-eh .q-nm{font-size:17px!important;font-weight:600!important;color:#35261E!important;background:none!important;border:0!important;padding:0!important}@@ .q-eh .q-st{color:#6E625B!important;font-size:13px!important}@@ .q-mtabs{display:none!important}@@ .q-eb{display:grid!important;grid-template-columns:210px minmax(0,1fr) 372px!important;background:#EDEAE8!important;min-height:0!important;flex:1!important}@@ .q-nv{background:#fff!important;border-right:1px solid #E4DDD8!important;padding:16px 12px!important;overflow:auto!important}@@ .q-nv h5{font-size:15px!important;font-weight:600!important;color:#35261E!important;margin:0!important;padding:0 8px 10px!important;letter-spacing:0!important;text-transform:none!important}@@ .q-nv button{display:flex!important;align-items:center!important;gap:10px!important;width:100%!important;min-height:42px!important;padding:0 10px!important;border:0!important;background:none!important;border-radius:var(--qr,10px)!important;color:#35261E!important;font-size:14px!important;font-weight:400!important;text-align:left!important;box-shadow:none!important}@@ .q-nv button:hover{background:#F6F2F0!important}@@ .q-nv button.q-on{background:#FBEAF0!important;color:#8E2447!important;font-weight:600!important}@@ .q-nv button.q-oc{opacity:.45!important}@@ .q-nv button.q-mas{color:#A83258!important;margin-top:6px!important}@@ .q-ic{display:flex!important;flex:none!important;color:#8A776B!important}@@ .q-on .q-ic,@@ .q-mas .q-ic{color:#A83258!important}@@ .q-ep{background:#EDEAE8!important;padding:14px 20px 0!important;overflow:hidden!important;min-width:0!important}@@ .q-pv-top{margin:0 0 12px!important}@@ .q-asu{display:flex!important;align-items:center!important;gap:10px!important;width:min(640px,100%)!important;background:#fff!important;border:0!important;border-bottom:1px solid #ECE6E1!important;border-radius:var(--qa,12px 12px 0 0)!important;padding:11px 16px!important;text-align:left!important;color:#35261E!important;flex:none!important}@@ .q-asu small{font-size:12px!important;color:#6E625B!important;flex:none!important}@@ .q-asu b{font-weight:500!important;font-size:14px!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;min-width:0!important}@@ .q-pv{flex:1!important;height:auto!important;min-height:0!important;box-shadow:0 8px 30px rgba(60,40,30,.10)!important}@@ .q-pv.q-compu{width:640px!important;max-width:none!important;zoom:.82!important;border-radius:0!important;border:0!important}@@ .q-ep:has(.q-pv.q-compu) .q-asu{width:525px!important;max-width:100%!important}@@ .q-pv.q-celu{width:390px!important;max-width:100%!important;border:0!important;border-radius:0!important}@@ .q-ep:has(.q-pv.q-celu) .q-asu{width:390px!important;max-width:100%!important}@@ .q-dr{background:#fff!important;border-left:1px solid #E4DDD8!important;display:flex!important;flex-direction:column!important;min-height:0!important;min-width:0!important}@@ .q-tbs{display:flex!important;gap:4px!important;border-bottom:1px solid #E9E2DD!important;padding:0 12px!important;flex:none!important}@@ .q-tbs button{height:48px!important;padding:0 10px!important;border:0!important;background:none!important;border-radius:0!important;color:#6E625B!important;font-size:14px!important;box-shadow:none!important}@@ .q-tbs button.q-on{color:#8E2447!important;font-weight:600!important;box-shadow:inset 0 -2px #A83258!important}@@ .q-tbs .q-ic,@@ .q-tbs button[data-k=ver]{display:none!important}@@ .q-ef{flex:1!important;min-height:0!important;overflow:auto!important;padding:18px!important;border:0!important;background:#fff!important}@@ .q-ef>.q-sc{display:none!important;border:0!important;padding:0!important;margin:0 0 22px!important;background:none!important;box-shadow:none!important}@@ .q-ef .q-sc h5{font-size:16px!important;font-weight:600!important;color:#35261E!important;letter-spacing:0!important;text-transform:none!important;margin:0 0 12px!important}@@ .q-ef[data-t=env]>.q-s-env,@@ .q-ef[data-t=aj]>.q-s-aj,@@ .q-ef[data-t=con][data-v=asunto]>.q-s-as,@@ .q-ef[data-t=con][data-v=foto]>.q-s-fo,@@ .q-ef[data-t=con][data-v=logo]>.q-s-fo,@@ .q-ef[data-t=con][data-v=foto]>.q-s-pa,@@ .q-ef[data-t=con][data-v=parte]>.q-s-pa{display:block!important}@@ .q-ef .q-s-pa>h5,@@ .q-ef .q-s-pa>.q-hint,@@ .q-ef .q-s-pa>.q-add{display:none!important}@@ .q-ef .q-bl{display:block!important}@@ .q-ef .q-bk{display:none!important;border:0!important;background:none!important;box-shadow:none!important;padding:0!important}@@ .q-ef .q-bk.q-sel{display:block!important}@@ .q-ef .q-bk .q-bh{padding:0 0 12px!important;border:0!important;background:none!important;display:flex!important;align-items:center!important;gap:6px!important;flex-wrap:nowrap!important}@@ .q-ef .q-bk .q-bn{flex:1!important;min-width:0!important;cursor:default!important}@@ .q-ef .q-bk .q-bn i,@@ .q-ef .q-bk .q-bn small{display:none!important}@@ .q-ef .q-bk .q-bn b{font-size:16px!important;font-weight:600!important;color:#35261E!important}@@ .q-ef .q-bk .q-ba{display:flex!important;gap:2px!important;flex:none!important}@@ .q-ef .q-bk .q-bh .q-ba button{width:36px!important;height:36px!important;padding:0!important;border:0!important;background:none!important;color:#6E625B!important;border-radius:var(--qr,10px)!important;display:grid!important;place-items:center!important}@@ .q-ef .q-bk .q-bh .q-ba button:hover{background:#F6F2F0!important}@@ .q-ef .q-bk .q-bb{padding:0!important;border:0!important}@@ .q-ef[data-v=foto] .q-bk{border-top:1px solid #EEE8E3!important;padding-top:12px!important}@@ .q-ef[data-v=foto] .q-bk .q-bn{cursor:pointer!important}@@ .q-ef[data-v=foto] .q-bk .q-bn b{font-size:0!important}@@ .q-ef[data-v=foto] .q-bk .q-bn b:after{content:'Más opciones de la foto'!important;font-size:14px!important;font-weight:500!important}@@ .q-ef[data-v=logo] .q-foto>:not(.q-lgm),@@ .q-ef[data-v=foto] .q-foto>.q-lgm{display:none!important}@@ .q-ef[data-v=logo] .q-s-fo h5{font-size:0!important;display:block!important;text-align:left!important}@@ .q-ef[data-v=logo] .q-s-fo h5:after{content:'Logo y menú'!important;font-size:16px!important}@@ .q-ef[data-v=foto] .q-foto{display:grid!important;grid-template-columns:64px 1fr!important;gap:10px 12px!important;align-items:center!important}@@ .q-ef .q-foto .q-tz{order:-3!important;border:0!important;padding:0!important;margin:0!important;display:flex!important;flex-direction:column!important}@@ .q-ef .q-foto .q-oz{order:-2!important}@@ .q-ef .q-foto .q-fm{width:64px!important;height:76px!important}@@ .q-ef .q-tzc{order:0!important;display:flex!important;justify-content:space-between!important;align-items:center!important;margin:0 0 10px!important;font-size:13px!important;font-weight:500!important;color:#35261E!important}@@ .q-ef .q-tf{order:1!important;margin:0!important;border:1px solid #DED4CD!important;border-top-width:0!important;display:flex!important;align-items:center!important;gap:0!important;padding:0 4px 0 0!important;background:#fff!important;border-radius:var(--q0,0)!important}@@ .q-ef .q-tzc+.q-est+.q-es+.q-tf{border-top-width:1px!important;border-radius:var(--qa,14px 14px 0 0)!important}@@ .q-ef .q-tf:last-child{border-radius:var(--qb,0 0 14px 14px)!important}@@ .q-ef .q-tf:focus-within{background:#FFF7FA!important;box-shadow:inset 3px 0 #A83258!important}@@ .q-ef .q-ca{flex:1!important;min-width:0!important;padding:9px 4px 9px 14px!important;display:block!important}@@ .q-ef .q-et{display:block!important;font-size:12px!important;color:#6E625B!important;line-height:1.3!important}@@ .q-ef .q-tf input,@@ .q-ef .q-tf textarea{border:0!important;background:none!important;padding:2px 0 0!important;margin:0!important;font-size:16px!important;line-height:1.35!important;color:#35261E!important;box-shadow:none!important;outline:0!important;border-radius:0!important;width:100%!important;min-height:0!important;resize:none!important}@@ .q-ef .q-est{order:2!important;margin:18px 0 0!important;font-size:13px!important;font-weight:500!important;color:#35261E!important}@@ .q-ef .q-es{order:3!important;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;margin:8px 0 0!important}@@ .q-ef .q-es .q-em{height:58px!important;padding:6px!important;font-size:7.5px!important;overflow:hidden!important}@@ .q-ef .q-es .q-e-titular .q-em{font-size:5.5px!important}@@ .q-ef .q-es .q-e-editorial .q-em{font-size:4.6px!important;gap:3px!important;padding:5px!important}@@ .q-ef .q-es .q-e-saludo .q-em{font-size:11px!important}@@ .q-ef .q-es strong{font-size:12px!important;margin:6px 0 2px!important;text-align:center!important}@@ .q-ef .q-es small{display:none!important}@@ .q-ef .q-bb>label:first-child textarea{min-height:150px!important}@@ .q-ef label{font-size:13px!important;color:#6E625B!important;margin:0 0 12px!important}@@ .q-ef label>input[type=text],@@ .q-ef label>input[type=url],@@ .q-ef label>textarea,@@ .q-ef label>select{border:1px solid #DED4CD!important;border-radius:var(--qe,12px)!important;background:#fff!important;padding:11px 13px!important;font-size:16px!important;line-height:1.4!important;color:#35261E!important}@@ .q-ef label>input:focus,@@ .q-ef label>textarea:focus{border-color:#A83258!important;background:#FFF7FA!important;box-shadow:0 0 0 1px #A83258!important}@@ .q-pal{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important;margin:12px 0 18px!important}@@ .q-pal button{border:1px solid #DED4CD!important;background:#fff!important;border-radius:var(--qe,12px)!important;padding:7px!important;color:#35261E!important;font-size:13px!important}@@ .q-pal button.q-on{border-color:#A83258!important;box-shadow:0 0 0 1px #A83258!important}@@ .q-pal span{display:flex!important;height:34px!important;border-radius:var(--qc,7px)!important;overflow:hidden!important;margin-bottom:6px!important;border:1px solid #EEE8E3!important}@@ .q-pal span i{flex:1!important;display:block!important}@@ .q-pal b{font-weight:500!important}@@ .q-cxc{display:block!important;margin:0 0 10px!important}@@ .q-cxc label{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:space-between!important;margin:0!important;padding:8px 0!important;border-bottom:1px solid #EEE8E3!important;font-size:14px!important;color:#35261E!important}@@ .q-cxc .q-col{flex:none!important;display:flex!important;flex-direction:row-reverse!important;gap:8px!important}@@ .q-cxc .q-col input[type=text]{width:96px!important;border:0!important;background:none!important;text-align:right!important;font-size:13px!important;color:#6E625B!important;padding:6px 0!important}@@ .q-cxc .q-col input[type=color]{width:34px!important;height:34px!important;padding:0!important;border:1px solid #D9CFC8!important;border-radius:50%!important;overflow:hidden!important}@@ .q-cxc .q-col input[type=color]::-webkit-color-swatch-wrapper{padding:0!important}@@ .q-cxc .q-col input[type=color]::-webkit-color-swatch{border:0!important}@@ .q-en2{display:none!important}@media(max-width:900px){@@ .q-eh{height:56px!important;padding:0 14px!important;gap:10px!important;flex-wrap:nowrap!important}@@ .q-eh .q-nm{font-size:16px!important;flex:1 1 0!important;min-width:0!important;text-overflow:ellipsis!important}@@ .q-eb{display:flex!important;flex-direction:column!important}@@ .q-ep{flex:1 1 0!important;display:flex!important;padding:0!important;min-height:0!important}@@ .q-pv-top{display:none!important}@@ .q-asu,@@ .q-ep:has(.q-pv.q-celu) .q-asu{width:100%!important;border-radius:0!important;padding:9px 14px!important}@@ .q-pv.q-celu,@@ .q-pv.q-compu{width:100%!important;max-width:none!important;zoom:1!important}@@ .q-nv{order:2!important;display:flex!important;gap:6px!important;padding:8px 12px!important;overflow-x:auto!important;overflow-y:hidden!important;border:0!important;border-top:1px solid #E4DDD8!important;flex:none!important;scrollbar-width:none!important}@@ .q-nv h5{display:none!important}@@ .q-nv button,@@ .q-nv button.q-mas{width:auto!important;flex:none!important;margin:0!important;min-height:40px!important;padding:0 13px!important;background:#F4F0EE!important;white-space:nowrap!important}@@ .q-nv button.q-on{background:#FBEAF0!important}@@ .q-dr{order:3!important;flex:0 0 auto!important;border:0!important;height:52%!important}@@ .q-ef{order:1!important;padding:12px 16px 20px!important;border-top:1px solid #EEE8E3!important}@@ .q-tbs{order:2!important;border:0!important;border-top:1px solid #EEE8E3!important;padding:4px 0 calc(4px + env(safe-area-inset-bottom))!important;gap:0!important}@@ .q-tbs button,@@ .q-tbs button[data-k=ver]{flex:1!important;height:50px!important;padding:0!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;font-size:12px!important}@@ .q-tbs button.q-on{box-shadow:none!important}@@ .q-tbs .q-ic{display:flex!important}@@.m-pv .q-ep{display:flex!important}@@.m-ed .q-ep{display:flex!important}@@.m-pv .q-dr{height:auto!important}@@.m-pv .q-ef,@@.m-pv .q-nv{display:none!important}@@.q-tec .q-tbs,@@.q-tec .q-nv,@@.q-tec .q-asu{display:none!important}@@.q-tec .q-dr{height:68%!important}@@ .q-ef[data-t=env] .q-en2{display:flex!important;gap:8px!important;margin:0 0 18px!important}@@ .q-en2 button{flex:1!important;min-height:46px!important;padding:0 10px!important}@@ .q-ef:not([data-t=con]){min-height:0!important}}@media(min-width:901px) and (max-width:1180px){@@ .q-eb{grid-template-columns:168px minmax(0,1fr) 340px!important}@@ .q-eh .q-st{display:none!important}}".split("@@").join("html:not(#m1):not(#m2):not(#m3):not(#m4) body .nvme");
    s.textContent = EDI + A + ".q-altb{display:flex!important;align-items:center!important;gap:10px!important;margin-top:10px!important}" + A + ".q-es{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;margin:6px 0 12px!important}" + A + ".q-es .q-e1{display:block!important;width:100%!important;height:auto!important;min-height:0!important;padding:6px 6px 8px!important;margin:0!important;text-align:left!important;background:#fff!important;border:1px solid #DDD3CC!important;border-radius:var(--qe,12px)!important;box-shadow:none!important;color:#35261E!important;line-height:1.25!important}" + A + ".q-es .q-e1.q-on{border-color:#A83258!important;box-shadow:0 0 0 1px #A83258!important}" +
      A + ".q-es strong{display:block!important;font-size:13px!important;font-weight:600!important;color:#35261E!important;margin:7px 4px 0!important}" + A + ".q-es small{display:block!important;font-size:12px!important;font-weight:400!important;color:#6E625B!important;margin:0 4px!important}" +
      A + ".q-em{display:flex!important;flex-direction:column!important;justify-content:flex-end!important;height:70px!important;padding:8px!important;border-radius:var(--qe,8px)!important;overflow:hidden!important;background:linear-gradient(#B49A85,#6F5747)!important;color:#fff!important;font-size:12px!important;line-height:1.1!important;letter-spacing:-.02em!important}" + A + ".q-em *{color:#fff!important;font-style:normal!important;white-space:nowrap!important}" + A + ".q-em i{font-weight:300!important}" + A + ".q-em b{font-weight:600!important}" + A + ".q-em u{display:block!important;width:26px!important;height:9px!important;background:#6A4531!important;border-radius:2px!important;margin-top:4px!important}" +
      A + ".q-e-titular .q-em{justify-content:flex-start!important;text-align:center!important;font-size:10px!important}" + A + ".q-e-editorial .q-em{flex-direction:row!important;align-items:flex-end!important;justify-content:space-between!important;font-size:8.5px!important}" + A + ".q-e-editorial .q-em span i," + A + ".q-e-editorial .q-em span b{display:block!important}" + A + ".q-e-editorial .q-em hr{flex:1!important;height:1px!important;border:0!important;background:#fff!important;margin:0 5px 12px!important}" + A + ".q-e-editorial .q-em>b{padding-bottom:8px!important}" + A + ".q-e-saludo .q-em{font-size:20px!important;line-height:.98!important}" +
      A + ".q-dos{display:flex!important;align-items:center!important;gap:7px!important;font-size:13px!important;color:#55433A!important;white-space:nowrap!important}" + A + ".q-dos[hidden]{display:none!important}" + A + ".q-dos i{width:24px!important;height:24px!important;border-radius:50%!important;background:#55523A!important;color:#fff!important;display:grid!important;place-items:center!important;font-style:normal!important;font-size:12px!important;font-weight:600!important;box-shadow:0 0 0 2px #fff,0 0 0 3.5px #7FB08A!important}@media(max-width:760px){" + A + ".q-dos span{display:none!important}}" + A + ".q-altb small{flex:none!important;font-size:12px!important;color:#6E625B!important}" +
      A + ".q-altb input.q-alt{flex:1!important;min-width:0!important;width:auto!important;height:32px!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important;accent-color:#A83258!important;-webkit-appearance:auto!important;appearance:auto!important}";
    document.head.append(s);
  })();
  (function(){
    var s = document.createElement("style"), P = "html:not(#m1):not(#m2):not(#m3) body #nvml "; s.id = "nvtema-keep";
    s.textContent = [
      ".q-cps{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(168px,1fr))!important;gap:10px!important;margin:4px 0 12px!important}",
      ".q-cp{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:2px 8px!important;text-align:left!important;align-items:center!important;background:#fff!important;border:1.5px solid transparent!important;border-radius:var(--qcb,12px)!important;padding:12px 14px!important;min-height:64px!important;color:#2A211C!important;cursor:pointer!important;box-shadow:0 1px 2px rgba(58,36,28,.06)!important}",
      ".q-cp b{grid-column:1/-1!important;font-size:15px!important;font-weight:500!important;color:#2A211C!important}",
      ".q-cp small{font-size:12.5px!important;color:#6E625B!important}",
      ".q-cp.q-on{border-color:#A83258!important;background:#FFF7F9!important}.q-cp.q-on b".replace("}.q-cp", "}" + P + ".q-cp") + "{color:#8E2447!important}",
      ".q-cpe{display:flex!important;gap:4px!important}",
      ".q-cpe i{font-style:normal!important;font-size:11.5px!important;font-weight:500!important;min-width:20px!important;height:20px!important;padding:0 5px!important;box-sizing:border-box!important;border-radius:var(--qcp,999px)!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}",
      ".q-ley{display:flex!important;flex-wrap:wrap!important;gap:6px 16px!important;margin:0 0 14px!important;font-size:12.5px!important;color:#6E625B!important}",
      ".q-ley span{display:inline-flex!important;align-items:center!important;gap:6px!important}",
      ".q-ley i{width:11px!important;height:11px!important;border-radius:50%!important}",
      ".q-cartel{position:absolute!important;left:12px!important;top:12px!important;z-index:2!important;font-size:12.5px!important;font-weight:500!important;line-height:1!important;padding:8px 12px!important;border-radius:var(--qcp,999px)!important;box-shadow:0 2px 8px rgba(40,28,20,.18)!important;white-space:nowrap!important}",
      ".q-e-ok{background:#2E7D4F!important;color:#fff!important}",
      ".q-e-prog{background:#F6C945!important;color:#3B2A00!important}",
      ".q-e-falta{background:#F4C6D5!important;color:#7A1C3C!important}",
      ".q-e-mal{background:#B3261E!important;color:#fff!important}",
      ".q-e-off{background:#E3DEDA!important;color:#4F4641!important}",
      ".q-e-base{background:#35261E!important;color:#fff!important}",
      ".q-mov{font:inherit!important;font-size:13px!important;width:100%!important;min-height:36px!important;padding:6px 10px!important;border:1px solid #E6DEDA!important;border-radius:var(--qcb,10px)!important;background:#fff!important;color:#4F4641!important;box-sizing:border-box!important}"
    ].map(function(x){ return P + x; }).join("\n") + "@media(max-width:760px){" + P + ".q-cps{grid-template-columns:repeat(2,minmax(0,1fr))!important}" + P + ".q-mov{font-size:16px!important}}";
    document.head.append(s);
  })();
  function quienSoy(){ try { SB().auth.getUser().then(function(r){ SOY = (r && r.data && r.data.user && r.data.user.email) || ""; if (ROWS) conectarDos(); }); } catch(e){} }
  quienSoy();
  setInterval(function(){ try { if (!SOY && SB()) quienSoy(); montar(); } catch(e){} }, 600);
  (window.__nvDeco = window.__nvDeco || []).push(montar);
  window.__nvMailHTML = mailHTML;
})();
