import {level,MIN_X,MAX_X,TOP} from "./levels.js";
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export class Run{
constructor(index,{hearts=3}={}){this.index=index;this.level=level(index);this.p={x:0,y:13.5,vx:0,vy:0,tilt:0,hearts,maxHearts:hearts,inv:0,golden:0,hurt:0,state:"idle",thrust:0};this.flags=this.level.pickups.map(q=>({...q,got:false}));this.padIndex=0;this.collected=0;this.time=0;this.remaining=this.level.limit;this.fuel=this.level.fuel;this.power=2;this.score=0;this.coins=0;this.damage=0;this.continues=0;this.events=[];this.status="play";this.landed=0;this.checkpoint={x:0,y:13.5};}
get pad(){return this.level.pads[this.padIndex]}
get progress(){return this.padIndex/this.level.pads.length}
emit(name,meta={}){this.events.push({name,...meta})}
boost(){if(this.status!=="play"||this.power<1||this.p.golden>0)return false;this.power--;this.fuel=Math.min(this.level.fuel,this.fuel+22);this.p.golden=6;this.p.vy=Math.max(this.p.vy,-1.2);this.emit("power");return true}
respawn(){Object.assign(this.p,{x:this.checkpoint.x,y:this.checkpoint.y,vx:0,vy:0,tilt:0,inv:1.8,hurt:.28,state:"hurt",golden:0});this.fuel=Math.max(this.fuel,22);this.landed=0;}
harm(reason){if(this.status!=="play")return;this.p.hearts--;this.damage++;this.emit(reason);if(this.p.hearts<=0){this.status="lost";this.emit("lost")}else this.respawn()}
deliver(){let p=this.p,q=this.pad;this.padIndex++;this.collected=this.padIndex;this.score+=450+Math.floor(this.fuel*2);this.coins+=8;this.emit("deliver");if(this.padIndex===this.level.pads.length){this.status="won";this.score+=Math.floor(this.remaining)*5+220*p.hearts;this.coins+=20;this.emit("win");return}
this.fuel=Math.min(this.level.fuel,this.fuel+18);this.power=Math.min(3,this.power+1);this.checkpoint={x:q.x,y:Math.max(q.y+4.3,8)};p.x=q.x;p.y=q.y+.84;p.vx=p.vy=0;p.tilt=0;this.landed=.65;p.state="land"}
step(dt,input={}){this.events=[];if(this.status!=="play")return;dt=clamp(dt,0,.05);let p=this.p,l=this.level;this.time+=dt;this.remaining=Math.max(0,this.remaining-dt);if(!this.remaining){p.hearts=0;this.status="lost";this.emit("timeout");return}
p.inv=Math.max(0,p.inv-dt);p.golden=Math.max(0,p.golden-dt);p.hurt=Math.max(0,p.hurt-dt);
if(this.landed>0){this.landed-=dt;p.thrust=0;if(this.landed<=0){p.y+=.24;p.vy=4.1;p.state="flight";this.emit("launch")}return}
const x=clamp(Number(input.x)||0,-1,1),thrust=this.fuel>0?clamp(Number(input.thrust)||0,0,1):0,brake=Boolean(input.brake)&&this.fuel>0;
const gust=Math.sin(this.time*.93+this.index)*l.wind+Math.cos(this.time*.47)*l.wind*.32;
const ax=x*7.8+gust-p.vx*(brake?2.8:.38),ay=(thrust*8.5)-l.gravity-p.vy*(brake?.95:.13);
p.vx=clamp(p.vx+ax*dt,-6,6);p.vy=clamp(p.vy+ay*dt,-7.8,7.3);let oldY=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.tilt+=(clamp(-x*.31-p.vx*.065,-.6,.6)-p.tilt)*Math.min(1,dt*8);p.thrust=thrust;p.state=thrust>.1?"boost":"flight";
this.fuel=Math.max(0,this.fuel-(thrust*1.45+Math.abs(x)*.28+(brake?.35:0))*dt);
if(p.x<MIN_X||p.x>MAX_X){p.x=clamp(p.x,MIN_X,MAX_X);p.vx*=-.28}
if(p.y>TOP){p.y=TOP;p.vy=Math.min(0,p.vy)}
for(const f of this.flags)if(!f.got&&Math.hypot(p.x-f.x,p.y-f.y)<1.15){f.got=true;this.fuel=Math.min(l.fuel,this.fuel+10);this.score+=120;this.coins+=3;this.emit("bonus")}
const pad=this.pad, deck=pad.y+.84;
if(oldY>=deck&&p.y<=deck&&Math.abs(p.x-pad.x)<=pad.w/2-.23){if(Math.abs(p.vx)<(p.golden?3.2:1.75)&&Math.abs(p.vy)<(p.golden?4.5:2.25)){this.deliver();return}else{p.y=deck;this.harm("crash");return}}
if(p.y<1.18){this.harm("crash");return}
}
continueRun(){if(this.status!=="lost"||this.continues>=2)return false;this.continues++;this.p.hearts=this.p.maxHearts;this.remaining=Math.max(60,this.remaining+60);this.fuel=Math.max(this.fuel,35);this.power=Math.max(1,this.power);this.status="play";this.respawn();return true}
stars(){return this.continues?1:this.damage===0&&this.remaining>this.level.limit*.3?3:2}
}
