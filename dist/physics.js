// Shared movement rules. Distances are metres and time is in seconds.
export const GRAVITY = 26;
export const ARENA_RADIUS = 88;
export function terrainHeight(x,z) {
  return Math.sin(x*.044)*Math.cos(z*.039)*1.15 + Math.sin(x*.102+z*.058)*.28 - Math.exp(-((x+34)**2/90+(z+18)**2/52))*.9;
}
export function createActor(type) {
  return {type,x:0,z:0,y:0,vy:0,heading:Math.PI,speed:0,energy:100,grounded:true,onRock:false,
    impulseX:0,impulseZ:0,jumpCD:0,kickCD:0,burstCD:0,turnCD:0,burstTime:0,phase:0};
}
export function resetActor(p,x,z) {
  Object.assign(p,createActor(p.type),{x,z,y:terrainHeight(x,z)});
}
export function supportAt(x,z,rocks) {
  let height=terrainHeight(x,z),rock=null;
  for(const r of rocks) {
    const d=((x-r.x)/r.rx)**2+((z-r.z)/r.rz)**2;
    if(d<1) {const top=r.base+r.h*(.32+.68*Math.sqrt(1-d));if(top>height){height=top;rock=r;}}
  }
  return {height,rock};
}
export function jump(p) {
  if(!p.grounded||p.jumpCD>0||p.energy<10)return false;
  const fromRock=p.onRock;
  p.vy=fromRock?14.5:p.type==='prey'?12.7:11.9;
  p.grounded=false;p.energy-=10;p.jumpCD=.35;
  if(fromRock){p.impulseX+=Math.sin(p.heading)*7;p.impulseZ+=Math.cos(p.heading)*7;}
  return fromRock?'ROCK LAUNCH':'JUMP';
}
export function burst(p) {
  if(p.burstCD>0||p.energy<22)return false;
  p.energy-=22;p.burstCD=p.type==='lion'?3.2:2.8;p.burstTime=.48;
  if(p.grounded){p.vy=p.type==='lion'?4.6:6.5;p.grounded=false;}
  return p.type==='lion'?'POUNCE':'BOUND';
}
export function nearestTree(p,trees) {
  let nearest=null,distance=Infinity;
  for(const t of trees){const d=Math.hypot(p.x-t.x,p.z-t.z)-t.r;if(d<distance){distance=d;nearest=t;}}
  return distance<3.1&&p.y<(nearest?.base??0)+8?nearest:null;
}
export function treeKick(p,trees,steer=0) {
  const tree=nearestTree(p,trees);
  if(!tree||p.kickCD>0||p.energy<14)return false;
  let dx=p.x-tree.x,dz=p.z-tree.z;
  if(Math.hypot(dx,dz)<.01){dx=-Math.sin(p.heading);dz=-Math.cos(p.heading);}
  const away=Math.atan2(dx,dz)-steer*.8;
  p.heading=away;p.impulseX=Math.sin(away)*27;p.impulseZ=Math.cos(away)*27;
  p.speed=Math.max(9,p.speed*.5);p.vy=9.5;p.grounded=false;p.energy-=14;p.kickCD=.9;
  return 'TREE KICK';
}
export function quickTurn(p) {
  if(p.turnCD>0||p.energy<8)return false;
  p.heading+=Math.PI;p.speed*=.25;p.impulseX*=.2;p.impulseZ*=.2;p.turnCD=1.2;p.energy-=8;
  return 'QUICK TURN';
}
export function moveActor(p,input,dt,trees,rocks) {
  for(const k of ['jumpCD','kickCD','burstCD','turnCD','burstTime'])p[k]=Math.max(0,p[k]-dt);
  const sprint=input.sprint&&input.go>0&&p.energy>1;
  const base=p.type==='lion'?14.1:14.7;
  let target=input.go*(sprint?base*1.63:base);
  if(input.go<0)target*=.42;
  if(p.burstTime>0)target=p.type==='lion'?34:31;
  const air=p.grounded?1:.58;
  p.heading+=input.turn*(sprint?2.15:2.85)*dt*air*(input.go<0?-1:1);
  p.speed+=(target-p.speed)*(1-Math.exp(-7*dt));
  p.energy=Math.min(100,Math.max(0,p.energy+(sprint?-19:14)*dt));
  const oldX=p.x,oldZ=p.z,oldY=p.y;
  p.x+=(Math.sin(p.heading)*p.speed+p.impulseX)*dt;
  p.z+=(Math.cos(p.heading)*p.speed+p.impulseZ)*dt;
  p.impulseX*=Math.exp(-2.2*dt);p.impulseZ*=Math.exp(-2.2*dt);
  for(const t of trees){const dx=p.x-t.x,dz=p.z-t.z,d=Math.hypot(dx,dz),r=t.r+.46;
    if(d<r&&p.y<t.base+8){p.x=t.x+dx/(d||1)*r;p.z=t.z+dz/(d||1)*r;p.speed*=.7;}}
  for(const r of rocks){
    const d=((p.x-r.x)/r.rx)**2+((p.z-r.z)/r.rz)**2;
    if(d<1){const top=r.base+r.h*(.32+.68*Math.sqrt(1-d));
      // Feet may enter above a ledge, or step a small rise. Otherwise slide along its side.
      if(oldY<top-.42&&!(p.vy>0&&oldY>top-.75)){
        let dx=p.x-r.x,dz=p.z-r.z;const norm=Math.sqrt((dx/r.rx)**2+(dz/r.rz)**2)||1;
        p.x=r.x+dx/norm*1.02;p.z=r.z+dz/norm*1.02;p.speed*=.72;
      }
    }
  }
  const radial=Math.hypot(p.x,p.z);
  if(radial>ARENA_RADIUS){p.x*=ARENA_RADIUS/radial;p.z*=ARENA_RADIUS/radial;}
  const support=supportAt(p.x,p.z,rocks);
  if(p.grounded&&support.height<p.y-.48)p.grounded=false;
  if(!p.grounded){p.vy-=GRAVITY*dt;p.y+=p.vy*dt;if(p.vy<=0&&p.y<=support.height){p.y=support.height;p.vy=0;p.grounded=true;}}
  else{p.y=support.height;p.vy=0;}
  p.onRock=p.grounded&&!!support.rock;
  p.phase+=Math.hypot(p.x-oldX,p.z-oldZ)*1.1;
  return {sprint,support,oldY};
}
