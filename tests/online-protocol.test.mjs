import assert from 'node:assert/strict';
import {validSnapshot,cleanInput} from '../dist/online-protocol.js';
import {makeRound,respawn} from '../dist/chase-rules.js';
const r=makeRound([{role:'Predator',abilities:[]},{role:'Prey',abilities:[]}]);respawn(r);
assert.equal(validSnapshot({type:'snapshot',results:[],state:'playing',roundNumber:1,round:r}),true);
assert.equal(validSnapshot({type:'snapshot',results:[],state:'playing',roundNumber:1,round:{...r,players:[{...r.players[0],x:NaN},r.players[1]]}}),false);
assert.equal(validSnapshot({type:'snapshot',results:[],state:'playing',roundNumber:1,round:{...r,time:500}}),false);
assert.deepEqual(cleanInput({go:999,turn:-90,sprint:true,x:300}),{go:1,turn:-1,sprint:true});assert.deepEqual(cleanInput(null),{go:0,turn:0,sprint:false});
console.log('PASS: bounded input packets and finite synchronized state validation.');

assert.equal(validSnapshot({type:'snapshot',results:[{winner:0},{winner:1}],state:'ready',roundNumber:3,round:r}),true);
assert.equal(validSnapshot({type:'snapshot',results:[],state:'ready',roundNumber:7,round:r}),false);

assert.equal(validSnapshot({type:'snapshot',results:[0,1,0,1,0,1].map(winner=>({winner})),state:'finished',roundNumber:6,round:r}),true);
