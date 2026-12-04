const { chromium } = require('playwright');
const fs=require('fs'),path=require('path');
const S='/tmp/claude-0/s/870783849497/scratchpad';
const PH=S+'/zip/Fotos originais/';
const OUT=process.argv[2]||S+'/out';
fs.mkdirSync(OUT,{recursive:true});
const logo=fs.readFileSync(__dirname+'/logo.svg','utf8').replace('<svg ','<svg class="ic" ');
// lines: [text, bold?]
const L=(t)=>[t,0], B=(t)=>[t,1];
const SIG='Saúde hoje,<br>mais histórias amanhã!';
const items=[
 {f:'post-01-nao-espere',img:'_MG_9110.webp',w:1080,top:430,x:0,fade:[0,470,760],
  lines:[L('NÃO ESPERE A SAÚDE'),B('PEDIR SOCORRO.'),L('COMECE HOJE A'),B('CUIDAR DE VOCÊ!')]},
 {f:'post-02-investir-todos-os-dias',img:'_MG_9684.webp',w:1180,top:400,x:-60,fade:[0,520,800],
  lines:[L('PRATICAR ATIVIDADE FÍSICA'),L('REGULARMENTE É'),B('INVESTIR TODOS OS DIAS'),L('EM MAIS SAÚDE, BEM-ESTAR'),B('E QUALIDADE DE VIDA.')]},
 {f:'post-03-maior-patrimonio',img:'IMG_6884.jpeg',w:1080,top:250,x:60,fade:[0,450,780],
  lines:[L('SEU MAIOR PATRIMÔNIO'),B('É A SAÚDE.'),L('SEU MELHOR INVESTIMENTO'),B('É O MOVIMENTO.')]},
 {f:'post-04-corpo-em-movimento',img:'IMG_7161.jpeg',w:1080,top:230,x:0,fade:[0,450,760],
  lines:[L('QUANDO O CORPO'),B('ENTRA EM MOVIMENTO,'),L('A VIDA GANHA MAIS'),B('SAÚDE, FORÇA E EQUILÍBRIO.')]},
 {f:'post-05-cuidar-do-futuro',img:'IMG_7159.jpeg',w:1080,top:290,x:0,fade:[0,450,760],
  lines:[L('A MELHOR MANEIRA'),B('DE CUIDAR DO SEU FUTURO'),L('É COLOCAR SEU CORPO EM'),B('MOVIMENTO HOJE.')]},
 // carrossel
 {f:'carrossel-01-capa',img:'DSC_0019.jpeg',full:1,fade:[0,330,700],
  lines:[L('CONHEÇA O LUGAR ONDE'),B('SUA SAÚDE'),B('GANHA RITMO.')],swipe:1},
 {f:'carrossel-02-musculacao',img:'DSC_0035.webp',full:1,fade:[0,400,780],small:1,
  lines:[B('MUSCULAÇÃO'),L('EQUIPAMENTOS COMPLETOS'),L('PARA EVOLUIR NO SEU TEMPO.')],n:'02'},
 {f:'carrossel-03-bike',img:'DSC_0025.webp',full:1,fade:[0,400,780],small:1,
  lines:[B('BIKE'),L('PEDALADAS QUE ACELERAM'),L('O CORAÇÃO E O BOM HUMOR.')],n:'03'},
 {f:'carrossel-04-natacao',img:'IMG_7157.jpeg',w:1080,top:60,x:0,fade:[0,380,700],small:1,
  lines:[B('NATAÇÃO'),L('PARA TODAS AS IDADES,'),L('DESDE OS PEQUENOS.')],n:'04'},
 {f:'carrossel-05-ambiente',img:'DSC_0030.webp',full:1,fade:[0,400,780],small:1,
  lines:[B('AMBIENTE ACOLHEDOR'),L('LEVE, CUIDADO E PENSADO'),L('PARA VOCÊ SE SENTIR EM CASA.')],n:'05'},
 {f:'carrossel-06-final',img:'DSC_0016.webp',full:1,fade:[0,420,820],final:1,
  lines:[L('VENHA CONHECER A'),B('GOLFINHO AZUL.')]},
];
const css=`@font-face{font-family:M;src:url('file://${S}/fonts2/Montserrat[wght].ttf');font-weight:100 900}
@font-face{font-family:M;font-style:italic;src:url('file://${S}/fonts2/Montserrat-Italic[wght].ttf');font-weight:100 900}
@font-face{font-family:Q;src:url('file://${S}/fonts2/Quicksand[wght].ttf');font-weight:300 700}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;background:#0b1120;font-family:M;color:#fff;position:relative}
.ph{position:absolute;filter:saturate(1.06) contrast(1.04)}
.top{position:absolute;inset:0}
.bot{position:absolute;left:0;right:0;bottom:0;height:520px;background:linear-gradient(to top,rgba(8,13,26,.92) 0,rgba(8,13,26,.55) 45%,rgba(8,13,26,0) 100%)}
.wrap{position:absolute;left:110px;top:96px;right:90px}
.logo{display:flex;flex-direction:column;align-items:center;width:max-content}
.ic{width:92px;height:92px}
.wm{font-family:Q;font-weight:700;font-size:33px;margin-top:4px;letter-spacing:.2px}
.ln{width:66px;height:4px;background:#fff;margin:34px 0 34px;border-radius:2px}
.ph1 p{font-size:56px;line-height:1.16;letter-spacing:-.3px;white-space:nowrap;text-shadow:0 2px 18px rgba(0,0,0,.35)}
.ph1 p.l{font-weight:300}.ph1 p.b{font-weight:800}
.small .ph1 p{font-size:50px}.small .ph1 p.b{font-size:74px;line-height:1.1;margin-bottom:6px}
.sig{position:absolute;left:110px;bottom:92px}
.sig .ln{margin:0 0 26px}
.sig p{font-style:italic;font-weight:700;font-size:54px;line-height:1.14;text-shadow:0 2px 18px rgba(0,0,0,.4)}
.swipe{position:absolute;right:90px;top:112px;font-weight:600;font-size:30px;letter-spacing:2px;opacity:.95}
.num{position:absolute;right:90px;top:110px;font-weight:300;font-size:30px;letter-spacing:3px;opacity:.85}
.handle{font-weight:500;font-size:34px;margin-top:22px;opacity:.95;font-style:normal}`;
function html(it){
  const [a,b,c]=it.fade;
  const img=it.full?`<img class="ph" src="file://${PH}${it.img}" style="left:0;top:0;width:1080px;height:1350px;object-fit:cover">`
   :`<img class="ph" src="file://${PH}${it.img}" style="left:${it.x}px;top:${it.top}px;width:${it.w}px;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 300px)">`;
  const g=`linear-gradient(to bottom,rgba(8,13,26,${it.full?.92:1}) ${a}px,rgba(8,13,26,${it.full?.82:.94}) ${b}px,rgba(8,13,26,0) ${c}px)`;
  const lines=it.lines.map(([t,bb])=>`<p class="${bb?'b':'l'}">${t}</p>`).join('');
  let bottom=`<div class="sig"><div class="ln"></div><p>${SIG}</p></div>`;
  if(it.swipe) bottom+=`<div class="swipe">ARRASTA →</div>`;
  if(it.final) bottom=`<div class="sig"><div class="ln"></div><p>${SIG}</p><p class="handle">@golfinhoazultrindade</p></div>`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body class="${it.small?'small':''}">
  ${img}<div class="top" style="background:${g}"></div><div class="bot"></div>
  ${it.n?`<div class="num">${it.n} / 06</div>`:''}
  <div class="wrap"><div class="logo">${logo}<div class="wm">Golfinho Azul</div></div><div class="ln"></div><div class="ph1">${lines}</div></div>
  ${bottom}</body></html>`;
}
(async()=>{const br=await chromium.launch();const pg=await br.newPage({viewport:{width:1080,height:1350}});
 const only=process.argv[3];
 for(const it of items){ if(only&&!it.f.includes(only))continue;
  const h=path.join(__dirname,'html',it.f+'.html');fs.mkdirSync(path.dirname(h),{recursive:true});fs.writeFileSync(h,html(it));
  await pg.goto('file://'+h);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(150);
  const ov=await pg.evaluate(()=>[...document.querySelectorAll('.ph1 p')].some(p=>p.getBoundingClientRect().right>1040));
  if(ov)console.log('OVERFLOW',it.f);
  await pg.screenshot({path:path.join(OUT,it.f+'.png')});}
 await br.close();})();
