import assert from 'node:assert/strict';
import {ANIMALS,createDraft,chooseAnimal} from '../dist/draft.js';
import {assignedLoadouts,chooseAssignedAnimal} from '../dist/initial-selection.js';
import {roundLoadouts} from '../dist/match-score.js';
for(const first of [true,false]){
 const chosen=assignedLoadouts(first),counts=[{Predator:0,Prey:0},{Predator:0,Prey:0}];
 assert.notEqual(chosen[0].role,chosen[1].role);
 for(let i=0;i<2;i++){
  const other=structuredClone(chosen[1-i]),role=chosen[i].role;
  assert.equal(chooseAssignedAnimal(chosen,i,role==='Predator'?'rabbit':'lion'),false);
  for(const [animal,info] of Object.entries(ANIMALS).filter(([,a])=>a.available&&a.role===role)){
   assert.equal(chooseAssignedAnimal(chosen,i,animal),true);
   assert.deepEqual(chosen[1-i],other);
   assert.equal(chosen[i].abilities.length,2);
   assert.ok(chosen[i].abilities.every(id=>info.abilities.some(a=>a.id===id)));
  }
 }
 for(let n=1;n<=6;n++)roundLoadouts(chosen,n).forEach((p,i)=>counts[i][p.role]++);
 assert.deepEqual(counts,[{Predator:3,Prey:3},{Predator:3,Prey:3}]);
 assert.equal(chooseAssignedAnimal(chosen,2,'lion'),false);
 assert.equal(chooseAssignedAnimal(chosen,0,'gazelle'),false);
}
console.log('PASS: automatic opposite roles, independent animal choices, role restrictions, valid abilities and three rounds per role.');

const draft=createDraft(),other=structuredClone(draft.players[1]);assert.equal(chooseAnimal(draft,'rabbit'),false);assert.equal(chooseAnimal(draft,'fox'),true);assert.deepEqual(draft.players[1],other);
