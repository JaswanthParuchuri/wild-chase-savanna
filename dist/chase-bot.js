import {objectiveTarget} from './chase-objectives.js';
import {ARENA,ability,jumpPlayer} from './chase-rules.js';
const delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export function createBot(){return{nextThink:0,desired:0,lastSeen:null};}
export function botInput(brain,round,index,trees=[],rocks=[]){
 const p=round.players[index],other=round.players[1-index],dist=Math.hypot(other.x-p.x,other.z-p.z);
 if(!brain.lastSeen||!(other.effects.stalk||other.effects.cover))brain.lastSeen={x:other.x,z:other.z,vx:other.vx,vz:other.vz};
 if(round.elapsed>=brain.nextThink){brain.nextThink=round.elapsed+.16;const seen=brain.lastSeen;let desired=p.predator?Math.atan2(seen.x+seen.vx*.3-p.x,seen.z+seen.vz*.3-p.z):Math.atan2(p.x-seen.x,p.z-seen.z)+Math.sin(round.elapsed*.7)*.3;
 if(!p.predator&&dist>10){const goal=objectiveTarget(round);desired=Math.atan2(goal.x-p.x,goal.z-p.z);}
 const radial=Math.hypot(p.x-ARENA.x,p.z-ARENA.z);if(!p.predator&&radial>ARENA.r-9){const inward=Math.atan2(ARENA.x-p.x,ARENA.z-p.z);desired+=delta(inward,desired)*Math.min(1,(radial-(ARENA.r-9))/7);}
 // Choose a short clear route, rather than steering straight into trunks.
 let best=desired,bestScore=-Infinity;
 for(const offset of [0,-.5,.5,-1,1,-1.6,1.6]){const h=desired+offset;let score=-Math.abs(offset)*1.6;
  for(const distance of [1.4,3,5]){const x=p.x+Math.sin(h)*distance,z=p.z+Math.cos(h)*distance;if(Math.hypot(x-ARENA.x,z-ARENA.z)>ARENA.r-1)score-=12;
   for(const t of trees)if(Math.hypot(x-t.x,z-t.z)<t.r+1)score-=9;
   for(const r of rocks)if(Math.hypot(x-r.x,z-r.z)<r.r+.7)score-=4;
  }if(score>bestScore){bestScore=score;best=h;}}
 brain.desired=best;
 const facing=Math.abs(delta(Math.atan2(other.x-p.x,other.z-p.z),p.heading));
 for(let slot=0;slot<p.abilities.length;slot++){const id=p.abilities[slot];const use=id==='pounce'?p.predator&&dist<6&&facing<.5:id==='bound'?!p.predator&&dist<9:id==='wind'?p.energy<36:id==='roar'?dist<10:id==='stalk'?dist>6&&dist<16:id==='juke'?!p.predator&&dist<4.5:id==='tree'?Math.abs(delta(brain.desired,p.heading))>1&&trees.some(t=>Math.hypot(p.x-t.x,p.z-t.z)<t.r+2.8):false;if(use)ability(round,p,slot,trees);}
 const obstacle=rocks.find(r=>Math.hypot(p.x+Math.sin(p.heading)*2-r.x,p.z+Math.cos(p.heading)*2-r.z)<r.r+.7);if(obstacle&&p.energy>24)jumpPlayer(p);
 }
 const goal=!p.predator?objectiveTarget(round):null;if(goal&&dist>10&&Math.hypot(goal.x-p.x,goal.z-p.z)<1.7)return{go:0,turn:0,sprint:false};
 const turn=delta(brain.desired,p.heading);return{go:Math.abs(turn)>1.4?.4:1,turn:Math.max(-1,Math.min(1,turn*2.4)),sprint:p.energy>24&&(p.predator?dist>2.8:dist<20)};
}
