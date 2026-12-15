const el=id=>document.getElementById(id),book=el('book');
let deck=[],agent,stage,flight,gate,scenes,traded,miss,flipped,ink=0;
const colors=['#269f99','#bf536f','#8c71cd'],names=['Jade','Rose','Iris'];
try{const saved=JSON.parse(localStorage.getItem('pw-album1'));if(Array.isArray(saved)&&saved.length===cards.length&&saved.every(Number.isSafeInteger))deck=saved}catch{}
if(!deck.length)deck=cards.map(()=>0)
function save(){
 try{localStorage.setItem('pw-album1',JSON.stringify(deck))}catch{}
 el('album').textContent='Cards  '+deck.filter(Boolean).length+' / '+cards.length
}
function card(i){return '<article class="card"><small>NORMAL / 0'+(i+1)+' × '+deck[i]+'</small><b>'+cards[i][0]+'</b>'+cards[i][1]+'</article>'}
el('album').onclick=()=>{
 el('collection').innerHTML='<p class="muted">Normal cards stay in this browser when storage is available. Start from both sides of the counter and trade a spare to find all nine.</p><div class="deck">'+cards.map((v,i)=>deck[i]?card(i):'<div class="card locked">0'+(i+1)+' · Undiscovered</div>').join('')+'</div><details><summary>Rare cards · KUB Wallet preview</summary><p class="muted">Design previews only. Planned as specific KUB Wallet purchases. No buying or minting in this sketch. All route clues are free.</p><div class="deck">'+rarities.map(([type,title,copy])=>'<div class="card rare"><small>'+type+'</small><b>'+title+'</b>'+copy+'</div>').join('')+'</div></details>';
 book.showModal()
};
function page(scene,title,body,actions,pair=false){
 save();draw(scene,agent,scene===7,colors[ink]);
 el('route').textContent=scene?'AT '+flight+'   BKK → SIN    /    '+(scene===7?'BOARDED':scene+' OF 6'):'BKK  /  STORY 01';
 el('score').textContent=scene?'Detours  '+miss:'SINGLE PLAYER';
 el('page').innerHTML='<div class="tag">'+title+'</div>'+body+'<div class="options '+(pair?'duo':'')+'"></div>';
 for(const [i,[text,f,style]] of actions.entries()){
  const b=document.createElement('button');b.className=style||'';
  if(!style)b.innerHTML='<span class="key">'+(i+1)+'</span>';
  b.append(text);b.onclick=f;el('page').lastElementChild.append(b)
 }
}
function start(){
 agent=false;stage=0;miss=0;flipped=false;traded=false;
 page(0,'Suvarnabhumi · Bangkok','<h1>Paper Wings</h1><p>Dao is afraid to fly. Her big sister Mali promises to take a tiny paper plane to Singapore first. Can you get them both aboard?</p><div class="micro">Choose who starts the story. Play as Mali after bag drop.</div>',[
 ['Mali · Passenger',()=>begin(false)],['Nok · Check-in agent',()=>begin(true)],
 ['Outfit colour · '+names[ink]+' ↻',()=>{ink=(ink+1)%3;start()},'ghost'],['View card album →',()=>el('album').click(),'ghost']],true)
}
el('restart').onclick=start;
function begin(a){
 agent=a;flight=a?261:216;gate=a?'S121':'S108';scenes=script(a,flight,a?216:261,gate);ask()
}
function ask(){
 const s=scenes[stage];let extra='',buttons=s.options.map((v,i)=>[v,()=>answer(i)]);
 if(s.board){
  extra='<div class="board">'+s.board.map(([f,city,g])=>'<div class="'+(flipped&&f==='AT '+flight?'glow':'')+'"><span>'+f+'</span><span>'+city+'</span><span>'+g+'</span></div>').join('')+'</div>';
  if(!flipped)buttons.unshift(['Flip '+(traded?'Kit’s card':'Flight match')+' for a clue',()=>{flipped=true;ask()},'ghost']);
  else extra+='<p class="tag">'+(traded?'Kit points to the S101–S128 train sign.':'Nok circled AT '+flight+'. Follow the matching row, even if D4 is familiar.')+'</p>';
 }
 page(stage+1,s.voice+'   /   '+(stage<2&&agent?'Playing Nok':'Playing Mali'),'<h2>'+s.title+'</h2><p>'+s.line+'</p><div class="clue">'+s.clue+'</div>'+extra,buttons)
}
function answer(i){
 const s=scenes[stage];
 if(i!==s.ok){miss++;page(stage+1,'Detour · '+s.title,'<h2>Take another look</h2><p>'+s.miss+'</p>',[['Try again',ask,'primary']]);return}
 deck[stage]++;if(stage===1)deck[6+Number(agent)]+=2;
 const extra=stage===1?'<p class="muted">+2 '+cards[6+Number(agent)][0]+' cards. Keep one and decide what to do with the spare.</p>':'';
 page(stage+1,'Normal card found · 0'+(stage+1),'<h2 class="stamp">'+cards[stage][0]+'</h2><p>'+s.win+'</p>'+extra+'<div class="clue">'+cards[stage][1]+'</div>',[[stage===5?'Send the photo →':stage===1&&agent?'Take over as Mali →':'Continue →',()=>{stage++;if(stage===4)trade();else if(stage===6)end();else ask()},'primary']])
}
function trade(){
 const role=6+Number(agent);
 page(5,'Kit · Plane spotter','<h2>One to keep, one to trade</h2><p>“You collect these too? I’ll trade you my plane spotter card for a copy of '+cards[role][0]+'. I sketched the train route on the back.”</p><p class="muted">Dao loves collecting cards. You could also save the extra one for her.</p>',[
 ['Trade 1 spare for Kit’s card',()=>{deck[role]--;deck[8]++;traded=true;ask()}],['Keep both copies for now',ask]])
}
function end(){
 page(7,'Mali · Message delivered','<h1>'+(traded?'A map for two':'A seat for Dao')+'</h1><p>'+(traded?'I send Kit’s little train map with the photo. Dao texts back, “I thought planes were the scary part. Can we ride the train together next time?”':'I tuck the spare card into the fold and send Dao the photo. “The spare is yours.” Three dots appear. “Can I have the window seat next time?”')+'</p><div class="clue">'+(miss?'Made it with '+miss+' detour'+(miss===1?'':'s'):'Perfect run')+' · 6 procedure cards · '+(traded?'1 trade':'Spare saved')+'</div>',[['Open album',()=>el('album').click(),'primary'],['Replay the other side',()=>{let next=!agent;start();begin(next)}]],true)
}
start()
