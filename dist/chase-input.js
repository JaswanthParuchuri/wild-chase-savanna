export function movementInput(keys,map,solo=false){
 const held=(code,alternate)=>keys.has(code)||(solo&&keys.has(alternate));
 return{go:(held(map.f,'ArrowUp')?1:0)-(held(map.b,'ArrowDown')?.65:0),turn:(held(map.l,'ArrowLeft')?1:0)-(held(map.r,'ArrowRight')?1:0),sprint:keys.has(map.s)||(solo&&(keys.has('ShiftRight')||keys.has('Enter')))};
}
