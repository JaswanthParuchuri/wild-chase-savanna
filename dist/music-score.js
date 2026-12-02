// Original pentatonic score. Each step is an eighth-note; no sampled songs.
const tune=[0,2,4,7,4,2,0,-1,2,4,9,7,4,2,0,-1,7,9,12,9,7,4,2,-1,4,7,9,4,2,0,2,-1];
export function musicStep(mode,step){if(!['lobby','chase'].includes(mode))return{seconds:.5,notes:[],wind:false,bird:false};const chase=mode==='chase',n=step%32,root=[48,45,53,43][Math.floor(step/32)%4],notes=[];
 if(step%8===0){for(const interval of [0,7,14])notes.push({midi:root+interval,type:'sine',length:chase?1.1:3.2,level:chase?.025:.04,attack:.2});notes.push({midi:root-12,type:'triangle',length:chase?.3:2,level:.07,attack:.025});}
 if((chase||step%2===0)&&tune[n]>=0)notes.push({midi:root+12+tune[n],type:'sine',length:chase?.22:1.1,level:chase?.10:.07,attack:.012});
 if(chase){if(step%4===0)notes.push({midi:35,type:'drum',length:.16,level:.22,attack:.005});if(step%2===1)notes.push({midi:90,type:'tick',length:.045,level:.045,attack:.003});if(step%8===4)notes.push({midi:43,type:'triangle',length:.14,level:.10,attack:.003});}
 return{seconds:60/(chase?118:72)/2,notes,wind:true,bird:!chase&&step%16===12};}
export const frequency=midi=>440*2**((midi-69)/12);
export function audioPreferences(raw){let value;try{value=JSON.parse(raw);}catch{}return{muted:value?.muted===true,volume:typeof value?.volume==='number'&&Number.isFinite(value.volume)?Math.max(0,Math.min(1,value.volume)):.3};}
