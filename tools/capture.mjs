import {openBrowser,wait} from "./browser.mjs";const b=await openBrowser(3),{page,errors}=b;
try{await page.goto(b.url);await wait(page,()=>window.__QA?.state==="home");
for(const [n,i] of [0,6,12,18,24,25,29].entries()){
 await page.evaluate(i=>{window.__QA.freeze(false);window.__QA.start(i)},i);await wait(page,()=>window.__QA.run.time>.05);
 const result=await page.evaluate(n=>{const q=window.__QA,r=q.run;q.freeze(true);let t=0;
 for(;t<12000&&r.status==="play";t++){let p=r.p,goal=r.pad,dx=goal.x-p.x,dy=goal.y+.84-p.y,high=Math.abs(dx)>1.1,vy=high?Math.max(-1.3,Math.min(1.6,(goal.y+5-p.y)*1.25)):Math.max(-1.7,Math.min(.3,dy*1.6-.45)),vx=Math.max(-4.3,Math.min(4.3,dx*2)),x=Math.max(-1,Math.min(1,(vx-p.vx)*.67)),thrust=Math.max(0,Math.min(1,(r.level.gravity+(vy-p.vy)*3.5+p.vy*.13)/8.5));r.step(1/60,{x,thrust,brake:Math.abs(dx)<.9&&Math.abs(p.vx)>.8});if(n%2===0&&r.padIndex===1&&r.landed<=0&&r.p.y>4.5)break;if(n%2===1&&r.padIndex===0&&Math.abs(dx)<.8&&r.p.y<goal.y+4.7&&r.p.y>goal.y+1.3)break}
 q.freeze(false);return {status:r.status,collected:r.collected,hearts:r.p.hearts,fuel:r.fuel,y:r.p.y};},n);
 if(result.status!=="play"||result.hearts<1)throw Error(JSON.stringify(result));
 await wait(page,()=>{let r=window.__QA.run;return document.getElementById("score").textContent===r.score.toLocaleString("en-US")&&document.getElementById("paint-count").textContent==="◆ "+r.collected+"/"+r.level.pads.length});
 await page.evaluate(()=>{const q=window.__QA;q.freeze(true);q.view.render(1/60,q.run);document.getElementById("toast").classList.remove("on")});await page.screenshot({timeout:90000,path:"store/gameplay-"+String(n+1).padStart(2,"0")+".jpg",type:"jpeg",quality:91});console.log(i,result);
}
if(errors.length)throw Error(errors.join("\n"));}finally{await b.close()}
