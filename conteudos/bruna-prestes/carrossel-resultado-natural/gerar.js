const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1440}});
const window={};eval(fs.readFileSync(path.join(__dirname,'textos.js'),'utf8'));const ids=Object.keys(window.SLIDES);
const out=process.argv[2]||path.join(__dirname,'telas');fs.mkdirSync(out,{recursive:true});
for(const id of ids){await pg.goto('file://'+path.join(__dirname,'carrossel.html')+'?s='+id);await pg.waitForLoadState('networkidle');await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:path.join(out,`BP-${id}.png`)});}
await b.close();})();
