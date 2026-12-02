export const CLEARINGS=[{x:-44,z:-19,name:'Fern'},{x:-5,z:-15,name:'Sun'},{x:-22,z:25,name:'Creek'}];
export const EXIT={x:-48,z:17,name:'Escape'};
export const BUSHES=[{x:-33,z:-6,r:3},{x:-13,z:7,r:3},{x:-39,z:15,r:3}];
export const SHORTCUTS=[{x:-33,z:-17,r:1.5,h:.55},{x:-30,z:-17,r:1.8,h:1.1},{x:-27,z:-17,r:1.5,h:.55},{x:-14,z:15,r:1.5,h:.55},{x:-17,z:15,r:1.8,h:1.1},{x:-20,z:15,r:1.5,h:.55}];
export function objectiveTarget(round){const o=round.objective;if(o.visited.length>=2)return EXIT;return CLEARINGS.map((c,i)=>({...c,index:i})).filter(c=>!o.visited.includes(c.index)).sort((a,b)=>{const p=round.players.find(p=>!p.predator);return Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z);})[0];}
export function updateObjectives(round,dt){const p=round.players.find(p=>!p.predator),h=round.players.find(p=>p.predator),o=round.objective;
 p.effects.cover=BUSHES.some(b=>Math.hypot(p.x-b.x,p.z-b.z)<b.r)&&p.grounded&&Math.hypot(p.vx,p.vz)<3&&Math.hypot(p.x-h.x,p.z-h.z)>6?1:0;
 if(o.visited.length>=2){if(Math.hypot(p.x-EXIT.x,p.z-EXIT.z)<3&&p.grounded){round.ended=true;round.winner=p.index;o.escaped=true;round.events.push('Prey reached the escape trail!');}return;}
 const index=CLEARINGS.findIndex((c,i)=>!o.visited.includes(i)&&Math.hypot(p.x-c.x,p.z-c.z)<3&&p.grounded);
 if(index<0){o.hold=0;o.active=-1;return;}if(o.active!==index)o.hold=0;o.active=index;o.hold+=dt;
 if(o.hold>=1.5){o.visited.push(index);o.hold=0;o.active=-1;round.events.push(o.visited.length===2?'Escape trail unlocked! Follow the gold marker.':CLEARINGS[index].name+' clearing activated — one more to go.');}}
