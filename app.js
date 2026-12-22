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

const header = () => `<header class="top-nav"><a href="#home" class="brand"><span class="brand-icon">${svg(STAR)}</span>PROGALAXY</a>
<a href="#${user ? 'account' : 'login'}" class="nav-login">${user ? 'Dashboard' : 'Log in'}</a>
<nav class="nav-links"><a href="#home">Home</a><a href="#children">Kids Zone</a><a href="#comics">Comics</a><a href="#adults">Adults Store</a><a href="#parent">Parents</a></nav></header>`;
const footer = () => `<footer class="site-footer"><div class="footer-brand">PROGALAXY</div><p>A Universe of Fun, Learning & Creativity.</p>
<div class="footer-links">${['about', 'contact', 'privacy', 'terms', 'cookies', 'refunds'].map(k => `<a href="#${k}">${pages[k][0]}</a>`).join('')}</div></footer>`;

const home = () => `<section class="galaxy-hero"><div><span class="hero-label">A UNIVERSE OF POSSIBILITIES</span>
<h1>Big Adventures.<br><span>Infinite Discoveries.</span></h1><p>Watch space stories, catch stars and explore the planets.</p>
<div class="hero-buttons">${link('Explore Kids Zone', 'children')}${link('Create Account', 'signup', 'secondary-button')}</div></div>
<div class="hero-universe"><div class="orbit-ring ring-one"></div><div class="orbit-ring ring-two"></div><div class="hero-sun"></div>
${['one', 'two', 'three', 'four'].map(n => `<div class="planet planet-${n}"></div>`).join('')}
${['one', 'two', 'three'].map(n => `<div class="floating-star star-${n}">${svg(STAR)}</div>`).join('')}</div></section>
${block('What will you discover today?', '')}
${cards([['', 'Space Theatre', 'Short space stories.', 'theatre'], ['', 'Star Catcher', 'A 30-second game.', 'star-catcher'], ['', 'Planet Explorer', 'Facts about eight planets.', 'planets'], ['', 'Kids Zone', 'Choose an age and explore.', 'children']])}
<section class="parent-message">${label('FOR PARENTS')}<h2>Made with families in mind.</h2><p>Child profiles and purchase approval are being built.</p>${link('Get Started', 'signup')}</section>`;

const ages = ['2–3', '4–5', '6–7', '8–9', '10–12', '13–15'];
const planets = [['Mercury', 'The closest planet to the Sun.'], ['Venus', 'The hottest planet.'], ['Earth', 'The only planet known to have life.'], ['Mars', 'The Red Planet.'], ['Jupiter', 'The largest planet.'], ['Saturn', 'Famous for its rings.'], ['Uranus', 'It spins on its side.'], ['Neptune', 'Distant, cold and windy.']];
const stories = [['Trip to the Moon', ['Our spaceship is leaving Earth.', 'The Moon is getting closer.', 'We have arrived at the Moon!']], ['Visit the Giants', ['We fly to the outer Solar System.', 'Jupiter is enormous!', 'Look at Saturn and its rings.']], ['The Busy Sun', ['The Sun is our nearest star.', 'It gives Earth light and warmth.', 'The planets travel around it.']]];

const views = {
  home,
  children: () => intro('WELCOME, EXPLORER', 'Your Adventure Starts Here', 'Choose your age range.') +
    `<section class="age-selector"><div class="age-grid">${ages.map(a => `<button class="age-button" data-age="${a}">Ages ${a}</button>`).join('')}</div></section>` +
    cards([['', 'Videos & Stories', 'Short space stories.', 'theatre'], ['', 'Games', 'Play and think.', 'games'], ['', 'Creative Place', 'Drawing and colouring.'], ['', 'Kids Digital Shop', 'Activity books and printables.'], ['', 'Summer Fun', 'Holiday activities.']]),
  games: () => intro('GAME UNIVERSE', 'Play. Think. Discover.', '') + cards([['', 'Star Catcher', 'Catch stars in 30 seconds.', 'star-catcher'], ['', 'Memory Challenge', 'Match the pairs.'], ['', 'Math Challenge', 'Practise numbers.']]),
  comics: () => intro('PROGALAXY COMICS', 'Every Page Has an Adventure!', `Originals and comics from other creators. ${soon}`) +
    block('Genres', tiles(['Adventure', 'Funny', 'Superhero', 'Fantasy', 'Educational', 'Friendship', 'Mystery', 'Animals', 'Bedtime', 'Science', 'Action', 'School Life'])) +
    cards([['M', 'Milo', 'A curious, funny adventurer.'], ['L', 'Luna', 'A creative problem-solver.'], ['Z', 'Zippy', 'A friendly magical alien.']]),
  adults: () => intro('THE ADULTS STORE', 'Useful Resources for Everyday Life.', `Digital products only. ${soon}`) +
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
  about: ['About', 'PROGALAXY brings together children’s learning and fun with useful digital resources for adults.'],
  contact: ['Contact', 'Our support email will be listed here soon.'],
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
  const k = location.hash.slice(1) || 'home';
  const body = forms[k] ? authPage(k) : pages[k] ? intro('PROGALAXY', ...pages[k]) : (views[k] || home)();
  app.innerHTML = header() + `<main>${body}</main>` + footer();
  scrollTo(0, 0);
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
  if (b.id === 'start') startGame();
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
    if (kind === 'login' || kind === 'signup') { user = result.data.user; location.hash = 'account'; return; }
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
route();
