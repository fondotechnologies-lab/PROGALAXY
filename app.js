/* PROGALAXY app. Only the publishable key belongs here, never a secret or service_role key. */
const db = window.supabase ? window.supabase.createClient('https://iswiscendnqqozpkjnnx.supabase.co', 'sb_publishable_lRIFh6mIPuOIUvTQoK4hWg_xS1_bAPF') : null;
const app = document.getElementById('app'), $ = id => document.getElementById(id);
let user = null, timers = [];
const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const label = t => `<span class="section-label">${t}</span>`;
const link = (t, to, c = 'primary-button') => `<a href="#${to}" class="${c}">${t}</a>`;
const svg = d => `<svg viewBox="0 0 40 40" width="48" height="48" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="${d}"/></svg>`;
const STAR = 'M20 2l5 12 13 1-10 9 3 13-11-7-11 7 3-13L2 15l13-1z';
const ICONS = { 'Space Theatre': 'M4 7h32v26H4zM15 13l13 7-13 7z', 'Videos & Stories': 'M4 7h32v26H4zM15 13l13 7-13 7z', 'Star Catcher': STAR, 'Games': 'M7 12h26l5 18-6 2-7-7H15l-7 7-6-2z', 'Creative Place': 'M5 35l3-10L28 5l7 7-20 20z' };
const art = t => svg(ICONS[t] || 'M20 8a12 12 0 100 24 12 12 0 100-24zM3 26l2 4 32-16-2-4z');
const soon = '<span class="coming-label">Coming soon</span>';
const intro = (l, t, d) => `<section class="welcome-section">${label(l)}<h1>${t}</h1><p>${d}</p></section>`;
const block = (h, body) => `<section class="welcome-section"><h2>${h}</h2>${body}</section>`;
// card: [icon, title, text, destination]
const cards = list => `<section class="experience-grid">${list.map(([i, t, d, to]) => {
  const inner = `<div class="card-illustration">${art(t)}</div><h3>${t}</h3><p>${d}</p>${to ? '<span class="card-link">Explore</span>' : soon}`;
  return to ? `<a href="#${to}" class="experience-card">${inner}</a>` : `<div class="experience-card">${inner}</div>`;
}).join('')}</section>`;
const tiles = list => `<div class="genre-grid">${list.map(t => `<div class="genre-card"><h3>${t}</h3></div>`).join('')}</div>`;

const header = () => `<header class="top-nav"><a href="#home" class="brand"><img class="brand-icon" src="pg-logo.jpg" alt="">PROGALAXY</a>
<a href="#${user ? 'zones' : 'login'}" class="nav-login">${user ? 'My Zones' : 'Log in'}</a></header>`;
const footer = () => `<footer class="site-footer"><div class="footer-brand">PROGALAXY</div><p>A Universe of Fun, Learning & Creativity.</p><p><b>by FONDO-TECH</b></p><p><a href="mailto:fondotechnologies@gmail.com">fondotechnologies@gmail.com</a></p>
<div class="footer-links">${['about', 'contact', 'privacy', 'terms', 'cookies', 'refunds', 'faq'].map(k => `<a href="#${k}">${pages[k][0]}</a>`).join('')}</div></footer>`;

