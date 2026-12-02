import assert from 'node:assert/strict';
import {ANIMALS} from '../dist/draft.js';
import {roundLoadouts,matchScore,MATCH_ROUNDS} from '../dist/match-score.js';
import {chooseNextAnimal} from '../dist/round-selection.js';
const chosen=[{animal:'lion',role:'Predator',abilities:['pounce','tree']},{animal:'deer',role:'Prey',abilities:['bound','tree']}],counts=[{Predator:0,Prey:0},{Predator:0,Prey:0}];
for(let n=1;n<=MATCH_ROUNDS;n++){if(n>1){for(let i=0;i<2;i++){const assigned=roundLoadouts(chosen,n)[i].role,options=Object.entries(ANIMALS).filter(([,a])=>a.role===assigned);assert.equal(chooseNextAnimal(chosen,n,i,assigned==='Predator'?'rabbit':'bear'),false);assert.equal(chooseNextAnimal(chosen,n,i,options[n%options.length][0]),true);}}roundLoadouts(chosen,n).forEach((p,i)=>{counts[i][p.role]++;assert.equal(p.role,ANIMALS[p.animal].role);assert.equal(p.abilities.length,2);assert.ok(p.abilities.every(id=>ANIMALS[p.animal].abilities.some(a=>a.id===id)));});}
assert.deepEqual(counts,[{Predator:3,Prey:3},{Predator:3,Prey:3}]);assert.equal(chooseNextAnimal(chosen,7,0,'lion'),false);assert.equal(chooseNextAnimal(chosen,2,0,'gazelle'),false);
for(let mask=0;mask<64;mask++){const winners=Array.from({length:6},(_,i)=>(mask>>i)&1),score=matchScore(winners.map(winner=>({winner})));assert.equal(score.complete,true);assert.equal(score.wins[0]+score.wins[1],6);assert.equal(score.winner,score.wins[0]===score.wins[1]?null:score.wins[0]>score.wins[1]?0:1);}
console.log('PASS: three hunts and three escapes per player with changing animals, role-locked selection, valid abilities, six-round boundary and all 64 score outcomes.');
