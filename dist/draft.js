const BASE={
 lion:{name:'Lion',role:'Predator',tip:'Pair a closing move with a way to control the chase.',abilities:[
  {id:'pounce',name:'Pounce',icon:'pounce',cooldown:'4s',description:'Burst forward to close the distance.'},
  {id:'tree',name:'Tree kick',icon:'tree',cooldown:'3s',description:'Push off a trunk. Redirect your momentum.'},
  {id:'roar',name:'Roar',icon:'roar',cooldown:'12s',description:'Disrupt nearby prey with a short roar.'},
  {id:'stalk',name:'Silent stalk',icon:'stalk',cooldown:'10s',description:'Hide from the other player for 4 seconds.'}
 ]},
 gazelle:{name:'Gazelle',role:'Prey',tip:'Mix an escape move with a second chance when the gap closes.',abilities:[
  {id:'bound',name:'Bound',icon:'bound',cooldown:'4s',description:'Leap higher and carry speed over rocks.'},
  {id:'tree',name:'Tree kick',icon:'tree',cooldown:'3s',description:'Push off a trunk. Change the chase.'},
  {id:'juke',name:'Quick juke',icon:'juke',cooldown:'5s',description:'Cut sharply sideways to evade a pounce.'},
  {id:'wind',name:'Second wind',icon:'wind',cooldown:'15s',description:'Recover stamina for one more escape.'}
 ]}
};
export const ANIMALS={};
const names={lion:'Lion',cheetah:'Cheetah',fox:'Fox',bear:'Bear',rabbit:'Rabbit',deer:'Deer',horse:'Horse'};
for(const [id,name] of Object.entries(names)){const role=['lion','cheetah','fox','bear'].includes(id)?'Predator':'Prey';ANIMALS[id]={...BASE[role==='Predator'?'lion':'gazelle'],name,role,available:true};}
export function createDraft(){return{phase:'setup',active:0,deadline:null,reason:null,players:[{animal:'lion',abilities:['pounce','tree'],locked:false},{animal:'deer',abilities:['bound','tree'],locked:false}]};}
export function selectPlayer(d,index){if(index!==0&&index!==1)return false;d.active=index;return true;}
export function chooseAnimal(d,animal){if(!ANIMALS[animal]?.available||d.phase==='complete')return false;const p=d.players[d.active];if(p.locked||p.animal===animal||ANIMALS[animal].role!==ANIMALS[p.animal].role)return false;p.animal=animal;p.abilities=ANIMALS[animal].abilities.slice(0,2).map(a=>a.id);return true;}
export function toggleAbility(d,id){const p=d.players[d.active];if(p.locked||d.phase==='complete'||!ANIMALS[p.animal].abilities.some(a=>a.id===id))return'locked';const index=p.abilities.indexOf(id);if(index>=0){p.abilities.splice(index,1);return'removed';}if(p.abilities.length===2)return'full';p.abilities.push(id);return'added';}
export function beginDraft(d,now){if(d.phase!=='setup')return false;d.phase='draft';d.deadline=now+30000;return true;}
export function remainingSeconds(d,now){if(d.phase==='setup')return 30;if(d.phase==='complete')return 0;return Math.max(0,Math.ceil((d.deadline-now)/1000));}
export function completeDraft(d,reason){for(const p of d.players){for(const a of ANIMALS[p.animal].abilities)if(p.abilities.length<2&&!p.abilities.includes(a.id))p.abilities.push(a.id);p.locked=true;}d.phase='complete';d.reason=reason;}
export function tickDraft(d,now){if(d.phase==='draft'&&now>=d.deadline){completeDraft(d,'timeout');return true;}return false;}
export function lockPlayer(d,now){if(tickDraft(d,now))return'timeout';if(d.phase!=='draft')return false;const p=d.players[d.active];if(p.locked||p.abilities.length!==2)return false;p.locked=true;if(d.players.every(x=>x.locked)){completeDraft(d,'ready');return'complete';}d.active=1-d.active;return'next';}
