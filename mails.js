/* Mayoristas · Mails: plataforma de email marketing (campañas, editor con vista previa, destinatarios con bajas, historial) */
(function(){
  if (window.__nvMails) return; window.__nvMails = 1;
  var LOGO = "https://nervomayorista.com/logo_nervo.png";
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
    C + " .q-pe{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1.5fr) minmax(0,1fr) auto;gap:14px;align-items:center;padding:12px 18px;border-top:1px solid #F3EEE9;font-size:13.5px;color:#6E625B}" + C + " .q-pe:first-child{border-top:0}" + C + " .q-pe b{display:block;font-size:15px;font-weight:500;color:#2A211C}" + C + " .q-pe>div{min-width:0;overflow-wrap:anywhere}" + C + " .q-pe .q-si{color:#3F6B47}" + C + " .q-pe .q-nop{color:#8A4F65}",
    C + " .q-pd{grid-column:1/-1;background:#FBF8F5;border-radius:var(--qcb,12px);padding:10px 14px;color:#2A211C}" + C + " .q-pl{display:flex;justify-content:space-between;gap:14px;padding:5px 0}" + C + " .q-pl span:last-child{color:#6E625B;white-space:nowrap}" + C + " .q-pa{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid #EFE9E3;margin-top:8px;padding-top:10px;color:#6E625B}",
    "@media(max-width:760px){" + C + " .q-canal{display:flex}" + C + " .q-canal button{flex:1}" + C + " .q-mes{flex-wrap:wrap}" + C + " .q-mes>div:first-child{flex-basis:100%}" + C + " .q-fil{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}" + C + " .q-fil::-webkit-scrollbar{display:none}" + C + " .q-pe{grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:12px 14px}" + C + " .q-pe>div:not(.q-pd){grid-column:1}" + C + " .q-pe>button{grid-column:2;grid-row:1/4}" + C + " .q-pe .q-pd{margin-top:8px}}",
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
    ".nvme input[type=date]{border:1px solid #E4D9CE;border-radius:10px;padding:8px 10px;font:inherit;font-size:14px;color:#3B2418;background:#FCFAF8;width:100%;box-sizing:border-box}",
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
    ".nvme .q-hint{font-size:11.5px;color:#A08F82;margin:-4px 0 8px}",
    ".nvme .q-pc{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}",
    ".nvme .q-pc button{border:1px solid #E4D9CE;background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;color:#6B5A4E}",
    ".nvme .q-pc button.q-on{background:#3B2418;border-color:#3B2418;color:#fff}",
    ".nvme .q-pc button small{opacity:.7;margin-left:4px}",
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
    ".nvme .q-al{display:flex;width:max-content}.nvme .q-al button{padding:6px 11px;font-size:12.5px}",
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
  function suscriptos(){ return todos().filter(function(c){ return conMail(c) && !c.mailbaja; }); }
  function destinatarios(d){
    if (canalDe(d) === "min") return destMin(d);
    var L = suscriptos();
    if (d.para === "mano"){ var E = d.elegidos || []; return L.filter(function(c){ return E.indexOf(c.id) >= 0; }); }
    if (!d.para || d.para === "todos") return L;
    return L.filter(function(c){ return grupoDe(c) === d.para; });
  }
  function primerNombre(c){ var k = String((c && c.cont) || "").trim(); if (!k){ var m = String((c && c.nombre) || "").match(/\(([^)]+)\)/); k = m ? m[1] : ""; } k = k.split(/\s+/)[0] || ""; return k ? k.charAt(0).toUpperCase() + k.slice(1).toLowerCase() : ""; }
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
      .then(cargarCont).catch(function(){ CONT = CONT || []; toast("No se pudieron leer los contactos. Probá de nuevo en un rato."); });
  }
  function mailDe(t){ var m = String(t || "").replace(/\\/g, "").match(/[a-z0-9._%+\-]+@[a-z0-9\-]+(?:\.[a-z0-9\-]+)*\.[a-z]{2,}/i); return m ? m[0].toLowerCase() : ""; }
  function prodsMin(v){
    var Q = String(v.cant || "").split("\n").map(function(l){ var x = /^\s*\[[ xX]?\]\s*(\d+)/.exec(l); return x ? +x[1] : 0; });
    return J(v.prods).map(function(p, i){ var n = String(p).replace(/[*\\_]+/g, "").trim().toLowerCase().replace(/(^|\s)\S/g, function(x){ return x.toUpperCase(); }); return n + (Q[i] > 1 ? " x" + Q[i] : ""); }).filter(Boolean);
  }
  function ventasMin(){ return ((S().bzData || {}).min) || []; }
  /* junta los contactos guardados con quienes compraron. Comprar NO alcanza para mandarle: tiene que haber aceptado */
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
  function aceptoMin(c, fuente, vuelve){
    var ya = new Date().toISOString(), v = { acepta_en: ya, acepta_fuente: fuente, cambiado: ya, por: SOY }, q;
    if (vuelve){ v.baja_en = null; v.baja_motivo = ""; }
    if (c.guardado){ q = SB().from("mail_contactos").update(v).eq("email", c.email); if (!vuelve) q = q.is("baja_en", null); }
    else { v.email = c.email; v.nombre = c.nombre; v.origen = c.origen; q = SB().from("mail_contactos").insert(v); }
    return guardado(q, "Listo: recibe mails");
  }
  function bajaMin(c){ var ya = new Date().toISOString(); return guardado(SB().from("mail_contactos").update({ baja_en: ya, baja_motivo: "la dimos de baja", cambiado: ya, por: SOY }).eq("email", c.email).is("baja_en", null), "Listo: no recibe más mails"); }
  function guardado(q, bien){ return q.select("email").then(function(r){ if (r.error || !(r.data || []).length) throw r.error || new Error("cambió"); return cargarCont(); }).then(function(){ toast(bien); pintar(); }, function(){ toast("No se pudo guardar. Probá de nuevo."); return cargarCont().then(pintar, function(){}); }); }
  function tocarMin(c){
    if (c.motivo === "rebote" || c.motivo === "queja") return toast(c.motivo === "rebote" ? "Ese mail no existe o está lleno: Amazon lo frenó" : "Lo marcó como spam: no se le puede mandar más");
    if (recibeMin(c)) return preguntar("¿Dar de baja?", [(c.nombre || c.email) + " no va a recibir más campañas."], [["Sí, dar de baja", 1, "q-pri"], ["Cancelar", null]]).then(function(x){ if (x) bajaMin(c); });
    preguntar(c.baja ? "¿Vuelve a recibir mails?" : "¿Cómo aceptó recibir mails?", [c.baja ? (c.nombre || c.email) + " estaba de baja (" + c.motivo + "). Activala solo si te lo pidió." : "Marcala solo si te dijo que sí. Haber comprado no alcanza."],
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
    var F = { todos: ["Todos", function(){ return true; }], c90: ["Compraron hace poco", function(c){ return enGrupoMin(c, "c90"); }], c180: ["Hace más de 6 meses", function(c){ return enGrupoMin(c, "c180"); }], si: ["Reciben mails", recibeMin], sin: ["Falta permiso", function(c){ return !c.acepta && !c.baja; }], baja: ["Bajas", function(c){ return !!c.baja; }] };
    var sg = h("div", "q-fil"); Object.keys(F).forEach(function(k){ var b = btn(FILMIN === k ? "q-on" : "", F[k][0], function(){ FILMIN = k; VERMAS = 40; pintar(); }); b.append(h("i", null, String(T.filter(F[k][1]).length))); sg.append(b); });
    var lista = h("div", "q-box"); box.append(inp, sg, lista);
    function una(c){
      var r = h("div", "q-pe"), a = h("div"), p = h("div"), u = h("div"), on = recibeMin(c), x = c.cs[0], ab = !!ABRE[c.id];
      a.append(h("b", null, c.nombre || "Sin nombre"), c.email);
      var P = x ? x.p : []; p.textContent = x ? (P.slice(0, 2).join(", ") || "Sin productos cargados") + (P.length > 2 ? " y " + (P.length - 2) + " más" : "") : "Todavía no compró";
      u.append(h("div", null, x ? fc(x.f) + " · " + pesos(x.t) : c.origen || ""), h("span", on ? "q-si" : "q-nop", on ? "Recibe mails" : c.baja ? (c.motivo === "rebote" ? "Ese mail rebota" : c.motivo === "queja" ? "Lo marcó como spam" : "Se dio de baja") : "Falta su permiso"));
      var b = btn("q-sec", ab ? "Cerrar" : "Ver", function(){ ABRE[c.id] = !ab; r.replaceWith(una(c)); }); b.setAttribute("aria-expanded", ab); r.append(a, p, u, b);
      if (ab){
        var d = h("div", "q-pd");
        if (!c.cs.length) d.append(h("div", "q-pl", "Sin compras cargadas en 2026."));
        c.cs.forEach(function(y){ var l = h("div", "q-pl"); l.append(h("span", null, y.p.join(", ") || "Sin productos cargados"), h("span", null, fc(y.f) + " · " + pesos(y.t))); d.append(l); });
        if (c.cs.length > 1){ var tt = h("div", "q-pl"); tt.append(h("span", null, "Total · " + c.cs.length + " compras"), h("span", null, pesos(c.tot))); d.append(tt); }
        var ac = h("div", "q-pa"); ac.append(h("span", null, on ? "Aceptó recibir mails" + (c.fuente ? ": " + c.fuente : "") + "." : c.baja ? "No se le manda nada." : "Compró, pero no sabemos si aceptó recibir mails."), btn("q-sec", on ? "Dar de baja" : c.baja ? "Vuelve a recibir" : "Me dijo que sí", function(){ tocarMin(c); })); d.append(ac); r.append(d);
      }
      return r;
    }
    function lleno(){
      lista.innerHTML = ""; var q = N(BUS);
      var L = T.filter(function(c){ return F[FILMIN][1](c) && (!q || N(c.nombre + " " + c.email + " " + c.cs.map(function(y){ return y.p.join(" "); }).join(" ")).indexOf(q) >= 0); }).sort(function(a, c){ return c.ult - a.ult || a.email.localeCompare(c.email); });
      if (!L.length) lista.append(h("p", "q-note", !T.length && !S().bzData ? "Cargando personas…" : "No hay nadie con ese filtro."));
      L.slice(0, VERMAS).forEach(function(c){ lista.append(una(c)); });
      if (L.length > VERMAS){ var p = h("p", "q-note"); p.style.padding = "0 16px"; p.append(btn("q-sec", "Ver más (quedan " + (L.length - VERMAS) + ")", function(){ VERMAS += 80; lleno(); })); lista.append(p); }
    }
    inp.oninput = function(){ BUS = inp.value; VERMAS = 40; lleno(); };
    lleno();
    var pie = h("p", "q-note", "Solo les llega a quienes dicen “Recibe mails”. Haber comprado no alcanza: tienen que haber aceptado. "); pie.append(btn("q-sec", "Cargar lista de Tienda Nube o Perfit", importarMin)); box.append(pie);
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
    var d = row.datos, id = "tmail_" + row.id, viva = !!d.fecha && !d.archivado && !enviadosMin(d);
    if (!viva && !d.avisada) return Promise.resolve();
    var L = S().tareas || [], t = L.filter(function(x){ return x.id === id; })[0], ya = String(Date.now()), yo = S().soy || "";
    var c = { id: id, titulo: "Mandar el mail: " + (d.nombre || "campaña"), fecha: d.fecha || (t && t.fecha) || "", estado: viva ? "pendiente" : "hecha", cambiado: ya, por: yo };
    if (!t && !d.avisada) Object.assign(c, { resp: "", prio: "media", rep: "", nota: "Mayoristas → Mails → Minoristas. No sale solo: se manda con el botón Enviar.", pasos: "[]", coms: "[]", hdia: "", creado: ya });
    if (!(window.__nvLocal && window.__nvLocal.guardar)) return Promise.resolve();
    return window.__nvLocal.guardar(["tareas", c]).then(function(){ if (t) Object.assign(t, c); else if (S().tareas && !d.avisada) S().tareas.push(c); d.avisada = viva ? d.fecha : ""; return guardar(row); }).catch(function(){ toast("No se pudo guardar el recordatorio"); });
  }
  function enviadosMin(d){ return (d.historial || []).reduce(function(a, x){ return a + (x.prueba ? 0 : +x.n || 0); }, 0); }

  function enviarMin(row, env, cerrar){
    var d = row.datos;
    if (MANDANDO) return;
    if (!puedeEnviar()) return toast(textoEstado());
    if (!String(d.asunto || "").trim()) return toast("Falta el asunto");
    if (!bloquesDe(d).some(function(b){ return b.t === "pie"; })) return toast("Falta el pie con el link de baja: sumalo antes de mandar");
    MANDANDO = true; env.disabled = true;
    var L = [], ok = 0, ya = 0, err = 0, corte = "", rot = env.textContent;
    function suelta(){ MANDANDO = false; env.disabled = false; env.textContent = rot; cerrar.disabled = false; window.removeEventListener("beforeunload", avisoCerrar); }
    function avisoCerrar(e){ e.preventDefault(); e.returnValue = ""; }
    Promise.all([servicio({ accion: "estado" }), guardar(row), paginas(function(){ return SB().from("mail_envios").select("email,estado").eq("campana", row.id).neq("estado", "error").order("id"); })]).then(function(r){
      ESTMAIL = r[0]; if (!puedeEnviar()) throw new Error(textoEstado());
      return cargarCont().then(function(){
        var H = {}; r[2].forEach(function(x){ H[x.email] = 1; }); var T = destMin(d); L = T.filter(function(c){ return !H[c.email]; }); var rep = T.length - L.length;
        if (!L.length) throw new Error(rep ? "Ya la recibieron todos. Para volver a mandar, duplicá la campaña." : "Ese grupo no tiene a nadie que haya aceptado recibir mails");
        var cupo = ESTMAIL.modo === "listo" ? Math.max(0, Math.floor((ESTMAIL.porDia || 0) - (ESTMAIL.hoy || 0))) : Infinity, n = L.length;
        return preguntar("¿Mandamos este mail?", ["Asunto: " + reemplazar(d.asunto, L[0]), "Le llega a " + n + " persona" + (n > 1 ? "s" : "") + " · " + (GRMIN[d.para] || "Todos") + ".", rep ? rep + " ya la recibieron: no se les repite." : "", cupo < n ? "Hoy Amazon te deja mandar " + cupo + ". El resto lo seguís mañana con el mismo botón." : "", ESTMAIL.modo === "prueba" ? "Tablero de prueba: no sale ningún mail de verdad." : "Sale desde hola@nervodesign.com. Una vez que salió no se puede deshacer."],
          [["Sí, mandar a " + n + " persona" + (n > 1 ? "s" : ""), 1, "q-pri"], ["Todavía no", null]]);
      });
    }).then(function(si){
      if (!si) return suelta();
      cerrar.disabled = true; window.addEventListener("beforeunload", avisoCerrar);
      var dd = Object.assign({}, d, { bajaLink: "{{BAJA}}" }), i = 0;
      function lote(){
        if (i >= L.length || corte) return Promise.resolve();
        var p = L.slice(i, i + 10); i += p.length; env.textContent = "Mandando… " + i + " de " + L.length;
        return servicio({ accion: "enviar", campana: row.id, para: p.map(function(c){ return { email: c.email, asunto: reemplazar(d.asunto, c), html: mailHTML(dd, c), texto: mailTexto(dd, c) }; }) })
          .then(function(r){ if (r.error) throw new Error(r.error); ok += (r.ok || []).length; ya += (r.ya || []).length; err += (r.err || []).length; if (r.frenar) corte = "Amazon frenó el envío por hoy."; return lote(); }, function(){ corte = "Se cortó la conexión."; });
      }
      return lote().then(function(){
        if (ok) d.historial.unshift({ f: hoy(), n: ok, por: SOY, para: d.para || "todos", err: err || undefined, sim: ESTMAIL.modo === "prueba" || undefined });
        return guardar(row).then(function(){ return ok ? avisarMin(row) : null; }, function(){}).then(function(){
          suelta();
          preguntar(corte ? "El envío quedó por la mitad" : "Listo", [(ESTMAIL.modo === "prueba" ? "Simulacro: " : "") + "se mandó a " + ok + " persona" + (ok === 1 ? "" : "s") + ".", ya ? ya + " ya la tenían: no se repitió." : "", err ? err + " no salieron. En Historial está el motivo." : "", corte ? corte + " Apretá Enviar de nuevo y sigue con las que faltan, sin repetir." : ""], [["Entendido", 1, "q-pri"]]);
        });
      });
    }).catch(function(e){ suelta(); toast(e && e.message && !/fetch|Edge|network/i.test(e.message) ? e.message : "No se pudo mandar. Fijate la conexión y probá de nuevo."); });
  }
  function detalleMin(id, nombre){
    var P = popup(nombre), b = h("div", "q-preg", "Cargando…"); P.i.append(b); b.style.overflow = "auto";
    paginas(function(){ return SB().from("mail_envios").select("email,estado,error,creado").eq("campana", id).order("id"); }).then(function(L){
      b.innerHTML = ""; if (!L.length) b.append(h("p", null, "Solo hubo pruebas."));
      L.forEach(function(x){ var r = h("div", "q-det"); r.append(h("span", null, x.email), h("small", null, x.estado === "enviado" ? "Enviado " + fc(x.creado) : x.estado === "simulado" ? "Simulacro " + fc(x.creado) : x.estado === "tomado" ? "No sabemos si llegó a salir" : "No salió: " + x.error)); b.append(r); });
    }, function(){ b.textContent = "No se pudo leer. Probá de nuevo."; });
  }

  /* ---------- plantillas para empezar ---------- */
  var PLANT = {
    novedades: { ic: "✨", nombre: "Novedades", desc: "Cargan la foto del banner nuevo y listo", d: { tipo: "novedades", para: "todos", dia: 10, asunto: "Sumamos novedades al catálogo 🤎", preheader: "Lo nuevo de este mes en Nervo", etiqueta: "Nuevos ingresos", titulo: "Sumamos novedades 🤎", texto: "Hola {nombre}! Les contamos lo nuevo que sumamos al catálogo este mes. Ya pueden verlo y sumarlo a su próximo pedido.", boton1: "Ver novedades", link1: WEB, boton2: "Escribinos por WhatsApp", link2: WA } },
    catalogo: { ic: "📒", nombre: "Catálogo del mes", desc: "Principio de mes, con productos destacados", d: { tipo: "catalogo", para: "todos", dia: 1, asunto: "Catálogo de {mes} · Nervo Design", preheader: "Ya está el catálogo actualizado", etiqueta: "Catálogo de {mes}", titulo: "Ya está el catálogo de {mes}", texto: "Hola {nombre}! Les dejamos el catálogo actualizado con todo lo que tenemos para este mes.", boton1: "Ver catálogo", link1: WEB, boton2: "Hacer un pedido por WhatsApp", link2: WA, recordar: "Reposición sin mínimo\nEl envío lo coordinan ustedes con su transporte\nRetiro en Córdoba: martes y jueves de 9:30 a 14 h" } },
    reposicion: { ic: "🔁", nombre: "Reposición", desc: "Para los que compraron hace un tiempo", d: { tipo: "reposicion", para: "act", dia: 25, asunto: "Cómo vienen con el stock, {nombre}?", preheader: "La reposición no tiene mínimo", etiqueta: "Reposición", titulo: "Hora de reponer?", texto: "Hola {nombre}! Si ya se les están terminando los productos, les recordamos que la reposición no tiene mínimo. Les armamos el pedido?", boton1: "Armar mi pedido", link1: WA, boton2: "Ver catálogo", link2: WEB } },
    reactivar: { ic: "🤎", nombre: "Reactivar", desc: "Para los que hace meses que no compran", d: { tipo: "reactivar", para: "dor", dia: "", asunto: "Hace rato que no nos vemos, {nombre} 🤎", preheader: "Les dejamos lo nuevo y una propuesta", etiqueta: "Los extrañamos", titulo: "Volvamos a trabajar juntos", texto: "Hola {nombre}! Hace un tiempo que no nos hacen un pedido y queríamos contarles todo lo nuevo que sumamos. Si quieren, les armamos una propuesta para volver a tener Nervo en su local.", boton1: "Ver lo nuevo", link1: WEB, boton2: "Hablemos por WhatsApp", link2: WA } },
    oferta: { ic: "🏷", nombre: "Oferta / fecha especial", desc: "Precios tachados y un cupón", d: { tipo: "oferta", para: "todos", dia: "", asunto: "Precios especiales para su local, {nombre}", preheader: "Solo por pocos días", etiqueta: "Precios especiales", titulo: "", texto: "Hola {nombre}! Elegimos algunas lámparas con precio especial para reponer o sumar al local. Son por pocos días.", boton1: "Ver catálogo", link1: WEB, boton2: "Hacer el pedido", link2: WA } },
    blanco: { ic: "📝", nombre: "En blanco", desc: "Arrancar de cero", d: { tipo: "otro", para: "todos", dia: "", asunto: "", preheader: "", etiqueta: "", titulo: "", texto: "Hola {nombre}!", boton1: "Ver catálogo", link1: WEB, boton2: "", link2: "" } }
  };
  var PLANTMIN = {
    novedades: { ic: "✨", nombre: "Novedades del mes", desc: "Lo nuevo de la tienda, con fotos y precios", d: { tipo: "novedades", asunto: "Lo nuevo de {mes} en Nervo 🤎", preheader: "Piezas tejidas a mano para tu casa" } },
    oferta: { ic: "🏷", nombre: "Oferta / fecha especial", desc: "Precios tachados y un cupón", d: { tipo: "oferta", asunto: "{nombre}, hay precios especiales en Nervo", preheader: "Solo por pocos días" } },
    gracias: { ic: "🤎", nombre: "Gracias por tu compra", desc: "Para más adelante: hoy no se manda", d: { tipo: "gracias", auto: "compra", autoDias: 1, asunto: "Gracias por tu compra, {nombre} 🤎", preheader: "Te contamos cómo sigue" } },
    extranamos: { ic: "🌿", nombre: "Te extrañamos", desc: "Para más adelante: hoy no se manda", d: { tipo: "extranamos", auto: "inactivo", autoDias: 120, asunto: "Hace rato que no nos vemos, {nombre}", preheader: "Te mostramos lo nuevo de la tienda" } },
    blanco: { ic: "📝", nombre: "En blanco", desc: "Arrancar de cero", d: { tipo: "otro", asunto: "", preheader: "" } }
  };
  var TIPO = { novedades: "Novedades", catalogo: "Catálogo", reposicion: "Reposición", reactivar: "Reactivar", oferta: "Oferta", gracias: "Gracias", extranamos: "Te extrañamos", otro: "Otro" };
  function tipoDe(row){ var d = row.datos || {}; if (d.tipo) return d.tipo; var id = String(row.id); return /catalogo/.test(id) ? "catalogo" : /novedad/.test(id) ? "novedades" : /repos/.test(id) ? "reposicion" : "otro"; }

  /* ---------- el mail (HTML que se ve bien en Gmail, Outlook y celu) ---------- */
  function reemplazar(s, c){ var hoyD = new Date(); return String(s || "").replace(/\{nombre\}/g, primerNombre(c) || "").replace(/\{mes\}/g, MES[hoyD.getMonth()]).replace(/\s+([,!?.])/g, "$1").replace(/,([!?.])/g, "$1").replace(/^,\s*/, ""); }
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
    var B = bloquesDe(d), tx = [];
    B.forEach(function(b){ if (b.t === "titulo") tx.push(fechaTxt(reemplazar((b.a || "") + " " + (b.b || ""), c))); else if (b.t === "texto" || b.t === "frase") tx.push(reemplazar(b.txt, c)); else if (b.t === "botones" && b.b1) tx.push(reemplazar(b.b1, c) + ": " + (b.l1 || WEB)); });
    tx.push(d.bajaLink ? "No querés recibir más mails? Entrá acá: " + d.bajaLink : "No querés recibir más mails? Respondé este mail y te damos de baja.");
    return tx.filter(Boolean).join("\n\n");
  }
  function mailTextoViejo(d, c){ return [reemplazar(d.titulo, c), reemplazar(d.texto, c), (d.boton1 ? reemplazar(d.boton1, c) + ": " + (d.link1 || WEB) : ""), "No querés recibir más mails? Respondé este mail y te damos de baja."].filter(Boolean).join("\n\n"); }
  function ejemplo(d){ var L = destinatarios(d); return L[0] || { nombre: "Ejemplo (Lucía)", cont: "Lucía" }; }

  /* ---------- diseño por bloques (estilo revista) ---------- */
  var LOGO_N = "https://nervodesign.github.io/tablero-nervo/img/logo.svg";
  var CATFN = "https://ymraduqedgmvstmlqevx.supabase.co/functions/v1/mayorista";
  var EST0 = { fondo: "#FBF9F6", afuera: "#F2EEE8", tinta: "#1E1B18", texto: "#4A4642", acento: "#8A6E58", linea: "#D9D2C8", logo: "" };
  var COND0 = [["Pedido", "Mínimo 8 unidades, mix libre"], ["Reposición", "Sin mínimo dentro de los 3 meses"], ["Envíos", "Con tu transporte, a todo el país"]];
  var TIT0 = {
    catalogo: ["Ya está el catálogo", "de {mes}"], novedades: ["Sumamos novedades", "al catálogo de {mes}"],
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
  function predetMin(d){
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
    frase: ["❝", "Frase"], cupon: ["✂", "Cupón"], botones: ["⬚", "Botones"], condiciones: ["☰", "Condiciones"], espacio: ["↕", "Espacio"], linea: ["—", "Línea"], pie: ["▁", "Pie"]
  };
  function clon(o){ return JSON.parse(JSON.stringify(o)); }
  function hex(v, def){ v = String(v || "").trim(); if (/^[0-9a-f]{6}$/i.test(v)) v = "#" + v; return /^#[0-9a-f]{6}$/i.test(v) ? v : def; }
  function estilo(d){ var e = d.estilo || {}, o = {}; Object.keys(EST0).forEach(function(k){ o[k] = k === "logo" ? (e.logo || "") : hex(e[k], EST0[k]); }); return o; }
  function sinEmoji(s){ return String(s || "").replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{1F000}-\u{1F2FF}]/gu, "").replace(/\s+/g, " ").trim(); }
  function predet(d){
    if (canalDe(d) === "min") return predetMin(d);
    var t = d.tipo || "otro", P = PLANT[t] || PLANT.blanco, tt = TIT0[t] || TIT0.otro;
    var propio = t !== "catalogo" && d.titulo && (!P.d || d.titulo !== P.d.titulo);
    var a = propio ? sinEmoji(d.titulo) : tt[0], b = propio ? "" : tt[1];
    if (!a){ a = sinEmoji(d.titulo) || "Nervo Design"; b = ""; }
    var prods = (d.productos || []).filter(function(p){ return p && p.foto; }).map(function(p){ return { id: p.id, nombre: p.nombre, foto: p.foto, tag: p.tag || "", link: p.link || "" }; });
    return [
      { t: "logo", al: "izq", sub: "Mayorista\n{Mes} {año}" },
      { t: "banner", foto: banner(d), ancho: 100, al: "centro", pie: "", link: d.bannerLink || "" },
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
      botones: ED_CANAL === "min" ? { t: "botones", b1: "Ver la tienda", l1: TIENDA, b2: "", l2: "", al: "centro" } : { t: "botones", b1: "Ver catálogo", l1: WEB, b2: "", l2: "", al: "centro" }, condiciones: { t: "condiciones", items: clon(ED_CANAL === "min" ? CONDMIN : COND0) },
      espacio: { t: "espacio", alto: 24 }, linea: { t: "linea" }, pie: { t: "pie" }
    };
    return clon(M[t]);
  }
  function bloquesDe(d){ return (d.bloques && d.bloques.length) ? d.bloques : predet(d); }
  function fechaTxt(s){ var f = new Date(), M = MES[f.getMonth()]; return String(s || "").replace(/\{Mes\}/g, M.charAt(0).toUpperCase() + M.slice(1)).replace(/\{año\}/g, f.getFullYear()); }

  function mailBloques(d, c){
    var E = estilo(d), F = "font-family:'Outfit','Helvetica Neue',Helvetica,Arial,sans-serif;";
    var T = function(s){ return esc(fechaTxt(reemplazar(s, c))); };
    var AL = { izq: "left", centro: "center", der: "right" }, al = function(b){ return AL[b.al] || "left"; };
    var B = bloquesDe(d), o = [], mq = [], PX = 34;
    var logo = E.logo || "https://nervodesign.github.io/tablero-nervo/img/n-logo.png";
    B.forEach(function(b, i){
      var k = "b" + i;
      if (b.t === "logo"){
        var sub = String(b.sub || "").split(/\n/).map(function(x, j){ return j ? T(x) : '<b style="color:' + E.tinta + ';font-weight:600">' + T(x) + '</b>'; }).join("<br>");
        var im = '<img src="' + esc(logo) + '" height="36" alt="Nervo Design" style="height:36px;width:auto;display:inline-block">';
        var sb = '<span style="' + F + 'font-size:9.5px;letter-spacing:2.4px;text-transform:uppercase;line-height:1.75;color:' + E.texto + '">' + sub + '</span>';
        if (b.al === "centro") o.push('<tr><td align="center" style="padding:26px ' + PX + 'px 16px;border-bottom:1px solid ' + E.tinta + '">' + im + (sub ? '<br><div style="margin-top:8px">' + sb + '</div>' : '') + '</td></tr>');
        else {
          var L1 = b.al === "der" ? sb : im, R1 = b.al === "der" ? im : sb;
          o.push('<tr><td class="px" style="padding:24px ' + PX + 'px 16px;border-bottom:1px solid ' + E.tinta + '"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="left" valign="middle">' + L1 + '</td><td align="right" valign="middle" style="text-align:right">' + R1 + '</td></tr></table></td></tr>');
        }
      } else if (b.t === "banner"){
        if (!b.foto) return;
        var an = Math.max(20, Math.min(100, +b.ancho || 100)), w = Math.round(600 * an / 100), pad = an < 100 ? "18px " + PX + "px 0" : "0";
        var img = '<img src="' + esc(b.foto) + '" width="' + w + '" alt="' + T(b.pie || "Nervo Design") + '" style="width:' + w + 'px;max-width:100%;height:auto;display:inline-block">';
        if (b.link) img = '<a href="' + esc(b.link) + '">' + img + '</a>';
        o.push('<tr><td align="' + al(b) + '" style="padding:' + pad + ';font-size:0;line-height:0">' + img + '</td></tr>');
        if (b.pie) o.push('<tr><td class="px" align="' + al(b) + '" style="padding:8px ' + PX + 'px 0;' + F + 'font-size:9.5px;letter-spacing:2.2px;text-transform:uppercase;color:' + E.acento + '">' + T(b.pie) + '</td></tr>');
      } else if (b.t === "titulo"){
        var tam = +b.tam || 40;
        mq.push("." + k + "{font-size:" + Math.round(tam * .78) + "px!important}");
        o.push('<tr><td class="px" align="' + al(b) + '" style="padding:24px ' + PX + 'px 6px;text-align:' + al(b) + '">' +
          (b.et ? '<p style="margin:0 0 12px;' + F + 'font-size:10px;letter-spacing:2.8px;text-transform:uppercase;color:' + E.texto + ';opacity:.75">' + T(b.et) + '</p>' : '') +
          '<h1 class="' + k + '" style="margin:0;' + F + 'font-size:' + tam + 'px;line-height:1.02;letter-spacing:-1.2px;font-weight:600;color:' + hex(b.col, E.tinta) + '">' + T(b.a) +
          (b.b ? ' <span style="font-weight:300;letter-spacing:-.6px;color:' + hex(b.col2, E.acento) + '">' + T(b.b) + '</span>' : '') + '</h1></td></tr>');
      } else if (b.t === "texto"){
        var ts = +b.tam || 15;
        o.push('<tr><td class="px" align="' + al(b) + '" style="padding:14px ' + PX + 'px 4px;text-align:' + al(b) + '">');
        String(b.txt || "").split(/\n{2,}/).forEach(function(p){ if (p.trim()) o.push('<p style="margin:0 0 10px;' + F + 'font-size:' + ts + 'px;line-height:1.6;font-weight:300;color:' + hex(b.col, E.texto) + '">' + T(p).replace(/\n/g, "<br>") + '</p>'); });
        o.push('</td></tr>');
      } else if (b.t === "productos"){
        var P = (b.items || []).filter(function(p){ return p && p.foto; }); if (!P.length) return;
        var nc = P.length >= 4 ? 4 : P.length, cw = Math.floor(100 / nc), iw = Math.floor((600 - PX * 2 - (nc - 1) * 12) / nc);
        o.push('<tr><td class="px" style="padding:26px ' + PX + 'px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid ' + E.tinta + '"><tr>' +
          '<td align="left" style="padding:0 0 9px;' + F + 'font-size:10px;letter-spacing:2.6px;text-transform:uppercase;font-weight:600;color:' + E.tinta + '">' + T(b.tit) + '</td>' +
          '<td align="right" style="padding:0 0 9px;' + F + 'font-size:10px;letter-spacing:2px;text-transform:uppercase;color:' + E.texto + ';opacity:.7">' + (P.length < 10 ? "0" : "") + P.length + ' piezas</td></tr></table></td></tr>');
        o.push('<tr><td class="px gp" style="padding:14px ' + (PX - 6) + 'px 0">');
        P.forEach(function(p, j){
          var l = esc(p.link || (canalDe(d) === "min" ? TIENDA : (p.id ? WEB + "/?p=" + encodeURIComponent(p.id) : "") || d.link1 || WEB));
          var prH = !p.pm || !p.precio ? "" : '<p style="margin:4px 0 0;' + F + 'font-size:12.5px;line-height:1.3;color:' + E.tinta + '">' + (p.pm === "o" && p.antes ? '<s style="color:' + E.texto + ';opacity:.75">' + esc(p.antes) + '</s>&nbsp; <b style="color:' + E.acento + ';font-weight:600">' + esc(p.precio) + '</b>' : esc(p.precio)) + '</p>';
          o.push('<div class="pc" style="display:inline-block;vertical-align:top;width:' + cw + '%;max-width:' + (iw + 12) + 'px;box-sizing:border-box;padding:0 6px 16px">' +
            '<a href="' + l + '"><img src="' + esc(p.foto) + '" width="' + iw + '" alt="' + esc(p.nombre) + '" style="width:100%;height:auto;display:block;background:' + E.linea + '"></a>' +
            '<p style="margin:9px 0 0;' + F + 'font-size:12.5px;line-height:1.3;font-weight:600;color:' + E.tinta + '">' + (b.num ? '<span style="font-weight:400;font-size:10px;color:' + E.texto + ';opacity:.7">' + (j < 9 ? "0" : "") + (j + 1) + '&nbsp;&nbsp;</span>' : '') + esc(p.nombre) + '</p>' +
            (p.tag ? '<p style="margin:3px 0 0;' + F + 'font-size:9.5px;letter-spacing:2px;text-transform:uppercase;color:' + E.acento + '">' + esc(p.tag) + '</p>' : '') + prH + '</div>');
        });
        o.push('</td></tr>');
      } else if (b.t === "frase"){
        var fs = +b.tam || 20;
        mq.push("." + k + "{font-size:" + Math.round(fs * .8) + "px!important}");
        o.push('<tr><td class="px" style="padding:22px ' + PX + 'px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td class="' + k + '" align="' + al(b) + '" style="border-top:1px solid ' + E.linea + ';border-bottom:1px solid ' + E.linea + ';padding:16px 0;' + F + 'font-size:' + fs + 'px;line-height:1.3;font-weight:300;letter-spacing:-.2px;color:' + hex(b.col, E.acento) + ';text-align:' + al(b) + '">' + T(b.txt) + '</td></tr></table></td></tr>');
      } else if (b.t === "cupon"){
        if (!b.cod && !b.txt) return;
        o.push('<tr><td class="px" align="center" style="padding:24px ' + PX + 'px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px dashed ' + E.acento + '"><tr><td align="center" style="padding:18px 16px;' + F + 'color:' + E.texto + '">' +
          '<p style="margin:0 0 8px;font-size:9.5px;letter-spacing:2.6px;text-transform:uppercase;opacity:.8">' + (b.cod ? "Tu código" : "") + '</p>' +
          (b.cod ? '<p style="margin:0;font-size:26px;line-height:1.1;font-weight:600;letter-spacing:4px;color:' + E.tinta + '">' + T(b.cod) + '</p>' : '') +
          (b.txt ? '<p style="margin:10px 0 0;font-size:14px;line-height:1.4;color:' + E.tinta + '">' + T(b.txt) + '</p>' : '') +
          (b.hasta ? '<p style="margin:4px 0 0;font-size:11.5px;color:' + E.texto + ';opacity:.8">' + T(b.hasta) + '</p>' : '') + '</td></tr></table></td></tr>');
      } else if (b.t === "botones"){
        var bt = [];
        if (b.b1) bt.push('<a href="' + esc(b.l1 || WEB) + '" style="display:block;background:' + E.tinta + ';color:' + E.fondo + ';' + F + 'font-size:11px;font-weight:600;letter-spacing:2.6px;text-transform:uppercase;padding:16px 14px;text-align:center">' + T(b.b1) + ' &rarr;</a>');
        if (b.b2) bt.push('<a href="' + esc(b.l2 || WA) + '" style="display:block;border:1px solid ' + E.tinta + ';color:' + E.tinta + ';' + F + 'font-size:11px;font-weight:500;letter-spacing:2.6px;text-transform:uppercase;padding:15px 14px;text-align:center">' + T(b.b2) + '</a>');
        if (!bt.length) return;
        var tw = bt.length === 1 ? "60%" : "100%";
        o.push('<tr><td class="px" align="' + al(b) + '" style="padding:22px ' + PX + 'px 4px"><table role="presentation" class="bw" width="' + tw + '" cellpadding="0" cellspacing="0" style="width:' + tw + '"><tr>' +
          bt.map(function(x, j){ return '<td class="col" valign="top" width="' + Math.floor(100 / bt.length) + '%" style="padding:0 ' + (j < bt.length - 1 ? "5px" : "0") + ' 8px ' + (j ? "5px" : "0") + '">' + x + '</td>'; }).join("") + '</tr></table></td></tr>');
      } else if (b.t === "condiciones"){
        var C2 = (b.items || []).filter(function(x){ return x && (x[0] || x[1]); }); if (!C2.length) return;
        o.push('<tr><td class="px" style="padding:22px ' + PX + 'px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ' + E.tinta + '"><tr>' +
          C2.map(function(x, j){ return '<td valign="top" width="' + Math.floor(100 / C2.length) + '%" style="padding:12px ' + (j < C2.length - 1 ? "10px" : "0") + ' 14px ' + (j ? "10px" : "0") + ';' + (j ? "border-left:1px solid " + E.linea + ";" : "") + F + 'font-size:12px;line-height:1.45;color:' + E.texto + '"><span style="display:block;font-size:8.5px;letter-spacing:2.2px;text-transform:uppercase;opacity:.75;margin-bottom:6px">' + T(x[0]) + '</span>' + T(x[1]) + '</td>'; }).join("") + '</tr></table></td></tr>');
      } else if (b.t === "espacio"){
        var ha = Math.max(4, Math.min(120, +b.alto || 24));
        o.push('<tr><td style="height:' + ha + 'px;line-height:' + ha + 'px;font-size:0">&nbsp;</td></tr>');
      } else if (b.t === "linea"){
        o.push('<tr><td class="px" style="padding:12px ' + PX + 'px"><div style="height:1px;line-height:1px;font-size:0;background:' + E.linea + '">&nbsp;</div></td></tr>');
      } else if (b.t === "pie" && canalDe(d) === "min"){
        o.push('<tr><td align="center" style="padding:30px ' + PX + 'px 28px;' + F + 'font-size:11px;line-height:1.8;color:' + E.texto + '">' +
          '<img src="' + esc(logo) + '" height="24" alt="Nervo Design" style="height:24px;width:auto;display:inline-block;opacity:.85"><br>' +
          '<a href="' + TIENDA + '" style="color:' + E.tinta + '">Tienda online</a> &nbsp;·&nbsp; <a href="' + WA + '" style="color:' + E.tinta + '">WhatsApp</a><br>' +
          'Nervo Design · Tu casa, tu refugio · Córdoba, Argentina<br>' +
          '<span style="opacity:.8">Te llega este mail porque aceptaste recibir novedades de Nervo. <a href="' + esc(d.bajaLink || BAJA) + '" style="color:' + E.texto + ';text-decoration:underline">No quiero recibir más mails</a></span></td></tr>');
      } else if (b.t === "pie"){
        o.push('<tr><td align="center" style="padding:30px ' + PX + 'px 28px;' + F + 'font-size:11px;line-height:1.8;color:' + E.texto + '">' +
          '<img src="' + esc(logo) + '" height="24" alt="Nervo Design" style="height:24px;width:auto;display:inline-block;opacity:.85"><br>' +
          '<a href="' + WEB + '" style="color:' + E.tinta + '">Catálogo mayorista</a> &nbsp;·&nbsp; <a href="' + WA + '" style="color:' + E.tinta + '">WhatsApp</a> &nbsp;·&nbsp; <a href="' + TIENDA + '" style="color:' + E.tinta + '">Tienda online</a><br>' +
          'Nervo Design · Tu casa, tu refugio · Córdoba, Argentina<br>' +
          '<span style="opacity:.8">Te llega este mail porque sos cliente mayorista de Nervo. <a href="' + esc(d.bajaLink || BAJA) + '" style="color:' + E.texto + ';text-decoration:underline">No quiero recibir más mails</a></span></td></tr>');
      }
    });
    var h0 = [];
    h0.push('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>' + T(d.asunto) + '</title>');
    h0.push('<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">');
    h0.push('<style>body{margin:0;padding:0;background:' + E.afuera + '}a{text-decoration:none}img{border:0}@media(max-width:620px){.w{width:100%!important}.px{padding-left:20px!important;padding-right:20px!important}.gp{padding-left:14px!important;padding-right:14px!important}.pc{width:50%!important;max-width:none!important}.col{display:block!important;width:100%!important;padding:0 0 8px!important}.bw{width:100%!important}' + mq.join("") + '}</style></head>');
    h0.push('<body style="margin:0;padding:0;background:' + E.afuera + '">');
    if (d.preheader) h0.push('<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:' + E.afuera + '">' + T(d.preheader) + '&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>');
    h0.push('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' + E.afuera + '"><tr><td align="center" style="padding:20px 0">');
    h0.push('<table role="presentation" class="w" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:' + E.fondo + '">');
    return h0.join("") + o.join("") + '</table></td></tr></table></body></html>';
  }

  /* catálogo completo del tablero (con todas las fotos de cada lámpara) */
  var CAT2 = null;
  var CAT3 = null;
  function catMin(){
    if (CAT3) return Promise.resolve(CAT3);
    return fetch(CATMIN + "?t=" + Date.now()).then(function(r){ return r.json(); }).then(function(j){
      CAT3 = (j && j.p || []).map(function(p){
        var g = (p.fotos || []).map(function(u){ return u + "-640-0.webp"; });
        return { id: p.id, nombre: p.nombre, fotos: g, foto: g[0] || "", tag: p.antes ? "Oferta" : "", precio: (p.desde ? "Desde " : "") + (p.precio || ""), antes: p.antes || "", link: p.link || TIENDA, stock: p.stock };
      }).filter(function(p){ return p.foto; });
      CAT3.fecha = j && j.f; return CAT3;
    }).catch(function(){ return []; });
  }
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
    if (ED_CANAL === "min"){ o.link = p.link || ""; o.precio = p.precio || ""; o.antes = p.antes || ""; o.pm = p.antes ? "o" : (p.precio ? "p" : ""); o.tag = p.antes ? "Oferta" : ""; }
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
    var ABIERTO = -1;

    function colorIn(lbl, obj, key, def, alCambiar){
      var l = h("label", null, lbl), w = h("div", "q-col"), sw = h("input"), tx = h("input");
      sw.type = "color"; tx.type = "text"; tx.placeholder = def; tx.maxLength = 7;
      function pon(){ var v = hex(obj[key], def); sw.value = v.toLowerCase(); tx.value = obj[key] ? v.toUpperCase() : ""; }
      sw.oninput = function(){ obj[key] = sw.value.toUpperCase(); tx.value = obj[key]; (alCambiar || cambio)(); };
      tx.oninput = function(){ var v = hex(tx.value, ""); if (v){ obj[key] = v.toUpperCase(); sw.value = v.toLowerCase(); (alCambiar || cambio)(); } else if (!tx.value.trim()){ obj[key] = ""; sw.value = def.toLowerCase(); (alCambiar || cambio)(); } };
      pon(); w.append(sw, tx); l.append(w); return l;
    }
    function alin(b){
      var s = h("div", "q-seg q-al");
      [["izq", "⇤ Izq"], ["centro", "↔ Centro"], ["der", "Der ⇥"]].forEach(function(x){ s.append(btn((b.al || "izq") === x[0] ? "q-on" : "", x[1], function(){ b.al = x[0]; [].forEach.call(s.children, function(c){ c.className = ""; }); this.className = "q-on"; cambio(); })); });
      var l = h("label", null, "Alineación"); l.append(s); return l;
    }
    function tama(b, def){
      var l = h("label", null, "Tamaño de letra"), w = h("div", "q-num"), i = h("input"); i.type = "number"; i.min = 9; i.max = 80; i.value = b.tam || def;
      function set(v){ v = Math.max(9, Math.min(80, +v || def)); b.tam = v; i.value = v; cambio(); }
      i.oninput = function(){ if (+i.value >= 9) { b.tam = +i.value; cambio(); } };
      w.append(btn("", "−", function(){ set((+i.value || def) - 1); }), i, btn("", "+", function(){ set((+i.value || def) + 1); })); l.append(w); return l;
    }
    function txt(l0, b, k, area, ph){ var l = h("label", null, l0), i = area ? h("textarea") : h("input"); if (!area) i.type = "text"; i.value = b[k] || ""; if (ph) i.placeholder = ph; i.oninput = function(){ b[k] = i.value; cambio(); }; l.append(i); return l; }

    // estilo general
    var s3 = sec("3 · Colores del mail");
    var g3 = h("div", "q-two");
    g3.append(colorIn("Fondo del mail", d.estilo, "fondo", EST0.fondo), colorIn("Fondo de afuera", d.estilo, "afuera", EST0.afuera),
      colorIn("Letra principal", d.estilo, "tinta", EST0.tinta), colorIn("Letra fina y detalles", d.estilo, "acento", EST0.acento),
      colorIn("Texto común", d.estilo, "texto", EST0.texto), colorIn("Líneas", d.estilo, "linea", EST0.linea));
    s3.append(g3, h("p", "q-hint", "Escribí el código del color (ej: #F3E8DF) o tocá el cuadradito para elegirlo."));

    // bloques
    var s4 = sec("4 · Partes del mail", btn("q-sec", "Volver al predeterminado", function(){
      if (!confirm("¿Volver al diseño predeterminado? Se pierden los cambios de diseño de este mail.")) return;
      d.bloques = predet(d); d.estilo = clon(EST0); llenarAuto(); pintarB(); cambio(); toast("Listo, volvió al predeterminado");
    }));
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
      if (b.t === "cupon") return [b.cod, b.txt].filter(Boolean).join(" · ");
      if (b.t === "botones") return [b.b1, b.b2].filter(Boolean).join(" · ");
      if (b.t === "condiciones") return (b.items || []).map(function(x){ return x[0]; }).join(" · ");
      if (b.t === "espacio") return (b.alto || 24) + " px";
      return "";
    }
    function pintarB(){
      lb.innerHTML = "";
      d.bloques.forEach(function(b, i){
        var cd = h("div", "q-bk" + (ABIERTO === i ? " q-op" : "")), hd = h("div", "q-bh");
        var nm = h("div", "q-bn"); nm.append(h("i", null, (BQ[b.t] || ["?"])[0]), h("b", null, (BQ[b.t] || ["", b.t])[1]), h("small", null, resumen(b)));
        nm.onclick = function(){ ABIERTO = ABIERTO === i ? -1 : i; pintarB(); };
        var ac = h("div", "q-ba");
        ac.append(
          btn("", "↑", function(){ if (!i) return; var x = d.bloques.splice(i, 1)[0]; d.bloques.splice(i - 1, 0, x); if (ABIERTO === i) ABIERTO = i - 1; pintarB(); cambio(); }),
          btn("", "↓", function(){ if (i >= d.bloques.length - 1) return; var x = d.bloques.splice(i, 1)[0]; d.bloques.splice(i + 1, 0, x); if (ABIERTO === i) ABIERTO = i + 1; pintarB(); cambio(); }),
          btn("", "⧉", function(){ d.bloques.splice(i + 1, 0, clon(b)); ABIERTO = i + 1; pintarB(); cambio(); toast("Parte duplicada"); }),
          btn("", "✕", function(){ if (!confirm("¿Sacar esta parte del mail?")) return; d.bloques.splice(i, 1); ABIERTO = -1; pintarB(); cambio(); }));
        ac.children[0].title = "Subir"; ac.children[1].title = "Bajar"; ac.children[2].title = "Duplicar"; ac.children[3].title = "Sacar";
        hd.append(nm, ac); cd.append(hd);
        if (ABIERTO === i){ var bd = h("div", "q-bb"); campos(b, bd); cd.append(bd); }
        lb.append(cd);
      });
    }
    function campos(b, bd){
      if (b.t === "logo"){
        bd.append(alin(b), txt("Texto al lado del logo (un renglón por línea)", b, "sub", true, "Mayorista\n{Mes} {año}"), h("p", "q-hint", "{Mes} y {año} se completan solos."));
      } else if (b.t === "banner"){
        var pv = h("div", "q-drop"); bd.append(pv);
        function pp(){ pv.innerHTML = ""; if (b.foto){ var im = h("img"); im.src = b.foto; im.style.width = (b.ancho || 100) + "%"; im.style.margin = "0 auto 8px"; pv.append(im); } else pv.append(h("span", null, "Todavía no tiene foto")); }
        pp();
        var r1 = h("div", "q-pc");
        r1.append(btn("", "Elegir del catálogo", function(){ elegirFoto(function(u, p){ b.foto = u; if (p && !b.pie) b.pie = "En tapa · " + p.nombre; pp(); pintarB(); cambio(); }); }),
          btn("", "Subir una foto", function(){ subir(function(u){ b.foto = u; pp(); cambio(); }); }));
        bd.append(r1);
        var l = h("label", null, "Ancho del banner: " + (b.ancho || 100) + "%"), rg = h("input"); rg.type = "range"; rg.min = 30; rg.max = 100; rg.step = 5; rg.value = b.ancho || 100;
        rg.oninput = function(){ b.ancho = +rg.value; l.firstChild.textContent = "Ancho del banner: " + rg.value + "%"; pp(); cambio(); }; l.append(rg); bd.append(l);
        bd.append(alin(b), txt("Texto chiquito abajo de la foto (opcional)", b, "pie", false, "En tapa · Colgante Ravenna"), txt("Al tocar la foto va a… (opcional)", b, "link", false, WEB));
      } else if (b.t === "titulo"){
        bd.append(txt("Etiqueta chiquita de arriba", b, "et", false, "Catálogo del mes"), txt("Título (letra gruesa)", b, "a", false, "Ya está el catálogo"), txt("Sigue en letra fina (opcional)", b, "b", false, "de {mes}"),
          alin(b), tama(b, 40));
        var g = h("div", "q-two"); g.append(colorIn("Color letra gruesa", b, "col", estilo(d).tinta), colorIn("Color letra fina", b, "col2", estilo(d).acento)); bd.append(g);
        bd.append(h("p", "q-hint", "{nombre} y {mes} se completan solos."));
      } else if (b.t === "texto"){
        bd.append(txt("Texto", b, "txt", true, "Hola {nombre}! …"), h("p", "q-hint", "Dejá una línea en blanco para separar párrafos. {nombre} se cambia por el nombre de cada cliente."), alin(b), tama(b, 15), colorIn("Color", b, "col", estilo(d).texto));
      } else if (b.t === "cupon"){
        bd.append(txt("Código", b, "cod", false, "NERVO10"), txt("Qué da", b, "txt", false, "10% off en toda la tienda"), txt("Hasta cuándo (opcional)", b, "hasta", false, "Válido hasta el domingo"),
          h("p", "q-hint", ED_CANAL === "min" ? "Acordate de crear el mismo cupón en Tienda Nube (Descuentos → Cupones)." : "Poné el código que van a usar en el pedido."));
      } else if (b.t === "frase"){
        bd.append(txt("Frase", b, "txt", false), alin(b), tama(b, 20), colorIn("Color", b, "col", estilo(d).acento));
      } else if (b.t === "botones"){
        var g1 = h("div", "q-two"); g1.append(txt("Botón oscuro", b, "b1"), txt("Lleva a", b, "l1", false, WEB));
        var g2 = h("div", "q-two"); g2.append(txt("Botón claro (opcional)", b, "b2"), txt("Lleva a", b, "l2", false, WA));
        var at = h("div", "q-pc"); at.append(h("span", "q-hint", "Atajos:"));
        (ED_CANAL === "min" ? [["Tienda", TIENDA], ["WhatsApp", WA]] : [["Catálogo", WEB], ["WhatsApp", WA], ["Tienda", TIENDA]]).forEach(function(x){ at.append(btn("", x[0], function(){ b.l1 = x[1]; pintarB(); cambio(); })); });
        bd.append(g1, g2, at, alin(b));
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
        pc(); bd.append(ls, btn("q-sec", "+ Sumar condición", function(){ b.items.push(["", ""]); pc(); cambio(); }));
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
            var pm = h("select"); [["", "Sin precio"], ["p", "Precio"], ["o", "Oferta (precio tachado)"]].forEach(function(o){ var op = h("option", null, o[1]); op.value = o[0]; if ((p.pm || "") === o[0]) op.selected = true; pm.append(op); });
            var pr1 = h("input"); pr1.type = "text"; pr1.placeholder = "Precio (ej: $ 45.900)"; pr1.value = p.precio || ""; pr1.oninput = function(){ p.precio = pr1.value; cambio(); };
            var pr0 = h("input"); pr0.type = "text"; pr0.placeholder = "Precio de antes (tachado)"; pr0.value = p.antes || ""; pr0.oninput = function(){ p.antes = pr0.value; cambio(); };
            function verPr(){ pr1.style.display = p.pm ? "" : "none"; pr0.style.display = p.pm === "o" ? "" : "none"; }
            pm.onchange = function(){ p.pm = pm.value; verPr(); cambio(); }; verPr();
            var lk = h("input"); lk.type = "url"; lk.placeholder = "Link (vacío = la ficha de este producto)"; lk.value = p.link || ""; lk.oninput = function(){ p.link = lk.value.trim(); cambio(); };
            mid.append(nmI, tg, pm, pr0, pr1, lk, fb);
            var mv = h("div", "q-ba");
            mv.append(btn("", "↑", function(){ if (!j) return; b.items.splice(j - 1, 0, b.items.splice(j, 1)[0]); pp2(); cambio(); }),
              btn("", "↓", function(){ if (j >= b.items.length - 1) return; b.items.splice(j + 1, 0, b.items.splice(j, 1)[0]); pp2(); cambio(); }),
              btn("", "✕", function(){ b.items.splice(j, 1); pp2(); cambio(); }));
            r.append(im, mid, mv); pl.append(r);
          });
        }
        pp2(); b._pintar = pp2;
        var sw = h("span", "q-sw" + (b.num ? " q-on" : "")); sw.append(h("i"), h("span", null, "Numerar (01, 02…)"));
        sw.onclick = function(){ b.num = !b.num; sw.className = "q-sw" + (b.num ? " q-on" : ""); cambio(); };
        var r2 = h("div", "q-pc"); r2.append(btn("", "+ Sumar lámpara", function(){
          elegirProd2(function(p){ b.items.push(itemDe(p)); pp2(); pintarB(); cambio(); });
        }));
        if (ED_CANAL === "min") r2.append(btn("", "Traer precios de la tienda", function(){
          catMin().then(function(L){ var n = 0; b.items.forEach(function(p){ var q = L.filter(function(x){ return x.id === p.id; })[0]; if (!q) return; p.precio = q.precio; p.antes = q.antes; p.pm = q.antes ? "o" : (q.precio ? "p" : p.pm); p.link = p.link || q.link; n++; }); pp2(); cambio(); toast(n ? "Precios actualizados" : "No encontré estos productos en la tienda"); });
        }));
        bd.append(r2, sw, h("p", "q-hint", ED_CANAL === "min" ? "Cada producto lleva a su página en la tienda. Tocá la foto para elegir otra. Precio: elegí sin precio, precio o tachado." : "Tocá la foto para elegir otra de esa lámpara. En la compu salen 4 por fila y en el celu 2."));
      } else if (b.t === "espacio"){
        var l2 = h("label", null, "Alto: " + (b.alto || 24) + " px"), rg2 = h("input"); rg2.type = "range"; rg2.min = 4; rg2.max = 120; rg2.step = 4; rg2.value = b.alto || 24;
        rg2.oninput = function(){ b.alto = +rg2.value; l2.firstChild.textContent = "Alto: " + rg2.value + " px"; cambio(); }; l2.append(rg2); bd.append(l2);
      } else if (b.t === "linea"){
        bd.append(h("p", "q-hint", "Una línea finita para separar. El color se cambia en \"Colores del mail\" → Líneas."));
      } else if (b.t === "pie"){
        bd.append(h("p", "q-hint", "Va solo: logo, links al catálogo, WhatsApp y tienda, y el link para darse de baja (así no es spam)."));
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
            b.append(im, h("span", null, p.nombre + (p.tag ? " · " + p.tag : "") + (p.precio ? " · " + p.precio : ""))); g.append(b);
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
      var pend = d.bloques.filter(function(b){ return (b.t === "productos" && b.auto && !(b.items || []).length) || (b.t === "banner" && !b.foto && b.auto !== false); });
      if (!pend.length) return;
      catalogo2().then(function(L){
        if (!L.length) return;
        var def = porDefecto(L, d.tipo), cambiado = false;
        d.bloques.forEach(function(b){
          if (b.t === "productos" && b.auto && !(b.items || []).length){ b.items = clon(def); b.auto = false; cambiado = true; if (b._pintar) b._pintar(); }
          else if (b.t === "banner" && !b.foto && b.auto !== false){
            var p = L.filter(function(x){ return x.id === (def[0] || {}).id; })[0] || L[0];
            b.foto = p.fotos[0]; b.pie = b.pie || "En tapa · " + p.nombre; b.auto = false; cambiado = true;
          }
        });
        if (cambiado){ pintarB(); cambio(); }
      });
    }
    pintarB(); llenarAuto();
  }

  /* ---------- datos ---------- */
  function cargar(){
    return SB().from("mail_campanas").select("*").order("orden").then(function(r){ if (r.error){ toast("No se pudieron leer los mails"); ROWS = []; return; } ROWS = r.data || []; var M = { activos: "act", enfriando: "dor", dormidos: "dor", nuevos: "con" }; ROWS.forEach(function(x){ x.datos = x.datos || {}; if (M[x.datos.para]) x.datos.para = M[x.datos.para]; }); });
  }
  function guardar(row){
    row.cambiado = new Date().toISOString();
    if (RES){ var rs = resumen(row), ix = RES.findIndex(function(x){ return x.id === row.id; }); if (ix >= 0) RES[ix] = JSON.parse(JSON.stringify(rs)); else RES.push(JSON.parse(JSON.stringify(rs))); }
    return SB().from("mail_campanas").upsert({ id: row.id, orden: row.orden || 0, datos: row.datos, cambiado: row.cambiado, por: SOY }).then(function(r){ if (r.error){ toast("No se pudo guardar: " + r.error.message); throw r.error; } });
  }
  function historialTodo(){
    var H = []; (ROWS || []).forEach(function(r){ if (canalDe(r.datos) !== CANAL) return; (r.datos.historial || []).forEach(function(x){ H.push({ f: x.f, n: x.n, prueba: x.prueba, por: x.por, para: x.para, camp: r.datos.nombre || r.id, sim: x.sim, rid: r.id }); }); });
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
    box.append(h("p", "q-note", sus + " reciben mails · " + bajas + (bajas === 1 ? " baja" : " bajas") + " · " + sin + " sin mail cargado"));
    if (VISTA === "camp") pintarCamp(box); else if (VISTA === "dest") pintarDest(box); else pintarHist(box);
  }
  function pintarCamp(box){
    var g = h("div", "q-grid");
    var L = ROWS.filter(function(r){ return canalDe(r.datos) === CANAL && (VER_ARCH ? r.datos.archivado : !r.datos.archivado); });
    L.forEach(function(r){
      var d = r.datos, cc = h("div", "q-cc"), th = h("div", "q-th"), fr = h("iframe");
      fr.setAttribute("loading", "lazy"); fr.setAttribute("tabindex", "-1"); fr.srcdoc = mailHTML(d, ejemplo(d)); th.append(fr); th.onclick = function(){ editar(r); };
      var cb = h("div", "q-cb"), chips = h("div", "q-chips");
      chips.append(h("span", "q-chip", TIPO[tipoDe(r)] || "Otro"));
      if (d.archivado) chips.append(h("span", "q-chip", "Archivada"));
      else if (d.auto) chips.append(h("span", "q-chip", "Automático · apagado"));
      else if (CANAL === "min" && enviadosMin(d)) chips.append(h("span", "q-chip q-ok", "Enviada a " + enviadosMin(d)));
      else if (CANAL === "min" && d.fecha) chips.append(h("span", "q-chip q-am", (d.fecha <= hoy() ? "Lista para mandar · " : "Recordatorio · ") + fc(d.fecha)));
      else if (d.activo && d.dia) chips.append(h("span", "q-chip q-ok", "Pensada para el día " + d.dia));
      else chips.append(h("span", "q-chip q-am", "Borrador"));
      if (CANAL === "min"){ if (!d.auto) chips.append(h("span", "q-chip", (GRMIN[d.para] || "Todos") + " · " + destinatarios(d).length)); }
      else chips.append(h("span", "q-chip", (GR[d.para] || "Todos") + " · " + destinatarios(d).length));
      var ult = (d.historial || []).filter(function(x){ return !x.prueba; })[0];
      cb.append(h("h4", null, d.nombre || "Sin nombre"), h("div", "q-as", reemplazar(d.asunto, ejemplo(d)) || "Sin asunto"), chips,
        h("div", "q-as", ult ? "Último envío: " + fc(ult.f) + " a " + ult.n : "Todavía no se mandó"));
      var a = h("div", "q-acts");
      a.append(btn("", "Editar", function(){ editar(r); }), btn("", "Duplicar", function(){ duplicar(r); }),
        btn("", d.archivado ? "Recuperar" : "Archivar", function(){ d.archivado = !d.archivado; if (d.archivado) d.activo = false; guardar(r).then(function(){ return CANAL === "min" ? avisarMin(r) : null; }).then(pintar); }));
      cb.append(a); cc.append(th, cb); g.append(cc);
    });
    if (!VER_ARCH){ var nw = btn("q-new", null, elegirPlantilla); nw.append(h("b", null, "+"), h("span", null, "Nueva campaña")); g.append(nw); }
    box.append(g);
    var arch = ROWS.filter(function(r){ return canalDe(r.datos) === CANAL && r.datos.archivado; }).length;
    if (arch || VER_ARCH){ var p = h("p", "q-note"); p.append(btn("q-sec", VER_ARCH ? "← Volver a las campañas" : "Ver archivadas (" + arch + ")", function(){ VER_ARCH = !VER_ARCH; pintar(); })); box.append(p); }
    box.append(h("p", "q-note", "Ningún mail sale solo: se manda cuando entrás a la campaña, apretás Enviar y confirmás."));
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
    box.append(h("p", "q-note q-est", re + " reciben mails · " + (T.length - re - ba) + " sin permiso · " + ba + (ba === 1 ? " baja" : " bajas") + ". " + textoEstado()));
    if (VISTA === "camp") pintarCamp(box); else if (VISTA === "dest") pintarDestMin(box); else pintarHist(box);
  }
  var FIL = "todos", BUS = "";
  function pintarDest(box){
    var b = h("div", "q-box"), inp = h("input", "q-bus"); inp.type = "search"; inp.placeholder = "Buscar por nombre o mail"; inp.setAttribute("aria-label", "Buscar cliente"); inp.value = BUS;
    var sg = h("div", "q-fil");
    [["todos", "Todos"], ["act", "Activos"], ["con", "En contacto"], ["dor", "Para activar"], ["baja", "Bajas"], ["sin", "Sin mail"]].forEach(function(x){ sg.append(btn(FIL === x[0] ? "q-on" : "", x[1], function(){ FIL = x[0]; pintar(); })); });
    box.append(inp, sg);
    var lista = h("div"); b.append(lista); box.append(b);
    function fila(c){
      var r = h("div", "q-fr"), g = grupoDe(c);
      r.append(h("b", null, c.nombre || "Sin nombre"));
      if (conMail(c)) r.append(h("span", "q-ml", c.email));
      else { var m = h("input"); m.type = "email"; m.placeholder = "Cargar mail…"; m.onchange = function(){ var v = m.value.trim(); if (!v) return; if (!conMail({ email: v })){ toast("Ese mail no parece válido"); return; } guardarCli(c, { email: v }); toast("Mail guardado"); pintar(); }; var w = h("span", "q-ml"); w.append(m); r.append(w); }
      r.append(h("span", "q-chip q-gq " + (g === "act" ? "q-ok" : g === "con" ? "q-am" : ""), GR[g]));
      if (conMail(c)){
        var s = h("span", "q-sw" + (c.mailbaja ? "" : " q-on")); s.append(h("i"), h("span", null, c.mailbaja ? "Dado de baja" : "Recibe mails"));
        s.onclick = function(){
          var baja = !c.mailbaja;
          if (baja && !confirm(c.nombre + " no va a recibir más mails de campañas. ¿Seguimos?")) return;
          guardarCli(c, { mailbaja: baja ? hoy() : "" }); logCli(c, baja ? "Se dio de baja de los mails" : "Volvió a recibir mails"); pintar();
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
        if (FIL === "todos") return true;
        return grupoDe(c) === FIL;
      }).sort(function(a, b){ return conMail(b) - conMail(a) || String(a.nombre).localeCompare(String(b.nombre)); });
      if (!L.length) lista.append(h("p", "q-note", "No hay clientes con ese filtro.")); else L.forEach(function(c){ lista.append(fila(c)); });
    }
    inp.oninput = function(){ BUS = inp.value; lleno(); };
    lleno();
    box.append(h("p", "q-note", "Si alguien pide no recibir más mails, apagalo acá y no le llega nada más. Cada mail que se manda queda anotado en la ficha del cliente."));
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
  function elegirPlantilla(){
    var P = popup(CANAL === "min" ? "¿Qué mail querés armar para minoristas?" : "¿Qué mail querés armar para mayoristas?"), g = h("div", "q-tp"), PL = CANAL === "min" ? PLANTMIN : PLANT;
    Object.keys(PL).forEach(function(k){ var t = PL[k], b = btn("", null, function(){ P.p.remove(); crear(k); }); b.append(h("span", null, t.ic), h("b", null, t.nombre), h("small", null, t.desc)); g.append(b); });
    P.i.append(g);
  }
  function crear(k){
    var t = (CANAL === "min" ? PLANTMIN : PLANT)[k], d = JSON.parse(JSON.stringify(t.d)); d.nombre = t.nombre; d.canal = CANAL; d.activo = false; d.productos = []; d.banner = ""; d.historial = [];
    var row = { id: "mc_" + Date.now().toString(36), orden: (ROWS.length + 1) * 10, datos: d };
    ROWS.push(row); guardar(row).then(function(){ pintar(); editar(row); });
  }
  function duplicar(r){
    var d = JSON.parse(JSON.stringify(r.datos)); d.nombre = (d.nombre || "Campaña") + " (copia)"; d.activo = false; d.archivado = false; d.fecha = ""; d.avisada = ""; d.historial = [];
    var row = { id: "mc_" + Date.now().toString(36), orden: (ROWS.length + 1) * 10, datos: d };
    ROWS.push(row); guardar(row).then(pintar);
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

  /* ---------- editor ---------- */
  function editar(row){
    var d = row.datos; d.productos = d.productos || []; d.historial = d.historial || [];
    ED_CANAL = canalDe(d); var ES_MIN = ED_CANAL === "min";
    var E = h("div", "nvme m-ed"), eh = h("div", "q-eh");
    var nm = h("input", "q-nm"); nm.value = d.nombre || ""; nm.placeholder = "Nombre de la campaña";
    var est = h("span", "q-st", "Todo guardado");
    var pru = btn("q-sec", "✉ Mandarme una prueba"), env = btn("q-pri", "Enviar ahora"); env.title = "Sale desde nervodesignmayorista@gmail.com";
    var cerrar = btn("q-x", "×", function(){ if (MANDANDO) return; guardarYa().then(function(){ if (ES_MIN && d.fecha) return avisarMin(row); }); E.remove(); document.body.style.overflow = ""; pintar(); });
    if (ES_MIN){ env.textContent = d.auto ? "Apagado por ahora" : "Enviar…"; env.disabled = !!d.auto; env.title = d.auto ? "Los automáticos quedan para más adelante" : "Antes de mandar te muestra a cuántas personas y te pide confirmar"; }
    eh.append(nm, est, pru, env, cerrar);
    var mt = h("div", "q-mtabs"), ms = h("div", "q-seg");
    var bE = btn("q-on", "Editar", function(){ E.className = "nvme m-ed"; bE.className = "q-on"; bV.className = ""; }), bV = btn("", "Ver cómo queda", function(){ E.className = "nvme m-pv"; bV.className = "q-on"; bE.className = ""; refrescar(true); });
    ms.append(bE, bV); mt.append(ms);
    var eb = h("div", "q-eb"), ef = h("div", "q-ef"), ep = h("div", "q-ep");
    eb.append(ef, ep); E.append(eh, mt, eb); document.body.append(E); document.body.style.overflow = "hidden";

    // vista previa
    var pvt = h("div", "q-pv-top"), ps = h("div", "q-seg"), MODOPV = "q-compu", pv = h("iframe", "q-pv q-compu");
    var bC = btn("q-on", "💻 Compu", function(){ MODOPV = "q-compu"; pv.className = "q-pv q-compu"; bC.className = "q-on"; bM.className = ""; }), bM = btn("", "📱 Celu", function(){ MODOPV = "q-celu"; pv.className = "q-pv q-celu"; bM.className = "q-on"; bC.className = ""; });
    ps.append(bC, bM); var quien = h("span", "q-st"); pvt.append(ps, quien); ep.append(pvt, pv);
    if (innerWidth < 900){ MODOPV = "q-celu"; pv.className = "q-pv q-celu"; bM.className = "q-on"; bC.className = ""; }

    var tR = null, tG = null;
    function refrescar(ya){ clearTimeout(tR); tR = setTimeout(function(){ var y = pv.contentWindow ? pv.contentWindow.scrollY : 0; var c = ejemplo(d); pv.srcdoc = _nvBlank(mailHTML(d, c)); pv.onload = function(){ try { pv.contentWindow.scrollTo(0, y); } catch(e){} }; quien.textContent = "Ejemplo con: " + (c.nombre || ""); }, ya ? 0 : 250); }
    function cambio(){ est.textContent = "Guardando…"; refrescar(); clearTimeout(tG); tG = setTimeout(guardarYa, 900); }
    function guardarYa(){ clearTimeout(tG); return guardar(row).then(function(){ est.textContent = "Todo guardado ✓"; }, function(){ est.textContent = "No se pudo guardar"; }); }
    nm.oninput = function(){ d.nombre = nm.value; cambio(); };

    function sec(t, extra){ var s = h("div", "q-sc"), hh = h("h5", null, t); if (extra) hh.append(extra); s.append(hh); ef.append(s); return s; }
    function campo(s, t, k, tipo, ph, hint){
      var l = h("label", null, t), i = tipo === "area" ? h("textarea") : h("input"); if (tipo !== "area") i.type = tipo || "text";
      i.value = d[k] == null ? "" : d[k]; if (ph) i.placeholder = ph; i.oninput = function(){ d[k] = tipo === "number" ? (i.value ? +i.value : "") : i.value; cambio(); };
      l.append(i); s.append(l); if (hint) s.append(h("p", "q-hint", hint)); return i;
    }

    // 1. a quién y cuándo
    var s1 = sec("1 · A quién y cuándo");
    if (ES_MIN){
      if (d.auto) s1.append(h("p", "q-hint", "Este mail es automático y queda apagado: no se manda. Lo activamos más adelante. Si lo querés mandar a mano, armá una campaña nueva."));
      else {
        var pcm = h("div", "q-pc"), cum = h("p", "q-hint"), lm = h("div", "q-lst");
        var contar = function(){ var n = destMin(d).length; cum.textContent = CONT ? "Le llega a " + n + " persona" + (n === 1 ? "" : "s") + " (las que aceptaron y no se dieron de baja)." : "Cargando contactos…"; };
        var pintarParaMin = function(){
          pcm.innerHTML = ""; lm.innerHTML = "";
          Object.keys(GRMIN).forEach(function(k){ var b = btn((d.para || "todos") === k ? "q-on" : "", GRMIN[k], function(){ d.para = k; pintarParaMin(); cambio(); }); if (k !== "mano") b.append(h("small", null, destMin({ para: k }).length)); pcm.append(b); });
          contar(); lm.style.display = d.para === "mano" ? "" : "none";
          if (d.para === "mano"){ d.elegidos = d.elegidos || []; contactosMin().filter(recibeMin).sort(function(a, b){ return String(a.nombre || a.email).localeCompare(String(b.nombre || b.email)); }).forEach(function(c){ var l = h("label"), ch = h("input"); ch.type = "checkbox"; ch.checked = d.elegidos.indexOf(c.id) >= 0; ch.onchange = function(){ var i = d.elegidos.indexOf(c.id); if (ch.checked && i < 0) d.elegidos.push(c.id); if (!ch.checked && i >= 0) d.elegidos.splice(i, 1); contar(); cambio(); }; l.append(ch, h("span", null, (c.nombre ? c.nombre + " · " : "") + c.email)); lm.append(l); }); }
        };
        pintarParaMin(); s1.append(pcm, cum, lm); if (!CONT) cargarMin().then(pintarParaMin);
        var ldm = h("label", null, "¿Cuándo la querés mandar? (opcional)"), fdm = h("input"); fdm.type = "date"; fdm.value = d.fecha || ""; fdm.onchange = function(){ d.fecha = fdm.value; cambio(); avisarMin(row).then(function(){ if (d.fecha) toast("Te dejo el recordatorio en Tareas"); }); }; ldm.append(fdm);
        s1.append(ldm, h("p", "q-hint", "Ese día te aparece como tarea en Hoy. El mail no sale solo: lo mandás vos."));
      }
    } else {
    var pc = h("div", "q-pc"), cuenta = h("p", "q-hint");
    function pintarPara(){
      pc.innerHTML = "";
      ["todos", "act", "con", "dor", "mano"].forEach(function(k){ var b = btn(d.para === k || (!d.para && k === "todos") ? "q-on" : "", GR[k], function(){ d.para = k; pintarPara(); cambio(); }); if (k !== "mano") b.append(h("small", null, destinatarios({ para: k }).length)); pc.append(b); });
      var n = destinatarios(d).length; cuenta.textContent = "Le llega a " + n + " cliente" + (n === 1 ? "" : "s") + " (los que tienen mail y no se dieron de baja).";
      lst.style.display = d.para === "mano" ? "" : "none"; if (d.para === "mano") pintarLista();
    }
    var lst = h("div", "q-lst");
    function pintarLista(){
      lst.innerHTML = ""; d.elegidos = d.elegidos || [];
      suscriptos().sort(function(a, b){ return String(a.nombre).localeCompare(String(b.nombre)); }).forEach(function(c){
        var l = h("label"), ch = h("input"); ch.type = "checkbox"; ch.checked = d.elegidos.indexOf(c.id) >= 0;
        ch.onchange = function(){ var i = d.elegidos.indexOf(c.id); if (ch.checked && i < 0) d.elegidos.push(c.id); if (!ch.checked && i >= 0) d.elegidos.splice(i, 1); var n = destinatarios(d).length; cuenta.textContent = "Le llega a " + n + " cliente" + (n === 1 ? "" : "s") + "."; cambio(); };
        l.append(ch, h("span", null, c.nombre + " · " + c.email)); lst.append(l);
      });
    }
    s1.append(pc, cuenta, lst); pintarPara();
    var dos = h("div", "q-two"); s1.append(dos);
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
    var revisar = function(){}, cambio0 = cambio; cambio = function(){ cambio0(); revisar(); };
    editorBloques(ef, d, cambio, sec);
    // antes de enviar: que no caiga en spam
    var sx = sec("5 · Antes de enviar"), chk = h("div", "q-chk"); sx.append(chk);
    revisar = function(){
      var a = String(d.asunto || ""), B = d.bloques || [], L = [];
      var ex = (a.match(/!/g) || []).length, may = a.replace(/[^A-ZÁÉÍÓÚÑ]/g, "").length, let2 = a.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, "").length;
      L.push([a.trim() && a.length <= 60, a.trim() ? (a.length <= 60 ? "Asunto corto (" + a.length + " letras)" : "Asunto largo (" + a.length + " letras): se corta en el celu") : "Falta el asunto"]);
      L.push([!(let2 > 6 && may / let2 > .5) && ex <= 1 && !/\b(gratis|urgente|100%|ganá|gana dinero|oferta única)\b/i.test(a), "Asunto sin MAYÚSCULAS, signos ni palabras que van a spam"]);
      L.push([!!String(d.preheader || "").trim(), d.preheader ? "Tiene texto de vista previa" : "Falta el texto de vista previa"]);
      L.push([B.some(function(b){ return b.t === "texto" && String(b.txt || "").trim().length > 40; }), "Tiene texto además de fotos (los mails de solo fotos van a spam)"]);
      L.push([B.some(function(b){ return b.t === "pie"; }), "Tiene el link para darse de baja"]);
      var malos = 0; B.forEach(function(b){ [b.link, b.l1, b.l2].concat((b.items || []).map(function(p){ return p && p.link; })).forEach(function(u){ if (u && !/^(https?:|mailto:)/.test(u)) malos++; }); });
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
    [["Catálogo", WEB], ["WhatsApp", WA], ["Tienda", TIENDA]].forEach(function(x){ atj.append(btn("", x[0], function(){ j1.value = x[1]; d.link1 = x[1]; cambio(); })); });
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
        var pr = h("input"); pr.type = "text"; pr.placeholder = "Precio (opcional)"; pr.value = p.precio || ""; pr.oninput = function(){ p.precio = pr.value; cambio(); };
        var lk = h("input"); lk.type = "url"; lk.placeholder = "Link (si lo dejás vacío, va al catálogo)"; lk.value = p.link || ""; lk.oninput = function(){ p.link = lk.value.trim(); cambio(); };
        mid.append(pr, lk);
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
    s8.append(h("p", "q-hint", "Va solo: links al catálogo, WhatsApp y tienda, y el link para darse de baja (así no es spam). Si alguien se da de baja, apagalo en Destinatarios."));

    }
    function conLogo(f){ if ((d.estilo || {}).logo) return f(); toast("Preparando el logo…"); logoPNG().then(function(u){ d.estilo.logo = u; guardarYa(); f(); }, function(){ f(); }); }
    // prueba
    pru.onclick = function(){
      if (!/@/.test(SOY)){ toast("No encontré tu mail"); return; }
      if (!(d.estilo || {}).logo) return conLogo(function(){ pru.click(); });
      guardarYa(); pru.disabled = true; pru.textContent = "Mandando…";
      var ej = ejemplo(d);
      function fin(ok){ pru.disabled = false; pru.textContent = "✉ Mandarme una prueba"; toast(ok ? "Prueba enviada a " + SOY : "No se pudo mandar la prueba"); if (ok){ d.historial.unshift({ f: hoy(), n: 1, prueba: true, por: SOY, para: SOY }); guardar(row); } }
      try {
        google.script.run.withSuccessHandler(function(r){ fin(r && (r.ok || []).length); }).withFailureHandler(function(){ fin(false); })
          .mandarMails(JSON.stringify({ asunto: "[Prueba] " + reemplazar(d.asunto, ej), fotos: [], para: [{ id: "prueba-" + row.id, email: SOY, html: mailHTML(d, ej), texto: mailTexto(d, ej) }] }));
      } catch(e){ fin(false); }
    };
    // enviar a todos los destinatarios de la campaña (de a 20, desde nervodesignmayorista@gmail.com)
    env.onclick = function(){
      if (ES_MIN){ if ((d.estilo || {}).logo) return enviarMin(row, env, cerrar); env.disabled = true; return conLogo(function(){ env.disabled = false; enviarMin(row, env, cerrar); }); }
      var L = destinatarios(d).filter(conMail);
      if (!L.length){ toast("Esta campaña no tiene a quién mandarle"); return; }
      if (!d.asunto){ toast("Falta el asunto"); return; }
      if (!(d.estilo || {}).logo) return conLogo(function(){ env.click(); });
      if (!window.confirm("¿Mandar \"" + reemplazar(d.asunto, L[0]) + "\" a " + L.length + " cliente" + (L.length > 1 ? "s" : "") + " ahora?\n\nSale desde nervodesignmayorista@gmail.com.")) return;
      guardarYa(); env.disabled = true; pru.disabled = true;
      var ok = 0, err = 0, i = 0, cuota = false, N = /\{nombre\}/.test(d.asunto) ? 1 : 20; /* si el asunto lleva el nombre, va de a uno */
      function lote(){
        if (i >= L.length || cuota) return fin();
        var parte = L.slice(i, i + N); i += N;
        env.textContent = "Mandando… " + Math.min(i, L.length) + " de " + L.length;
        var para = parte.map(function(c){ return { id: c.id, email: String(c.email).trim(), html: mailHTML(d, c), texto: mailTexto(d, c) }; });
        try {
          google.script.run.withSuccessHandler(function(r){ ok += (r && r.ok || []).length; err += (r && r.err || []).length; lote(); })
            .withFailureHandler(function(e){ if (/CUOTA/.test(String(e && e.message || e))) cuota = true; err += parte.length; lote(); })
            .mandarMails(JSON.stringify({ asunto: reemplazar(d.asunto, parte[0]), fotos: [], para: para }));
        } catch(e){ err += parte.length; lote(); }
      }
      function fin(){
        env.disabled = false; pru.disabled = false; env.textContent = "Enviar ahora";
        if (ok){ d.historial.unshift({ f: hoy(), n: ok, por: SOY, para: d.para || "todos", err: err || undefined }); guardar(row); }
        toast(cuota ? "Se mandaron " + ok + ". Gmail llegó al límite del día: el resto mandalo mañana." : ok ? "Listo: se mandó a " + ok + " cliente" + (ok > 1 ? "s" : "") + (err ? " (" + err + " no salieron)" : "") : "No se pudo mandar");
      }
      lote();
    };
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
      RES_P = null; if (r.error || !r.data) return false;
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
      var r = ROWS.filter(function(x){ var d = x.datos; return canalDe(d) === c && !d.archivado && d.mes === k && (c === "may" || d.tema === tema[0]) && !(d.historial || []).some(function(y){ return !y.prueba; }); })[0];
      if (r){ pintar(); return editar(r); }
      var d, base = c === "may" && ROWS.filter(function(x){ return canalDe(x.datos) === "may" && !x.datos.archivado && tipoDe(x) === "catalogo"; }).sort(function(a, b){ return String(b.cambiado || "") < String(a.cambiado || "") ? -1 : 1; })[0];
      if (base) d = clon(base.datos); else d = clon((c === "may" ? PLANT.catalogo : PLANTMIN.novedades).d);
      ["fecha", "avisada", "auto", "autoDias", "elegidos"].forEach(function(x){ delete d[x]; });
      d.canal = c; d.tipo = c === "may" ? "catalogo" : "novedades"; d.para = "todos"; d.mes = k; d.activo = false; d.archivado = false; d.historial = []; d.productos = d.productos || []; d.banner = d.banner || "";
      d.nombre = c === "may" ? "Catálogo de " + m : "Bienvenido " + m;
      if (c === "min"){
        d.tema = tema[0]; d.asunto = "Bienvenido " + m + " 🤎 " + tema[0]; d.preheader = tema[1];
        d.bloques = predetMin(d); d.estilo = clon(EST0);
        d.bloques.forEach(function(b){ if (b.t === "titulo"){ b.et = "Bienvenido " + m; b.a = tema[0]; b.b = ""; b.tam = 34; } if (b.t === "texto") b.txt = "Hola {nombre}! " + tema[1]; if (b.t === "productos") b.tit = "Elegidas para " + m; });
      }
      var row = { id: "mc_" + Date.now().toString(36), orden: (ROWS.length + 1) * 10, datos: d };
      guardar(row).then(function(){ ROWS.push(row); pintar(); editar(row); }, function(){});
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
  function quienSoy(){ try { SB().auth.getUser().then(function(r){ SOY = (r && r.data && r.data.user && r.data.user.email) || ""; }); } catch(e){} }
  quienSoy();
  setInterval(function(){ try { if (!SOY && SB()) quienSoy(); montar(); } catch(e){} }, 600);
  (window.__nvDeco = window.__nvDeco || []).push(montar);
  window.__nvMailHTML = mailHTML;
})();
