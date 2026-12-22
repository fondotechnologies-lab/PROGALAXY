// Paste your Supabase Project URL and anon (public) key between the quotes. Never the service_role key.
const SUPABASE_URL='https://iswiscendnqqozpkjnnx.supabase.co',SUPABASE_ANON_KEY='sb_publishable_lRIFh6mIPuOIUvTQoK4hWg_xS1_bAPF';
const db=SUPABASE_URL&&window.supabase?supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
const C=['#FF69B4','#28B8F5','#FF8736','#7928CA','#FFD43B'];
const tiles=a=>'<div class="grid">'+a.map((t,i)=>`<div class="tile" style="--c:${C[i%5]}">${icon(t[1],C[i%5])}<h3>${t[1]}</h3><p>${t[2]}</p></div>`).join('')+'</div>';
const face=(skin,shirt,hair)=>`<svg viewBox="0 0 120 140" aria-hidden="true"><path class="arm" d="M88 92l22-32" stroke="${skin}" stroke-width="11" stroke-linecap="round"/><path d="M24 140q0-60 36-60t36 60z" fill="${shirt}"/><circle cx="60" cy="52" r="36" fill="${skin}"/>${hair}<g class="eye" fill="#10152F"><circle cx="47" cy="52" r="5"/><circle cx="73" cy="52" r="5"/></g><path d="M46 68q14 14 28 0" fill="none" stroke="#10152F" stroke-width="4" stroke-linecap="round"/></svg>`;
const milo=face('#b97a50','#28B8F5','<path d="M24 46q4-44 46-30 26 6 27 30-35-20-73 0z" fill="#2b1a10"/>');
const luna=face('#8d5a3b','#FF69B4','<g fill="#1d100a"><circle cx="25" cy="24" r="15"/><circle cx="95" cy="24" r="15"/><path d="M24 45q36-52 72 0-36-22-72 0z"/></g>');
const zippy=face('#28B8F5','#7928CA','<path d="M42 20L30 4M78 20L90 4" stroke="#28B8F5" stroke-width="5"/><g fill="#FFD43B"><circle cx="30" cy="5" r="6"/><circle cx="90" cy="5" r="6"/></g>');
const mum=face('#a96c45','#FF8736','<path d="M22 50q-4-48 38-46t38 46q-38-34-76 0z" fill="#7928CA"/>');
const P={'Video Place':'M4 8h32v24H4zM16 14l12 6-12 6z','Game Place':'M8 12h24q8 18 0 18l-7-6H15l-7 6q-8 0 0-18zM11 17h7v3h-7z','Creative Place':'M20 3a17 17 0 100 34c6 0 1-7 6-9s11 1 11-7C37 10 30 3 20 3zM11 15h5v5h-5zM22 10h5v5h-5z','Kids Digital Shop':'M4 8q9-4 16 2 7-6 16-2v25q-9-3-16 2-7-5-16-2z','Home and parenting':'M3 20L20 5l17 15h-5v15H8V20zM16 24h8v11h-8z','Family finance':'M20 3a17 17 0 100 34 17 17 0 100-34zM16 12h8v16h-8z','Business':'M4 13h32v23H4zM14 5h12v8h-4V9h-4v4h-4z','Child profiles':'M20 4a8 8 0 100 16 8 8 0 100-16zM6 37q1-15 14-15t14 15z','Purchase approval':'M20 3l15 6q0 20-15 28Q5 29 5 9zM11 19l7 8 12-13-4-3-8 9-3-4z','Activity':'M5 22h7v14H5zM17 6h7v30h-7zM29 15h7v21h-7z'};
const star='M20 2l5 12 13 1-10 9 3 13-11-7-11 7 3-13L2 15l13-1z';
const icon=(n,c)=>({Milo:milo,Luna:luna,Zippy:zippy})[n]||`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${P[n]||star}" fill="${c}" fill-rule="evenodd"/></svg>`;
const talk={Milo:['I’m Milo! In the Game Place you beat puzzles. I once tried to count the stars and fell asleep at twelve!',milo],Luna:['I’m Luna! Creative Place is where you colour and draw. A purple elephant? Yes please!',luna],Zippy:['Zip zop, I’m Zippy! On my planet, comics read you. Here, you get to read them!',zippy],Mum:['Hi Mum! There are planners, meal guides and budget trackers for you, and the plan is that you approve every child purchase.',mum]};
const guides=`<section class="wrap"><h2>Tap a friend to hear about PROGALAXY</h2><div class="pals">${Object.keys(talk).map(n=>`<button class="pal" data-pal="${n}">${talk[n][1]}${n}</button>`).join('')}</div><p class="bubble" id="bubble" aria-live="polite">Who do you want to meet first?</p></section>`;
const ageTips={'2–3':'Rhymes, colours and animal friends, with a grown-up beside you.','4–5':'Alphabet songs, counting and big colouring pictures.','6–7':'Storybooks, memory games and drawing lessons.','8–9':'Puzzles, maths games and adventure comics.','10–12':'Science discovery, mystery comics and brain challenges.','13–15':'Harder challenges, comic series and creative projects.'};
const ages=`<section class="wrap"><h2>How old are you?</h2><div class="ages">${Object.keys(ageTips).map(a=>`<button class="btn" data-age="${a}">${a}</button>`).join('')}</div><p class="bubble" id="agetip" aria-live="polite">Pick your age to see what is coming for you.</p></section>`;
const sec=(id,h,p,a)=>`<section class="wrap" id="${id}"><h2>${h}</h2><p>${p}</p>${a?tiles(a):''}</section>`;
const kid=(x,c)=>`<g transform="translate(${x} 170)"><circle r="24" fill="#c98b60"/><path d="M-24-6q24-38 48 0z" fill="#3b2314"/><circle cx="-8" cy="2" r="3"/><circle cx="8" cy="2" r="3"/><path d="M-9 11q9 8 18 0" fill="none" stroke="#000" stroke-width="2"/><path d="M-30 80q0-55 30-55t30 55z" fill="${c}"/></g>`;
const hero=`<div class="hero"><div class="wrap"><div><h1>A Universe of Fun, Learning &amp; Creativity</h1><p>Games, videos, comics and drawing for children. Practical digital guides and planners for parents. Everything is digital.</p><a class="btn" href="#signup">Sign Up</a> <a class="btn alt" href="#login">Login</a></div>
<svg viewBox="0 0 380 260" role="img" aria-label="Children reading, drawing and playing among stars and planets"><g class="float" fill="#FFD43B"><circle cx="40" cy="40" r="5"/><circle cx="190" cy="25" r="4"/><circle cx="350" cy="110" r="5"/><circle cx="310" cy="50" r="30" fill="#FF8736"/><ellipse cx="310" cy="50" rx="50" ry="10" fill="none" stroke="#28B8F5" stroke-width="5"/><circle cx="90" cy="70" r="18" fill="#FF69B4"/></g>
<g class="float">${kid(70,'#28B8F5')}<path d="M42 215l28 8 28-8v26l-28 8-28-8z" fill="#fff"/></g>${kid(190,'#FF69B4')}<path d="M205 235l35-45 9 7-35 45-11 4z" fill="#FFD43B"/><g class="float">${kid(310,'#FF8736')}<circle cx="345" cy="205" r="15" fill="#7928CA" stroke="#fff" stroke-width="3"/></g></svg></div></div>`;
const faq=[['Is it free?','Some content will be free and some premium. Prices are not set yet.'],['Do you ship products?','No. Everything is digital, so there is no delivery.'],['Can a child buy things?','The plan is that every child purchase needs a parent’s approval.'],['Can I sign up now?','Parents can sign up once the online account service is connected.']];
const home=()=>hero
+guides+ages
+sec('kids','Kids Zone','For ages 2 to 15, with content chosen by age. Opening soon.',[['🎬','Video Place','Cartoons, rhymes, bedtime stories and lessons.'],['🎮','Game Place','Memory, maths, word and puzzle games.'],['🎨','Creative Place','Colouring, drawing and printable challenges.'],['📚','Kids Digital Shop','Storybooks, workbooks and summer packs.']])
+sec('comics','PROGALAXY Comics','Every Page Has an Adventure! Our originals, plus licensed comics from other creators and publishers.',[['🧒🏾','Milo','A curious, funny boy who lands in hilarious situations.'],['👧🏾','Luna','A creative girl who draws and solves problems.'],['👽','Zippy','A friendly alien with unusual ideas.'],['✍🏾','Guest creators','Adventure, mystery, science, superhero and more.']])
+sec('store','Adults Store','Digital resources for mothers and families.',[['🏠','Home and parenting','Home management and meal planning.'],['💰','Family finance','Budget trackers and planners.'],['💼','Business','Templates and workbooks for women starting out.']])
+sec('parents','Parent Zone','Planned controls for grown-ups.',[['👶','Child profiles','Private profiles with age settings.'],['✅','Purchase approval','You decide what gets bought.'],['📊','Activity','See what your child has been doing.']])
+sec('how','How it works','',[['1️⃣','Create a parent account','Verify your email.'],['2️⃣','Add your child','Choose an age group.'],['3️⃣','Explore','Enjoy free content or approve premium items.']])
+sec('safety','Safety','Children will use profiles managed by a parent. There will be no public child profiles.')
+`<section class="wrap" id="faq"><h2>Questions</h2>${faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</section>`;
const pages={
about:['About us','PROGALAXY is a digital platform for children, parents and adults, currently being built.'],
contact:['Contact us','A public contact email has not been set up yet. It will appear here before launch.'],
privacy:['Privacy Policy','Draft. When accounts are connected, your name, email and password are sent to Supabase, our account provider. A full policy is needed before launch.'],
children:['Children’s Privacy','Draft. This preview collects no information from children. Parental consent rules must be written before launch.'],
terms:['Terms and Conditions','Draft. Nothing can be bought or licensed through this preview.'],
cookies:['Cookie Policy','This preview sets no cookies of its own. Fonts load from Google Fonts.'],
refunds:['Refund Policy','Draft. No payments are taken yet. Refund rules will be published before sales begin.']};
const forms={signup:['Create a parent account',['name','email','password']],login:['Login',['email','password']],forgot:['Reset your password',['email']],newpass:['Choose a new password',['password']]};
const labels={name:'Your name',email:'Email',password:'Password (8 or more characters)'};
function form(k){const[h,f]=forms[k];return`<section class="wrap"><h2>${h}</h2><p>${db?'For parents and adults.':'Accounts are not switched on yet. Nothing you type is sent.'}</p><form>${f.map(n=>`<input type="${n=='name'?'text':n}" aria-label="${labels[n]}" placeholder="${labels[n]}" required ${n=='password'?'minlength="8"':''}>`).join('')}<button class="btn alt" data-k="${k}">${{signup:'Create account',login:'Login',forgot:'Send reset link',newpass:'Save password'}[k]}</button><p id="msg" role="status"></p>${k=='login'?'<a href="#forgot">Forgot password?</a>':''}</form></section>`}
const app=document.getElementById('app');let shown='';
function route(){const h=location.hash.slice(1)||'home';
const view=forms[h]?h:pages[h]?h:'home';
if(view!==shown){shown=view;app.innerHTML=forms[view]?form(view):pages[view]?sec(view,...pages[view]):home();scrollTo(0,0)}
if(view=='home'&&h!='home')document.getElementById(h)?.scrollIntoView()}
app.addEventListener('submit',async e=>{e.preventDefault();const m=document.getElementById('msg');if(!db){m.textContent='Accounts are not switched on yet.';return}
const k=e.target.querySelector('button').dataset.k,q=s=>e.target.querySelector(`[aria-label^="${s}"]`)?.value,email=q('Email'),password=q('Password'),to=location.href.split('#')[0];m.textContent='Please wait…';
try{const r=k=='signup'?await db.auth.signUp({email,password,options:{data:{name:q('Your name')},emailRedirectTo:to}}):k=='login'?await db.auth.signInWithPassword({email,password}):k=='forgot'?await db.auth.resetPasswordForEmail(email,{redirectTo:to}):await db.auth.updateUser({password});
if(r.error)throw r.error;m.textContent={signup:'Check your email to confirm your account.',login:'You are logged in.',forgot:'Check your email for the reset link.',newpass:'Your password is changed.'}[k];
if(k=='login')m.insertAdjacentHTML('beforeend',' <button type="button" class="btn" data-out>Logout</button>')}catch(x){m.textContent=x.message}});
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.pal)document.getElementById('bubble').textContent=talk[d.pal][0];
if(d.age)document.getElementById('agetip').textContent=ageTips[d.age];
if('out'in d){await db.auth.signOut();document.getElementById('msg').textContent='You are logged out.'}});
db?.auth.onAuthStateChange(ev=>{if(ev=='PASSWORD_RECOVERY'){shown='newpass';app.innerHTML=form('newpass')}});
addEventListener('hashchange',route);route();
