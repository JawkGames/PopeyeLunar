export const WORLDS=[
{en:"Moonbase Dawn",tr:"Ay Üssü Şafağı",sky:0x142a45,ground:0x8b8990,trim:0x88d6ff,gravity:2.4,wind:.12,planet:0x91bdd5},
{en:"Copper Craters",tr:"Bakır Kraterler",sky:0x291f39,ground:0x9d624d,trim:0xffb774,gravity:2.8,wind:.34,planet:0xf1ae83},
{en:"Ice Satellite",tr:"Buz Uydusu",sky:0x142b55,ground:0x93cbd4,trim:0x7ff0ed,gravity:2.5,wind:.54,planet:0x8ce0f4},
{en:"Emerald Horizon",tr:"Zümrüt Ufuk",sky:0x142b32,ground:0x58796f,trim:0xbeeb9a,gravity:3.0,wind:.68,planet:0xa0dc99},
{en:"Storm Moon",tr:"Fırtına Ayı",sky:0x222340,ground:0x78728e,trim:0xc7d2ff,gravity:3.2,wind:.88,planet:0xaca8ea},
{en:"Golden Eclipse",tr:"Altın Tutulma",sky:0x312137,ground:0x9f7653,trim:0xffd989,gravity:3.4,wind:1.02,planet:0xffd99a}];
export const TOTAL=30,MIN_X=-10.5,MAX_X=10.5,TOP=20.5;
const rnd=s=>()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
export function level(i){if(!Number.isInteger(i)||i<0||i>=TOTAL)throw RangeError("level");const world=Math.floor(i/5),stage=i%5,theme=WORLDS[world],r=rnd(512+i*967),boss=stage===4;
 const count=2+(stage>=2?1:0)+(boss?1:0),pads=[];let side=i%2?1:-1;
 for(let j=0;j<count;j++){let x=side*(3.5+r()*4.5),y=2.5+j*.35+r()*.48;side*=-1;pads.push({id:j,x,y,w:Math.max(2.2,3.8-stage*.23-world*.14),name:j===count-1?"HOME":"CARGO "+(j+1)})}
 const pickups=Array.from({length:3},(_,j)=>({x:(r()-.5)*15,y:7+r()*7,id:j}));
 return {i,world,stage,theme,boss,pads,pickups,gravity:theme.gravity+stage*.12,wind:theme.wind+stage*.05,limit:125+count*30,fuel:44+count*14}
}
