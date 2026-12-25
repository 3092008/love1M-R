const $=id=>document.getElementById(id);
let photos=[...CONFIG.photos], voices=[...CONFIG.voices], localUrls=[];
for(let i=0;i<22;i++){let h=document.createElement('span');h.className='heart';h.textContent='♥';h.style.cssText=`left:${Math.random()*100}%;font-size:${12+Math.random()*22}px;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*18}s`;$('hearts').append(h)}
$('login').onsubmit=e=>{e.preventDefault();if($('password').value.trim()!==CONFIG.password){$('error').textContent='جربي كلمة السر تاني 💗';return} $('transition').hidden=false;setTimeout(()=>{$('gate').hidden=true;$('main').hidden=false},450);setTimeout(()=>$('transition').hidden=true,1450)};
$('message').textContent=CONFIG.message;
$('replyForm').addEventListener('submit',e=>{e.preventDefault();const msg=$('replyInput').value.trim();if(!msg)return;const url='https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(msg);window.open(url,'_blank','noopener,noreferrer');});
let taps=0;$('heartBtn').onclick=()=>{taps++;$('heartCount').textContent=taps===5?'٥ قلوب ليكي 💗': 'قلوبك: '+taps+' 💗';for(let i=0;i<7;i++){let h=document.createElement('span');h.className='burst';h.textContent='♥';h.style.left=(15+Math.random()*70)+'%';h.style.top=(35+Math.random()*35)+'%';document.body.append(h);setTimeout(()=>h.remove(),1100)}};
$('closeModal').onclick=()=>$('modal').close();
function show(item,voice){let inside=$('inside');inside.replaceChildren();let p=document.createElement('p');p.textContent=item.caption||(voice?'رسالة صوتية 💌':'ذكرى جميلة 💗');inside.append(p);let media=document.createElement(voice?'audio':item.type==='video'?'video':'img');media.src=item.src;if(voice||item.type==='video'){media.controls=true;media.autoplay=voice;if(!voice)media.playsInline=true}else media.alt=item.caption||'صورة';inside.append(media);$('modal').showModal()}
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))$('modal').close()});$('modal').addEventListener('close',()=>$('inside').replaceChildren());
function render(){let g=$('gallery');g.replaceChildren();let items=[...photos.map(x=>({...x,voice:false})),...voices.map(x=>({...x,voice:true}))];if(!items.length){let p=document.createElement('p');p.textContent='الصور والفويسات هتظهر هنا 💗';p.style.textAlign='center';g.append(p);return}let cols=innerWidth<600?3:Math.min(6,Math.max(3,Math.ceil(Math.sqrt(items.length*1.5))));let rows=Math.ceil(items.length/cols);g.style.minHeight=Math.max(52,rows*(innerWidth<600?32:19))+'vh';items.forEach((item,i)=>{let b=document.createElement('button');b.className='float'+(item.voice?' plane':'');let col=i%cols,row=Math.floor(i/cols);b.style.setProperty('--x',`${col*(90/cols)+3}%`);b.style.setProperty('--y',`${row*(90/rows)+3}%`);b.style.setProperty('--dur',`${3+Math.random()*3}s`);b.style.setProperty('--delay',`${-Math.random()*4}s`);if(item.voice){b.textContent='✈';let s=document.createElement('small');s.textContent='💗';b.append(s);b.setAttribute('aria-label','تشغيل فويس')}else{let img=document.createElement(item.type==='video'?'video':'img');img.src=item.src;if(item.type==='video'){img.muted=true;img.playsInline=true;img.preload='metadata';img.addEventListener('loadedmetadata',()=>{img.currentTime=0.1});let badge=document.createElement('small');badge.className='play';badge.textContent='▶';b.append(badge)}else img.alt=item.caption||'صورة';b.append(img)}b.onclick=()=>show(item,item.voice);g.append(b)})}
function load(input,voice){input.onchange=()=>{localUrls.forEach(URL.revokeObjectURL);localUrls=[];photos=[...CONFIG.photos];voices=[...CONFIG.voices];for(let [el,list] of [[$('photos'),photos],[$('voices'),voices]]){for(let f of el.files){let src=URL.createObjectURL(f);localUrls.push(src);list.push({src,type:f.type.startsWith('video/')?'video':'image',caption:f.name.replace(/\.[^.]+$/,'')})}}render()}}
load($('photos'));load($('voices'),true);render();window.addEventListener('resize',render);

// Background music: unlock on successful login, duck while a voice or video plays.
const bgMusic = new Audio('assets/background.m4a');
bgMusic.loop = true;
bgMusic.volume = 0.65;
let musicEnabled = true, fadeId;
function setMusicVolume(target) {
  clearInterval(fadeId);
  fadeId = setInterval(() => {
    const diff = target - bgMusic.volume;
    if (Math.abs(diff) < 0.025) { bgMusic.volume = target; clearInterval(fadeId); }
    else bgMusic.volume = Math.max(0, Math.min(1, bgMusic.volume + diff * 0.25));
  }, 40);
}
function startMusic() { if (musicEnabled) bgMusic.play().catch(() => { musicToggle.textContent='تشغيل الموسيقى ♫'; }); }
const musicToggle = document.createElement('button');
musicToggle.type='button'; musicToggle.id='musicToggle'; musicToggle.textContent='كتم الموسيقى ♫';
$('main').prepend(musicToggle);
musicToggle.onclick=()=>{musicEnabled=!musicEnabled;if(musicEnabled){startMusic();musicToggle.textContent='كتم الموسيقى ♫'}else{bgMusic.pause();musicToggle.textContent='تشغيل الموسيقى ♫'}};
$('login').addEventListener('submit',()=>{if($('password').value.trim()===CONFIG.password) startMusic()});
$('modal').addEventListener('play',e=>{if(e.target.matches('audio,video'))setMusicVolume(0.10)},true);
$('modal').addEventListener('pause',e=>{if(e.target.matches('audio,video'))setMusicVolume(0.65)},true);
$('modal').addEventListener('ended',e=>{if(e.target.matches('audio,video'))setMusicVolume(0.65)},true);
$('modal').addEventListener('close',()=>setMusicVolume(0.65));