const tile = (cls, img, t, d, to) => `<a href="#${to}" class="tile ${cls}"><img src="pg-${img}.jpg" alt=""><span><b>${t}</b><small>${d}</small></span></a>`;
const row = (t, d, to) => `<a href="#${to}" class="row-link">${art(t)}<span><b>${t}</b><small>${d}</small></span></a>`;
const home = () => `<section class="space-hero"><div class="scene"><img src="pg-hero.jpg" alt="Planets and a space station above Earth"><canvas id="earth" width="360" height="130" aria-hidden="true"></canvas></div>
<div class="hero-text"><span class="pill">A Universe of Fun, Learning & Creativity</span><h1>Big Adventures.<br><span>Infinite Discoveries.</span></h1>
<p>Explore games, comics, space stories and more, all in one place.</p>${link('Explore Our Universe', 'children')}${link('Watch Intro', 'intro', 'secondary-button')}</div></section>
<section class="tiles">${tile('t1', 'kids', 'Kids Zone', 'Games, videos, learning', 'children')}${tile('t2', 'comics', 'Comics', 'Read, explore, enjoy', 'comics')}${tile('t3', 'store', 'Adults Store', 'Guides, templates, tools', 'adults')}${tile('t4', 'parent', 'Parent Zone', 'Manage and protect', 'parent')}</section>
<section class="panel"><h2>What will you explore today?</h2><img class="city" src="pg-city.jpg" alt="">${row('Space Theatre', 'Watch space stories', 'theatre')}${row('Star Catcher', 'Play a quick game', 'star-catcher')}${row('Planet Explorer', 'Discover the planets', 'planets')}${row('Creative Place', 'Coming soon', 'creative')}${link('Start Exploring', 'children')}</section>
<section class="panel family"><img src="pg-planet.jpg" alt=""><span class="pill">FOR FAMILIES</span><h2>Safe. Fun.<br>Educational.</h2><p>A friendly place for children and parents.</p>${link('Create Account', 'signup')}</section>`;

