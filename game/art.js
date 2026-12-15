// Original 320 × 100 pixel departure lounge. No asset downloads.
function draw(phase,agent,night,color){
 const canvas=document.querySelector('canvas'),c=canvas.getContext('2d');
 const ink='#192342',cyan='#7ae6d6',gold='#ffcb65',white='#fff5da',gray='#8ba0b7';
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function label(s,x,y,col,size=6){c.fillStyle=col;c.font='bold '+size+'px monospace';c.fillText(s,x,y)}
 const sky=night?['#192044','#24335c','#445787','#796698','#fe9791']:['#659fc9','#81cde1','#addde2','#ffe6b7','#ffb597'];
 sky.forEach((h,i)=>rect(0,i*13,320,13,h));
 for(let i=0;i<44;i++){
  if(night)rect(i*67%320,i*31%48,1,1,white);
  let h=3+i*13%12;rect(8*i,66-h,7,h,'#687bac');rect(8*i,67-h,4,1,gold)
 }
 for(let i=-10;i<=10;i++){let w=Math.floor(Math.sqrt(105-i*i));rect(220-w,32+i,w*2,1,white)}
 for(let [x,y] of [[18,25],[89,37],[172,20],[232,36],[282,28]]){
  let h=night?'#59618b':'#fff3d9';rect(x,y,34,2,h);rect(x+7,y-3,18,4,h);rect(x+10,y-5,8,3,h);rect(x-5,y+4,19,1,h)
 }
 rect(0,65,320,16,'#8094ad');rect(0,68,320,2,'#c9dce1');
 for(let i=0;i<16;i++)rect(20*i,74,13,1,white)
 // Control tower and apron.
 rect(256,36,6,30,'#53668e');rect(256,40,2,26,gray);rect(252,32,14,8,ink);rect(250,30,18,3,ink);rect(252,33,13,3,cyan);rect(258,20,1,10,ink);rect(258,19,1,1,'#ff515c');
 const x=phase===7?93:109,y=phase===7?37:55;
 for(let j=0;j<15;j++){rect(x+Math.floor(j*.65),y-14+j,6+Math.floor(j*.48),1,'#e35b47');if(j>5&&j<9)rect(x+Math.floor(j*.65),y-14+j,7,1,gold)}
 rect(x+6,y,87,8,white);rect(x+13,y-2,74,2,white);rect(x+93,y+2,4,6,white);rect(x+97,y+4,3,3,white);
 rect(x+10,y+6,86,2,'#aab9cf');rect(x+85,y,7,2,ink);
 for(let i=0;i<16;i++)rect(x+18+4*i,y+1,2,2,'#40507a');
 for(let i=0;i<11;i++)rect(x+49-2*i,y+4+i,18-i,1,'#c6d4e2');
 rect(x+54,y+7,11,5,'#df6254');rect(x+64,y+7,3,5,ink);
 if(phase!==7)for(let p of [27,83])rect(x+p,y+8,5,4,ink)
 rect(0,80,320,20,'#52618a');rect(0,82,320,2,'#c0c4ce');
 for(let i=0;i<12;i++)rect(31*i,94,22,1,'#7583a2');
 for(let i=0;i<6;i++){let p=i*64;rect(p,0,3,80,ink);rect(p+3,0,1,80,'#55688e')}
 rect(0,0,320,5,ink);rect(0,77,320,3,ink);
 for(let p of [16,270]){rect(p,0,1,14,ink);rect(p+30,0,1,14,ink)}
 rect(7,11,84,17,ink);rect(8,26,82,1,gold);label(['BKK  /  DEPARTURES','01  BAG DROP','02  CHECK-IN','03  SECURITY','04  PASSPORTS','05  GATE CHANGE','06  BOARDING','BKK  >  SIN'][phase],12,22,gold,7);
 rect(256,11,57,17,ink);label(phase===5?'SAT-1 >':night?'NIGHT':'INTL >',263,22,white,7);
 // Two distinct sprites, with a jacket or neck scarf in the selected colour.
 function person(u,a,flip){
 c.save();c.translate(u,33);if(flip)c.scale(-1,1);c.scale(2,2);
 const skin=a?'#edaa78':'#ffca91',hair=a?'#24223d':'#583041',jacket=a?'#334572':color;
 rect(1,30,17,2,'#364267');rect(4,21,11,9,ink);rect(3,29,6,2,white);rect(11,29,5,2,white);
 rect(2,13,14,11,ink);rect(3,14,12,8,jacket);rect(7,14,4,5,white);rect(8,15,2,6,a?color:'#f58456');
 rect(1,15,3,7,jacket);rect(14,15,3,6,jacket);rect(1,21,3,3,skin);rect(14,21,3,3,skin);
 rect(2,3,14,10,ink);rect(4,1,10,3,hair);rect(3,3,12,9,hair);rect(5,5,11,8,skin);rect(7,13,7,1,skin);
 rect(4,3,8,4,hair);rect(5,6,4,3,hair);rect(3,9,3,2,skin);rect(10,8,1,2,ink);rect(14,8,1,2,ink);rect(8,10,2,1,'#ef876a');rect(12,11,2,1,ink);
 if(a){rect(0,1,5,5,hair);rect(3,1,13,3,jacket);rect(6,3,11,1,gold);rect(11,17,3,1,gold)}
 else {rect(2,3,2,3,color);rect(0,6,3,8,hair);rect(4,14,2,8,'#aa484d');rect(-1,14,3,7,'#e36350')}
 c.restore()
 }
 person(52,false,false);
 if(phase<3||phase===6){person(267,true,true);rect(209,75,72,22,ink);rect(211,78,68,16,'#405483');rect(208,74,74,3,white);label('A E R O',229,89,cyan,8);rect(215,61,17,11,ink);rect(222,71,2,4,ink)}
 else if(phase!==7){rect(226,50,3,44,ink);rect(210,44,36,20,ink);label(phase===5?'S >':phase===4?'INTL':'ID',218,58,gold,10)}
 if(phase<3){rect(42,70,8,20,ink);rect(44,72,4,7,gray);rect(36,77,19,18,ink);rect(37,78,17,15,'#f68051');for(let j=40;j<=51;j+=5)rect(j,80,2,11,'#bf4850');rect(38,94,3,3,ink);rect(50,94,3,3,ink)}
 if(agent&&phase<3)rect(244,32,8,2,gold);else rect(66,32,8,2,gold)
}
