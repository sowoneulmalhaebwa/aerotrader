// Small pixel tiles are shared by the terminal scene, the role buttons and the album.
const dark='#19233c',paper='#fff4d2',mint='#7be4d8',yellow='#ffbf45';
function brush(c){
  return (x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
}
function pixelText(c,text,x,y,size,colour){
  c.fillStyle=colour;c.font='bold '+size+'px monospace';c.fillText(text,x,y);
}
function tint(hex,k){
  const n=parseInt(hex.slice(1),16);
  return 'rgb('+[n>>16,(n>>8)&255,n&255].map(v=>Math.min(255,Math.round(v*k))).join(',')+')';
}
function person(c,u,feet,s,nok,flip,accent,blink=false,id=0){
  c.save();c.translate(u,feet);c.scale(flip?-s:s,s);c.translate(-14,-48);
  const r=brush(c),skin=nok?'#ec9e63':'#ffbc83',light=nok?'#ffbf86':'#ffd2a1',hair=nok?'#24203b':'#542f3d',hair2=nok?'#42324e':'#854548';
  const stripe=nok?accent:'#fb7545',coat=nok?'#304773':accent;
  // Boots, trousers, shoulder bag and jacket.
  r(7,35,15,11,dark);r(9,37,5,7,'#404866');r(17,37,4,7,'#353955');
  for(const x of [7,16]){r(x,44,8,4,dark);r(x+1,44,5,2,nok?'#424363':paper);r(x+1,46,7,1,'#bcadb1')}
  if(!nok){r(0,23,10,13,dark);r(1,24,8,10,'#ae433b');r(1,25,5,4,'#f97847');r(2,29,3,2,'#ffb852')}
  r(7,21,15,18,dark);r(4,24,21,11,dark);r(8,23,13,14,coat);r(9,24,3,12,tint(coat,1.32));
  r(8,35,13,2,tint(coat,.74));r(5,25,4,7,coat);r(21,25,3,7,coat);
  r(6,26,1,5,tint(coat,1.34));r(5,33,4,4,dark);r(6,33,3,3,skin);r(22,33,3,3,skin);
  r(13,23,6,5,paper);r(15,27,3,5,paper);r(16,26,1,10,dark);
  if(nok){r(12,23,8,2,stripe);r(15,25,2,4,stripe);r(18,29,4,2,yellow);r(19,29,2,1,paper)}
  else{r(7,23,3,6,dark);r(8,23,1,7,'#ffa962');r(10,28,2,6,'#973c35');r(12,33,2,4,'#973c35');r(19,30,2,2,paper)}
  // Hair silhouette.
  if(nok){r(0,6,8,9,dark);r(1,5,6,8,hair);r(1,7,2,3,hair2)}
  else if(id!==3&&id!==4){r(2,9,8,16,dark);r(0,13,6,10,dark);r(2,12,5,10,hair);r(3,14,2,7,hair2);r(1,10,5,3,accent)}
  r(4,6,21,14,dark);r(6,4,17,18,dark);r(9,2,11,21,dark);r(11,20,11,4,dark);
  r(5,7,18,12,hair);r(7,5,15,7,hair);r(9,3,10,3,hair);
  r(6,8,3,8,hair2);r(9,5,8,2,hair2);r(12,4,5,1,'#b56955');
  r(10,11,14,9,skin);r(12,13,12,7,light);r(12,20,10,2,skin);
  r(8,15,4,4,skin);r(9,16,2,2,'#d67959');r(10,10,6,4,hair);
  r(12,11,2,4,hair);r(16,9,4,3,hair);r(20,8,3,3,hair);
  for(const x of [15,21]){r(x,15,2,blink?1:3,dark);if(!blink)r(x,15,1,1,'#fff9e7')}
  r(12,18,3,1,'#f18a70');r(22,18,2,1,'#f18a70');r(18,19,2,1,'#9d554b');
  if(nok){r(5,2,18,6,dark);r(8,0,12,3,dark);r(6,3,16,4,'#374c78');r(8,1,11,2,'#486592');r(7,6,15,1,yellow);r(10,7,16,2,dark);r(16,3,3,2,yellow);r(15,3,5,1,paper);r(9,18,1,2,yellow)}
  else{r(5,10,5,2,accent);r(6,10,2,1,paper)}
  if(!nok&&[3,4].includes(id)){
    r(3,6,5,9,'#bb773f');
    r(3,3,21,5,'#b73c48');r(5,0,15,4,'#d85750');r(2,6,23,3,paper);r(1,1,5,4,paper);
    r(7,22,14,3,'#a22e43');r(10,24,3,10,'#e15946');r(13,20,9,2,'#b96239')
  }
  if(id===2){r(13,14,6,5,dark);r(14,15,4,3,'#90def1');r(19,14,6,5,dark);r(20,15,4,3,'#90def1');r(16,16,1,2,dark);r(22,16,1,2,dark)}
  if(id===5){r(7,22,15,3,nok?'#f65d65':'#73d7ee');r(9,25,4,8,nok?'#dd4957':'#469ce0');if(!nok){r(3,5,7,25,'#252037');r(6,4,15,5,'#252037');r(8,8,5,6,'#352946')}}
  c.restore();
}
function jet(c,x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);
  const r=brush(c);
  for(let i=0;i<27;i++){const cut=Math.floor(i*.54);r(cut,-25+i,11+cut,1,'#d45345');if(i<5)r(cut,-25+i,11+cut,1,'#ff9d58');if(i>9&&i<14)r(cut,-25+i,10+cut,1,paper)}
  for(let j=0;j<12;j++)r(69+j,-14+j,7+j,1,'#9798aa');
  r(7,0,159,9,paper);r(23,-3,137,15,paper);r(39,10,128,4,'#cbd0cf');
  r(159,-1,7,12,paper);r(165,2,8,10,paper);r(173,5,4,6,paper);r(177,7,2,3,paper);
  r(21,7,150,2,'#ed6550');r(31,9,142,2,'#f5a050');r(13,5,11,2,'#ea5c49');
  r(155,-1,9,3,'#354364');r(164,1,4,2,'#354364');
  for(let i=0;i<21;i++)r(30+i*5,2,3,3,'#48526b');
  r(139,0,5,8,'#b1a2a0');r(140,1,3,6,paper);r(20,0,4,5,'#c49e8f');
  for(let j=0;j<16;j++)r(72-j*2,7+j,26-j,1,j<5?'#e3e2d7':'#abb7c1');
  r(91,12,22,11,'#a54949');r(92,11,20,9,'#e85c42');r(93,12,18,3,'#ff8b51');r(110,12,4,9,'#53516a');r(111,14,3,5,'#282e48');
  r(48,14,3,9,dark);r(153,13,2,10,dark);r(45,20,10,5,dark);r(151,20,6,5,dark);r(46,21,3,2,'#66627c');r(152,21,2,2,'#66627c');
  c.restore();
}
function portrait(canvas,index,colour,id=0){
  const c=canvas.getContext('2d'),r=brush(c);
  r(0,0,38,38,index?'#ffc572':'#93d8cb');
  r(0,28,38,10,index?'#f0a657':'#5bb9ae');
  r(0,31,38,1,paper);r(4,6,5,1,paper);r(6,4,1,5,paper);
  person(c,index?19:18,index?55:58,1,!!index,!!index,colour,false,id);
}
function drawCard(canvas,index,id=0){
  const c=canvas.getContext('2d'),r=brush(c);
  const hues=['#54bbaa','#7393db','#eb8662','#9e86c9','#4784ac','#e9aa4f'];
  r(0,0,104,52,hues[index%6]);
  for(let j=0;j<4;j++){r(j*31-12,12+j%2*12,23,2,'#ffffff80');r(j*31-6,9+j%2*12,10,3,'#ffffff80')}
  r(0,42,104,10,'#213d5d55');r(0,46,104,1,'#fff4d278');
  if(id&&index>=9){
    r(0,40,104,12,'#24345b');r(10,8,2,6,paper);r(8,10,6,2,paper);r(86,24,2,6,paper);r(84,26,6,2,paper);
    if(index===9)badge(c,52,26,id);
    else if(index===10)person(c,52,77,1.5,id!==5,false,'#358ea0',false,id);
    else if(id===5)person(c,52,77,1.5,true,true,'#e56c68',false,id);
    else jet(c,6,27,.5);
    pixelText(c,index===9?'I':index===10?'II':'III',6,13,10,paper);return
  }
  if(index>=6 && index!==11){
    person(c,50,79,1.5,index===7||index===10,index===7||index===10,index===8?'#e3932a':index===9?'#c34c74':'#219d95',false,id);
    if(index===8){r(36,3,25,5,dark);r(41,1,14,5,'#d5603a');r(50,25,12,6,dark);r(54,26,4,4,mint)}
  } else if(id&&(index===0||index===4)){
    r(20,10,64,33,dark);r(22,12,60,29,paper);
    if(index===0)pixelText(c,episodes[id].to,36,32,16,dark);
    else badge(c,52,26,id)
  } else if(index===0||index===11){
    r(45,9,14,10,dark);r(47,11,10,7,paper);r(36,17,32,25,dark);r(38,19,28,21,'#f97e42');r(40,20,24,2,'#ffb454');
    for(let i of [42,51,60])r(i,23,2,15,'#b94830');
    r(40,42,4,3,dark);r(60,42,4,3,dark);
  } else if(index===2||index===3){
    r(38,7,28,38,dark);r(40,9,24,33,'#21556b');r(41,9,1,33,'#4e8690');
    r(46,16,12,11,yellow);r(48,17,8,9,'#21556b');r(51,16,2,11,yellow);r(46,21,12,1,yellow);r(45,32,14,2,yellow)
  } else if(index===4){
    r(22,10,60,31,dark);r(25,13,54,25,'#f6ba48');pixelText(c,'SAT-1',31,30,13,dark)
  } else {jet(c,6,26,.51)}
}
function draw(phase,agent,night,color,time=0,look={}){
  const id=look.id||0;
  const canvas=document.getElementById('scene'),c=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
  const r=brush(c),compact=W<430,mid=W/2;
  const hash=i=>{const n=Math.sin(i*92.27+0.41)*8762;return n-Math.floor(n)};
  const gradient=c.createLinearGradient(0,0,0,115);
  const stops=id?palettes[id]:night?['#172248','#453d76','#794778','#f68474']:['#3075aa','#89c4db','#f9c19e','#ff995d'];
  stops.forEach((v,i)=>gradient.addColorStop([0,.39,.77,1][i],v));r(0,0,W,H,gradient);
  const sun=mid+W*.102;
  for(let j=-17;j<=17;j++){
    const half=Math.round(Math.sqrt(17*17-j*j));r(sun-half,58+j,half*2+1,1,night?'#faf6de':'#fff3bb')
  }
  if(night)for(let i=0;i<55;i++)r(hash(i)*W,hash(i+98)*70,1,1,paper);
  for(let i=0;i<12;i++){
    const x=(hash(i+78)*(W+150)+time*(1+i%3)*.78)%(W+150)-75,y=19+hash(i+63)*56;
    for(const [dx,dy,w,h] of [[0,0,59,3],[8,-5,34,6],[15,-8,23,4],[18,-11,11,4],[36,-3,15,5],[52,-2,10,4],[60,1,14,2],[-13,6,33,1]]){
      r(x+dx,y+dy,w,h,night?'#847499':'#ffe3c5');r(x+dx,y+dy,w,1,night?'#a58eab':'#fff6d3');
    }
    r(x+10,y+3,41,2,night?'#705d8b':'#f7ad8d');
  }
  for(let k=0;k<2;k++)for(let i=0;i<W/8;i++){
    const y=78+Math.floor(hash(i+32*k)*16)+k*7;
    r(i*8,y,9,105-y,k?'#727695':'#b38c94');r(i*8,y,2,105-y,k?'#696589':'#a08294');
    if(i%3===1)r(i*8+3,y-3,3,3,'#7b718c');
    for(let j=y+2;j<100;j+=4)r(i*8+3,j,4,1,i%3?'#ffcc86':'#a1acb4');
  }
  if(id)landscape(c,W,id,time);
  if(id===5&&night){
    const dawn=c.createLinearGradient(0,0,0,110);
    palettes[0].forEach((v,i)=>dawn.addColorStop(i/3,v));r(0,0,mid,102,dawn);
    for(let j=0;j<18;j++){const h=9+Math.abs(Math.sin(j*4))*28;r(j*mid/18,102-h,mid/18+1,h,'#886781')}
  }
  const tower=compact?W-28:W-75;
  r(tower-5,55,11,50,'#565a77');r(tower-4,55,4,50,'#a3a0a8');
  r(tower-10,53,21,11,dark);r(tower-13,51,27,4,dark);r(tower-11,55,23,6,'#476378');
  for(let i=0;i<4;i++)r(tower-10+i*6,55,4,5,'#ffbf85');
  r(tower-6,46,13,5,'#4a4966');r(tower,34,1,13,dark);r(tower-1,33,3,2,Math.floor(time*2)%2?'#ff5944':'#ffd38b');
  r(0,102,W,24,'#778598');r(0,102,W,2,'#fdd591');r(0,111,W,3,'#435571');r(0,119,W,2,'#d7b69b');
  for(let i=0;i<W;i+=25){r(i,112,11,1,paper);r(i,105,2,1,yellow)}
  jet(c,mid-(compact?68:93),night?50:compact?85:80,compact ? .76 : 1);
  // Glass panes, illuminated mullions, window seats and floor reflections.
  r(0,123,W,12,dark);r(0,125,W,3,'#425570');
  for(let j=0;j<=6;j++){
    const x=Math.round(W*j/6)-3;
    r(x,0,6,126,dark);r(x+1,0,1,120,'#547084');r(x+5,0,1,120,'#59839a')
  }
  r(0,0,W,6,dark);r(0,6,W,2,'#4b6b89');
  r(0,134,W,44,night?'#3b486a':'#69829b');
  for(let j=0;j<6;j++){
    r(j*W/6+4,134,W/6-8,44,night?'#556080':'#94a5b4');
    r(j*W/6+5,134,W/6-11,3,'#c4cccd');
    for(let y=0;y<20;y++)r(j*W/6+hash(y)*W/9+4,137+y*2,12,1,'#ffe3ad4a');
  }
  for(let y of [143,157,175]){r(0,y,W,1,'#536d89');r(0,y+1,W,1,'#d2d9cf')}
  for(let k=0;k<7;k++)for(let j=0;j<44;j++)r(k*W/6+(k-3)*j*.54,134+j,1,1,'#657b90');
  if(!compact)for(let base of [16,W-80])for(let i=0;i<3;i++){
    let x=base+i*20;r(x,113,18,17,dark);r(x+1,114,16,14,'#32526c');r(x+1,115,1,12,'#4c758a');r(x,129,19,4,dark);r(x+2,133,2,9,dark);r(x+16,133,2,9,dark)
  }
  const sign=compact?8:26;
  for(let dx of [10,104])r(sign+dx,5,2,10,dark);
  r(sign,14,117,23,dark);r(sign+1,35,115,2,yellow);r(sign+6,19,13,12,yellow);
  r(sign+11,21,2,9,dark);r(sign+9,23,6,2,dark);r(sign+7,25,10,1,dark);
  pixelText(c,look.sign||['DEPARTURES','BAG DROP','CHECK-IN','SECURITY','PASSPORTS','GATE CHANGE','BOARDING','BKK > SIN'][phase],sign+25,29,10,paper);
  pixelText(c,'>',sign+103,29,11,yellow);
  const right=W-(compact?75:104);
  r(right+6,3,2,12,dark);r(right+56,3,2,12,dark);r(right,14,66,23,dark);r(right+1,35,64,2,'#7cddce');
  pixelText(c,look.place||(phase===5?'SAT-1':night?'NIGHT':'INTL'),right+8,29,10,mint);pixelText(c,'>',right+52,29,10,mint);
  const passenger=Math.round(W*(compact ? .223 : .258)),employee=W-passenger,base=165;
  const blink=time%4.6>4.45;
  r(passenger-42,base-2,73,4,'#1f334e73');
  person(c,passenger,base,2,false,false,color,blink,id);
  const luggage=passenger-43;
  r(luggage+8,124,10,17,dark);r(luggage+10,127,6,11,'#95a8ae');r(luggage,136,26,28,dark);r(luggage+2,138,22,23,'#ec6643');
  r(luggage+3,138,20,2,'#ffaf63');r(luggage+18,141,5,19,'#b04d44');
  for(let j=0;j<3;j++)r(luggage+4+j*5,143,2,15,'#b74532');
  r(luggage+17,140,5,8,paper);r(luggage+18,141,3,3,'#2d988e');r(luggage+3,163,5,3,dark);r(luggage+18,163,5,3,dark);
  if(phase<3||phase===6||id===5||(id&&agent)){
    person(c,employee,base-2,2,true,true,color,time%5.3>5.16,id);
    const x=employee-(compact?54:66),w=compact?107:132;
    r(x,129,w,36,dark);r(x+3,133,w-6,29,'#2e4965');r(x+5,136,w-10,2,'#4b657d');
    r(x+4,158,w-8,2,'#476680');r(x-2,128,w+4,6,dark);r(x-2,128,w+4,3,paper);
    pixelText(c,id===5?'L O U N G E':'A E R O',employee-25,153,12,mint);
    r(x+14,111,24,14,dark);r(x+16,113,20,9,'#48647b');r(x+24,124,4,5,dark);r(x+20,126,12,2,dark);
    r(x+w-20,122,12,6,dark);r(x+w-19,123,10,3,yellow);
  }else if(!night){
    r(employee,96,4,65,dark);r(employee-27,88,58,31,dark);r(employee-25,90,54,27,yellow);
    pixelText(c,look.place||(phase===5?'SAT-1':phase===4?'INTL':'ID'),employee-19,109,12,dark);
  }
  if(id===5&&night){r(mid-2,0,4,178,dark);r(mid,0,1,178,mint)}
  if((id===1&&phase>=4&&phase<6)||(id===2&&phase>=5)||(id===4&&phase>=2&&phase<=3)){
    const left=Math.round(mid-W*.135),w=Math.round(W*.27);
    r(left,141,w,17,dark);r(left+1,142,w-2,5,'#8697b1');r(left+1,149,w-2,5,'#41516b');
    for(let x=0;x<w-2;x+=7)r(left+1+(x+time*12)%(w-2),142,1,6,dark);
    for(let i=0;i<2;i++){
      const x=left+6+(i*.5+time*.072)%1*(w-33);
      r(x+5,123,12,6,dark);r(x+7,125,8,3,paper);r(x,127,22,16,dark);r(x+1,129,20,12,id===4?'#434765':'#3666ae');r(x+5,129,3,12,yellow);r(x+16,130,3,4,paper)
    }
  }else if(id)badge(c,mid,146,id);
  if(phase>0&&!night){
    const x=agent&&(id||phase<3)?employee:passenger,y=54+Math.round(Math.sin(time*3)*2);
    for(let i=0;i<6;i++)r(x-6+i,y+i,13-2*i,1,yellow)
  }
}
