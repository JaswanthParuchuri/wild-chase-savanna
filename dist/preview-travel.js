// Closed woodland trail. The root and gait use the same world-space velocity.
export const TRAIL_RADIUS=24;
export function createTravel(){return{phase:0,speed:0,distance:0,x:0,z:0,heading:0,vx:0,vz:0};}
export function stepTravel(state,targetSpeed,dt){
 const step=Math.max(0,Math.min(dt,.05));
 const next=state.speed+(Math.max(0,targetSpeed)-state.speed)*(1-Math.exp(-step*3.5));
 const distance=(state.speed+next)*.5*step;
 state.speed=next<.005&&targetSpeed===0?0:next;state.distance+=distance;state.phase+=distance/TRAIL_RADIUS;
 state.x=TRAIL_RADIUS*(Math.cos(state.phase)-1);state.z=TRAIL_RADIUS*Math.sin(state.phase);state.heading=-state.phase;
 state.vx=-Math.sin(state.phase)*state.speed;state.vz=Math.cos(state.phase)*state.speed;
 return state;
}
