// Small scenery and wardrobe variations for the shared terminal renderer.
const palettes=[
 ['#2865a4','#8bc9e9','#ffcb98','#fa9156'],
 ['#115f88','#3fc6c1','#9fead7','#ffdc97'],
 ['#485394','#c899ad','#fadaac','#ffc18c'],
 ['#352465','#a74f81','#ffad76','#ec615f'],
 ['#40638d','#8ec4e0','#e1edf8','#b1cce7'],
 ['#141737','#414680','#a96999','#f19c81']
];
function landscape(c,W,id,time){
 const r=brush(c);
 if(id===1){
  const x=W*.68;
  for(let i=0;i<3;i++){
   r(x+i*15,51,10,54,'#276283');r(x+i*15+2,51,3,53,'#83d4db');
   for(let y=54;y<98;y+=5)r(x+i*15,y,9,1,'#3595ab')
  }
  r(x-10,46,63,4,'#164161');r(x-6,50,56,3,'#438692');r(x-8,45,60,1,paper);
  for(const [p,h] of [[.21,55],[.29,63],[.36,53]]){
   const a=p*W;r(a-2,h,4,39,'#326462');
   for(let j=0;j<12;j++){let b=Math.round(Math.sqrt(144-j*j));r(a-b,h+j-7,b*2,2,j<5?'#5abb91':'#36917a')}
  }
 }
 if(id===2||id===4){
  for(let k=0;k<2;k++)for(let i=0;i<W;i++){
   const d=Math.abs((i+26+60*k)%112-56),h=43+d*.74+22*k+3*Math.sin(i*.19);
   r(i,h,1,105-h,id===4?(k?'#6b89a9':'#759ac1'):(k?'#456375':'#75668c'));
   if(id===4&&d<21)r(i,h,1,Math.max(1,12-d*.5+3*Math.sin(i*.4)),paper);
  }
 }
 if(id===5){
  let x=W*.7;
  r(x,39,4,57,dark);r(x+1,30,1,10,'#a1bbcd');r(x-5,50,14,10,dark);r(x-4,52,12,3,yellow);
  for(let i=0;i<33;i++)r(i*97%W,8+i*19%67,1,1,paper)
 }
 if(id===4||id===5)for(let i=0;i<70;i++)r((i*79+Math.sin(time+i)*3)%W,(i*37+time*13)%109,2,2,'#ffffffba');
}
function gift(c,x,y,size=1){
 c.save();c.translate(x,y);c.scale(size,size);const r=brush(c);
 r(-14,-20,28,22,dark);r(-12,-18,24,18,'#d44846');r(-14,-17,28,4,'#ff7860');
 r(-2,-20,5,20,yellow);r(-7,-24,7,5,yellow);r(1,-24,7,5,yellow);r(-5,-23,3,2,dark);r(3,-23,3,2,dark);
 c.restore()
}
function badge(c,x,y,id){
 const r=brush(c);
 if(id===1){r(x-7,y-8,16,14,'#ffac37');r(x-8,y-10,4,4,yellow);r(x+5,y-10,4,4,yellow);r(x-4,y-5,2,3,dark);r(x+3,y-5,2,3,dark);r(x-2,y,4,2,paper)}
 if(id===2)for(let j=-9;j<10;j++)r(x+j,y-9+Math.abs(j)%4,1,16,j%2?'#6dc6de':'#585bbd');
 if(id===3||id===4)gift(c,x,y+9,.82)
 if(id===5)for(const side of [-1,1]){let h=side>0?'#f46564':'#6cd8f5';r(x+side*8-5,y-8,10,14,h);r(x+side*4-3,y-1,6,5,h);r(x+side*8-5,y+5,10,3,paper)}
}
function cover(canvas,id){
 const c=canvas.getContext('2d'),r=brush(c),W=canvas.width;
 const grad=c.createLinearGradient(0,0,0,103);
 palettes[id].forEach((v,i)=>grad.addColorStop(i/3,v));r(0,0,W,110,grad);
 for(let j=-13;j<=13;j++){let a=Math.sqrt(173-j*j);r(W*.46-a,29+j,a*2,1,paper)}
 for(let i=0;i<7;i++){r((i*83)%W,15+i*8,32,3,'#fff3dd94');r((i*83)%W+8,12+i*8,14,4,'#fff3dd94')}
 landscape(c,W,id,0);
 r(0,81,W,29,'#4b5477');r(0,84,W,3,'#829eba');
 for(let x=0;x<W;x+=23)r(x,92,13,2,paper);
 jet(c,70,56,.72);
 person(c,46,114,1.85,false,false,['#1c998f','#338aa9','#685ca2','#ba4249','#207c85','#256cbe'][id],false,id);
 person(c,W-43,115,1.8,true,true,id===5?'#ff6166':yellow,false,id);
 if(id)badge(c,W/2,88,id);
 else {r(122,85,31,3,yellow);for(let j=0;j<10;j++)r(128+j,88+j,24-j*2,1,j<4?'#ff9952':yellow)}
}
