export const MOBILE_WIDTH = 240;
export const MOBILE_HEIGHT = 440;

export function drawMobileRoom(ctx, { lampOn = true, sleeping = false } = {}) {
  const r = (x,y,w,h,c) => { ctx.fillStyle=c; ctx.fillRect(x,y,w,h); };
  // Layered wall lighting and a warm wooden floor.
  r(0,0,240,440,"#253442");
  for (const [y,h,c] of [[0,35,"#202c3e"],[35,48,"#293b4b"],[83,50,"#304857"],[133,55,"#38545a"],[188,89,"#3a5153"]]) r(0,y,240,h,c);
  r(0,323,240,117,"#553e3d");
  r(0,323,240,5,"#765447");
  r(0,365,240,2,"#604442");
  r(0,408,240,2,"#614441");
  // City-facing picture window.
  r(49,23,142,151,"#352c30");
  r(52,26,136,145,"#916049");
  r(56,30,128,137,"#263e54");
  r(59,33,122,131,"#344d65");
  r(48,170,144,5,"#b47b54");
  r(46,175,148,3,"#694537");
  // Freestanding shelves with colorful books and a little terminal.
  const colors=["#d08b5f","#68b49c","#d36e77","#6c9fc8","#d0ad68","#a58bd0"];
  for (const left of [3,194]) {
    r(left,104,43,111,"#553936"); r(left+3,108,37,103,"#30343a");
    for(let row=0;row<3;row++){
      const base=138+row*34;
      for(let i=0;i<4;i++){
        const x=left+5+i*8, h=17+(i*5+row*3)%9;
        r(x,base-h,6,h,colors[(i+row*2+(left>100?2:0))%colors.length]);
        r(x,base-h,1,h,"#604640");r(x+2,base-h+4,3,1,"#e8c59a");
      }
      r(left+2,base,39,4,"#a46b4e");
    }
    r(left,104,3,111,"#85533e");r(left+40,104,3,111,"#85533e");
  }
  // Desk and legs.
  r(7,267,226,7,"#bd8053");r(7,267,226,2,"#e0a568");
  r(11,274,218,12,"#79503d");r(16,286,6,57,"#644335");r(218,286,6,57,"#644335");
  r(26,286,46,24,"#8a5b42");r(40,294,17,3,"#c59060");
  r(167,286,46,24,"#8a5b42");r(182,294,17,3,"#c59060");
  // Dual monitors.
  for(const x of [56,124]){
    r(x+20,244,15,16,"#49453e");r(x+11,260,34,4,"#5e5043");
    r(x,193,59,51,"#242c34");r(x+2,195,55,46,"#59636a");
    r(x+4,197,51,39,"#182e37");r(x+6,199,47,35,"#28434a");
    r(x+5,239,19,1,"#34434a");r(x+50,238,4,2,"#90d0a3");
  }
  for(let i=0;i<5;i++){
    r(64,203+i*6,10+(i*7)%29,2,["#88c6aa","#d6a86f","#8faed6"][i%3]);
    r(68,206+i*6,7+(i*5)%23,1,"#52867c");
  }
  r(129,204,47,2,"#547a70");
  for(let i=0;i<7;i++)r(131+i*6,232-(i*5)%13,3,3+(i*5)%13,colors[i%colors.length]);
  r(83,263,69,4,"#303a3c");for(let x=86;x<150;x+=5)r(x,263,3,1,"#79928a");
  // Amber desk lamp, duck and plant.
  if(lampOn){r(13,244,32,8,"#9a704c");r(10,251,38,9,"#735844");}
  r(26,241,3,23,"#c59b62");r(19,264,18,3,"#806248");
  r(19,227,17,4,lampOn?"#f4bd69":"#765b45");r(15,231,25,8,lampOn?"#eab46c":"#785c45");
  r(12,239,31,5,lampOn?"#ffdb87":"#866344");
  r(181,261,12,5,"#e5af43");r(181,257,6,5,"#f4cc61");r(178,260,3,2,"#df7841");
  r(184,258,1,1,"#33352c");
  r(207,258,15,9,"#ac654d");r(206,256,17,3,"#d38a63");
  r(213,242,2,15,"#78a47a");r(206,246,8,5,"#66a685");r(215,243,8,5,"#84bf92");
  r(210,238,5,7,"#9ac597");
  // Developer, seen from behind, and chair.
  if(sleeping){
    r(96,252,48,26,"#345c61");r(110,246,29,14,"#312b2a");r(102,262,35,5,"#a57858");
  } else {
    r(107,222,25,23,"#302b2a");r(110,219,19,5,"#45362c");
    r(106,224,27,3,"#69a8a0");r(104,230,4,10,"#d9a25d");r(131,230,4,10,"#d9a25d");
    r(100,246,40,8,"#32616a");r(96,252,47,25,"#3d7076");
    r(100,253,36,18,"#50868a");r(104,248,27,6,"#5d9390");
    r(92,256,8,10,"#37666b");r(141,256,8,10,"#37666b");
    r(87,262,8,4,"#b48361");r(147,262,8,4,"#b48361");
  }
  r(96,274,48,5,"#473b39");r(100,279,40,32,"#735a50");
  r(103,282,34,25,"#8e6d58");r(106,284,28,3,"#b18b69");
  r(101,311,38,5,"#58433b");r(105,316,4,24,"#654b3e");r(131,316,4,24,"#654b3e");
}

