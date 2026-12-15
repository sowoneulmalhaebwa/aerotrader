const el=id=>document.getElementById(id), book=el('book'), panel=el('page');
let deck=[],agent,stage,flight,gate,scenes,traded,miss,flipped,ink=0,phase=0;
const colors=['#269f99','#bf536f','#8c71cd'], names=['Jade','Rose','Iris'];
const icon=id=>'<svg class="line '+id+'" aria-hidden="true"><use href="#'+id+'"/></svg>';
const number=n=>String(n).padStart(2,'0');
try{
  const saved=JSON.parse(localStorage.getItem('pw-album1'));
  if(Array.isArray(saved)&&saved.length===cards.length&&saved.every(n=>Number.isSafeInteger(n)&&n>=0)) deck=saved;
}catch{}
if(!deck.length) deck=cards.map(()=>0);
function save(){
  try{localStorage.setItem('pw-album1',JSON.stringify(deck))}catch{}
  el('count').textContent=deck.filter(Boolean).length+'/'+cards.length;
}

const compact=matchMedia('(max-width:760px)');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let frame,lastPaint=0,paused=reduced.matches;
const settings=el('settings');
function setMotionLabel(){
  el('motionText').textContent=paused?'Resume animation':'Pause animation';
  el('motion').firstElementChild.className='sprite '+(paused?'s-play':'s-pause');
}
el('menu').onclick=()=>settings.showModal();
el('resume').onclick=el('closeMenu').onclick=()=>settings.close();
el('openBook').onclick=()=>{settings.close();el('album').click()};
el('motion').onclick=()=>{paused=!paused;refresh()};

function paint(time=0){
  draw(phase,agent,phase===7,colors[ink],time/1000);
}
function animate(time){
  if(time-lastPaint>=80){lastPaint=time;paint(time)}
  frame=requestAnimationFrame(animate);
}
function refresh(){
  cancelAnimationFrame(frame);
  el('scene').width=compact.matches?304:540;
  paint();
  setMotionLabel();
  if(!document.hidden&&!paused) frame=requestAnimationFrame(animate);
}
compact.addEventListener('change',refresh);
reduced.addEventListener('change',()=>{paused=reduced.matches;refresh()});
document.addEventListener('visibilitychange',refresh);

