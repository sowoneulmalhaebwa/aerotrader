const el=id=>document.getElementById(id), book=el('book'), panel=el('page');
const icon=id=>'<svg class="line '+id+'" aria-hidden="true"><use href="#'+id+'"/></svg>';
const number=n=>String(n).padStart(2,'0');
const colors=['#269f99','#bf536f','#8c71cd'], names=['Jade','Rose','Iris'];
const storeKey='aerotrader.stories.1';
function read(key){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
function valid(a){return Array.isArray(a)&&a.length===9&&a.every(n=>Number.isSafeInteger(n)&&n>=0)}
const saved=read(storeKey);
const oldAlbum=read('pw-album1');
const inventory=episodes.map((_,i)=>{
 const a=saved?.inventory?.[i];
 if(valid(a))return a;
 return !i&&valid(oldAlbum)?oldAlbum:Array(9).fill(0)
});
const finished=episodes.map((_,i)=>saved?.finished?.[i]?.complete===true?saved.finished[i]:null);
const ultras=[0,1,2].map(i=>saved?.ultras?.[i]===true);
const total=()=>inventory.reduce((n,a)=>n+a.filter(Boolean).length,0);
const openRoute=i=>episodes[i].boss?total()>=20:episodes[i].requires===undefined||!!finished[episodes[i].requires];
let id=-1,episode,deck,agent=false,stage=0,flight,scenes=[],traded,miss,flipped,ink=0,phase=0,runData={},gentle=false,storageOK=true;
const headerRoute=document.querySelector('.route'),frameBox=document.querySelector('.frame');
function save(){
 try{
  localStorage.setItem(storeKey,JSON.stringify({inventory,finished,ultras}));
  localStorage.setItem('pw-album1',JSON.stringify(inventory[0]));
 }catch{storageOK=false}
 el('count').textContent=total()+'/54';
 el('unlock').textContent=(!storageOK?'Session only · ':'')+(total()<20?'Boss · '+total()+'/20 normal cards':'Boss open · '+ultras.filter(Boolean).length+'/3 ultra-rare');
}
function airport(){
 if(id===2&&phase>=5)return 'CNX';
 if(id===5&&phase===7)return 'BKK';
 return (id===1||id===4)?episode.to:episode.from
}
function locationLabel(){
 const airports={BKK:'Suvarnabhumi',ZRH:'Zurich',ICN:'Incheon T2',CNX:'Chiang Mai',SIN:'Changi'};
 const name=id<0?'Fictional flights · Local prototype':id===5&&phase===7?'Bangkok ↔ Incheon':airports[airport()]+' · '+airport();
 document.querySelector('.location').innerHTML=icon('pin')+name;
 el('scene').setAttribute('aria-label','Pixel-art airport scene · '+name)
}
function hub(){
 id=-1;phase=0;agent=false;
 cancelAnimationFrame(frame);
 frameBox.hidden=true;el('back').hidden=el('restart').hidden=true;
 el('hub').hidden=false;el('hub').replaceChildren();panel.replaceChildren();
 document.title='AeroTrader • Stories';headerRoute.textContent='STORY SELECT';headerRoute.setAttribute('aria-label','Story select');
 el('chapter').textContent=finished.filter(Boolean).length+'/6 stories complete';
 el('keys').innerHTML='<kbd>1</kbd> – <kbd>6</kbd> Stories &nbsp; <kbd>C</kbd> Album';
 save();locationLabel();setMotionLabel();
 episodes.forEach((item,i)=>{
  const tile=document.createElement('button'),locked=!openRoute(i);
  const status=locked?(item.boss?'Collect '+(20-total())+' more normals':'Finish story '+number(item.requires+1)):finished[i]?'✓ Replay':'Play →';
  tile.className='tile';tile.disabled=locked;
  tile.innerHTML='<canvas width="280" height="110" aria-hidden="true"></canvas><span class="kicker">'+(item.boss?'BOSS':'STORY '+number(i+1))+'<span>'+item.from+' → '+item.to+'</span></span><span class="nameplate">'+item.title+'</span><span class="status">'+status+'<span>'+inventory[i].filter(Boolean).length+'/9</span></span>';
  tile.onclick=()=>selectStory(i);el('hub').append(tile);cover(tile.firstChild,i)
 });
 window.scrollTo(0,0)
}
function selectStory(i){
 if(!episodes[i]||!openRoute(i))return;
 id=i;episode=episodes[i];deck=inventory[i];
 document.title='AeroTrader • '+episode.title;
 el('hub').hidden=true;frameBox.hidden=el('back').hidden=false;
 headerRoute.innerHTML=episode.from+'<span><svg><use href="#plane"/></svg></span>'+episode.to;
 headerRoute.setAttribute('aria-label',episode.from+' to '+episode.to);
 el('chapter').textContent=episode.boss?'Boss episode':'Story '+number(id+1);
 start();refresh()
}
el('back').onclick=hub;
el('allStories').onclick=()=>{settings.close();hub()};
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
  if(id<0)return;
  const sign=['','CHANGI','BANGKOK','BANGKOK','ZURICH','INCHEON T2'];
  const look=id?{id,place:airport(),sign:phase===7?'ARRIVED':phase?scenes[stage]?.sign:sign[id]}:{};
  if(id===2&&phase===7)look.sign='CNX CLAIM';
  if(id===5&&phase===7){look.sign='BKK / CALL';look.place='ICN'}
  if(id===3&&phase===7)look.sign='GATE D6';
  draw(phase,agent,phase===7,colors[ink],time/1000,look);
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
  if(id>=0&&!document.hidden&&!paused) frame=requestAnimationFrame(animate);
}
compact.addEventListener('change',refresh);
reduced.addEventListener('change',()=>{paused=reduced.matches;refresh()});
document.addEventListener('visibilitychange',refresh);

