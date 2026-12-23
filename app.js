<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>PROGALAXY Kids Zone</title>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;700&display=swap" rel="stylesheet"><style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Fredoka,system-ui,sans-serif;background:#1d1470;color:#fff;text-align:center;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
#home{position:relative;max-width:520px;margin:auto}#home>img{width:100%;display:block}
.spot{position:absolute;border:0;background:none;border-radius:30%}.spot:active{background:#fff5;transform:scale(1.06)}
#sheet,#play{position:fixed;inset:0;display:none}#sheet{overflow:auto;background:linear-gradient(#24127a,#5b25c9);padding:calc(env(safe-area-inset-top) + 14px) 14px 40px;z-index:3}
button,select,.b{font:700 1.1rem Fredoka,sans-serif;border:0;border-radius:30px;padding:12px 20px;margin:6px;background:#ffd43b;color:#17314f;box-shadow:0 5px 0 #b98500;text-decoration:none;display:inline-block}
.spot{box-shadow:none;margin:0;padding:0}.card{background:#fff;color:#17314f;border-radius:26px;padding:14px;margin:14px auto;max-width:440px}
.art{width:56%;margin:auto;border-radius:22px;background-image:url(kids-bg.jpg)}video,#pad{width:100%;max-width:440px;border-radius:20px}#pad{background:#fff;touch-action:none;height:52vh}
.bubble{width:96px;height:96px;border-radius:50%;font-size:1.4rem;padding:0}
#play{z-index:5;touch-action:none}#c{width:100%;height:100%;display:block}#close{position:absolute;top:calc(env(safe-area-inset-top) + 8px);right:8px}
#sheet.intro{background:radial-gradient(circle at 50% 30%,#5b25c9,#0b0840 70%)}.intro>[data-go=home]{display:none}
.intro:before{content:"";position:fixed;inset:-200px 0 0;pointer-events:none;background-image:radial-gradient(2px 14px at 40px 60px,#fff,transparent),radial-gradient(2px 9px at 120px 150px,#8fe3ff,transparent);background-size:170px 200px;animation:warp 1.1s linear infinite}
@keyframes warp{to{transform:translateY(200px)}}.intro>*{position:relative}
.float{animation:bob 2s ease-in-out infinite alternate}@keyframes bob{to{transform:translateY(-18px) rotate(3deg)}}
.big{font-size:2rem;padding:18px 44px;animation:pulse .8s infinite alternate}@keyframes pulse{to{transform:scale(1.1)}}
#num{font-size:7rem;line-height:1.2}.fly{animation:fly 1.3s 2.2s ease-in forwards}@keyframes fly{to{transform:translateY(-110vh) scale(.5)}}
.planets{display:grid;grid-template-columns:1fr 1fr;gap:22px;max-width:360px;margin:18px auto}
.planet{width:130px;height:130px;border-radius:50%;margin:auto;font-size:1.9rem;color:#fff;text-shadow:0 3px 4px #0009;background:var(--c);box-shadow:inset -18px -14px 24px #0007,0 0 26px var(--c);animation:bob 1.8s ease-in-out infinite alternate}
.planet:nth-child(even){animation-delay:-.9s}.pals{display:flex;justify-content:space-between}.pals .art{width:38%;margin:0}
.spark{position:fixed!important;width:14px;height:14px;border-radius:4px;left:50%;top:50%;z-index:9;animation:burst 1s ease-out forwards}@keyframes burst{to{transform:translate(var(--x),var(--y)) rotate(400deg);opacity:0}}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01s!important}}
.zbot{position:relative;width:170px;margin:auto;animation:bob 1.8s ease-in-out infinite alternate}.zbot img{width:100%;display:block}
.mouth{position:absolute;left:52.5%;top:46.5%;width:14%;height:11%;background:#060b2c;border-radius:50%;display:none;align-items:center;justify-content:center}.mouth b{width:65%;height:30%;background:#3fe0ff;border-radius:50%;box-shadow:0 0 8px #3fe0ff}
.talking .mouth{display:flex}.talking .mouth b{animation:talk .22s infinite alternate}@keyframes talk{to{height:90%;width:50%}}.talking .zbot{animation:wiggle .7s infinite alternate}@keyframes wiggle{from{transform:rotate(-6deg)}to{transform:rotate(6deg) translateY(-12px)}}
#guide{position:fixed;left:0;right:0;bottom:0;z-index:4;display:none;background:#160f5cf2;border-radius:28px 28px 0 0;padding:8px 12px 14px}#guide.top{bottom:auto;top:0;border-radius:0 0 28px 28px}#guide .zbot{width:130px}#line{font-size:1.15rem}
.spot.on{outline:6px solid #ffd43b;box-shadow:0 0 30px #ffd43b}
</style></head><body><main id="home"><img src="kids-bg.jpg" alt="PROGALAXY Kids Zone"><button class="spot" data-go="games" aria-label="games" style="left:3.38%;top:24.81%;width:44.76%;height:17.18%"></button><button class="spot" data-go="videos" aria-label="videos" style="left:51.52%;top:23.85%;width:45.61%;height:18.13%"></button><button class="spot" data-go="art" aria-label="art" style="left:3.38%;top:44.37%;width:43.07%;height:17.65%"></button><button class="spot" data-go="stories" aria-label="stories" style="left:51.52%;top:47.23%;width:45.61%;height:19.08%"></button><button class="spot" data-go="learn" aria-label="learn" style="left:16.05%;top:66.79%;width:29.56%;height:18.61%"></button><button class="spot" data-go="comics" aria-label="comics" style="left:48.56%;top:68.23%;width:28.72%;height:20.99%"></button><button class="spot" data-go="home" aria-label="home" style="left:4.22%;top:91.36%;width:22.80%;height:8.64%"></button><button class="spot" data-go="fav" aria-label="fav" style="left:27.45%;top:91.36%;width:24.07%;height:8.64%"></button><button class="spot" data-go="settings" aria-label="settings" style="left:51.94%;top:91.36%;width:22.38%;height:8.64%"></button><button class="spot" data-go="help" aria-label="help" style="left:74.75%;top:91.36%;width:21.11%;height:8.64%"></button></main>
<section id="sheet"></section><aside id="guide"><div class="zbot"><img src="zippy.png" alt="Zippy the robot"><i class="mouth"><b></b></i></div><p id="line" aria-live="polite"></p><button data-tour="next">Next</button><button data-tour="end">Skip</button></aside><div id="play"><canvas id="c"></canvas><button id="close">Close</button></div>
<script>
const $=id=>document.getElementById(id),ART={"fox": "aspect-ratio:290/330;background-size:408.3% auto;background-position:0.0% 88.6%", "pup": "aspect-ratio:300/330;background-size:394.7% auto;background-position:99.5% 89.2%", "bot": "aspect-ratio:600/530;background-size:197.3% auto;background-position:3.4% 1.9%", "rocket": "aspect-ratio:170/240;background-size:696.5% auto;background-position:26.6% 75.4%", "castle": "aspect-ratio:400/240;background-size:296.0% auto;background-position:88.0% 54.4%"};
let save={age:null,sound:true,read:true,fav:[]};try{Object.assign(save,JSON.parse(localStorage.getItem('pg-kids')))}catch{}
const keep=()=>{try{localStorage.setItem('pg-kids',JSON.stringify(save))}catch{}};
let quiet;const talk=on=>{clearTimeout(quiet);document.body.classList.toggle('talking',on)};
const say=t=>{talk(true);quiet=setTimeout(()=>talk(false),t.length*75);if(!save.read||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.pitch=1.4;u.onstart=()=>talk(true);u.onend=()=>talk(false);speechSynthesis.speak(u)};
const tour=[[null,"Hey, space explorer! Welcome to PROGALAXY! I'm Zippy, and I'll be your guide. Are you ready for an amazing adventure? Let's explore!"],['games','Tap Games to jump and catch stars.'],['videos','Tap Videos to watch.'],['art','Tap Art to draw with colours.'],['stories','Tap Stories and I will read to you.'],['learn','Tap Learn to count the stars.'],['comics','Tap Comics to see Fifi the fox and Astro the puppy.'],['fav','Tap Favorites to find what you love.'],['settings','Settings changes sound and age.'],['help','Need me again? Tap Help. Have fun!']];
let step=0;function guide(){const[k,t]=tour[step],g=$('guide');document.querySelectorAll('.spot').forEach(x=>x.classList.toggle('on',x.dataset.go===k));g.style.display='block';const el=k&&document.querySelector(`.spot[data-go="${k}"]`);g.className=['learn','comics','fav','settings','help'].includes(k)?'top':'';el?.scrollIntoView({block:'center',behavior:'smooth'});$('line').textContent=t;say(t)}
function startTour(){show('home');step=0;guide()}
function endTour(){$('guide').style.display='none';document.querySelectorAll('.spot.on').forEach(x=>x.classList.remove('on'));window.speechSynthesis?.cancel();talk(false)}
const tips={games:'Pick a game and tap Play!',videos:'Pick a video and tap Play!',art:'Choose a colour, then draw with your finger.',stories:'Pick a story and tap Next to turn the page.',learn:'Count the stars and tap the number.',comics:'Read the comic and tap Next.'};
const ages=[[2,3],[4,5],[6,7],[8,9],[10,12],[13,15]];
const pic=k=>`<div class="art" style="${ART[k]}"></div>`;
// id: title, section, youngest, oldest, picture
const items={fox:['Fox Forest Run','games',4,12,'fox'],stars:['Star Catcher','games',2,15,'bot'],welcome:['Welcome Video','videos',2,15,'bot'],space:['Space Shows','videos',4,12,'rocket'],draw:['Drawing Board','art',2,15,'pup'],
moon:['The Sleepy Moon','stories',2,7,'castle'],castle:['The Kind Castle','stories',4,9,'castle'],count:['Count the Stars','learn',2,7,'rocket'],trip:['Fox and Pup Fly High','comics',4,12,'fox']};
const books={moon:[['bot','The Moon yawned. It had been shining all night.'],['pup','Space Pup sang a soft song to help it rest.'],['rocket','The stars whispered goodnight, and the Moon fell asleep.']],
castle:[['castle','A little castle wanted a friend.'],['fox','Fox knocked on the door with a basket of fruit.'],['castle','The castle lit every window to say thank you.']],
trip:[['fox','FOX: Pup, look at that red rocket!'],['rocket','WHOOSH! Up it goes, past the clouds!'],['pup','PUP: I can see the whole galaxy from here!'],['bot','ROBOT: Welcome home, explorers. Time for a snack!']]};
let filter=save.age,current='home',page=0,num=0;
function sheet(html){const s=$('sheet');s.className='';s.style.display='block';s.innerHTML='<button data-go="home">Home</button>'+html;s.scrollTop=0}
const card=id=>{const[t,,a,b,k]=items[id];return`<div class="card">${pic(k)}<h2>${t}</h2><p>Ages ${a} to ${b}</p><button data-open="${id}">Play</button><button data-fav="${id}">${save.fav.includes(id)?'Saved':'Add favorite'}</button></div>`};
const fits=id=>filter===null||(items[id][2]<=ages[filter][1]&&items[id][3]>=ages[filter][0]);
function show(name){current=name;if(name==='help'){endTour();return startTour()}
if(name==='home'){$('sheet').style.display='none';$('sheet').innerHTML='';return}
if(name==='pick'){say('How old are you, Captain?');sheet('<h1>How old are you, Captain?</h1><div class="planets">'+ages.map((a,i)=>`<button class="planet" style="--c:${['#ff5c9a','#ff9f1c','#2fbf5f','#1fa8f0','#8b45e8','#e8453c'][i]}" data-age="${i}">${a[0]}-${a[1]}</button>`).join('')+`</div><div class="pals">${pic('fox')}${pic('pup')}</div>`);$('sheet').className='intro';return}
if(name==='settings')return sheet(`<h1>Settings</h1><button data-set="sound">Sound ${save.sound?'on':'off'}</button><button data-set="read">Read aloud ${save.read?'on':'off'}</button><button data-go="pick">Change age</button><button data-go="gate">Grown-ups</button>`);
if(name==='gate'){num=[6,7,8,9][Math.random()*4|0];return sheet(`<h1>Grown-ups only</h1><p>What is ${num} times 7?</p>`+[num*7,num*7+6,num*7-5].sort(()=>Math.random()-.5).map(n=>`<button data-gate="${n}">${n}</button>`).join(''))}
if(name==='help'){const t='Tap an island to choose games, videos, art, stories, learning or comics. Home shows the islands. Favorites keeps what you love. Settings changes sound and age.';say(t);return sheet(`<h1>Help</h1>${pic('bot')}<div class="card">${t}</div>`)}
const ids=Object.keys(items).filter(id=>name==='fav'?save.fav.includes(id):items[id][1]===name&&fits(id));
sheet(`<h1>${name==='fav'?'My Favorites':name.toUpperCase()}</h1>`+(tips[name]?`<div class="zbot"><img src="zippy.png" alt="Zippy the robot"><i class="mouth"><b></b></i></div><p>${tips[name]}</p>`:'')+(name==='fav'?'':`<select id="filter" aria-label="Age"><option value="">All ages</option>${ages.map((a,i)=>`<option value="${i}" ${filter===i?'selected':''}>Ages ${a[0]}-${a[1]}</option>`).join('')}</select>`)+(ids.map(card).join('')||'<div class="card">Nothing here yet.</div>'));if(tips[name])say(tips[name])}
function read(id){const[k,t]=books[id][page],last=page===books[id].length-1;sheet(`<h1>${items[id][0]}</h1><div class="card">${pic(k)}<h2>${t}</h2></div><button data-page="${id}">${last?'Read again':'Next'}</button>`);say(t)}
function count(){num=1+Math.random()*7|0;const c=new Set([num]);while(c.size<3)c.add(1+Math.random()*8|0);sheet('<h1>How many stars?</h1><div class="card">'+'<svg width="56" height="56" viewBox="0 0 40 40"><path fill="#ffb300" d="M20 2l5 12 13 1-10 9 3 13-11-7-11 7 3-13L2 15l13-1z"/></svg>'.repeat(num)+'</div>'+[...c].sort().map(n=>`<button class="bubble" data-num="${n}">${n}</button>`).join(''))}
function draw(){sheet('<h1>Drawing Board</h1>'+['#e5304a','#1d70d8','#2fae5a','#ffb300','#7928ca','#fff'].map(c=>`<button class="bubble" style="width:44px;height:44px;background:${c}" data-ink="${c}" aria-label="colour"></button>`).join('')+'<canvas id="pad"></canvas><button data-open="draw">Clear</button>');
const p=$('pad'),x=p.getContext('2d');p.width=p.clientWidth;p.height=p.clientHeight;x.lineWidth=9;x.lineCap='round';x.strokeStyle='#1d70d8';
p.onpointerdown=e=>{x.beginPath();x.moveTo(e.offsetX,e.offsetY);p.setPointerCapture(e.pointerId)};p.onpointermove=e=>{if(e.buttons){x.lineTo(e.offsetX,e.offsetY);x.stroke()}}}
function open(id){page=0;if(books[id])return read(id);if(id==='draw')return draw();if(id==='count')return count();
if(id==='stars')return location.href='index.html?kid=1#star-catcher';if(id==='space')return location.href='index.html?kid=1#theatre';
if(id==='welcome')return sheet('<h1>Welcome</h1><video src="welcome.mp4" poster="welcome.jpg" controls playsinline></video>');
$('play').style.display='block';size();reset();state='menu';last=0;raf=requestAnimationFrame(frame)}
const cv=$('c'),g=cv.getContext('2d');let W,H,G,S,fox,things,score,lives,dist,state,raf,last,audio,safe;
const beep=(f,d=.1)=>{audio??=new AudioContext();const o=audio.createOscillator(),v=audio.createGain();o.frequency.value=f;v.gain.setValueAtTime(.12,audio.currentTime);v.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(v).connect(audio.destination);o.start();o.stop(audio.currentTime+d)};
function size(){const r=devicePixelRatio||1;cv.width=innerWidth*r;cv.height=innerHeight*r;const s=Math.min(innerWidth,innerHeight)/420;S=s*r;W=innerWidth/s;H=innerHeight/s;G=H*.72}
function reset(){fox={y:G,v:0,j:0};things=[];score=0;lives=3;dist=0;safe=0;state='go'}
const oval=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const tri=(c,...p)=>{g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.lineTo(p[4],p[5]);g.fill()};
function drawFox(x,y){const k=Math.sin(dist/12)*9;
tri('#f47b20',x-22,y-30,x-62,y-52,x-28,y-14);oval(x-55,y-47,10,8,'#fff');
g.strokeStyle='#5a2d12';g.lineWidth=7;g.lineCap='round';g.beginPath();[[-16,k],[-4,-k],[10,k],[20,-k]].forEach(([a,b])=>{g.moveTo(x+a,y-18);g.lineTo(x+a+b,y-3)});g.stroke();
oval(x,y-28,30,18,'#f47b20');oval(x+26,y-46,19,17,'#f47b20');tri('#f47b20',x+12,y-56,x+15,y-78,x+27,y-61);tri('#f47b20',x+28,y-61,x+40,y-77,x+42,y-52);
tri('#fff',x+28,y-44,x+52,y-38,x+28,y-30);oval(x+51,y-39,4,4,'#222');oval(x+31,y-50,4,5,'#222');oval(x+32,y-52,1.5,1.5,'#fff')}
function frame(t){const d=Math.min((t-last)/16.7||1,3);last=t;const level=1+(score/10|0),speed=3.6+level*.4;
if(state==='go'){dist+=speed*d;safe-=d;fox.v+=.65*d;fox.y+=fox.v*d;if(fox.y>=G){fox.y=G;fox.v=0;fox.j=0}
const end=things.at(-1);if(!end||end.x<W-190-Math.random()*200){const log=Math.random()<.4;things.push({x:W+40,log,y:log?G-18:G-30-Math.random()*110})}
for(const o of things){o.x-=speed*d;if(!o.done&&Math.abs(o.x-95)<(o.log?34:36)&&Math.abs(o.y-(fox.y-32))<(o.log?30:42)){
if(!o.log){o.done=o.gone=1;score++;beep(880)}else if(safe<=0){o.done=1;safe=60;lives--;beep(140,.3);if(!lives){state='over';try{localStorage.setItem('fox',Math.max(score,+localStorage.getItem('fox')||0))}catch{}}}}}
things=things.filter(o=>o.x>-50&&!o.gone)}
g.setTransform(S,0,0,S,0,0);const sky=g.createLinearGradient(0,0,0,G);sky.addColorStop(0,'#5bc8ff');sky.addColorStop(1,'#fff0c2');g.fillStyle=sky;g.fillRect(0,0,W,H);
oval(W-70,110,34,34,'#ffd43b');
for(const[gap,sp,y,r,c]of[[260,.15,G+40,170,'#9ddc8a'],[190,.35,G+60,130,'#6cc56a']])for(let x=-(dist*sp%gap);x<W+gap;x+=gap)oval(x,y,r,r,c);
for(let x=-(dist*.6%150);x<W+60;x+=150){g.fillStyle='#8a5a32';g.fillRect(x-7,G-90,14,90);oval(x,G-105,38,44,'#2f9e4f');oval(x-12,G-118,20,22,'#46b861')}
g.fillStyle='#7a4a26';g.fillRect(0,G,W,H-G);g.fillStyle='#48b84a';g.fillRect(0,G,W,16);
for(const o of things){if(o.log){oval(o.x,o.y,22,19,'#9a6232');oval(o.x,o.y,13,11,'#d9a066');oval(o.x,o.y,5,4,'#9a6232')}else{oval(o.x,o.y,14,15,'#e5304a');oval(o.x+6,o.y-15,8,4,'#218c43');oval(o.x-5,o.y-5,3,4,'#ff9aa8')}}
if(safe<=0||(safe/6|0)%2)drawFox(80,fox.y);
g.fillStyle='#17314f';g.font='700 24px Fredoka';g.textAlign='left';g.fillText(`Fruit ${score}   Lives ${lives}   Level ${level}`,16,48+20);
if(state!=='go'){g.fillStyle='#17314fdd';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';g.font='700 34px Fredoka';let best=0;try{best=localStorage.getItem('fox')||0}catch{}
g.fillText(state==='over'?'Great run!':'Fox Forest Run',W/2,H/2-40);g.font='500 22px Fredoka';g.fillText(state==='over'?`Fruit: ${score}   Best: ${best}`:'Jump the logs, catch the fruit',W/2,H/2);g.fillText('Tap to play',W/2,H/2+40)}
raf=requestAnimationFrame(frame)}
cv.onpointerdown=()=>{if(state!=='go'){reset();beep(520)}else if(fox.j<2){fox.v=-13;fox.j++;beep(430)}};

document.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.tour){if(d.tour==='next'&&++step<tour.length)guide();else endTour();return}if(d.go||d.open)endTour();if(save.sound&&b.id!=='close')beep(660,.08);
if(d.go){speechSynthesis?.cancel();show(d.go)}
if(d.age){save.age=filter=+d.age;keep();party();setTimeout(startTour,900)}
if(b.id==='launch')countdown()
if(d.open)open(d.open);
if(d.fav){save.fav=save.fav.includes(d.fav)?save.fav.filter(x=>x!==d.fav):[...save.fav,d.fav];keep();show(current)}
if(d.set){save[d.set]=!save[d.set];keep();show('settings')}
if(d.gate){if(+d.gate===num*7)sheet('<h1>For grown-ups</h1><a class="b" href="index.html#zones">Switch zone</a><a class="b" href="index.html#account">My account</a><a class="b" href="index.html">Main website</a>');else show('settings')}
if(d.page){page=(page+1)%books[d.page].length;read(d.page)}
if(d.num){if(+d.num===num){say('Yes! Well done!');count()}else{say('Try again');b.textContent='No'}}
if(d.ink){const x=$('pad').getContext('2d');x.strokeStyle=d.ink;x.lineWidth=d.ink==='#fff'?28:9}
if(b.id==='close'){cancelAnimationFrame(raf);$('play').style.display='none'}};
document.onchange=e=>{if(e.target.id==='filter'){filter=e.target.value===''?null:+e.target.value;show(current)}};
const tone=(f,t=.15)=>{if(save.sound)beep(f,t)};
function party(){for(let i=0;i<50;i++){const p=document.createElement('i');p.className='spark';p.style.cssText=`background:hsl(${i*47},95%,60%);--x:${Math.random()*360-180}px;--y:${Math.random()*600-300}px`;document.body.append(p);setTimeout(()=>p.remove(),1100)}[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f),i*110))}
function countdown(){const btn=$('launch');btn.outerHTML='<div id="num">3</div>';$('ship').classList.add('fly');
[3,2,1,'GO!'].forEach((n,i)=>setTimeout(()=>{if($('num')){$('num').textContent=n;tone(i<3?440:880,.3)}},i*700));
setTimeout(()=>{try{sessionStorage.setItem('pg-launched',1)}catch{}party();save.age===null?show('pick'):startTour()},3400)}
let launched;try{launched=sessionStorage.getItem('pg-launched')}catch{}
if(!launched){sheet(`<h1>Hi, little explorer!</h1><div class="float">${pic('bot')}</div><div id="ship" style="width:110px;margin:auto"><div class="art" style="${ART.rocket};width:100%"></div></div><button class="big" id="launch">LAUNCH</button>`);$('sheet').className='intro'}else if(save.age===null)show('pick');
</script></body></html>