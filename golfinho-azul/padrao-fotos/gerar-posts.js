const { chromium } = require('playwright');
const fs=require('fs'),path=require('path');
const S='/tmp/claude-0/s/870783849497/scratchpad';
const P='/home/user/Martt/golfinho-azul/padrao-fotos/fotos-prontas/';
const OUT=process.argv[2]; fs.mkdirSync(OUT,{recursive:true});
const L=t=>[t,0],B=t=>[t,1];
const items=[
 // posts estáticos com frase
 {f:'post-01-nao-espere',img:'_MG_9110',lines:[L('NÃO ESPERE A SAÚDE'),B('PEDIR SOCORRO.'),L('COMECE HOJE A'),B('CUIDAR DE VOCÊ!')]},
 {f:'post-02-investir-todos-os-dias',img:'_MG_9684',lines:[L('PRATICAR ATIVIDADE FÍSICA'),L('REGULARMENTE É'),B('INVESTIR TODOS OS DIAS'),L('EM MAIS SAÚDE, BEM-ESTAR'),B('E QUALIDADE DE VIDA.')]},
 {f:'post-03-maior-patrimonio',img:'IMG_6884',lines:[L('SEU MAIOR PATRIMÔNIO'),B('É A SAÚDE.'),L('SEU MELHOR INVESTIMENTO'),B('É O MOVIMENTO.')]},
 {f:'post-04-corpo-em-movimento',img:'IMG_7161',top:1,lines:[L('QUANDO O CORPO'),B('ENTRA EM MOVIMENTO,'),L('A VIDA GANHA MAIS'),B('SAÚDE, FORÇA E EQUILÍBRIO.')]},
 {f:'post-05-cuidar-do-futuro',img:'IMG_7159',top:1,lines:[L('A MELHOR MANEIRA'),B('DE CUIDAR DO SEU FUTURO'),L('É COLOCAR SEU CORPO EM'),B('MOVIMENTO HOJE.')]},
 // carrossel 1 — musculação
 {f:'carrossel-musculacao-01',img:'DSC_0019',lines:[L('CONHEÇA NOSSA'),B('MUSCULAÇÃO')],cap:'ARRASTA →'},
 {f:'carrossel-musculacao-02',img:'DSC_0035'},
 {f:'carrossel-musculacao-03',img:'DSC_0006'},
 {f:'carrossel-musculacao-04',img:'DSC_0034'},
 {f:'carrossel-musculacao-05',img:'DSC_0030'},
 {f:'carrossel-musculacao-06',img:'DSC_0016',sigOnly:1},
 // carrossel 2 — espaço
 {f:'carrossel-espaco-01',img:'DSC_0018',lines:[L('UM ESPAÇO PENSADO'),B('PARA CUIDAR DE VOCÊ')],cap:'ARRASTA →'},
 {f:'carrossel-espaco-02',img:'DSC_0025'},
 {f:'carrossel-espaco-03',img:'DSC_0008'},
 {f:'carrossel-espaco-04',img:'IMG_7157'},
 {f:'carrossel-espaco-05',img:'DSC_0022(1)',sigOnly:1},
];
const css=`@font-face{font-family:M;src:url('file://${S}/fonts2/Montserrat[wght].ttf');font-weight:100 900}
@font-face{font-family:M;font-style:italic;src:url('file://${S}/fonts2/Montserrat-Italic[wght].ttf');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;font-family:M;color:#fff;position:relative}
.bg{position:absolute;inset:0;width:100%;height:100%}
.g{position:absolute;left:0;right:0;bottom:0;height:720px;background:linear-gradient(to top,rgba(10,9,8,.72) 0,rgba(10,9,8,.45) 40%,rgba(10,9,8,0) 100%)}
.t{position:absolute;left:84px;right:70px;bottom:92px}
.gt{position:absolute;left:0;right:0;top:0;height:760px;background:linear-gradient(to bottom,rgba(10,9,8,.7) 0,rgba(10,9,8,.5) 45%,rgba(10,9,8,0) 100%)}
.t.up{top:230px;bottom:auto}
.ln{width:58px;height:3px;background:#fff;border-radius:2px;margin-bottom:28px}
.t p{font-size:50px;line-height:1.16;white-space:nowrap;text-shadow:0 2px 14px rgba(0,0,0,.35)}
.t p.l{font-weight:300}.t p.b{font-weight:800}
.big p{font-size:54px}.big p.b{font-size:70px;line-height:1.08}
.sig{font-style:italic;font-weight:600;font-size:30px;margin-top:26px;opacity:.95}
.cap{position:absolute;right:76px;top:86px;font-weight:600;font-size:24px;letter-spacing:3px;opacity:.9}`;
const html=it=>{
 const lines=(it.lines||[]).map(([t,b])=>`<p class="${b?'b':'l'}">${t}</p>`).join('');
 let body='';
 if(it.lines) body=`<div class="${it.top?'gt':'g'}"></div><div class="t ${it.cap?'big':''} ${it.top?'up':''}"><div class="ln"></div>${lines}${(it.cap||it.top)?'':'<p class="sig">Saúde hoje, mais histórias amanhã!</p>'}</div>${it.cap?`<div class="cap">${it.cap}</div>`:''}`;
 if(it.sigOnly) body=`<div class="g"></div><div class="t big"><div class="ln"></div><p class="l" style="font-style:italic;font-weight:400">Saúde hoje,</p><p class="b" style="font-style:italic;font-size:64px">mais histórias amanhã!</p><p class="sig" style="font-style:normal;font-weight:500">@golfinhoazultrindade</p></div>`;
 const src=it.top?P.replace('fotos-prontas','fotos-sem-logo'):P;
 const lg=it.top?`<img src="file:///home/user/Martt/golfinho-azul/padrao-fotos/logo-branca.png" style="position:absolute;left:70px;top:70px;width:200px;filter:drop-shadow(0 3px 8px rgba(0,0,0,.35))">`:'';
 return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body><img class="bg" src="file://${src}${it.img}.jpg">${body}${lg}</body></html>`;};
(async()=>{const br=await chromium.launch();const pg=await br.newPage({viewport:{width:1080,height:1350}});
 for(const it of items){const h=path.join(__dirname,'html2',it.f+'.html');fs.mkdirSync(path.dirname(h),{recursive:true});fs.writeFileSync(h,html(it));
  await pg.goto('file://'+h);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(120);
  if(await pg.evaluate(()=>[...document.querySelectorAll('.t p')].some(p=>p.getBoundingClientRect().right>1030)))console.log('OVERFLOW',it.f);
  await pg.screenshot({path:path.join(OUT,it.f+'.jpg'),type:'jpeg',quality:93});}
 await br.close();})();