// Turning Earth: a noise map wrapped around a large sphere
function spinEarth() {
  const c = $('earth'); if (!c) return;
  const g = c.getContext('2d'), W = 256, map = new Float32Array(W * W);
  for (let size = 64, amp = 1; size >= 4; size /= 2, amp /= 2) {
    const n = W / size, v = Array.from({ length: n * n }, Math.random), at = (x, y) => v[(y % n) * n + (x % n)];
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
      const i = x / size | 0, j = y / size | 0, fx = x / size - i, fy = y / size - j;
      map[y * W + x] += amp * ((at(i, j) * (1 - fx) + at(i + 1, j) * fx) * (1 - fy) + (at(i, j + 1) * (1 - fx) + at(i + 1, j + 1) * fx) * fy);
    }
  }
  const R = 300, img = g.createImageData(360, 130), pts = [];
  for (let y = 0; y < 130; y++) for (let x = 0; x < 360; x++) {
    const nx = (x - 220) / R, ny = (y - 14 - R) / R, q = 1 - nx * nx - ny * ny;
    if (q <= 0) continue;
    const nz = Math.sqrt(q);
    pts.push([(y * 360 + x) * 4, Math.atan2(nx, nz) * 160, (Math.asin(ny) + 1.6) * 220 | 0, Math.max(.18, .25 - nx * .2 - ny * .75), Math.pow(1 - nz, 3)]);
  }
  let turn = 0;
  const draw = () => {
    turn += .6;
    for (const [p, u, v, light, rim] of pts) {
      const h = map[(v & 255) * W + ((u + turn + 1000) & 255)];
      const [r, gr, b] = h > 1.22 ? [225, 235, 245] : h > 1.02 ? [50, 120, 85] : [18, 65, 150];
      img.data[p] = r * light + 60 * rim; img.data[p + 1] = gr * light + 160 * rim; img.data[p + 2] = b * light + 255 * rim; img.data[p + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  };
  draw();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timers.push(setInterval(draw, 60));
}

const ages = ['2–3', '4–5', '6–7', '8–9', '10–12', '13–15'];
const planets = [['Mercury', 'The closest planet to the Sun.'], ['Venus', 'The hottest planet.'], ['Earth', 'The only planet known to have life.'], ['Mars', 'The Red Planet.'], ['Jupiter', 'The largest planet.'], ['Saturn', 'Famous for its rings.'], ['Uranus', 'It spins on its side.'], ['Neptune', 'Distant, cold and windy.']];
const stories = [['Trip to the Moon', ['Our spaceship is leaving Earth.', 'The Moon is getting closer.', 'We have arrived at the Moon!']], ['Visit the Giants', ['We fly to the outer Solar System.', 'Jupiter is enormous!', 'Look at Saturn and its rings.']], ['The Busy Sun', ['The Sun is our nearest star.', 'It gives Earth light and warmth.', 'The planets travel around it.']]];

const greeting = () => `Hi ${(user?.user_metadata?.name || 'explorer').split(' ')[0]}! I'm Zippy. Welcome to PROGALAXY! Where shall we fly today?`;
function speak() {
  const done = () => document.body.classList.remove('talking'), text = greeting();
  document.body.classList.add('talking'); setTimeout(done, text.length * 80);
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.pitch = 1.4; u.onend = done; speechSynthesis.speak(u);
}
const OPEN = ['home', 'intro', 'login', 'signup', 'forgot', 'newpass', 'about', 'contact', 'privacy', 'terms', 'cookies', 'refunds', 'faq'];
let ready = !db;
const views = {
  home,
  zones: () => `<section class="welcome-screen"><button class="zbot" id="hello" aria-label="Hear Zippy again"><img src="zippy.png" alt="Zippy the robot"><i class="mouth"><b></b></i></button>
<p class="bubble">${esc(greeting())}</p><div class="portals">
<a class="portal kid" href="kids.html"><i></i><b>KIDS ZONE</b><small>Games, stories and comics</small></a>
<button class="portal adult" id="adult"><img src="pg-store.jpg" alt=""><b>ADULT ZONE</b><small>Guides, planners and tools</small></button></div>
<div id="gate"></div><p class="small-links"><a href="#account">My account</a></p></section>`,
  intro: () => intro('WATCH INTRO', 'Welcome to PROGALAXY', '') + '<section class="welcome-section"><video class="welcome-video" src="welcome.mp4" poster="welcome.jpg" controls playsinline></video></section>',
  children: () => intro('WELCOME, EXPLORER', 'Your Adventure Starts Here', 'Choose your age range.') +
    `<section class="age-selector"><div class="age-grid">${ages.map(a => `<button class="age-button" data-age="${a}">Ages ${a}</button>`).join('')}</div></section>` +
    cards([['', 'Videos & Stories', 'Short space stories.', 'theatre'], ['', 'Games', 'Play and think.', 'games'], ['', 'Creative Place', 'Drawing and colouring.'], ['', 'Kids Digital Shop', 'Activity books and printables.'], ['', 'Summer Fun', 'Holiday activities.']]),
  games: () => intro('GAME UNIVERSE', 'Play. Think. Discover.', '') + cards([['', 'Star Catcher', 'Catch stars in 30 seconds.', 'star-catcher'], ['', 'Memory Challenge', 'Match the pairs.'], ['', 'Math Challenge', 'Practise numbers.']]),
  comics: () => intro('PROGALAXY COMICS', 'Every Page Has an Adventure!', `Originals and comics from other creators. ${soon}`) +
    block('Genres', tiles(['Adventure', 'Funny', 'Superhero', 'Fantasy', 'Educational', 'Friendship', 'Mystery', 'Animals', 'Bedtime', 'Science', 'Action', 'School Life'])) +
    cards([['M', 'Milo', 'A curious, funny adventurer.'], ['L', 'Luna', 'A creative problem-solver.'], ['Z', 'Nova', 'A curious alien explorer.']]),
  adults: () => !user ? intro('ADULT ZONE', 'Please log in', link('Log in', 'login')) : intro('THE ADULTS STORE', 'Useful Resources for Everyday Life.', `Digital products only. ${soon}`) +
    block('Categories', tiles(['Home', 'Parenting', 'Family Finance', 'Meal Planning', 'Self-Care', 'Homeschooling', 'Business', 'Productivity', 'Personal Growth'])) +
    block('Collections', tiles(['Working Mothers', 'Stay-at-Home Mothers', 'Single Mothers', 'Mothers with Young Children', 'Women Starting Businesses'])),
  parent: () => intro('PARENT ZONE', 'Your Family Space.', user ? 'Family tools are on the way.' : `${link('Log in', 'login')}${link('Create Account', 'signup', 'secondary-button')}`) +
    cards([['', 'Child Profiles', 'Set each child’s age.'], ['', 'Purchase Approvals', 'You decide what is bought.'], ['', 'Purchases', 'Your digital products.']]),
  planets: () => intro('PLANET EXPLORER', 'Our Solar System', 'Tap a planet.') +
    `<section class="age-selector"><div class="planet-grid">${planets.map((p, i) => `<button class="planet-button" data-planet="${i}"><span class="planet-symbol"></span>${p[0]}</button>`).join('')}</div><div class="planet-fact" id="fact">Which planet first?</div></section>`,
  theatre: () => intro('SPACE THEATRE', 'Choose Your Adventure', '') +
    `<section class="age-selector"><div class="age-grid">${stories.map((s, i) => `<button class="age-button" data-story="${i}">${s[0]}</button>`).join('')}</div><div class="story-screen" id="screen">Pick a story.</div></section>`,
  'star-catcher': () => intro('STAR CATCHER', 'Catch the Stars', 'You have 30 seconds.') +
    `<section class="coming-soon"><div class="game-container"><div class="game-score"><span>Score: <b id="score">0</b></span><span>Time: <b id="time">30</b>s</span></div><div class="game-field" id="field"><div class="game-instructions"><button class="primary-button" id="start">Start Game</button></div></div></div></section>`,
  account: () => user ? intro('YOUR DASHBOARD', `Welcome, ${esc(user.user_metadata?.name || 'explorer')}!`, 'Parents and kids, watch this together.') +
    `<section class="welcome-section"><video class="welcome-video" src="welcome.mp4" poster="welcome.jpg" controls playsinline preload="metadata"></video></section>` +
    block('What is PROGALAXY?', '<p>A space-themed place where children discover through stories and play, and parents find family resources.</p>') +
    block('Kids, start here', '<p>Watch a space story, catch some stars or visit a planet.</p>') +
    cards([['', 'Space Theatre', 'Watch a story.', 'theatre'], ['', 'Star Catcher', 'Play a game.', 'star-catcher'], ['', 'Planet Explorer', 'Meet the planets.', 'planets']]) +
    block('Parents, this is for you', '<p>Your account is ready. Child profiles, purchase approval, comics and the family store are still being built.</p>' + link('Parent Zone', 'parent')) +
    `<section class="welcome-section"><button class="secondary-button" id="logout">Log Out</button></section>` : intro('YOUR DASHBOARD', 'Please log in', link('Log in', 'login'))
};
const pages = {
  faq: ['FAQ', 'Is it free? Everything available today is free. Is anything shipped? No, PROGALAXY is digital only. Do children need an account? No, accounts are for parents.'],
  about: ['About', 'PROGALAXY brings together children’s learning and fun with useful digital resources for adults.'],
  contact: ['Contact', 'PROGALAXY is by FONDO-TECH. For questions and support, email <a href="mailto:fondotechnologies@gmail.com">fondotechnologies@gmail.com</a>'],
  privacy: ['Privacy', 'Account names, emails and passwords are processed by Supabase, our account provider. Fonts load from Google.'],
  terms: ['Terms', 'Accounts are for adults. Current stories and games are free for family use.'],
  cookies: ['Cookies', 'Login details are kept in your browser’s storage. We set no advertising cookies.'],
  refunds: ['Refunds', 'Nothing is sold yet, so no payments are taken.']
};

const forms = { signup: ['Create Your Account', ['name', 'email', 'password'], 'Create Account'], login: ['Welcome Back', ['email', 'password'], 'Log In'], forgot: ['Reset Your Password', ['email'], 'Send Reset Link'], newpass: ['Choose a New Password', ['password'], 'Update Password'] };
const authPage = k => { const [title, fields, btn] = forms[k]; return `<section class="auth-card"><h1>${title}</h1><form id="auth-form" data-auth="${k}">
${fields.map(f => `<label>${f[0].toUpperCase() + f.slice(1)}<input name="${f}" type="${f === 'name' ? 'text' : f}" required ${f === 'password' ? 'minlength="8"' : ''}></label>`).join('')}
<button class="primary-button auth-submit">${btn}</button><p id="msg" role="status"></p></form>
<div class="auth-links">${k === 'login' ? '<a href="#signup">Create an account</a><a href="#forgot">Forgot password?</a>' : '<a href="#login">Log in</a>'}</div></section>`; };

function route() {
  timers.forEach(clearInterval); timers = [];
  let k = location.hash.slice(1) || 'home';
  if (!ready) return;
  if (!user && !OPEN.includes(k)) { location.replace('#signup'); k = 'signup'; }
  window.speechSynthesis?.cancel(); document.body.classList.remove('talking');
  if (k === 'children') { location.replace('kids.html'); return; }
  const body = forms[k] ? authPage(k) : pages[k] ? intro('PROGALAXY', ...pages[k]) : (views[k] || home)();
  if (k === 'zones') app.innerHTML = `<main>${body}</main>`;
  else app.innerHTML = location.search.includes('kid=1') ? `<main><section class="welcome-section"><a class="primary-button" href="kids.html">Back to Kids Zone</a></section>${body}</main>` : header() + `<main>${body}</main>` + footer();
  scrollTo(0, 0);
  spinEarth();
  if (k === 'zones') speak();
}

function startGame() {
  let score = 0, left = 30;
  const field = $('field'); field.innerHTML = ''; $('score').textContent = 0; $('time').textContent = left;
  timers.forEach(clearInterval);
  const spawn = setInterval(() => {
    const s = document.createElement('button');
    s.className = 'game-star'; s.innerHTML = svg(STAR); s.setAttribute('aria-label', 'Catch star');
    s.style.left = Math.random() * 80 + '%'; s.style.top = Math.random() * 80 + '%';
    s.onclick = () => { $('score').textContent = ++score; s.remove(); };
    field.appendChild(s); setTimeout(() => s.remove(), 1200);
  }, 650);
  const clock = setInterval(() => {
    $('time').textContent = --left;
    if (left > 0) return;
    timers.forEach(clearInterval);
    field.innerHTML = `<div class="game-instructions"><h2>You caught ${score} stars!</h2><button class="primary-button" id="start">Play Again</button></div>`;
  }, 1000);
  timers = [spawn, clock];
}

let story, scene;
app.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.age) { app.querySelectorAll('[data-age]').forEach(x => x.classList.toggle('selected', x === b)); }
  if (d.planet) $('fact').innerHTML = `<h2>${planets[d.planet][0]}</h2><p>${planets[d.planet][1]}</p>`;
  if (d.story || b.id === 'next') {
    if (d.story) { story = stories[d.story]; scene = 0; } else scene++;
    const line = story[1][scene];
    $('screen').innerHTML = line ? `${label(story[0])}<h2>${line}</h2><button class="primary-button" id="next">Next</button>` : '<h2>Adventure complete!</h2>';
  }
  if (b.id === 'hello') speak();
  if (b.id === 'start') startGame();
  if (b.id === 'adult') $('gate').innerHTML = '<p>Grown-ups only. What is 8 times 7?</p>' + [54, 56, 63].map(n => `<button class="primary-button" data-sum="${n}">${n}</button>`).join('');
  if (d.sum === '56') location.hash = 'adults';
  if (b.id === 'logout') { await db.auth.signOut(); location.hash = 'home'; }
});

