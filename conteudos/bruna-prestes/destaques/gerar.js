const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const window={};eval(fs.readFileSync(path.join(__dirname,'stories.js'),'utf8'));const ids=Object.keys(window.STORIES);
const out=process.argv[2]||path.join(__dirname,'stories');fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
for(const id of ids){await pg.goto('file://'+path.join(__dirname,'story.html')+'?s='+id);await pg.waitForLoadState('networkidle');await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:path.join(out,id+'.png')});}
await b.close();})();