export function drawMobileMotion(ctx,time,{hour=12,activity="coding",lampOn=true}={}){
  const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const day=hour>=6&&hour<18, dusk=hour===6||hour===7||hour===17||hour===18;
  // Sky, sun or moon and distant buildings stay inside the window.
  r(59,33,122,131,dusk?"#a46f72":day?"#6599b1":"#283957");
  const sx=day?68+Math.round((hour-6)*8):155, sy=day?58-Math.round(Math.sin((hour-6)/12*Math.PI)*13):52;
  for(let y=-8;y<=8;y++)for(let x=-8;x<=8;x++)if(x*x+y*y<=64)r(sx+x,sy+y,1,1,day?"#f4c57f":"#c3d5d8");
  if(!day)for(let i=0;i<22;i++){
    const x=61+(i*31)%118,y=35+(i*13)%65;
    r(x,y,1,1,Math.sin(time+i)>0?"#e1e3ca":"#8298b2");
  }
  if(day)for(let i=0;i<3;i++){
    const x=62+((i*44+Math.floor(time*2))%100);
    r(x,74+i*9,16,2,"#a7bfca");r(x+4,72+i*9,8,2,"#b9ccd1");
  }
  for(let i=0;i<12;i++){
    const x=59+i*10,h=16+(i*17)%34;
    r(x,164-h,9,h,["#47536a","#526174","#4d5368"][i%3]);
    for(let y=168-h;y<160;y+=6)for(let dx=2;dx<8;dx+=4)
      r(x+dx,y,2,2,day?"#788794":((i+y+Math.floor(time))%3?"#e5ad69":"#78b8bc"));
  }
  r(118,30,4,137,"#916049");r(56,104,128,3,"#79533f");
  if(activity==="gaming"){
    r(63,200,34,34,"#243b37");
    for(let i=0;i<12;i++)r(65+(i%6)*5,228-Math.floor(i/6)*5,4,4,["#db9b63","#85b495","#ad8ec8"][i%3]);
    r(75,202+Math.floor(time*3)%16,10,3,"#e1bd73");
  }else if(activity==="chatting"){
    r(143,237,8,15,"#263b40");r(144,238,6,11,"#8ab9ad");r(145,241+Math.floor(time*3)%5,4,1,"#d1dfbd");
  }else if(activity==="drinking"){
    const y=246-Math.round((1-Math.cos(time*2.8))*4);
    r(143,y,7,11,"#c45a48");r(143,y-1,7,2,"#c5b7a2");r(144,y+4,5,2,"#f0d3a1");
  }else if(activity==="eating"||activity==="breakfast"){
    r(153,264,17,3,"#b9aa91");r(156,260,11,4,"#d49d61");r(156,263,11,1,"#83a36c");
  }else if(activity==="sleep"){
    for(let i=0;i<3;i++){
      const p=(time*.3+i/3)%1,x=146+Math.floor(p*8),y=244-Math.floor(p*17);
      r(x,y,3,1,"#d0ddc2");r(x+1,y+1,1,1,"#d0ddc2");r(x,y+2,3,1,"#d0ddc2");
    }
  }else{
    r(91,231,3,2,Math.floor(time*2)%2?"#bcdbb8":"#28434a");
    r(88,262+Math.floor(time*5)%2,5,2,"#b48361");
  }
  if(!lampOn)r(12,239,31,5,"#785c45");
}
