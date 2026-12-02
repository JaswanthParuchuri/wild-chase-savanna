import assert from 'node:assert/strict';
import {movementInput} from '../dist/chase-input.js';
import {makeRound,respawn,stepRound} from '../dist/chase-rules.js';
const map={f:'KeyW',b:'KeyS',l:'KeyA',r:'KeyD',s:'ShiftLeft'};
assert.equal(movementInput(new Set(['ArrowUp']),map,true).go,1);
assert.equal(movementInput(new Set(['ArrowLeft']),map,true).turn,1);
assert.equal(movementInput(new Set(['ArrowDown']),map,true).go,-.65);
assert.equal(movementInput(new Set(['KeyW','ArrowUp']),map,true).go,1);
assert.equal(movementInput(new Set(['ArrowUp','ArrowDown']),map,true).go,.35);
assert.equal(movementInput(new Set(['ArrowUp']),map,false).go,0);
assert.equal(movementInput(new Set(['ShiftRight']),map,true).sprint,true);
const load=[{role:'Predator',abilities:[]},{role:'Prey',abilities:[]}];
for(const [sprint,expected] of [[false,[11.5,9.2]],[true,[24,19.2]]]){const round=makeRound(load);respawn(round);round.players.forEach((p,i)=>{p.x=-30+i*15;p.z=-20;p.heading=0;});for(let i=0;i<90;i++)stepRound(round,[{go:1,sprint},{go:1,sprint}],1/60);for(let i=0;i<2;i++)assert.ok(Math.abs(Math.hypot(round.players[i].vx,round.players[i].vz)-expected[i])<.01);}
console.log('PASS: solo arrow keys, WASD alternate, no doubled input, multiplayer isolation, doubled normal/sprint speeds.');
