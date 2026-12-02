export function rearViewLayout(width,height,solo,preyIndex){
 if(solo&&preyIndex!==0)return null;
 const viewWidth=solo?width:width/2;
 const w=Math.min(240,Math.max(92,viewWidth*.34));
 const h=Math.round(w*.58),top=solo&&width<650&&height>500?155:Math.min(112,Math.max(75,height*.15));
 return{x:(solo?0:preyIndex*viewWidth)+viewWidth-w-14,y:Math.max(8,height-top-h),top,width:w,height:h};
}
