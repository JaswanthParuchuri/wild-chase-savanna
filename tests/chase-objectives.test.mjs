import assert from 'node:assert/strict';
import {makeRound,respawn,stepRound} from '../dist/chase-rules.js';
import {CLEARINGS,EXIT,BUSHES} from '../dist/chase-objectives.js';
const make=()=>{const r=makeRound([{role:'Predator',abilities:[]},{role:'Prey',abilities:[]}]);respawn(r);return r;};
const r=make(),p=r.players[1];Object.assign(p,EXIT);stepRound(r,[],.05);assert.equal(r.ended,false,'exit starts locked');
for(const c of CLEARINGS.slice(0,2)){Object.assign(p,c);for(let i=0;i<31;i++)stepRound(r,[],.05);}assert.equal(r.objective.visited.length,2);Object.assign(p,EXIT);stepRound(r,[],.05);assert.equal(r.winner,1);assert.equal(r.objective.escaped,true);
const a=make(),prey=a.players[1];Object.assign(prey,CLEARINGS[0]);for(let i=0;i<20;i++)stepRound(a,[],.05);prey.x+=10;stepRound(a,[],.05);assert.equal(a.objective.hold,0,'leaving resets hold');assert.equal(a.objective.visited.length,0);
Object.assign(prey,BUSHES[0]);stepRound(a,[],.05);assert.equal(prey.effects.cover,1);a.players[0].x=prey.x;a.players[0].z=prey.z+4;stepRound(a,[],.05);assert.equal(prey.effects.cover,0,'nearby hunter reveals prey');
console.log('PASS: locked exit, two clearing activation, escape win, interrupted activation, bush concealment and close reveal.');