function artwork(i){
  return '<canvas aria-hidden="true" width="104" height="52" data-card="'+i+'"></canvas>';
}
function fillCards(container){
  for(const canvas of container.querySelectorAll('[data-card]')) drawCard(canvas,Number(canvas.dataset.card));
}
function card([name,description],i){
  if(!deck[i]) return '<article class="card locked">'+icon('paper')+'<small>'+number(i+1)+' · Undiscovered</small></article>';
  return '<article class="card">'+artwork(i)+'<em>× '+deck[i]+'</em><small>Normal / '+number(i+1)+'</small><b>'+name+'</b>'+description+'</article>';
}
el('album').onclick=()=>{
  const found=deck.filter(Boolean).length;
  const collection=el('collection');
  collection.innerHTML='<div class="albumSub"><b>'+found+' of '+cards.length+' collected</b><progress aria-label="Album completion" value="'+found+'" max="'+cards.length+'"></progress></div>'+
    '<p>Play both roles and trade a spare to collect all nine. Cards stay in this browser when storage is available.</p>'+
    '<div class="deck">'+cards.map(card).join('')+'</div>'+
    '<details><summary>Rare cards · KUB Wallet preview</summary><p>Preview only. Buying and minting are unavailable. All route clues are free.</p><div class="deck">'+
    rarities.map(([type,title,copy],i)=>'<article class="card rare">'+artwork(cards.length+i)+'<small>'+type+'</small><b>'+title+'</b>'+copy+'</article>').join('')+'</div></details>';
  fillCards(collection);
  book.showModal();
  book.scrollTop=0;
};
el('closeBook').onclick=()=>book.close();
el('restart').onclick=()=>{settings.close();el('confirm').showModal()};
el('cancel').onclick=()=>el('confirm').close();
el('yes').onclick=()=>{el('confirm').close();start()};
if(document.fullscreenEnabled){
  const full=el('full');
  full.hidden=false;
  full.onclick=async()=>{
    try{
      if(document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    }catch{full.hidden=true}
  };
  document.addEventListener('fullscreenchange',()=>{
    const active=!!document.fullscreenElement;
    full.innerHTML=icon(active?'collapse':'expand');
    full.title=active?'Exit full screen':'Full screen';
    full.setAttribute('aria-label',full.title);
  });
}
function page(scene,title,body,actions,kind='question'){
  phase=scene;
  save();
  paint();
  el('trip').hidden=el('restart').hidden=!scene;
  if(scene){
    el('route').textContent='AT '+flight+' · '+(scene===7?'BOARDED':scene+' OF '+scenes.length);
    el('score').textContent='Detours '+miss;
    const completed=Math.min(scenes.length,scene-1+Number(kind==='win'));
    el('progress').style.setProperty('--left',(100-100*completed/scenes.length)+'%');
  }
  const labels={home:'Select your character',question:'What do you do?',trade:'Make a choice',end:'Flight complete',miss:'Try another route'};
  const reward=kind==='win'?'<div class="reward">'+artwork(stage)+'<div><span class="tiny">Added to album</span><b>'+cards[stage][0]+'</b></div></div>':'';
  const face=kind==='win'||kind==='end'?'happy':kind==='miss'?'sad':kind==='trade'?'wow':'';
  const reaction=face?'<i class="sprite s-'+face+'" aria-hidden="true"></i>':'';
  panel.dataset.kind=kind;
  panel.innerHTML='<div class="story"><div class="eyebrow">'+reaction+title+'</div>'+body+'</div>'+
    '<div class="choices">'+(reward||'<div class="label">'+labels[kind]+'</div>')+'</div>';
  let n=0;
  for(const [text,run,style=''] of actions){
    const btn=document.createElement('button');
    btn.className='option '+style;
    if(style!=='hint') btn.dataset.key=++n;
    if(style==='role'){
      const [name,role]=text.split(' · ');
      btn.innerHTML='<canvas aria-hidden="true" width="38" height="38"></canvas><span class="name">'+name+'<small>'+role+'</small></span>';
    }else if(kind==='win'){
      btn.className='graphic option primary';
      btn.setAttribute('aria-label','Next · '+text);
      btn.innerHTML='<i class="sprite s-next"></i>';
    }else{
      btn.innerHTML=(!style?'<span class="key">'+n+'</span>':'')+'<span>'+text+'</span>'+icon(style==='hint'?'cards':'arrow');
    }
    btn.onclick=run;
    panel.lastElementChild.append(btn);
  }
  if(kind==='home'){
    const launch=document.createElement('button');
    launch.className='graphic launch';
    launch.setAttribute('aria-label','Start game');
    launch.innerHTML='<i class="sprite s-start"></i>';
    launch.onclick=()=>begin(agent);
    panel.lastElementChild.append(launch);
    chooseRole(false);
  }
  fillCards(panel);
  el('keys').innerHTML=(n===1?'<kbd>Enter</kbd> Continue':'<kbd>1</kbd> – <kbd>'+n+'</kbd> Choose')+' &nbsp; <kbd>C</kbd> Album';
  if(!scene) el('keys').innerHTML='<kbd>1</kbd><kbd>2</kbd> Select &nbsp; <kbd>Enter</kbd> Start';
  if(window.scrollY>0) window.scrollTo(0,0);
}
document.addEventListener('keydown',event=>{
  if(event.ctrlKey||event.altKey||event.metaKey||event.repeat||settings.open||book.open||el('confirm').open) return;
  const key=event.key.toLowerCase();
  let target;
  if(key==='c') target=el('album');
  else if(/^[1-9]$/.test(key)) target=panel.querySelector('[data-key="'+key+'"]');
  else if(key==='enter'&&!phase&&(!event.target.closest('button')||event.target.closest('.role'))) target=panel.querySelector('.launch');
  else if(key==='enter'&&!event.target.closest('button')&&panel.querySelectorAll('.option').length===1)
    target=panel.querySelector('.primary');
  if(target){event.preventDefault();target.click()}
});
function chooseRole(isNok){
  agent=isNok;
  panel.querySelectorAll('.role').forEach((button,i)=>button.setAttribute('aria-pressed',Boolean(i)===agent));
  paint();
}
function updateOutfit(){
  panel.querySelectorAll('.swatches button').forEach((button,i)=>button.setAttribute('aria-pressed',i===ink));
  panel.querySelector('.swatches b').textContent=names[ink];
  panel.querySelectorAll('.role canvas').forEach((canvas,i)=>portrait(canvas,i,colors[ink]));
  paint();
}
function start(){
  agent=false;stage=0;miss=0;flipped=false;traded=false;
  const swatches=colors.map((color,i)=>'<button style="--paint:'+color+'" aria-label="'+names[i]+'" title="'+names[i]+'"></button>').join('');
  page(0,'Story 01 &nbsp; / &nbsp; BKK → SIN','<h1 class="title" aria-label="Paper Wings"><svg viewBox="0 0 62 7" aria-hidden="true"><use href="#wordmark"/></svg></h1><p>Dao is afraid to fly. Her big sister Mali promises to take a tiny paper plane to Singapore first. Can you get them both aboard?</p>'+
    '<div class="swatches" role="group" aria-label="Mali’s outfit"><span>Outfit</span>'+swatches+'<b></b></div>',
    roles.map((role,i)=>[role,()=>chooseRole(Boolean(i)),'role']),'home');
  panel.querySelectorAll('.swatches button').forEach((button,i)=>{
    button.onclick=()=>{ink=i;updateOutfit()};
  });
  updateOutfit();
}
function begin(a){
 stage=0;miss=0;flipped=false;traded=false;
 agent=a;flight=a?261:216;gate=a?'S121':'S108';scenes=script(a,flight,a?216:261,gate);ask()
}
function ask(){
 const s=scenes[stage];let extra='',buttons=s.options.map((v,i)=>[v,()=>answer(i)]);
 if(s.board){
  extra='<div class="board">'+s.board.map(([f,city,g])=>'<div class="'+(flipped&&f==='AT '+flight?'glow':'')+'"><span>'+f+'</span><span>'+city+'</span><span>'+g+'</span></div>').join('')+'</div>';
  if(!flipped)buttons.unshift(['Flip '+(traded?'Kit’s card':'Flight match')+' for a clue',()=>{flipped=true;ask()},'hint']);
  else extra+='<p class="note">'+(traded?'Kit points to the S101–S128 train sign.':'Nok circled AT '+flight+'. Follow the matching row, even if D4 is familiar.')+'</p>';
 }
 page(stage+1,s.voice+'   /   '+(stage<2&&agent?'Playing Nok':'Playing Mali'),'<h2>'+s.title+'</h2><p>'+s.line+'</p><div class="clue">'+s.clue+'</div>'+extra,buttons)
}
function answer(i){
 const s=scenes[stage];
 if(i!==s.ok){miss++;page(stage+1,'Detour · '+s.title,'<h2>Take another look</h2><p>'+s.miss+'</p>',[['Try again',ask,'primary']],'miss');return}
 deck[stage]++;if(stage===1)deck[6+Number(agent)]+=2;
 const extra=stage===1?'<p class="note">+2 '+cards[6+Number(agent)][0]+' cards. Keep one and decide what to do with the spare.</p>':'';
 page(stage+1,'Normal card found · 0'+(stage+1),'<h2>'+cards[stage][0]+'</h2><p>'+s.win+'</p>'+extra+'<div class="clue">'+cards[stage][1]+'</div>',[[stage===5?'Send the photo':stage===1&&agent?'Take over as Mali':'Continue',()=>{stage++;if(stage===4)trade();else if(stage===6)end();else ask()},'primary']],'win')
}
function trade(){
 const role=6+Number(agent);
 page(5,'Kit · Plane spotter','<h2>One to keep, one to trade</h2><p>“You collect these too? I’ll trade you my plane spotter card for a copy of '+cards[role][0]+'. I sketched the train route on the back.”</p><p class="note">Dao loves collecting cards. You could also save the extra one for her.</p>',[
 ['Trade 1 spare for Kit’s card',()=>{deck[role]--;deck[8]++;traded=true;ask()}],['Keep both copies for now',ask]],'trade')
}
function end(){
 page(7,'Mali · Message delivered','<h1>'+(traded?'A map for two':'A seat for Dao')+'</h1><p>'+(traded?'I send Kit’s little train map with the photo. Dao texts back, “I thought planes were the scary part. Can we ride the train together next time?”':'I tuck the spare card into the fold and send Dao the photo. “The spare is yours.” Three dots appear. “Can I have the window seat next time?”')+'</p><div class="clue">'+(miss?'Made it with '+miss+' detour'+(miss===1?'':'s'):'Perfect run')+' · 6 procedure cards · '+(traded?'1 trade':'Spare saved')+'</div>',[['Open album',()=>el('album').click(),'primary'],['Replay the other side',()=>begin(!agent)]],'end')
}
start();
refresh();