function artwork(i){
  return '<canvas aria-hidden="true" width="104" height="52" data-card="'+i+'"></canvas>';
}
function fillCards(container,artId=id){
  for(const canvas of container.querySelectorAll('[data-card]')) drawCard(canvas,Number(canvas.dataset.card),artId);
}
function collectionPage(i){
 const item=episodes[i],pile=inventory[i],found=pile.filter(Boolean).length,container=el('collection');
 const hidden=(label)=>'<article class="card locked">'+icon('paper')+'<small>'+label+'</small></article>';
 const basic=item.cards.map(([name,copy],j)=>!pile[j]?hidden(number(j+1)+' · Undiscovered'):
 '<article class="card">'+artwork(j)+'<em>× '+pile[j]+'</em><small>Normal / '+number(j+1)+'</small><b>'+name+'</b>'+copy+'</article>').join('');
 const rare=item.boss?'<p>Complete the boss from both perspectives to collect all three ultra-rare cards.</p><div class="deck">'+item.ultra.map(([name,copy],j)=>ultras[j]?'<article class="card ultra">'+artwork(j+9)+'<small>Ultra-rare</small><b>'+name+'</b>'+copy+'</article>':hidden(['Finish the boss','Finish as Hyeri','Finish as Jinyoung'][j])).join('')+'</div>':
 '<details><summary>3 rare cards · KUB Wallet preview</summary><p>Concept cards only. Buying and minting are unavailable in this prototype.</p><div class="deck">'+item.rare.map(([type,name,copy],j)=>'<article class="card rare">'+artwork(j+9)+'<small>'+type+'</small><b>'+name+'</b>'+copy+'</article>').join('')+'</div></details>';
 container.innerHTML='<div class="albumNav"></div><h3>'+item.title+'</h3><div class="albumSub"><b>'+found+' / 9 normal</b><progress aria-label="Story album" value="'+found+'" max="9"></progress></div><p>Six scenes, two character cards and a trade. Only different normal cards count toward the boss. '+(storageOK?'Cards and endings save in this browser.':'Storage unavailable. This session only.')+'</p><div class="deck">'+basic+'</div>'+rare;
 episodes.forEach((ep,j)=>{
  const b=document.createElement('button');b.textContent=ep.boss?'Boss':number(j+1);b.setAttribute('aria-label',ep.title);b.setAttribute('aria-pressed',i===j);b.onclick=()=>collectionPage(j);container.firstChild.append(b)
 });
 fillCards(container,i);book.scrollTop=0
}
el('album').onclick=()=>{collectionPage(id<0?0:id);book.showModal()};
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
  phase=scene;locationLabel();
  save();
  paint();
  el('trip').hidden=el('restart').hidden=!scene;
  if(scene){
    el('route').textContent='AT '+flight+' · '+(scene===7?'COMPLETE':scene+' OF '+scenes.length);
    el('score').textContent='Detours '+miss;
    const completed=Math.min(scenes.length,scene-1+Number(kind==='win'));
    el('progress').style.setProperty('--left',(100-100*completed/scenes.length)+'%');
  }
  const labels={interlude:'Continue the story',home:'Select your character',question:'What do you do?',trade:'Make a choice',end:'Story complete',miss:'Try another route'};
  const reward=kind==='win'?'<div class="reward">'+artwork(stage)+'<div><span class="tiny">Added to album</span><b>'+episode.cards[stage][0]+'</b></div></div>':'';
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
  if(event.target.closest('input'))return;
  if(id<0){
    if(/^[1-6]$/.test(key))selectStory(Number(key)-1);
    if(key==='c')el('album').click();
    return;
  }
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
  panel.querySelectorAll('.role canvas').forEach((canvas,i)=>portrait(canvas,i,colors[ink],id));
  paint();
}
function start(){
 agent=false;stage=0;miss=0;flipped=false;traded=false;scenes=[];
 const swatches=colors.map((color,i)=>'<button style="--paint:'+color+'" aria-label="'+names[i]+'" title="'+names[i]+'"></button>').join('');
 const title=id?'<h1>'+episode.title+'</h1>':'<h1 class="title" aria-label="Paper Wings"><svg viewBox="0 0 62 7" aria-hidden="true"><use href="#wordmark"/></svg></h1>';
 const notice=episode.boss?'<p class="note">Content note · Stalking and sexual coercion. Fictional people and lounge.</p><label id="gentle"><input type="checkbox" '+(gentle?'checked':'')+'>Use gentler text with the same rewards</label>':'';
 page(0,(episode.boss?'Boss':'Story '+number(id+1))+' / '+episode.from+' → '+episode.to,title+'<p>'+episode.hook+'</p>'+notice+
 '<div class="swatches" role="group" aria-label="Outfit colour"><span>Outfit</span>'+swatches+'<b></b></div>',
 episode.roles.map((role,i)=>[role,()=>chooseRole(Boolean(i)),'role']),'home');
 if(episode.boss)el('gentle').firstChild.onchange=e=>gentle=e.target.checked;
 panel.querySelectorAll('.swatches button').forEach((button,i)=>button.onclick=()=>{ink=i;updateOutfit()});
 updateOutfit();
}
function begin(a){
 if(id<0||!openRoute(id))return;
 stage=0;miss=0;traded=false;flipped=false;agent=a;runData={};
 const run=episode.run({staff:a,previous:finished[episode.requires],gentle});
 flight=run.flight;scenes=run.scenes;ask()
}
function ask(){
 const s=scenes[stage];let extra='';
 const buttons=s.options.map((v,i)=>[v,()=>answer(i)]);
 if(s.board)extra='<div class="board">'+s.board.map((row,i)=>'<div class="'+(flipped&&s.highlight===i?'glow':'')+'">'+row.map(v=>'<span>'+v+'</span>').join('')+'</div>').join('')+'</div>';
 if(s.hint){
  const name=episode.cards[traded?8:1][0].split(' · ')[0];
  if(!flipped)buttons.unshift(['Flip '+name+' for a clue',()=>{flipped=true;ask()},'hint']);
  else extra+='<p class="note">'+s.hint[Number(traded)]+'</p>'
 }
 const who=id?s.voice:s.voice+' / Playing '+(stage<2&&agent?'Nok':'Mali');
 page(stage+1,who,'<h2>'+s.title+'</h2><p>'+s.line+'</p><div class="clue">'+s.clue+'</div>'+extra,buttons)
}
function answer(i){
 const s=scenes[stage];
 if(s.ok!==null&&i!==s.ok){miss++;page(stage+1,'Detour · '+s.title,'<h2>Take another look</h2><p>'+s.miss+'</p>',[['Try again',ask,'primary']],'miss');return}
 if(s.choice)runData[s.choice]=i;
 deck[stage]++;if(stage===1)deck[6+Number(agent)]+=2;
 const extra=stage===1?'<p class="note">+2 '+episode.cards[6+Number(agent)][0]+' cards. You can trade one later.</p>':'';
 const win=Array.isArray(s.win)?s.win[i]:s.win;
 page(stage+1,'Normal card found · '+number(stage+1),'<h2>'+episode.cards[stage][0]+'</h2><p>'+win+'</p>'+extra+'<div class="clue">'+episode.cards[stage][1]+'</div>',[['Continue',advance,'primary']],'win')
}
function advance(){
 stage++;flipped=false;
 if(stage===4)return trade();
 if(stage<scenes.length)return ask();
 if(episode.boss)return reunion();
 finish()
}
function trade(){
 const role=6+Number(agent),[speaker,title,prompt,yes,no]=episode.trade;
 page(5,speaker,'<h2>'+title+'</h2><p>'+prompt+'</p><p class="note">Offer 1 × '+episode.cards[role][0]+' for '+episode.cards[8][0]+'. Your first copy stays with you.</p>',[
  [yes,()=>{if(deck[role]<2)return;deck[role]--;deck[8]++;traded=true;ask()}],[no,ask]],'trade')
}
function reunion(){
 const voice=agent?'Jinyoung · Seoul':'Hyeri · Bangkok';
 const arrival=agent?'I stay in Seoul. Hyeri calls from Suvarnabhumi. “My coordinator is in the public arrivals hall. Where do I go first?”':'I land at Suvarnabhumi. My exchange coordinator is waiting beyond customs with a red mitten. I still need to enter Thailand and pick up my bag.';
 function landing(missed=false){
  page(7,voice,'<h2>One red mitten</h2><p>'+arrival+'</p><div class="clue">'+(missed?'Complete entry checks before collecting the suitcase, then clear customs.':'Final destination · Bangkok · One checked bag')+'</div>',[
   ['Go to flight transfers',()=>landing(true)],
   ['Entry checks, baggage claim, then customs',recording]
  ],'interlude')
 }
 function recording(){
 const intro=agent?'Hyeri’s next message arrives just as the kettle clicks off.':'I find the mitten in the crowd. It’s a tiny welcome flag. I press play on Jinyoung’s recording.';
 page(7,agent?'Jinyoung · Seoul':'Hyeri · Bangkok','<h2>The other voice</h2><p>'+intro+'</p><div class="clue">“I made it to Bangkok. Term starts Monday. Who’s singing with you?”</div><p class="note">It’s an old family recording. A woman says, “Jinyoung, let your baby sister Hyeri have the blue one.”</p>',[['Call home',finish,'primary']],'interlude')
 }
 landing()
}
function finish(){
 const first=!finished[id];
 finished[id]={complete:true,flight,traded,staff:agent,...runData};
 let extra='',actions=[];
 if(episode.boss){
  const role=agent?2:1;ultras[0]=ultras[role]=true;
  extra='<p class="note">With both women’s consent, their family confirms what the song suggested. Separated in childhood, Jinyoung is Hyeri’s biological older sister.</p><div class="clue">Ultra-rare · '+episode.ultra[0][0]+'<br>Ultra-rare · '+episode.ultra[role][0]+'</div>'
 }
 if(id===0||id===3)actions.push([(first?'Unlocked · ':'Play · ')+episodes[id+1].title,()=>selectStory(id+1),'primary']);
 const [title,copy]=episode.endings[Number(traded)];
 actions.push(['Open album',()=>el('album').click()],['Replay as '+episode.roles[Number(!agent)].split(' · ')[0],()=>begin(!agent)],['All stories',hub]);
 page(7,episode.title,'<h1>'+title+'</h1>'+extra+'<p>'+copy+'</p><div class="clue">'+(miss?'Detours · '+miss:'Perfect run')+' · 6 scene cards · '+(traded?'1 trade':'Spare saved')+'</div>',actions,'end')
}
hub();
