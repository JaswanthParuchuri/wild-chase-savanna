import * as T from './vendor/three-animals.module.js';
import {Tree} from './vendor/ez-tree/src/tree.js';
import {loadPreset} from './vendor/ez-tree/src/presets/index.js';
export function createWoodlandTrees(world,renderer){
 const loader=new T.TextureLoader(),templates=[],copies=[],colliders=[];
 const tex=(name,color=false)=>{const t=loader.load('./assets/ez-tree/'+name);if(color)t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;};
 const maps={color:tex('bark-color.jpg',true),normal:tex('bark-normal.jpg'),roughness:tex('bark-roughness.jpg')};
 for(const [i,preset] of ['Ash Medium','Oak Medium','Aspen Medium'].entries()){
  const tree=new Tree();tree.options.copy(loadPreset(preset));tree.options.seed=400+i*317;
  tree.options.bark.maps=maps;tree.options.bark.tint=0xd0c4ad;tree.options.leaves.map=tex(['ash.png','oak.png','aspen.png'][i],true);tree.options.leaves.alphaTest=.45;tree.options.leaves.tint=[0xc8d3a7,0xbfcf9b,0xc4d6a8][i];
  tree.generateLODs([{distance:0,detail:{}},{distance:22,detail:{sectionStride:2,segmentFactor:.65,leafStride:2,leafScale:1.3,billboard:'single'}},{distance:45,detail:{sectionStride:3,segmentFactor:.45,leafStride:4,leafScale:1.8,billboard:'single'}}]);
  const box=new T.Box3().setFromObject(tree);templates.push({tree,height:box.max.y-box.min.y});
 }
 let seed=6134;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<66;i++){
  const a=i*2.399963,r=i%2?30+rnd()*8:12+rnd()*4.5;
  const template=templates[i%templates.length],group=template.tree.lod.clone(true),scale=(8+rnd()*6)/template.height;
  group.position.set(-24+Math.cos(a)*r,0,Math.sin(a)*r);group.rotation.y=rnd()*Math.PI*2;group.scale.setScalar(scale);group.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});world.add(group);copies.push(group);colliders.push({x:group.position.x,z:group.position.z,r:.32});
 }
 return{update(t){for(const {tree} of templates){tree.update(t);const s=tree.leavesMesh.material.userData.shader;if(s)s.uniforms.uWindStrength.value.set(1.7,0,1.3);}},count:copies.length,colliders};
}
