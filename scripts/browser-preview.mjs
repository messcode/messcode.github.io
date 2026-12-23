import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
mkdirSync('preview',{recursive:true});
const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4321'],{stdio:'inherit',detached:true});
let browser;
try {
  let ready=false;
  for(let i=0;i<60;i++){try{const r=await fetch('http://127.0.0.1:4321/');if(r.ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,500));}
  assert(ready,'Preview server did not start');
  browser=await chromium.launch({headless:true});
  for(const [name,width,height] of [['desktop',1440,1000],['laptop',1280,800],['mobile',390,844]]){
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    for(const route of ['/','/research/','/papers/','/essays/','/about/','/missing/']){
      const response=await page.goto('http://127.0.0.1:4321'+route,{waitUntil:'networkidle'});
      assert(route==='/missing/' ? response?.status()===404 : response?.ok(),'Failed route '+route);
      await page.screenshot({path:'preview/'+name+'-'+(route==='/'?'home':route.split('/')[1])+'.png',fullPage:route!=='/'});
      assert(await page.locator('h1').count()===1,'Expected one h1 '+route);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'Horizontal overflow '+name+' '+route);
      assert.equal(errors.length,0,errors.join('; '));
      if(route==='/'){
        assert(await page.locator('.hero-figure circle').count()===91);
        assert(await page.locator('.hero img').count()===0);
        assert.deepEqual(await page.locator('nav a').allTextContents(),['Essays','Research','Papers','About']);
        assert(!(await page.locator('.hero').innerText()).includes('Chihao Zhang'));
        const first=await page.locator('.home-content > section').first().getAttribute('id');
        assert.equal(first,await page.locator('#essays').count() ? 'essays' : 'research');
        await page.locator('.down').click();
        assert(new URL(page.url()).hash==='#'+first,'Scroll link broken');
      }
    }
    await page.close();
  }
  console.log('Desktop, laptop and mobile browser checks passed.');
} finally {await browser?.close();if(server.exitCode===null){try{process.kill(-server.pid,'SIGTERM')}catch{}}else{await new Promise(resolve=>spawn('npx',['astro','preview','stop']).once('close',resolve))}}
