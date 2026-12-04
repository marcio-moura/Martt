const { chromium } = require('playwright');
// usage: node render.js file.html out.png width height
(async()=>{const [,,html,out,w,h]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w,height:+h}});
await p.goto('file://'+require('path').resolve(html));await p.waitForTimeout(400);await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:out});await b.close();})();
