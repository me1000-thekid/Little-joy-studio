(() => {
'use strict';
const APP = () => window.LittleJoyStudio;
const $ = (selector, root=document) => root.querySelector(selector);
const escapeHTML = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const validThemes = ['pink','lavender','blue','peach','mint','night'];
const experiences = [
  {id:'mystery',name:'Mystery Gift Generator',icon:'🎁',desc:'A sealed present with a secret waiting inside.',details:'Add a special reveal or surprise, one per line.'},
  {id:'universe',name:'Our Little Universe',icon:'🌌',desc:'A tiny galaxy where every star holds a memory.',details:'Write a memory or kind thought on each line.'},
  {id:'scrapbook',name:'Digital Scrapbook',icon:'📔',desc:'A little album of photos, captions, and moments.',details:'Add photo captions or memories, one per line.'},
  {id:'snowglobe',name:'Personalized Snow Globe',icon:'❄️',desc:'A tiny world they can shake to make it sparkle.',details:'Add the little message hidden inside the globe.'},
  {id:'claw',name:'Virtual Claw Machine',icon:'🕹️',desc:'Try the claw and see which surprise you win.',details:'Add prizes or surprises, one per line.'},
  {id:'wheel',name:'Surprise Wheel',icon:'🎡',desc:'Spin for a compliment, memory, or little treat.',details:'Add wheel results, one per line.'},
  {id:'aquarium',name:'Message Aquarium',icon:'🐠',desc:'Tap the fish to find messages swimming around.',details:'Write short messages for the fish, one per line.'},
  {id:'storybook',name:'Storybook Gift',icon:'📚',desc:'Turn the pages of a tiny story made for them.',details:'Add story pages, one per line.'},
  {id:'garden',name:'Grow a Garden',icon:'🌷',desc:'Water a tiny seed until a message blooms.',details:'Add the message that appears when the flower blooms.'},
  {id:'escape',name:'Mini Gift Escape Room',icon:'🗝️',desc:'Solve a quick puzzle to unlock the surprise.',details:'Add the final prize or message they unlock.'}
];
const sceneOptions = {
  winter:{label:'Winter village',art:'🏡 ❄️ 🌲'},
  garden:{label:'Flower garden',art:'🌷 🌳 🦋'},
  night:{label:'Starry night',art:'🌙 ✨ 🏕️'},
  beach:{label:'Sunny beach',art:'🏖️ 🌊 🐚'}
};
const stickerOptions = {flower:'🌼 🌸 ✿',sparkle:'✨ ⭐ ✧',heart:'💗 ♡ 💖',travel:'✈️ 🗺️ 🧳'};
let activeId = 'mystery';
let editingId = '';
let photoData = '';
let photoRequest = 0;

const style = document.createElement('style');
style.id = 'ljs-experience-styles';
style.textContent = [
'.exp-home{margin:34px 0;padding:25px;border:1px solid var(--line);border-radius:24px;background:linear-gradient(125deg,#fff0f5,#f1edff)}',
'body.dark .exp-home{background:linear-gradient(125deg,#30232f,#25283b)}',
'.exp-home-head{display:flex;justify-content:space-between;align-items:end;gap:15px;flex-wrap:wrap;margin-bottom:16px}',
'.exp-home-head h2,.exp-heading{font:500 29px Georgia;margin:5px 0}',
'.exp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:11px}',
'.exp-tile{display:flex;flex-direction:column;align-items:flex-start;text-align:left;min-height:145px;background:var(--card);border:1px solid var(--line);border-radius:17px;padding:15px;gap:7px}',
'.exp-tile .exp-icon{font-size:31px}.exp-tile small{color:var(--muted);line-height:1.45}',
'.exp-page{margin:25px 0}.exp-maker{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:15px;margin-top:18px}',
'.exp-maker .panel{min-width:0}.exp-form .field{margin:13px 0}.exp-form input,.exp-form textarea,.exp-form select{width:100%}',
'.exp-preview{position:sticky;top:12px;align-self:start}.exp-preview .gift{margin:0;max-width:none}',
'.exp-preview-label{display:block;margin-bottom:10px;font-size:12px;font-weight:800;color:var(--muted);letter-spacing:.08em}',
'.exp-card{max-width:720px;margin:10px auto;padding:30px;border-radius:24px;text-align:center;border:1px solid var(--line);box-shadow:0 10px 35px rgba(80,45,65,.08)}',
'.exp-card h2{font:500 clamp(25px,4vw,36px) Georgia;margin:9px 0 12px}.exp-card .exp-intro{line-height:1.75;white-space:pre-wrap}',
'.exp-sticker-row{font-size:25px;letter-spacing:7px;margin:10px auto 15px}',
'.exp-card .exp-icon-large{font-size:65px}.exp-card .exp-photo{display:block;max-width:100%;max-height:260px;object-fit:contain;border-radius:16px;margin:15px auto}',
'.exp-game{margin:20px auto 4px;padding:18px;border:1px solid rgba(150,120,145,.24);border-radius:20px;background:rgba(255,255,255,.38);max-width:560px}',
'.exp-result{margin:15px auto 4px;padding:13px;border-radius:14px;background:rgba(255,255,255,.58);line-height:1.7;white-space:pre-wrap}',
'.exp-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;margin:12px 0}.exp-actions button,.exp-game button{min-height:42px}',
'.exp-star{font-size:26px;padding:9px 13px}.exp-fish{font-size:31px;padding:8px 12px;border-radius:50%}',
'.exp-scrapbook{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-top:15px}',
'.exp-memory{min-height:100px;border:1px dashed #d6a9bd;border-radius:13px;padding:12px;background:rgba(255,255,255,.64);color:#493743}',
'.exp-globe{font-size:45px;padding:28px;border-radius:50%;width:min(220px,100%);aspect-ratio:1;margin:auto;display:grid;place-items:center;background:radial-gradient(circle at 30% 25%,#fff,#cfe5ff 65%,#a9c3e5);box-shadow:inset -12px -15px 24px #6c8bb855,0 8px 20px #8ba6c455}',
'.exp-globe.shaking{animation:globeShake .48s ease-in-out}.exp-wheel{font-size:76px;width:150px;height:150px;margin:10px auto;border-radius:50%;display:grid;place-items:center;border:8px solid #fff;background:conic-gradient(#ffb8d1 0 45deg,#c9b6ff 45deg 90deg,#b9e6fa 90deg 135deg,#ffe0ae 135deg 180deg,#c4efd9 180deg 225deg,#ffc9b4 225deg 270deg,#d9c7f5 270deg 315deg,#ffdfeb 315deg);box-shadow:0 4px 12px #0002;transition:transform .7s cubic-bezier(.15,.75,.2,1)}',
'.exp-claw-machine{padding:16px;border-radius:18px;background:linear-gradient(#dcecff,#f7e9f7);border:5px solid #b7a7ca}',
'.exp-prizes{display:flex;justify-content:space-around;gap:8px;font-size:34px;margin:10px}.exp-story-text{min-height:120px;display:grid;place-items:center;padding:20px;line-height:1.8;background:rgba(255,255,255,.62);border-radius:14px;white-space:pre-wrap}',
'.exp-garden{font-size:58px;letter-spacing:9px;margin:12px}.exp-small{font-size:12px;color:var(--muted)}',
'.exp-answer{max-width:240px;margin:10px auto}.exp-back{margin-top:16px}',
'@keyframes globeShake{0%,100%{transform:translateX(0) rotate(0)}20%{transform:translateX(-7px) rotate(-5deg)}40%{transform:translateX(7px) rotate(5deg)}60%{transform:translateX(-5px) rotate(-3deg)}80%{transform:translateX(5px) rotate(3deg)}}',
'@media(max-width:720px){.exp-maker{grid-template-columns:1fr}.exp-preview{position:static}.exp-home{padding:17px}.exp-card{padding:20px 14px}.exp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
'@media(max-width:390px){.exp-grid{grid-template-columns:1fr}}',
'@media(prefers-reduced-motion:reduce){.exp-globe.shaking{animation:none}.exp-wheel{transition:none}}'
].join('');
document.head.appendChild(style);

const home = document.getElementById('home');
const nav = document.querySelector('.nav');
const homeCards = '<div class="exp-home" id="expHomePromo"><div class="exp-home-head"><div><div class="muted">TEN EXTRA WAYS TO SURPRISE SOMEONE</div><h2>Make a gift they can play.</h2><p class="muted">Little games, tiny worlds, and interactive surprises. Pick one and make it yours.</p></div><button class="primary" type="button" id="openExperienceStudio">Explore all 10</button></div><div class="exp-grid" id="expHomeTiles"></div></div>';
home.insertAdjacentHTML('beforeend', homeCards);
const pageMarkup = '<section id="experiences" class="section hidden exp-page"><div><div class="muted">THE PLAYFUL SIDE OF LITTLE JOY STUDIO</div><h2 class="exp-heading">Interactive gift studio.</h2><p class="muted">Choose an experience, personalize it, and send someone a gift they can actually play.</p></div><div class="exp-grid" id="experienceTiles"></div><div id="experienceBuilder" class="hidden"><div class="row exp-back" style="justify-content:flex-start"><button type="button" id="backToExperiences">← All experiences</button></div><div class="exp-maker"><div class="panel exp-form"><h3 id="expFormTitle">Create an experience</h3><p class="muted" id="expFormDescription"></p><div class="field"><label for="expTo">TO</label><input id="expTo" maxlength="80" placeholder="Someone special"></div><div class="field"><label for="expFrom">FROM</label><input id="expFrom" maxlength="80" placeholder="Your name"></div><div class="field"><label for="expTitle">GIFT TITLE</label><input id="expTitle" maxlength="90" placeholder="A little surprise for you"></div><div class="field"><label for="expMessage">INTRODUCTION</label><textarea id="expMessage" maxlength="1200" placeholder="Write something kind or set the scene..."></textarea></div><div class="field"><label for="expDetails" id="expDetailsLabel">EXTRA SURPRISES</label><textarea id="expDetails" maxlength="1800" placeholder="One surprise per line"></textarea><small class="muted">Each line can become its own star, page, fish message, or prize.</small></div><div class="field"><label for="expPhoto">ADD A PHOTO (OPTIONAL)</label><input id="expPhoto" type="file" accept="image/*"><small id="expPhotoStatus" class="muted">Photos are resized in your browser before being added.</small></div><div class="field hidden" id="expSceneField"><label for="expScene">SCENE / DECORATION</label><select id="expScene"><option value="winter">Winter village</option><option value="garden">Flower garden</option><option value="night">Starry night</option><option value="beach">Sunny beach</option></select></div><div class="field"><label for="expTheme">COLOR MOOD</label><select id="expTheme"><option value="pink">Soft pink</option><option value="lavender">Lavender</option><option value="blue">Baby blue</option><option value="peach">Peach</option><option value="mint">Mint</option><option value="night">Midnight</option></select></div><div class="row"><button type="button" class="primary" id="saveExperienceGift">Create my interactive gift</button><button type="button" id="cancelExperienceEdit">Cancel</button></div><p class="muted" id="expStatus" role="status" aria-live="polite"></p></div><div class="panel exp-preview"><span class="exp-preview-label">LIVE PREVIEW — TRY IT OUT</span><div id="experiencePreview"></div></div></div></div></section>';
home.insertAdjacentHTML('afterend', pageMarkup);
nav.insertAdjacentHTML('beforeend', '<button type="button" id="experiencesNav">Experiences</button>');

function info(id){return experiences.find(x=>x.id===id)||experiences[0]}
function choosePage(){
  document.getElementById('experienceTiles').innerHTML = experiences.map(x =>
    '<button type="button" class="exp-tile" data-exp-pick="'+x.id+'"><span class="exp-icon">'+x.icon+'</span><b>'+x.name+'</b><small>'+x.desc+'</small><span class="muted">Create this →</span></button>'
  ).join('');
  document.getElementById('expHomeTiles').innerHTML = experiences.map(x =>
    '<button type="button" class="exp-tile" data-exp-pick="'+x.id+'"><span class="exp-icon">'+x.icon+'</span><b>'+x.name+'</b><small>'+x.desc+'</small></button>'
  ).join('');
}
function switchToStudio(){
  APP().show('experiences');
  document.getElementById('experienceBuilder').classList.add('hidden');
  document.getElementById('experienceTiles').classList.remove('hidden');
}
function draftFromForm(){
  const details = document.getElementById('expDetails').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,12);
  return {
    id:editingId || ('gift-'+Date.now()+'-'+Math.random().toString(36).slice(2,8)),
    type:'box',
    experienceId:activeId,
    experienceDetails:details,
    scene:document.getElementById('expScene').value,
    to:document.getElementById('expTo').value.trim(),
    from:document.getElementById('expFrom').value.trim(),
    title:document.getElementById('expTitle').value.trim() || info(activeId).name,
    message:document.getElementById('expMessage').value.trim(),
    reveal:details[0] || '',
    theme:validThemes.includes(document.getElementById('expTheme').value)?document.getElementById('expTheme').value:'pink',
    photo:photoData
  };
}
function gameItems(g){
  const given = Array.isArray(g.experienceDetails)?g.experienceDetails.map(x=>String(x).slice(0,180)).filter(Boolean):[];
  if(given.length) return given;
  return [g.message || 'A little joy made just for you.',g.reveal || 'You make the world a little brighter.','A reminder that you are appreciated.'];
}
function giftMarkup(g){
  const x=info(g.experienceId), theme=validThemes.includes(g.theme)?g.theme:'pink';
  const background={pink:'#fff0f5',lavender:'#f3edff',blue:'#edf5ff',peach:'#fff0e7',mint:'#edfff5',night:'#27243c'}[theme];
  const foreground=theme==='night'?'#fff':'#382b35';
  const items=gameItems(g);
  const photo=typeof g.photo==='string' && g.photo.length<=1500000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(g.photo)?g.photo:'';
  let game='';
  if(g.experienceId==='mystery'){
    game='<div class="exp-game"><div class="exp-icon-large">🎀 📦</div><p>There is something waiting inside.</p><button class="primary" type="button" data-exp-action="unlock">Unwrap the mystery</button><div class="exp-result hidden" data-exp-result>'+escapeHTML(g.reveal||'The real surprise is how much you mean to someone.')+'</div></div>';
  }else if(g.experienceId==='universe'){
    game='<div class="exp-game"><p>Choose a star to reveal a little piece of this universe.</p><div class="exp-actions">'+['✦','★','✧','✦','★','✧'].map((v,i)=>'<button type="button" class="exp-star" data-exp-action="star" data-index="'+(i%items.length)+'">'+v+'</button>').join('')+'</div><div class="exp-result hidden" data-exp-result></div></div>';
  }else if(g.experienceId==='scrapbook'){
    const sticker=stickerOptions[g.scene]||stickerOptions.flower;
    game='<div class="exp-game"><div class="exp-small">A LITTLE COLLECTION OF MOMENTS</div>'+(photo?'<img class="exp-photo" src="'+photo+'" alt="A photo in this scrapbook">':'<div class="exp-icon-large">📷</div>')+'<div class="exp-sticker-row" aria-label="Scrapbook stickers">'+sticker+'</div><div class="exp-scrapbook">'+items.map((v,i)=>'<button class="exp-memory" type="button" data-exp-action="memory" data-index="'+i+'">✿<br><b>Memory '+(i+1)+'</b><br><span class="exp-small">Open this page</span></button>').join('')+'</div><div class="exp-result hidden" data-exp-result></div></div>';
  }else if(g.experienceId==='snowglobe'){
    const scene=sceneOptions[g.scene]||sceneOptions.winter;
    game='<div class="exp-game"><div class="exp-globe" data-exp-globe>'+scene.art+'</div><p>'+escapeHTML(scene.label)+'</p><button class="primary" type="button" data-exp-action="shake">Shake the globe</button><div class="exp-result hidden" data-exp-result>'+escapeHTML(g.reveal||'May your days be filled with little moments of wonder.')+'</div></div>';
  }else if(g.experienceId==='claw'){
    game='<div class="exp-game"><div class="exp-claw-machine"><div class="exp-prizes">🎁 🧸 ⭐ 💗</div><div class="exp-small">MOVE THE CLAW AND TRY YOUR LUCK</div><div class="exp-icon-large">🕹️</div></div><button class="primary" type="button" data-exp-action="grab">Grab a surprise</button><div class="exp-result hidden" data-exp-result></div></div>';
  }else if(g.experienceId==='wheel'){
    game='<div class="exp-game"><div class="exp-wheel" data-exp-wheel>✦</div><div class="exp-small">SPIN TO FIND YOUR SURPRISE</div><button class="primary" type="button" data-exp-action="spin">Spin the wheel</button><div class="exp-result hidden" data-exp-result></div></div>';
  }else if(g.experienceId==='aquarium'){
    game='<div class="exp-game"><p>Tap a fish to see what it has to say.</p><div class="exp-actions">'+['🐠','🐟','🐡','🐬','🫧'].map((v,i)=>'<button class="exp-fish" type="button" data-exp-action="fish" data-index="'+(i%items.length)+'">'+v+'</button>').join('')+'</div><div class="exp-result hidden" data-exp-result></div></div>';
  }else if(g.experienceId==='storybook'){
    game='<div class="exp-game"><div class="exp-small" data-exp-page-count></div><div class="exp-story-text" data-exp-story>'+escapeHTML(items[0])+'</div><div class="exp-actions"><button type="button" data-exp-action="prev" disabled>← Previous</button><button class="primary" type="button" data-exp-action="next">Next page →</button></div></div>';
  }else if(g.experienceId==='garden'){
    game='<div class="exp-game"><div class="exp-garden" data-exp-garden>🌱</div><p data-exp-growth>Water the seed three times to help it bloom.</p><button class="primary" type="button" data-exp-action="water">Water the garden</button><div class="exp-result hidden" data-exp-result>'+escapeHTML(g.reveal||'A little reminder: good things grow with care.')+'</div></div>';
  }else if(g.experienceId==='escape'){
    game='<div class="exp-game"><div class="exp-icon-large">🚪 🔐</div><h3>Unlock the little surprise</h3><p>What number comes next in this sequence: 2, 4, 6, __?</p><input class="exp-answer" data-exp-answer inputmode="numeric" aria-label="Puzzle answer" placeholder="Your answer"><div><button class="primary" type="button" data-exp-action="solve">Unlock</button></div><p class="exp-small" data-exp-feedback></p><div class="exp-result hidden" data-exp-result>'+escapeHTML(g.reveal||'You solved it! Your surprise is that you are appreciated.')+'</div></div>';
  }
  return '<article class="exp-card gift theme-'+theme+'" style="background:'+background+';color:'+foreground+'"><div class="exp-icon-large">'+x.icon+'</div><div class="muted">A LITTLE WORLD'+(g.to?' FOR '+escapeHTML(g.to).toUpperCase():'')+'</div><h2>'+escapeHTML(g.title||x.name)+'</h2><p class="exp-intro">'+escapeHTML(g.message||'A little surprise made just for you.')+'</p>'+(photo && g.experienceId!=='scrapbook'?'<img class="exp-photo" src="'+photo+'" alt="Gift photo">':'')+game+'<p class="muted">'+(g.from?'With care, '+escapeHTML(g.from):'Made with care')+'</p></article>';
}
function attachGame(root,g){
  const items=gameItems(g);
  let page=0, growth=0;
  root.onclick = event => {
    const button=event.target.closest('[data-exp-action]');
    if(!button || !root.contains(button)) return;
    const action=button.dataset.expAction;
    const result=$('[data-exp-result]',root);
    if(action==='unlock' || action==='shake'){
      if(action==='shake'){
        const globe=$('[data-exp-globe]',root);
        globe.classList.remove('shaking');
        void globe.offsetWidth;
        globe.classList.add('shaking');
      }
      if(result) result.classList.remove('hidden');
    }else if(action==='star' || action==='memory' || action==='fish'){
      const index=Number(button.dataset.index)||0;
      if(result){result.textContent=items[index%items.length];result.classList.remove('hidden')}
    }else if(action==='grab'){
      if(result){result.textContent=items[Math.floor(Math.random()*items.length)];result.classList.remove('hidden')}
    }else if(action==='spin'){
      const wheel=$('[data-exp-wheel]',root);
      const pick=Math.floor(Math.random()*items.length);
      wheel.style.transform='rotate('+(720+Math.floor(Math.random()*360))+'deg)';
      button.disabled=true;
      if(result){result.textContent=items[pick];result.classList.remove('hidden')}
      window.setTimeout(()=>{button.disabled=false},750);
    }else if(action==='prev' || action==='next'){
      page=action==='next'?Math.min(items.length-1,page+1):Math.max(0,page-1);
      $('[data-exp-story]',root).textContent=items[page];
      $('[data-exp-page-count]',root).textContent='PAGE '+(page+1)+' OF '+items.length;
      $('[data-exp-action="prev"]',root).disabled=page===0;
      $('[data-exp-action="next"]',root).disabled=page===items.length-1;
      $('[data-exp-action="next"]',root).textContent=page===items.length-1?'The end':'Next page →';
    }else if(action==='water'){
      growth=Math.min(3,growth+1);
      $('[data-exp-garden]',root).textContent=['🌱','🌿','🪴','🌷'][growth];
      $('[data-exp-growth]',root).textContent=growth===3?'Your garden is in bloom!':'Growing... '+growth+'/3';
      if(growth===3){button.disabled=true;if(result)result.classList.remove('hidden')}
    }else if(action==='solve'){
      const answer=$('[data-exp-answer]',root).value.trim();
      const feedback=$('[data-exp-feedback]',root);
      if(answer==='8'){
        feedback.textContent='That’s it! The door is open.';
        if(result)result.classList.remove('hidden');
        button.disabled=true;
      }else{
        feedback.textContent='Not quite. The numbers go up by two. Try once more.';
      }
    }
  };
  if(g.experienceId==='storybook'){
    $('[data-exp-page-count]',root).textContent='PAGE 1 OF '+items.length;
    $('[data-exp-action="prev"]',root).disabled=true;
    $('[data-exp-action="next"]',root).disabled=items.length<=1;
  }
}
function renderPreview(){
  if(!activeId) return;
  const target=document.getElementById('experiencePreview');
  if(!target) return;
  const g=draftFromForm();
  target.innerHTML=giftMarkup(g);
  attachGame(target,g);
}
function openBuilder(id,g){
  activeId=info(id).id;
  editingId=g?String(g.id||''):'';
  photoData=g&&typeof g.photo==='string'?g.photo:'';
  document.getElementById('experienceTiles').classList.add('hidden');
  document.getElementById('experienceBuilder').classList.remove('hidden');
  document.getElementById('expFormTitle').textContent=(g?'Edit ':'Create ')+info(activeId).name;
  document.getElementById('expFormDescription').textContent=info(activeId).desc;
  document.getElementById('expTo').value=g?g.to||'':'';
  document.getElementById('expFrom').value=g?g.from||'':'';
  document.getElementById('expTitle').value=g?g.title||'':'';
  document.getElementById('expMessage').value=g?g.message||'':'';
  document.getElementById('expDetails').value=g&&Array.isArray(g.experienceDetails)?g.experienceDetails.join('\n'):'';
  const sceneSelect=document.getElementById('expScene');
  const sceneLabel=document.querySelector('label[for="expScene"]');
  if(activeId==='scrapbook'){
    sceneLabel.textContent='STICKER STYLE';
    sceneSelect.innerHTML='<option value="flower">Flowers</option><option value="sparkle">Stars & sparkles</option><option value="heart">Hearts</option><option value="travel">Travel stickers</option>';
    sceneSelect.value=g&&stickerOptions[g.scene]?g.scene:'flower';
  }else{
    sceneLabel.textContent='GLOBE SCENE';
    sceneSelect.innerHTML=Object.keys(sceneOptions).map(key=>'<option value="'+key+'">'+sceneOptions[key].label+'</option>').join('');
    sceneSelect.value=g&&sceneOptions[g.scene]?g.scene:'winter';
  }
  document.getElementById('expTheme').value=g&&validThemes.includes(g.theme)?g.theme:'pink';
  document.getElementById('expPhoto').value='';
  document.getElementById('expPhotoStatus').textContent=photoData?'Existing photo kept. Choose another photo to replace it.':'Photos are resized in your browser before being added.';
  document.getElementById('expDetailsLabel').textContent=info(activeId).details.toUpperCase();
  document.getElementById('expDetails').placeholder=info(activeId).details;
  document.getElementById('expSceneField').classList.toggle('hidden',!['snowglobe','scrapbook'].includes(activeId));
  document.getElementById('expStatus').textContent='';
  APP().show('experiences');
  renderPreview();
}
function createExperience(){
  const g=draftFromForm();
  if(!g.message.trim()){
    document.getElementById('expStatus').textContent='Add an introduction or message before creating the gift.';
    document.getElementById('expMessage').focus();
    return;
  }
  if(photoData && photoData.length>1500000){
    document.getElementById('expStatus').textContent='That photo is still too large. Choose a smaller image.';
    return;
  }
  APP().openGift(g);
  editingId='';
  document.getElementById('expStatus').textContent='';
}
function readPhoto(file){
  const request=++photoRequest;
  if(!file) return;
  if(!file.type.startsWith('image/')){
    document.getElementById('expPhotoStatus').textContent='Choose an image file.';
    return;
  }
  if(file.size>8*1024*1024){
    photoData='';
    document.getElementById('expPhotoStatus').textContent='Please choose a photo under 8 MB.';
    renderPreview();
    return;
  }
  const reader=new FileReader();
  reader.onerror=()=>{if(request===photoRequest)document.getElementById('expPhotoStatus').textContent='Could not read that photo. Try another image.'};
  reader.onload=()=>{
    if(request!==photoRequest) return;
    const image=new Image();
    image.onerror=()=>{document.getElementById('expPhotoStatus').textContent='Could not open that photo. Try another image.'};
    image.onload=()=>{
      const canvas=document.createElement('canvas');
      const scale=Math.min(1,850/Math.max(image.width,image.height));
      canvas.width=Math.max(1,Math.round(image.width*scale));
      canvas.height=Math.max(1,Math.round(image.height*scale));
      const ctx=canvas.getContext('2d');
      if(!ctx){document.getElementById('expPhotoStatus').textContent='Your browser could not process that photo.';return}
      ctx.drawImage(image,0,0,canvas.width,canvas.height);
      photoData=canvas.toDataURL('image/jpeg',.68);
      if(photoData.length>1500000){
        photoData='';
        document.getElementById('expPhotoStatus').textContent='That photo is too large after resizing. Try a smaller image.';
      }else{
        document.getElementById('expPhotoStatus').textContent='Photo ready.';
      }
      renderPreview();
    };
    image.src=reader.result;
  };
  reader.readAsDataURL(file);
}
function clearEditor(){
  editingId='';
  photoData='';
  document.getElementById('experienceBuilder').classList.add('hidden');
  document.getElementById('experienceTiles').classList.remove('hidden');
  switchToStudio();
}
function safeEdit(g){openBuilder(g.experienceId,g)}
window.LJSExperienceIcon = id => { const found=experiences.find(x=>x.id===id); return found?found.icon:''; };
window.LJSExperienceRender = giftMarkup;
window.LJSExperienceAttach = attachGame;
window.LJSExperienceEdit = safeEdit;

choosePage();
document.getElementById('experiencesNav').addEventListener('click',switchToStudio);
document.getElementById('openExperienceStudio').addEventListener('click',switchToStudio);
document.getElementById('experienceTiles').addEventListener('click',event=>{
  const button=event.target.closest('[data-exp-pick]');
  if(button) openBuilder(button.dataset.expPick);
});
document.getElementById('expHomeTiles').addEventListener('click',event=>{
  const button=event.target.closest('[data-exp-pick]');
  if(button) openBuilder(button.dataset.expPick);
});
document.getElementById('backToExperiences').addEventListener('click',switchToStudio);
document.getElementById('saveExperienceGift').addEventListener('click',createExperience);
document.getElementById('cancelExperienceEdit').addEventListener('click',clearEditor);
['expTo','expFrom','expTitle','expMessage','expDetails','expScene','expTheme'].forEach(id=>{
  const node=document.getElementById(id);
  node.addEventListener('input',renderPreview);
  node.addEventListener('change',renderPreview);
});
document.getElementById('expPhoto').addEventListener('change',event=>readPhoto(event.target.files[0]));
nav.style.flexWrap='wrap';
})();