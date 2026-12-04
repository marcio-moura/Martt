const { chromium } = require('playwright');
const fs=require('fs'),path=require('path');
const S='/tmp/claude-0/s/870783849497/scratchpad', PH=S+'/zip/Fotos originais/';
const OUT=process.argv[2]; fs.mkdirSync(OUT,{recursive:true});
const logo=fs.readFileSync(__dirname+'/logo.svg','utf8').replace('<svg ','<svg class="ic" ');
const base=`@font-face{font-family:M;src:url('file://${S}/fonts2/Montserrat[wght].ttf');font-weight:100 900}
@font-face{font-family:M;font-style:italic;src:url('file://${S}/fonts2/Montserrat-Italic[wght].ttf');font-weight:100 900}
@font-face{font-family:Q;src:url('file://${S}/fonts2/Quicksand[wght].ttf');font-weight:300 700}
*{margin:0;padding:0;box-sizing:border-box}body{overflow:hidden;font-family:M;color:#fff;position:relative;background:#081430}
.logo{display:flex;flex-direction:column;align-items:center;width:max-content}.ic{width:92px;height:92px}
.wm{font-family:Q;font-weight:700;font-size:33px;margin-top:4px}.ln{width:66px;height:4px;background:#fff;border-radius:2px}`;
// Card azul (estilo "Desafio de 21 Dias"): centralizado
const cards=[
 {f:'card-01-manifesto',img:'DSC_0034.webp',a:'Saúde hoje,',b:'mais histórias<br>amanhã!',c:'@golfinhoazultrindade',bs:104},
 {f:'card-02-black',img:'DSC_0006.jpeg',a:'Black',b:'Golfinho<br>Azul',c:'Condições especiais de matrícula.<br>Chama a gente no direct.',bs:132},
 {f:'card-03-slogan',img:'DSC_0009.jpeg',a:'Saúde para o corpo.',b:'Equilíbrio',c2:'para a mente.',c:'',bs:132},
];
const cardHtml=c=>`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${base}
body{width:1080px;height:1350px;background:radial-gradient(120% 90% at 30% 20%,#123070 0,#0a1d47 45%,#060f26 100%)}
.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.32;mix-blend-mode:luminosity;filter:contrast(1.1);-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 55%)}
.tint{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(8,20,48,.2),rgba(8,20,48,.55))}
.c{position:absolute;left:0;right:0;top:150px;display:flex;flex-direction:column;align-items:center;text-align:center}
.ln{margin:40px 0 70px}.a{font-style:italic;font-weight:400;font-size:70px}
.b{font-style:italic;font-weight:800;line-height:1.02;letter-spacing:-1px;margin-top:10px}
.a2{font-style:italic;font-weight:400;font-size:70px;margin-top:14px}
.s{font-weight:500;font-size:34px;line-height:1.4;margin-top:50px;opacity:.92}</style></head><body>
<img class="ph" src="file://${PH}${c.img}"><div class="tint"></div>
<div class="c"><div class="logo">${logo}<div class="wm">Golfinho Azul</div></div><div class="ln"></div>
<p class="a">${c.a}</p><p class="b" style="font-size:${c.bs}px">${c.b}</p>${c.c2?`<p class="a2">${c.c2}</p>`:''}${c.c?`<p class="s">${c.c}</p>`:''}</div></body></html>`;
// Capa de Reels 1080x1920 — tudo importante dentro da faixa 3:4 do grid (y 240–1680)
const reels=[
 {f:'reels-01-treinamento-de-core',img:'DSC_0008.jpeg',t:['TREINAMENTO','DE CORE']},
 {f:'reels-02-perda-de-gordura',img:'DSC_0007.jpeg',t:['PERDA DE GORDURA','E GANHO DE','MASSA MUSCULAR']},
 {f:'reels-03-nao-parar',img:'DSC_0018.jpeg',t:['O QUE IMPORTA','É NÃO PARAR.']},
];
const reelHtml=r=>`<!DOCTYPE html><html><head><meta charset="utf-8"><style>${base}
body{width:1080px;height:1920px}.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(1.05) contrast(1.05)}
.g{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(8,13,26,.95) 0,rgba(8,13,26,.9) 640px,rgba(8,13,26,0) 1100px),linear-gradient(to top,rgba(8,13,26,.6),rgba(8,13,26,0) 500px)}
.w{position:absolute;left:110px;top:330px}.ln{margin:34px 0 36px}
.t{font-weight:800;font-size:78px;line-height:1.1;letter-spacing:-.5px}</style></head><body>
<img class="ph" src="file://${PH}${r.img}"><div class="g"></div>
<div class="w"><div class="logo">${logo}<div class="wm">Golfinho Azul</div></div><div class="ln"></div>${r.t.map(x=>`<p class="t">${x}</p>`).join('')}</div></body></html>`;
(async()=>{const br=await chromium.launch();
 const go=async(f,h,w,hh)=>{const p=await br.newPage({viewport:{width:w,height:hh}});const fp=path.join(__dirname,'html',f+'.html');fs.writeFileSync(fp,h);
  await p.goto('file://'+fp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);await p.screenshot({path:path.join(OUT,f+'.png')});await p.close();};
 for(const c of cards) await go(c.f,cardHtml(c),1080,1350);
 for(const r of reels) await go(r.f,reelHtml(r),1080,1920);
 await br.close();})();