app.addEventListener('submit', async e => {
  e.preventDefault();
  const kind = e.target.dataset.auth, msg = $('msg'), button = e.target.querySelector('button');
  if (!db) { msg.textContent = 'Account service unavailable. Check your internet and refresh.'; return; }
  const { name, email, password } = Object.fromEntries(new FormData(e.target));
  const back = location.origin + location.pathname;
  button.disabled = true; msg.textContent = 'Please wait…';
  try {
    const result = kind === 'signup' ? await db.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: back } })
      : kind === 'login' ? await db.auth.signInWithPassword({ email, password })
      : kind === 'forgot' ? await db.auth.resetPasswordForEmail(email, { redirectTo: back })
      : await db.auth.updateUser({ password });
    if (result.error) throw result.error;
    if (kind === 'login' || kind === 'signup') { user = result.data.user; location.hash = 'zones'; return; }
    msg.textContent = { forgot: 'If that email is registered, a reset link is on its way.', newpass: 'Password updated.' }[kind];
  } catch (error) { msg.textContent = error.message; }
  button.disabled = false;
});

let recovering = false;
db?.auth.onAuthStateChange((event, session) => {
  const changed = user?.id !== session?.user?.id;
  user = session?.user || null;
  if (event === 'PASSWORD_RECOVERY') { recovering = true; location.hash = 'newpass'; route(); }
  else if (changed && !recovering) route();
});
addEventListener('hashchange', route);
if (db) db.auth.getSession().then(({ data }) => { user = data.session?.user || null; ready = true; route(); });
route();
