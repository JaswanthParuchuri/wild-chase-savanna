import assert from 'node:assert/strict';
import {createBot,botInput} from '../dist/chase-bot.js';
import {makeRound,respawn,stepRound,ARENA} from '../dist/chase-rules.js';
const load=[{animal:'deer',role:'Prey',abilities:['bound','wind']},{animal:'lion',role:'Predator',abilities:['pounce','roar']}];
const r=makeRound(load);respawn(r);const brain=createBot(),rock=[{x:-23,z:1,r:2,h:1}];
for(let i=0;i<5400&&!r.ended;i++){const input=botInput(brain,r,1,[],rock);stepRound(r,[{},input],1/60,[],rock);}console.log('Hunter result',r.catches,r.ended,r.players[1].x,r.players[1].z);assert.ok(r.catches>0,'AI hunter must catch a stationary prey around a rock');
const e=makeRound([...load].reverse());respawn(e);const escape=createBot(),start=e.players[1].z;for(let i=0;i<1200;i++)stepRound(e,[{},botInput(escape,e,1,[],[])],1/60);assert.ok(Math.abs(e.players[1].z-start)>5);assert.ok(Math.hypot(e.players[1].x-ARENA.x,e.players[1].z-ARENA.z)<=ARENA.r+.001);console.log('PASS: hunter pursuit and collision catches; prey escapes and stays inside arena.');
