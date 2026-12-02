import assert from 'node:assert/strict';
import {rearViewLayout} from '../dist/rear-view.js';
assert.equal(rearViewLayout(1200,800,true,1),null);
for(const [width,height]of [[1200,800],[700,400],[360,640]])for(const solo of [true,false])for(const index of [0,1]){const r=rearViewLayout(width,height,solo,index);if(!r)continue;const start=solo?0:index*width/2,end=solo?width:(index+1)*width/2;assert.ok(r.x>=start);assert.ok(r.x+r.width<=end);assert.ok(r.top>=0&&r.top+r.height<=height);assert.equal(r.y,height-r.top-r.height);}
console.log('PASS: rear view is limited to human prey and fits its viewport in solo/split-screen.');
