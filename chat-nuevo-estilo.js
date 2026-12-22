/* Aspecto del chat nuevo. Cada regla se escribe corta y acá se le suma la fuerza necesaria para que ningún estilo viejo la pise. */
(function(){
  if (window.__nvCNcss) return; window.__nvCNcss = 1;
  var Q = "html:not(#c1):not(#c2):not(#c3):not(#c4):not(#c5):not(#c6) body ";
  function armar(css){ return css.replace(/\/\*[^]*?\*\//g, "").replace(/([^{}]+)\{([^{}]*)\}/g, function(_, s, d){
    return s.trim().split(",").map(function(x){ x = x.trim(); return x.charAt(0) === "^" ? "html" + x.slice(1).replace(/^(\S+)\s/, "$1:not(#c1):not(#c2):not(#c3):not(#c4):not(#c5):not(#c6) ") : Q + x; }).join(",") + "{" + d.split(";").filter(function(z){ return z.trim(); }).map(function(z){ return z.trim() + "!important"; }).join(";") + "}"; }); }
  var BASE = `
/* Chat al lado de Movimientos: mismos colores que la solapa Chat */
#nvmc{background:#fff;border:1px solid #F0E8E1}
#nvmc .l{background:var(--nvfondo,#F9F7F5);gap:6px;padding:12px}
#nvmc .m,#nvmc .m.nvfin{background:#fff;border:0;border-radius:var(--nv-r,18px) var(--nv-r,18px) var(--nv-r,18px) var(--cnp,6px);padding:7px 12px 8px;font-size:14px;line-height:1.42;color:#35261E;box-shadow:0 1px 1.5px rgba(70,45,30,.09);max-width:90%;align-self:flex-start}
#nvmc .m.yo,#nvmc .m.yo.nvfin{background:#F9DDE4;border-radius:var(--nv-r,18px) var(--nv-r,18px) var(--cnp,6px) var(--nv-r,18px);box-shadow:0 1px 1.5px rgba(150,70,95,.1);align-self:flex-end}
/* lo ya aprobado: verde y con tilde, para ver de un vistazo qué está cargado (en los dos chats) */
#nvmc .m:has(.chip.c-ok),#nvmc .m.yo:has(.chip.c-ok),#nvmc .m.nvfin,#nvmc .m.yo.nvfin{background:#E9F3E8;box-shadow:0 1px 1.5px rgba(60,95,60,.12)}
#nvmc .m.nvfin,#nvmc .m.yo.nvfin{align-self:stretch;max-width:none;background:#DDEEDB}
#nvmc .m:has(.chip.c-ok) .chip.c-ok,#nvmc .m.yo:has(.chip.c-ok) .chip.c-ok{background:#fff;color:#3E6B3A}
.cn-ms .cn-glo:has(.cn-chip.ok),.cn-ms .cn-m.mio .cn-glo:has(.cn-chip.ok){background:#E9F3E8;box-shadow:0 1px 1.5px rgba(60,95,60,.12)}
.cn-ms .cn-glo:has(.cn-chip.ok)::after{content:"\\2713";position:absolute;right:-7px;top:-8px;width:22px;height:22px;border-radius:var(--a);background:#4E8A45;color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,0,.15);z-index:2}
.cn-ms .cn-m.fin .cn-glo,.cn-ms .cn-m.mio.fin .cn-glo{background:#DDEEDB}
.cn-ms .cn-m.fin .cn-glo::after,.cn-ms .cn-m.fin .cn-chip{display:none}
.cn-ms .cn-m.fin .cn-tx{font-weight:500;color:#2F5A2A}
.cn-ms .cn-m .cn-glo .cn-chip.ok{background:#fff;color:#3E6B3A}
#nvmc .m.falta{outline:1.5px dashed #E0927B;outline-offset:-1px}
#nvmc .m .tx{color:#35261E;background:none}
#nvmc .m .w{color:#A33F5B;font-size:12.5px}
#nvmc .m .w i{color:#93837A;font-size:11.5px}
#nvmc .dia{background:rgba(255,255,255,.94);color:#85766C;font-size:12.5px;font-weight:500;padding:4px 13px;box-shadow:0 1px 2px rgba(70,45,30,.08);border:0}
#nvmc .chip{background:#FBF4F0;color:#8A7C73;font-size:12px;font-weight:500;padding:4px 11px;border:0}
#nvmc .m.yo .chip{background:#fff}
#nvmc .chip.c-pen,#nvmc .chip.c-no{color:#A9533D}
#nvmc .chip.c-ok,#nvmc .m.yo .chip.c-ok{background:#EAF2EA;color:#4E6B52}
#nvmc .f button{background:#F8F4F0;color:#85766C;border:0}
#nvmc .f button.on{background:#FCE7EC;color:#A33F5B}
#nvmc textarea{background:#F8F4F0;color:#35261E}
#nvmc form .adj{background:#F8F4F0}
#nvmc form button[type=submit]{background:#CF6A84;color:#fff}
.cn{--ink:#35261E;--mut:#85766C;--lin:#F0E8E1;--ros:#CF6A84;--rosa:#FCE7EC;--mio:#F9DDE4;--moca:#6A4531;--a:99px;--e:25px;--b:18px;--c:12px;--d:6px;font-family:Outfit,system-ui,sans-serif;color:var(--ink);font-size:15px;line-height:1.4;letter-spacing:0;box-sizing:border-box}
:where(.cn) *{box-sizing:border-box}
.cn.cn.cn.cn [hidden]{display:none}
:where(.cn) button{font-family:inherit;letter-spacing:0;text-transform:none;border:0;background:none;color:inherit;cursor:pointer;margin:0;padding:0;box-shadow:none;min-height:0;min-width:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.cn .cn-ic{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;display:block;flex:none}
.cn button:focus-visible{outline:2px solid var(--ros);outline-offset:2px}
.cn-app{display:grid;grid-template-columns:minmax(270px,330px) minmax(0,1fr);grid-template-rows:minmax(0,1fr);height:var(--cnd,calc(100vh - 40px));background:#fff;border:1px solid var(--lin);border-radius:var(--b);overflow:hidden;box-shadow:0 1px 2px rgba(70,45,30,.04),0 18px 50px -30px rgba(70,45,30,.25);position:relative;margin:0;padding:0;width:100%;max-width:none}
.cn-app.conpan{grid-template-columns:minmax(250px,300px) minmax(0,1fr) minmax(270px,320px)}
.cn-lado{display:flex;flex-direction:column;min-height:0;min-width:0;border-right:1px solid var(--lin);background:#fff}
.cn-lh{padding:18px 16px 8px;display:flex;flex-direction:column;gap:12px;flex:none}
.cn-lh h2{font-size:26px;font-weight:600;letter-spacing:-.03em;line-height:1;margin:0 0 2px 4px;padding:0;color:var(--ink)}
.cn-bus{display:flex;align-items:center;gap:8px;height:42px;padding:0 12px;border-radius:var(--a);background:#F8F4F0;color:var(--mut);border:1px solid transparent;transition:border-color .15s,background .15s;margin:0}
.cn-bus:focus-within{background:#fff;border-color:#EBC3CE}
.cn-bus input{flex:1;min-width:0;height:100%;border:0;background:none;font:400 15px Outfit,system-ui,sans-serif;color:var(--ink);padding:0;margin:0;outline:none;box-shadow:none;-webkit-appearance:none;appearance:none}
.cn-bus input::-webkit-search-cancel-button{display:none}
.cn-bus .cn-lim{width:26px;height:26px;display:grid;place-items:center;border-radius:var(--a);color:var(--mut)}
.cn-fil{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 0 4px}
.cn-fil::-webkit-scrollbar{display:none}
.cn-fil button{flex:none;height:32px;padding:0 13px;border-radius:var(--a);font-size:13.5px;font-weight:500;color:var(--mut);background:#F8F4F0;white-space:nowrap;transition:background .15s,color .15s}
.cn-fil button.on{background:var(--rosa);color:#A33F5B}
.cn-filas{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:4px 8px 14px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#E8DDD4 transparent}
.cn-fila{display:flex;align-items:center;gap:12px;width:100%;padding:10px;border-radius:var(--c);text-align:left;transition:background .14s;position:relative;height:auto}
.cn-fila:hover{background:#FBF7F4}
.cn-fila.on{background:var(--rosa)}
.cn-ftx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.cn-f1,.cn-f2{display:flex;align-items:baseline;gap:8px;min-width:0}
.cn-f2{align-items:center;min-height:20px}
.cn-f1 b{flex:1;min-width:0;font-size:15.5px;font-weight:500;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cn-f1 b i{font-style:normal;font-weight:400;color:var(--mut);font-size:13.5px}
.cn-f1 time{flex:none;font-size:12.5px;color:var(--mut)}
.cn-pv{flex:1;min-width:0;font-size:14px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cn-pv mark{background:var(--rosa);color:#A33F5B;border-radius:4px;padding:0 1px}
.cn-fila.nuevo b,.cn-fila.nuevo .cn-pv{font-weight:600;color:var(--ink)}
.cn-fila.nuevo time{color:var(--ros);font-weight:500}
.cn-fila.esc .cn-pv{color:var(--ros)}
.cn-num{flex:none;font-style:normal;min-width:21px;height:21px;padding:0 6px;border-radius:var(--a);background:var(--ros);color:#fff;font-size:12px;font-weight:600;line-height:21px;text-align:center}
.cn-listo{flex:none;font-size:12.5px;font-weight:500;color:#A33F5B;background:var(--rosa);border-radius:var(--a);padding:3px 11px;cursor:pointer}
.cn-tit{font-size:13px;font-weight:500;color:var(--mut);padding:14px 10px 6px;display:flex;align-items:center;gap:8px}
.cn-tit em{font-style:normal;color:var(--ros)}
.cn-vac{font-size:14px;color:var(--mut);text-align:center;padding:34px 20px;margin:0}
.cn-av{flex:none;width:46px;height:46px;border-radius:var(--a);display:grid;place-items:center;font-size:18px;font-weight:500;color:#fff;position:relative;line-height:1;overflow:visible}
.cn-av img{width:100%;height:100%;border-radius:var(--a);object-fit:cover;display:block;margin:0}
.cn-av.luci img{object-position:50% 20%}
.cn-av.foto{background:none}
.cn-av.on::after{content:"";position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:var(--a);background:#6FA873;border:2px solid #fff}
.cn-av.ch{width:32px;height:32px;font-size:14px;align-self:flex-end}
.cn-av.ch.on::after{width:9px;height:9px}
.cn-av.no{visibility:hidden}
.cn-main{display:flex;flex-direction:column;min-width:0;min-height:0;background:#fff;position:relative}
.cn-cab{flex:none;display:flex;align-items:center;gap:12px;height:66px;padding:0 14px 0 18px;border-bottom:1px solid var(--lin);background:#fff}
.cn-cav{flex:none;display:block}
.cn-cav .cn-av{width:40px;height:40px;font-size:16px}
.cn-ct{flex:1;min-width:0;text-align:left;display:flex;flex-direction:column;align-items:flex-start;gap:1px;height:auto}
.cn-ct b{font-size:16.5px;font-weight:600;letter-spacing:-.01em;line-height:1.25;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cn-ct small{font-size:13px;color:var(--mut);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3}
.cn-ct small.esc{color:var(--ros)}
.cn-bt{flex:none;width:40px;height:40px;border-radius:var(--a);display:grid;place-items:center;color:var(--mut);position:relative;transition:background .14s,color .14s}
.cn-bt:hover{background:#F8F4F0;color:var(--ink)}
.cn-bt.on{background:var(--rosa);color:#A33F5B}
.cn-bt .cn-num{position:absolute;top:0;right:-2px;min-width:18px;height:18px;line-height:18px;font-size:11px;padding:0 5px}
.cn-back{display:none}
.cn-fijo{flex:none;display:flex;align-items:center;gap:9px;padding:9px 18px;background:#FFFBFC;border-bottom:1px solid var(--lin);text-align:left;color:#A33F5B;font-size:13.5px;width:100%;height:auto}
.cn-fijo span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink)}
.cn-fijo em{font-style:normal;color:var(--mut)}
.cn-lis{flex:1;min-height:0;position:relative;display:flex;background:#FBF8F6}
.cn-ms{flex:1;min-width:0;overflow-y:auto;overflow-x:hidden;padding:16px 22px 18px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#E3D7CD transparent;display:flex;flex-direction:column;-webkit-overflow-scrolling:touch}
.cn-ms::before{content:"";margin-top:auto}
.cn-m{display:flex;gap:8px;align-items:flex-end;margin:2px 0 0;max-width:100%;flex:none}
.cn-m.pri{margin-top:10px}
.cn-m.mio{justify-content:flex-end}
.cn-g{display:flex;flex-direction:column;align-items:flex-start;max-width:min(560px,76%);min-width:0}
.cn-m.mio .cn-g{align-items:flex-end}
.cn-glo{position:relative;background:#fff;border-radius:var(--b);padding:8px 13px 7px;box-shadow:0 1px 1.5px rgba(70,45,30,.09);max-width:100%;min-width:0;overflow-wrap:anywhere}
.cn-m.mio .cn-glo{background:var(--mio);box-shadow:0 1px 1.5px rgba(150,70,95,.1)}
.cn-m.ult:not(.mio) .cn-glo{border-bottom-left-radius:var(--d)}
.cn-m.ult.mio .cn-glo{border-bottom-right-radius:var(--d)}
.cn-au{display:block;font-size:13.5px;font-weight:600;color:#A33F5B;line-height:1.35;margin:0 0 1px}
.cn-au.tn{color:#0050C3}
.cn-tx{font-size:15px;line-height:1.42;white-space:pre-wrap;color:var(--ink);margin:0;padding:0;background:none;border:0;display:inline}
.cn-tx::before{content:none}
.cn-tx b{font-weight:600}
.cn-tx a{color:#A33F5B;text-decoration:underline;text-underline-offset:2px}
.cn-tx .nvq{display:block;white-space:normal;border-left:3px solid var(--ros);background:rgba(207,106,132,.09);border-radius:var(--d);padding:5px 10px 6px;margin:1px 0 5px;font-size:13.5px;line-height:1.35;color:#6B5A50;max-height:76px;overflow:hidden}
.cn-tx .nvq b{display:block;color:#A33F5B;font-size:13px}
.cn-tx .nvh{display:block;font-weight:600}
.cn-tx .nvli{display:block;padding-left:14px;text-indent:-10px}
.cn-tx .nvli::before{content:"• "}
.cn-tx .nvol::before{content:attr(data-n) " "}
.cn-tx .nvc{background:rgba(70,45,30,.07);border-radius:4px;padding:1px 5px;font-size:13.5px}
.cn-tx .chref{display:inline;font-size:inherit;font-weight:500;color:#A33F5B;background:rgba(207,106,132,.12);border-radius:var(--d);padding:1px 6px;line-height:inherit;height:auto}
.cn-tx .chmen{color:#A33F5B;font-weight:600;background:none;padding:0}
.cn-pie{float:right;display:inline-flex;align-items:center;gap:4px;margin:7px 0 0 12px;font-size:11.5px;line-height:1;color:#93837A;position:relative;top:3px}
.cn-pie i{font-style:normal}
.cn-vis svg{fill:none;stroke:#B39FA0;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;display:block}
.cn-vis.si svg{stroke:var(--ros)}
.cn-glo.emo{background:none;box-shadow:none;padding:2px 4px}
.cn-m.mio .cn-glo.emo{background:none;box-shadow:none}
.cn-glo.emo .cn-tx{font-size:36px;line-height:1.15}
.cn-adj{display:flex;flex-direction:column;gap:5px;margin:4px 0 0;padding:0}
.cn-adj .chimg{display:block;border-radius:var(--c);overflow:hidden;max-width:300px;border:0;background:#F3ECE6;min-height:60px}
.cn-adj .chimg img{display:block;width:100%;height:auto;max-height:360px;object-fit:cover;border-radius:var(--c);border:0;margin:0}
.cn-glo.solo{padding:4px 4px 6px}
.cn-glo.solo .cn-adj{margin:0}
.cn-glo.solo .cn-pie{margin-right:8px}
.cn-adj .chfile{display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.75);border:1px solid var(--lin);border-radius:var(--c);padding:9px 12px;text-decoration:none;color:var(--ink);max-width:300px}
.cn-adj .chfile b{flex:1;min-width:0;font-weight:500;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cn-adj .chfile small{font-size:12px;color:var(--mut)}
.cn-adj .chaud{display:flex;align-items:center;gap:8px;max-width:300px}
.cn-adj .chaud audio{height:36px;max-width:210px}
.cn-adj .chaud a{font-size:12.5px;color:var(--mut)}
.cn-adj.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:2px 10px}
.cn-adj.gal .chimg{aspect-ratio:1;max-width:none}
.cn-adj.gal .chimg img{height:100%}
.cn-adj.gal .chfile,.cn-adj.gal .chaud{grid-column:1/-1;max-width:none}
.cn-chip{display:flex;float:left;clear:left;width:fit-content;align-items:center;gap:6px;margin:6px 0 1px;padding:4px 11px 4px 9px;border-radius:var(--a);font-size:12.5px;font-weight:500;line-height:1.35;background:#fff;color:#A9533D;height:auto;text-align:left;max-width:100%}
.cn-chip::before{content:"";flex:none;width:7px;height:7px;border-radius:var(--a);background:#E0927B}
.cn-m:not(.mio) .cn-chip{background:#FBF4F0}
.cn-chip.ok{color:#4E6B52;background:#EAF2EA}
.cn-m:not(.mio) .cn-chip.ok{background:#EAF2EA}
.cn-chip.ok::before{background:#6FA873}
.cn-chip:not(.ok):not(.pen){color:#8A7C73}
.cn-chip:not(.ok):not(.pen)::before{background:#C9BBB0}
.cn-rs{display:flex;flex-wrap:wrap;gap:4px;margin:-5px 8px 3px;position:relative;z-index:1}
.cn-rs button{background:#fff;border:1px solid var(--lin);border-radius:var(--a);padding:2px 8px;font-size:13px;line-height:1.4;height:auto;box-shadow:0 1px 2px rgba(70,45,30,.06)}
.cn-rs button.mia{background:var(--rosa);border-color:#F1C6D1}
.cn-hb{display:flex;align-items:center;gap:6px;color:#A33F5B;font-size:13px;font-weight:500;padding:5px 8px;height:auto}
.cn-hb:hover{text-decoration:underline}
.cn-ac{position:absolute;top:-15px;right:8px;display:flex;background:#fff;border:1px solid var(--lin);border-radius:var(--a);padding:2px;box-shadow:0 6px 18px -6px rgba(70,45,30,.25);opacity:0;visibility:hidden;transform:translateY(3px);transition:opacity .12s,transform .12s;z-index:3}
.cn-ac button{width:30px;height:30px;display:grid;place-items:center;border-radius:var(--a);color:var(--mut)}
.cn-ac button:hover{background:var(--rosa);color:#A33F5B}
.cn-dia{display:flex;justify-content:center;margin:12px 0 6px;pointer-events:none;flex:none;background:none;height:auto}
.cn-dia span{background:rgba(255,255,255,.94);color:var(--mut);font-size:12.5px;font-weight:500;padding:4px 13px;border-radius:var(--a);box-shadow:0 1px 2px rgba(70,45,30,.08)}
.cn-nue{display:flex;align-items:center;gap:10px;color:var(--ros);font-size:12.5px;font-weight:500;margin:12px 0 4px;flex:none}
.cn-nue::before,.cn-nue::after{content:"";flex:1;height:1px;background:#F1C6D1}
.cn-ant{align-self:center;font-size:13.5px;font-weight:500;color:#A33F5B;background:#fff;border-radius:var(--a);padding:8px 16px;height:auto;margin:0 0 8px;box-shadow:0 1px 2px rgba(70,45,30,.08);flex:none}
.cn-cero{margin:auto;text-align:center;color:var(--mut);display:flex;flex-direction:column;gap:4px;font-size:14.5px}
.cn-cero b{font-size:17px;font-weight:500;color:var(--ink)}
.cn-baja{position:absolute;right:18px;bottom:14px;width:42px;height:42px;border-radius:var(--a);background:#fff;color:var(--moca);display:grid;place-items:center;box-shadow:0 6px 20px -6px rgba(70,45,30,.35);opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .16s,transform .16s,visibility .16s;z-index:4}
.cn-baja.si{opacity:1;visibility:visible;transform:none}
.cn-f{flex:none;position:relative;background:#fff;border:0;border-top:1px solid var(--lin);padding:12px 16px 14px;margin:0;display:block;width:100%}
.cn-ren{display:flex;align-items:flex-end;gap:8px}
.cn-caj{flex:1;min-width:0;display:flex;align-items:flex-end;gap:0;background:#F8F4F0;border:1px solid transparent;border-radius:var(--e);padding:3px 4px;transition:background .15s,border-color .15s}
.cn-caj:focus-within{background:#fff;border-color:#EBC3CE}
.cn-caj textarea{flex:1;min-width:0;width:auto;border:0;background:none;outline:none;box-shadow:none;resize:none;font:400 15.5px/24px Outfit,system-ui,sans-serif;color:var(--ink);padding:0 4px;margin:8px 0;min-height:24px;height:24px;max-height:150px;border-radius:0;overflow-y:auto;scrollbar-width:none;-webkit-appearance:none;appearance:none}
.cn-caj textarea::placeholder{color:#A09186}
.cn-cmd{font-size:18px;font-weight:500}
.cn-env{flex:none;width:46px;height:46px;border-radius:var(--a);display:grid;place-items:center;background:#EFE6DF;color:#fff;transition:background .15s,transform .12s}
.cn-env.si{background:var(--ros)}
.cn-env:active{transform:scale(.94)}
.cn-env.cn-mic{background:#F8F4F0;color:var(--mut)}
.cn-env.cn-mic.on{width:auto;padding:0 16px;background:#C8524A;color:#fff;font-size:14px;font-weight:500}
.cn-ci{display:flex;align-items:center;gap:8px;margin:0 0 9px;padding:7px 4px 7px 13px;background:#FFF6F8;border-left:3px solid var(--ros);border-radius:var(--d)}
.cn-ci>div{flex:1;min-width:0;display:flex;flex-direction:column}
.cn-ci b{font-size:13px;font-weight:600;color:#A33F5B}
.cn-ci span{font-size:14px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cn-ci .cn-bt{width:34px;height:34px}
.cn-pe{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 9px}
.cn-pa{display:flex;align-items:center;gap:8px;background:#F8F4F0;border-radius:var(--c);padding:5px 6px;max-width:220px}
.cn-pa img{width:40px;height:40px;object-fit:cover;border-radius:var(--d)}
.cn-pa i{font-style:normal;font-size:18px;padding-left:4px}
.cn-pa small{min-width:0;flex:1;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cn-pa button{width:26px;height:26px;display:grid;place-items:center;color:var(--mut)}
.cn-app.sube .cn-f{opacity:.55;pointer-events:none}
.cn-arr{position:absolute;left:16px;bottom:calc(100% + 6px);background:#fff;border:1px solid var(--lin);border-radius:var(--c);box-shadow:0 14px 36px -12px rgba(70,45,30,.35);padding:5px;min-width:180px;z-index:6}
.cn-arr button{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:var(--d);font-size:15px;height:auto}
.cn-arr button b{font-weight:500}
.cn-arr button:hover,.cn-arr button.sel{background:var(--rosa);color:#A33F5B}
.cn-pan{display:flex;flex-direction:column;min-height:0;min-width:0;border-left:1px solid var(--lin);background:#fff;overflow:hidden}
.cn-ph{flex:none;display:flex;align-items:center;gap:8px;height:66px;padding:0 12px 0 18px;border-bottom:1px solid var(--lin)}
.cn-ph>div{flex:1;min-width:0;display:flex;flex-direction:column}
.cn-ph b{font-size:16.5px;font-weight:600;line-height:1.25}
.cn-ph small{font-size:13px;color:var(--mut)}
.cn-pb{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:4px 10px 18px;overscroll-behavior:contain}
.cn-pb .cn-g{max-width:88%}
.cn-pb .cn-m.mio .cn-glo{background:var(--mio)}
.cn-pb .cn-m:not(.mio) .cn-glo{background:#F8F4F0;box-shadow:none}
.cn-pf{flex:none;position:relative;display:flex;align-items:flex-end;gap:8px;padding:10px 12px 14px;border:0;border-top:1px solid var(--lin);margin:0;background:#fff}
.cn-pf .cn-caj{padding:3px 12px}
.cn-pf .cn-env{width:42px;height:42px}
.cn-pf .cn-arr{left:12px}
.cn-nada{font-size:14px;color:var(--mut);padding:0 10px;margin:0;line-height:1.45}
.cn-lk{color:#A33F5B;font-size:14px;font-weight:500;padding:7px 10px;height:auto}
.cn-lk:hover{text-decoration:underline}
.cn-res{display:flex;flex-direction:column;gap:1px;width:100%;text-align:left;padding:8px 10px;border-radius:var(--c);height:auto}
.cn-res:hover{background:#FBF7F4}
.cn-res small{font-size:12.5px;color:var(--mut)}
.cn-res span{font-size:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal}
.cn-pb .tkm{display:flex;align-items:flex-start;gap:10px;padding:7px 10px;margin:0;font-size:14.5px;line-height:1.4;color:var(--ink);background:none;border:0;border-radius:var(--c);cursor:pointer}
.cn-pb .tkm:hover{background:#FBF7F4}
.cn-pb .tkm input{width:18px;height:18px;margin:1px 0 0;accent-color:var(--ros);flex:none}
.cn-pb .tkm .tkmt{flex:1;min-width:0;font-size:14.5px}
.cn-avi{display:flex;align-items:center;gap:10px;width:calc(100% - 20px);margin:20px 10px 0;padding:12px 14px;border-radius:var(--c);background:var(--rosa);color:#A33F5B;font-size:14px;font-weight:500;height:auto;text-align:left}
.cn-pop{position:fixed;z-index:9700;animation:cnpop .13s ease-out}
.cn-hoja,.cn-pop.chico{background:#fff;border:1px solid var(--lin);border-radius:var(--b);box-shadow:0 20px 50px -16px rgba(70,45,30,.4);padding:7px}
.cn-pop.chico{border-radius:var(--a);padding:4px 6px}
.cn-hoja{width:270px}
.cn-emos{display:flex;gap:1px;justify-content:space-between}
.cn-emos button{width:36px;height:36px;border-radius:var(--a);font-size:20px;line-height:1;display:grid;place-items:center;transition:transform .12s}
.cn-emos button:hover{transform:scale(1.2)}
.cn-emos button.mia{background:var(--rosa)}
.cn-hoja .cn-emos{border-bottom:1px solid var(--lin);padding:0 0 6px;margin:0 0 5px}
.cn-op{display:flex;align-items:center;gap:12px;width:100%;padding:10px 11px;border-radius:var(--c);font-size:15px;text-align:left;height:auto;color:var(--ink)}
.cn-op .cn-ic{color:var(--mut)}
.cn-op:hover{background:#FBF7F4}
.cn-op.rojo,.cn-op.rojo .cn-ic{color:#B9473D}
.cn-caras{display:grid;grid-template-columns:repeat(8,1fr);width:320px}
.cn-caras button{height:38px;font-size:21px;border-radius:var(--c);line-height:1}
.cn-caras button:hover{background:var(--rosa)}
.cn-app.suelta::after{content:"Soltá para adjuntar";position:absolute;inset:10px;border:2px dashed var(--ros);border-radius:var(--b);background:rgba(255,246,248,.93);display:grid;place-items:center;font-size:19px;color:#A33F5B;z-index:20}
.cn-luz .cn-glo{animation:cnluz 1.7s ease-out}
.cn-entra{animation:cnent .2s ease-out}
.cn-fila.cn-entra{animation:none}
^.cn-on #secTitle,^.cn-on #nvt-eb{display:none}
#nluPane{background:#FBF8F6;border-left:0}
#nluPane .hd{background:#fff;border-bottom:1px solid #F0E8E1;height:66px;padding:0 14px 0 18px}
#nluPane .hd .av{border:0}
#nluPane .hd b{font-size:16.5px;font-weight:600;color:#35261E}
#nluPane .hd span{font-size:13px;color:#85766C}
#nluPane .ms{background:#FBF8F6}
#nluPane .m .b{border:0;box-shadow:0 1px 1.5px rgba(70,45,30,.09);font-size:15px;color:#35261E;border-radius:var(--nv-r,18px)}
#nluPane .m.yo .b{background:#F9DDE4;color:#35261E}
#nluPane .m small{font-size:11.5px;color:#93837A}
#nluPane .m.yo small{color:#93837A}
#nluPane .m.yo .bt button:not(.dk){background:#fff}
`;
  var COMPU = `
.cn-m:hover .cn-ac,.cn-ac:focus-within{opacity:1;visibility:visible;transform:none}
^.cn-on header.top{display:none}
^.cn-on .wrap{max-width:none;padding-left:14px;padding-right:14px;padding-top:12px}
^.cn-on main#list{margin-top:0;padding-top:0}
`;
  var CELU = `
.cn-ac{display:none}
.cn-app,.cn-app.conpan{display:block;height:auto;border:0;border-radius:0;box-shadow:none;background:none;overflow:visible}
.cn-lado{border:0;background:none;display:block}
.cn-app.dentro .cn-lado{display:none}
.cn-main,.cn-pan{display:none}
.cn-filas{overflow:visible;padding:2px 0 20px;margin:0 -8px}
.cn-lh{padding:4px 0 8px}
.cn-lh h2{font-size:32px;margin-left:0}
.cn-bus{background:#fff;border-color:#F0E8E1;height:46px}
.cn-bus input{font-size:16px}
.cn-fil{margin:0 -16px;padding:0 16px 4px}
.cn-fil button{background:#fff;height:36px;font-size:14.5px;padding:0 15px}
.cn-fila{padding:11px 8px;gap:13px}
.cn-fila:hover{background:none}
.cn-fila:active{background:#FCEFF2}
.cn-av{width:52px;height:52px}
.cn-f1 b{font-size:16.5px}
.cn-pv{font-size:15px}
.cn-app.dentro .cn-main{display:flex;position:fixed;left:0;right:0;top:var(--cnt,0px);height:var(--cnh,100dvh);z-index:6000}
.cn-app.dentro.conpan .cn-pan{display:flex;position:fixed;left:0;right:0;top:var(--cnt,0px);height:var(--cnh,100dvh);z-index:6010;border:0}
.cn-back{display:grid;margin-left:-6px;margin-right:-8px;color:var(--ink)}
.cn-cab,.cn-ph{height:calc(60px + env(safe-area-inset-top,0px));padding-top:env(safe-area-inset-top,0px);padding-left:10px;padding-right:10px}
.cn-ph{padding-left:18px}
.cn-cab{gap:10px}
.cn-fijo{padding:9px 14px}
.cn-ms{padding:12px 10px 14px}
.cn-g{max-width:84%}
.cn-av.ch{width:28px;height:28px;font-size:13px}
.cn-m{gap:6px}
.cn-tx{font-size:16px}
.cn-glo{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.cn-f{padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px))}
.cn-pf{padding-bottom:calc(10px + env(safe-area-inset-bottom,0px))}
.cn-caj textarea{font-size:16px}
.cn-cara{display:none}
.cn-arr{left:8px}
.cn-pop{inset:0;background:rgba(53,38,30,.32);display:flex;align-items:flex-end;padding:0}
.cn-hoja{width:100%;border:0;border-radius:var(--b) var(--b) 0 0;padding:14px 12px calc(14px + env(safe-area-inset-bottom,0px));animation:cnhoja .22s cubic-bezier(.2,.8,.3,1)}
.cn-op{padding:14px 12px;font-size:16.5px;gap:14px}
.cn-emos button{width:44px;height:44px;font-size:26px}
.cn-hoja .cn-emos{padding-bottom:10px;margin-bottom:6px}
.cn-caras{grid-template-columns:repeat(8,1fr)}
^.cn-on .fab{display:none}
^.cn-dentro nav.tabs,^.cn-dentro .fab,^.cn-dentro #nvupd,^.cn-dentro #gLuB{visibility:hidden}
^.cn-dentro .cn-app{animation:none;transform:none}
^.cn-tecla .cn-f{padding-bottom:8px}
#nluPane .hd{height:calc(60px + env(safe-area-inset-top,0px));padding-top:env(safe-area-inset-top,0px)}
`;
  var s = document.createElement("style"); s.id = "nvtema-keep"; s.className = "cn-hoja-estilo";
  s.textContent = "@keyframes cnpop{from{opacity:0;transform:scale(.97)}}@keyframes cnent{from{opacity:0;transform:translateY(6px)}}@keyframes cnhoja{from{transform:translateY(40%)}}@keyframes cnluz{0%,60%{box-shadow:0 0 0 3px rgba(207,106,132,.45)}100%{box-shadow:0 0 0 3px rgba(207,106,132,0)}}" +
    armar(BASE) + "@media(min-width:901px){" + armar(COMPU) + "}@media(max-width:900px){" + armar(CELU) + "html.cn-dentro,html.cn-dentro body{overflow:hidden!important;overscroll-behavior:none}}" +
    "@media(min-width:901px){html.cn-on{overflow:hidden!important}}@media(max-width:360px){" + armar(".cn-emos button{width:38px;height:40px;font-size:23px}.cn-ct small{font-size:12.5px}") + "}@media(prefers-reduced-motion:reduce){.cn,.cn *{animation:none!important;transition:none!important}}";
  document.head.appendChild(s);
})();
