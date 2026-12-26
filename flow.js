(()=>{
'use strict';
const source=document.createElement('div');source.className='original-page';
while(document.body.firstChild){const n=document.body.firstChild;if(n.nodeName==='SCRIPT'){n.remove();continue}source.appendChild(n)}
const $=(q)=>source.querySelector(q);
const all=(q)=>Array.from(source.querySelectorAll(q));
const quality=all('.quality').map(q=>({title:q.querySelector('b').textContent,symbol:q.querySelector('.symbol').textContent,answer:q.querySelector('.answer').textContent}));
const awards=all('.award').map((q,i)=>({title:q.querySelector('h3').textContent,desc:q.querySelector('.award-text p').textContent,image:q.querySelector('.award-image').outerHTML}));
awards[0].image='<div class="award-image smile-close" role="img" aria-label="Close-up of Naz smiling in a photo with Carlo"><span class="award-ribbon">🏆</span></div>';
const photos=all('.snap').map(q=>({src:q.querySelector('img').getAttribute('src'),alt:q.querySelector('img').alt,caption:q.querySelector('figcaption').textContent}));
photos.splice(4,1,{src:'assets/cozy.webp',alt:'Naz and Carlo smiling together',caption:'Chilling.'});
photos.push({src:'assets/smile.webp',alt:'Naz smiling',caption:'That smile.'});
const letter=$('.letter').innerHTML;
const openQualities=new Set();
const tracks=$('.music-list').outerHTML;
const invite=$('#ticket').outerHTML.replace(' hidden','');
const chapters=['Birthday','What makes you, you','The awards','Favorite moments','Luca','Soundtrack','Your letter','One last surprise'];
const states=[{kind:'cover',chapter:0},{kind:'qualities',chapter:1},{kind:'gala',chapter:2},...awards.map((_,index)=>({kind:'award',chapter:2,index})),{kind:'photo',chapter:3},{kind:'luca',chapter:4},{kind:'music',chapter:5},{kind:'envelope',chapter:6},{kind:'letter',chapter:6},{kind:'surprise',chapter:7},{kind:'ticket',chapter:7}];
let cursor=0,selected=-1,accepted=false;const revealed=new Set();
const experience=document.createElement('div');experience.className='experience';experience.innerHTML='<header class="flow-top"><div class="flow-brand">Chapter 19 · Naz</div><div class="flow-label" aria-live="polite"></div><div class="progress-track" aria-label="Chapter progress"></div></header><main class="stage" id="story-stage"></main><nav class="flow-nav" aria-label="Story navigation"><button class="back" type="button">Back</button><button class="next" type="button"></button><span class="sequence"></span></nav>';document.body.append(experience);
const stage=experience.querySelector('.stage'),next=experience.querySelector('.next'),back=experience.querySelector('.back');
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const colors=['#b82e4b','#e2b87c','#f6ceca','#fff5e8','#e78d9b','#efcb7e'];for(let i=0;i<72;i++){const x=document.createElement('i');x.className='confetti';x.style.cssText='left:'+Math.random()*100+'vw;width:'+(5+Math.random()*8)+'px;height:'+(7+Math.random()*12)+'px;background:'+colors[i%colors.length]+';--drift:'+(Math.random()*220-110)+'px;animation-delay:'+Math.random()*.45+'s';document.body.append(x);setTimeout(()=>x.remove(),3100)}}
function render(backward=false,celebrate=false){
const s=states[cursor];let html='',label='Continue',theme='',seq='';
switch(s.kind){
case 'cover':
theme='dark'; label="Let's celebrate ✨";
html='<div class="hero-layout"><div class="hero-copy"><div class="eyebrow">December 27 · The birthday edition</div><h1>Happy<br> birthday,<br><i>Naz.</i></h1><p>No more youth discount for you. A little something from Mexico, because being on opposite sides of the world isn’t a good enough excuse.</p></div><figure class="cover-photo"><img src="assets/naz-night.webp" alt="Naz in a beautiful evening portrait"><figcaption>Chapter 19 begins.</figcaption></figure></div>';break;
case 'qualities':
label='To the awards';html='<div class="quality-layout quality-blocks"><img class="portrait-2" src="assets/naz-red.webp" alt="Naz wearing her favorite color"><div class="quality-content"><div class="eyebrow">The good stuff</div><h2>Things that make you, <i>you.</i></h2><p class="subcopy">A few of the things I find pretty special about you. Tap each one.</p><div class="quality-scroll" tabindex="0" aria-label="Things that make you, you"><div class="quality-grid">'+quality.map((q,i)=>'<button type="button" data-quality="'+i+'" class="quality '+(openQualities.has(i)?'open':'')+'" aria-expanded="'+openQualities.has(i)+'"><span class="symbol">'+q.symbol+'</span><b>'+q.title+'</b><span class="hint">Tap to reveal</span><span class="answer">'+q.answer+'</span></button>').join('')+'</div></div></div></div>';break;
case 'gala':
theme='gala';label='Start the ceremony';html='<div class="gala-intro"><div class="big-star">✦</div><div class="eyebrow">An entirely objective assessment</div><h2>The Naz<br><i>Cinemre Awards.</i></h2><p style="margin:20px auto 0">Celebrating excellence, questionable decisions and 19 years of Naz.</p><p style="margin:12px auto 0;font-size:.9rem">Reviewed by a definitely unbiased Economics student.</p></div>';break;
case 'award':{
theme='gala';const a=awards[s.index],done=revealed.has(s.index);seq=(s.index+1)+' / '+awards.length;
label=done?(s.index===awards.length-1?'Favorite moments':'Next award'):'Reveal award ✦';
html='<div class="eyebrow">The Naz Cinemre Awards</div><h2 class="award-title">'+a.title+'</h2>'+
(done?'<article class="award-card '+(celebrate?'award-reveal':'')+'">'+a.image+'<div class="award-text"><p>'+a.desc+'</p></div></article><p class="subcopy">And the award goes to… Naz!</p>':'<div class="award-cover"><span>🏆</span><div class="cover-caption">The envelope is sealed.</div></div><p class="subcopy">And the winner is…</p>');break;}
case 'photo':{
label='Meet the committee';
html='<div class="eyebrow">A few favorite moments</div><h2>Life is never boring with you.</h2><p class="gallery-intro">It all started on October 3rd with a darty and the GOAT Bronny.</p><div class="moments-scroll" tabindex="0" aria-label="Favorite moments photo gallery"><div class="moments-grid">'+photos.map(p=>'<figure class="moment-card"><img src="'+p.src+'" alt="'+p.alt+'"><figcaption>'+p.caption+'</figcaption></figure>').join('')+'</div></div>';break;}
case 'luca':
theme='dark';label='Your soundtrack';html='<div class="guest-layout"><div><div class="eyebrow">Special guest</div><h2>Introducing the birthday committee.</h2><p><strong>Luca:</strong> Honorary chairman, chief nap officer, and obviously the most important guest at this celebration.</p><p style="margin-top:10px;font-style:italic">Luca approves this birthday.</p></div><img src="assets/luca.webp" alt="Luca resting on the bed"></div>';break;
case 'music':
theme='nightclub';label='A letter from Mexico';html='<div class="disco-ball" aria-hidden="true"></div><div class="eyebrow">The soundtrack</div><h2>A little bit of Turkey.<br>A little bit of salsa.</h2><p class="subcopy">Two of your favorites.</p>'+tracks;break;
case 'envelope':
theme='pink';label='Open your letter ♡';html='<div class="eyebrow">From Mexico, to you</div><h2>A little something for you.</h2><button type="button" class="envelope envelope-open" aria-label="Open your letter by breaking the N seal"><span class="seal" aria-hidden="true">N</span><small>FOR NAZ</small></button>';break;
case 'letter':
theme='pink';label='One last thing...';html='<div class="eyebrow">A letter from Mexico</div><div class="letter-scroll" tabindex="0" aria-label="Full birthday letter"><article class="letter-page">'+letter+'</article></div>';break;
case 'surprise':
theme='dark';label='Reveal your surprise 🎁';html='<div class="eyebrow">Wait. There’s more.</div><div class="surprise-icon">🎁</div><h2>Your birthday<br>isn’t over yet.</h2><p class="subcopy">You didn’t think your birthday present was just a website, did you?</p>';break;
case 'ticket':
theme='dark';label=accepted?'Start again':'Count me in ♡';html='<div class="eyebrow">One last surprise</div>'+invite.replace(/<button class="accept".*?<\/button>/s,'').replace(/<p class="ticket-confirm"[^>]*>.*?<\/p>/s,accepted?'<p class="ticket-confirm">It’s a date. Tell Carlo you’re in!</p>':'')+'<p class="subcopy">İyi ki doğdun, Naz. ♡</p>';break;
}
experience.className='experience '+theme;
experience.querySelector('.flow-label').textContent=chapters[s.chapter];experience.querySelector('.progress-track').innerHTML=chapters.map((_,i)=>'<i class="'+(i<s.chapter?'done':i===s.chapter?'current':'')+'"></i>').join('');
experience.querySelector('.sequence').textContent=seq;
stage.innerHTML='<div class="scene '+(s.kind==='gala'?'gala-intro':s.kind+'-scene')+(backward?' backwards':'')+'">'+html+'</div>';
next.textContent=label;back.disabled=cursor===0;
if(s.kind==='qualities'){stage.querySelectorAll('[data-quality]').forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.quality);if(openQualities.has(i))openQualities.delete(i);else openQualities.add(i);b.classList.toggle('open',openQualities.has(i));b.setAttribute('aria-expanded',String(openQualities.has(i)));if(openQualities.has(i))b.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}))}
if(s.kind==='envelope')stage.querySelector('.envelope-open').addEventListener('click',()=>next.click());
if(celebrate)confetti();
}
next.addEventListener('click',()=>{const s=states[cursor];if(s.kind==='award'&&!revealed.has(s.index)){revealed.add(s.index);render(false,true);return}if(s.kind==='ticket'){if(!accepted){accepted=true;render(false,true)}else{cursor=0;selected=-1;openQualities.clear();revealed.clear();accepted=false;render()}return}cursor++;render(false,s.kind==='cover'||s.kind==='surprise')});
back.addEventListener('click',()=>{if(cursor>0){cursor--;render(true)}});
render();
})();
