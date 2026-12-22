/* =========================================================
   PROGALAXY
   A Universe of Fun, Learning & Creativity.
   Frontend application
========================================================= */

/* SUPABASE CONFIGURATION */
const SUPABASE_URL = 'https://iswiscendnqqozpkjnnx.supabase.co';

const SUPABASE_ANON_KEY =
    'sb_publishable_lRIFh6mIPuOIUvTQoK4hWg_xS1_bAPF';

const db = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const app = document.getElementById('app');

const $ = id => document.getElementById(id);

let currentUser = null;
let selectedAge = localStorage.getItem('pg-age') || '';
let gameTimer = null;
let gameScore = 0;
let gameActive = false;


/* =========================================================
   HELPERS
========================================================= */

function escapeHTML(value = '') {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[char]);
}

function go(page) {
    location.hash = page;
}

function button(label, destination, className = 'primary-button') {
    return `
        <a href="#${destination}" class="${className}">
            ${label}
        </a>
    `;
}

function pageTitle(label, title, description = '') {
    return `
        <section class="welcome-section">
            <span class="section-label">${label}</span>
            <h1>${title}</h1>
            <p>${description}</p>
        </section>
    `;
}

function comingSoon(title, description) {
    return `
        <section class="coming-soon">
            <div class="coming-icon">✦</div>
            <span class="section-label">COMING SOON</span>
            <h2>${title}</h2>
            <p>${description}</p>
            <a href="#home" class="primary-button">Return Home</a>
        </section>
    `;
}

function showMessage(message, type = 'info') {
    const old = document.querySelector('.pg-notice');

    if (old) old.remove();

    const notice = document.createElement('div');
    notice.className = `pg-notice ${type}`;
    notice.textContent = message;

    document.body.appendChild(notice);

    setTimeout(() => notice.remove(), 4500);
}


/* =========================================================
   MAIN NAVIGATION
========================================================= */

function header() {
    return `
        <header class="top-nav">

            <a href="#home" class="brand">
                <span class="brand-icon">✦</span>
                <span>PROGALAXY</span>
            </a>

            <nav class="nav-links">
                <a href="#home">Home</a>
                <a href="#children">Kids Zone</a>
                <a href="#comics">Comics</a>
                <a href="#adults">Adults Store</a>
                <a href="#parent">Parents</a>
            </nav>

            <div class="nav-actions">
                ${
                    currentUser
                    ? `<a href="#account" class="nav-login">My Account</a>`
                    : `<a href="#login" class="nav-login">Log in</a>`
                }
            </div>

        </header>
    `;
}

function footer() {
    return `
        <footer class="site-footer">

            <div class="footer-brand">PROGALAXY</div>

            <p>A Universe of Fun, Learning & Creativity.</p>

            <div class="footer-links">
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
                <a href="#privacy">Privacy</a>
                <a href="#terms">Terms</a>
                <a href="#refunds">Refund Policy</a>
            </div>

            <p class="copyright">
                © ${new Date().getFullYear()} PROGALAXY.
                All rights reserved.
            </p>

        </footer>
    `;
}


/* =========================================================
   HOMEPAGE
========================================================= */

function home() {
    return `
        ${header()}

        <main class="home-page">

            <section class="galaxy-hero">

                <div class="hero-content">

                    <span class="hero-label">
                        A UNIVERSE OF POSSIBILITIES
                    </span>

                    <h1>
                        Big Adventures.<br>
                        <span>Infinite Discoveries.</span>
                    </h1>

                    <p>
                        Explore exciting games, discover amazing stories,
                        read digital comics and unlock a universe of
                        creativity. There is something special for everyone.
                    </p>

                    <div class="hero-buttons">
                        <a href="#children" class="primary-button">
                            Explore Kids Zone
                        </a>

                        <a href="#signup" class="secondary-button">
                            Create Account
                        </a>
                    </div>

                    <div class="hero-note">
                        A Universe of Fun, Learning & Creativity.
                    </div>

                </div>

                <div class="hero-universe">

                    <div class="hero-sun"></div>

                    <div class="planet planet-one"></div>
                    <div class="planet planet-two"></div>
                    <div class="planet planet-three"></div>
                    <div class="planet planet-four"></div>

                    <div class="orbit-ring ring-one"></div>
                    <div class="orbit-ring ring-two"></div>

                    <div class="floating-star star-one">✦</div>
                    <div class="floating-star star-two">✧</div>
                    <div class="floating-star star-three">✦</div>

                </div>

            </section>

            <section class="welcome-section">

                <span class="section-label">
                    WELCOME TO YOUR UNIVERSE
                </span>

                <h2>One Galaxy. Endless Experiences.</h2>

                <p>
                    From children's entertainment and digital comics
                    to useful resources for adults, PROGALAXY brings
                    different digital experiences together.
                </p>

            </section>

            <section class="experience-grid">

                <a href="#children" class="experience-card kids-card">

                    <div class="card-illustration">✦</div>

                    <span class="card-tag">EXPLORE & PLAY</span>

                    <h3>Kids Zone</h3>

                    <p>
                        Discover games, videos, learning activities,
                        creative challenges and digital resources.
                    </p>

                    <span class="card-link">Explore Kids Zone →</span>

                </a>

                <a href="#comics" class="experience-card comics-card">

                    <div class="card-illustration">◈</div>

                    <span class="card-tag">READ AMAZING STORIES</span>

                    <h3>Digital Comics</h3>

                    <p>
                        Discover adventures, superheroes, fantasy,
                        funny stories and comics from different creators.
                    </p>

                    <span class="card-link">Explore Comics →</span>

                </a>

                <a href="#adults" class="experience-card adults-card">

                    <div class="card-illustration">◇</div>

                    <span class="card-tag">RESOURCES FOR EVERYDAY LIFE</span>

                    <h3>Adults Store</h3>

                    <p>
                        Explore useful digital guides, planners,
                        templates and resources for everyday life.
                    </p>

                    <span class="card-link">Visit Adults Store →</span>

                </a>

                <a href="#parent" class="experience-card parent-card">

                    <div class="card-illustration">✧</div>

                    <span class="card-tag">FAMILY EXPERIENCE</span>

                    <h3>Parent Zone</h3>

                    <p>
                        Manage your family experience, children's
                        profiles and parent-approved purchases.
                    </p>

                    <span class="card-link">Explore Parent Zone →</span>

                </a>

            </section>

            <section class="discover-section">

                <span class="section-label">
                    THE GALAXY IS WAITING
                </span>

                <h2>What will you discover today?</h2>

                <div class="discover-grid">

                    <div class="discover-item">
                        <div class="discover-icon">✧</div>
                        <h3>Watch</h3>
                        <p>Enjoy entertaining and educational videos.</p>
                    </div>

                    <div class="discover-item">
                        <div class="discover-icon">◈</div>
                        <h3>Play</h3>
                        <p>Challenge your mind with exciting games.</p>
                    </div>

                    <div class="discover-item">
                        <div class="discover-icon">✦</div>
                        <h3>Read</h3>
                        <p>Explore stories and digital comics.</p>
                    </div>

                    <div class="discover-item">
                        <div class="discover-icon">◇</div>
                        <h3>Create</h3>
                        <p>Bring your imagination to life.</p>
                    </div>

                </div>

            </section>

            <section class="parent-message">

                <div>
                    <span class="section-label">FOR PARENTS</span>

                    <h2>
                        Adventure for children.<br>
                        Confidence for parents.
                    </h2>

                    <p>
                        PROGALAXY is designed with families in mind.
                        Parents remain in control of children's accounts
                        and purchases.
                    </p>
                </div>

                <a href="#signup" class="primary-button">
                    Get Started
                </a>

            </section>

            ${footer()}

        </main>
    `;
}


/* =========================================================
   KIDS ZONE
========================================================= */

function childrenPage() {
    const ages = [
        '2–3',
        '4–5',
        '6–7',
        '8–9',
        '10–12',
        '13–15'
    ];

    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'WELCOME, EXPLORER',
                'Your Adventure Starts Here',
                'Choose an age range to discover activities and experiences recommended for that stage.'
            )}

            <section class="age-selector">

                <h2>Choose an age range</h2>

                <div class="age-grid">

                    ${ages.map(age => `
                        <button
                            class="age-button ${selectedAge === age ? 'selected' : ''}"
                            data-age="${age}">
                            Ages ${age}
                        </button>
                    `).join('')}

                </div>

                <p class="small-note">
                    This selection helps recommend content.
                    It is not age verification.
                </p>

            </section>

            <section class="experience-grid">

                <a href="#videos" class="experience-card">
                    <div class="card-illustration">▶</div>
                    <h3>Videos & Stories</h3>
                    <p>Cartoons, learning videos, bedtime stories and more.</p>
                    <span class="card-link">Explore →</span>
                </a>

                <a href="#games" class="experience-card">
                    <div class="card-illustration">◈</div>
                    <h3>Games</h3>
                    <p>Puzzles, memory games, maths and brain challenges.</p>
                    <span class="card-link">Play Games →</span>
                </a>

                <a href="#creative" class="experience-card">
                    <div class="card-illustration">✦</div>
                    <h3>Creative Place</h3>
                    <p>Drawing, colouring and creative activities.</p>
                    <span class="card-link">Get Creative →</span>
                </a>

                <a href="#kids-shop" class="experience-card">
                    <div class="card-illustration">◇</div>
                    <h3>Kids Digital Shop</h3>
                    <p>Digital activity books, workbooks and printables.</p>
                    <span class="card-link">Explore Shop →</span>
                </a>

            </section>

            <section class="welcome-section">
                <span class="section-label">SPECIAL COLLECTION</span>
                <h2>Summer Fun</h2>
                <p>
                    Holiday activities, travel games, colouring pages
                    and fun challenges.
                </p>
                <span class="coming-label">Coming soon</span>
            </section>

            ${footer()}

        </main>
    `;
}


/* =========================================================
   AGE SELECTION
========================================================= */

function setupAgeButtons() {
    document.querySelectorAll('[data-age]').forEach(btn => {

        btn.addEventListener('click', () => {

            selectedAge = btn.dataset.age;

            localStorage.setItem('pg-age', selectedAge);

            document.querySelectorAll('[data-age]').forEach(item => {
                item.classList.toggle(
                    'selected',
                    item.dataset.age === selectedAge
                );
            });

            showMessage(
                `Age range selected: ${selectedAge}`,
                'success'
            );

        });

    });
}


/* =========================================================
   COMICS
========================================================= */

function comicsPage() {
    const genres = [
        'Adventure',
        'Funny Stories',
        'Superhero',
        'Fantasy',
        'Educational',
        'Friendship',
        'Mystery',
        'Animal Adventures',
        'Bedtime Stories',
        'Science & Discovery',
        'Action',
        'School Life'
    ];

    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'PROGALAXY COMICS',
                'Every Story Opens a New World.',
                'Discover digital comics from different creators, publishers and story worlds.'
            )}

            <section class="welcome-section">

                <h2>Explore by Genre</h2>

                <div class="genre-grid">

                    ${genres.map(genre => `
                        <div class="genre-card">
                            <span>✦</span>
                            <h3>${genre}</h3>
                        </div>
                    `).join('')}

                </div>

            </section>

            <section class="comic-feature">

                <span class="section-label">PROGALAXY ORIGINALS</span>

                <h2>Meet Our Story Worlds</h2>

                <div class="experience-grid">

                    <div class="experience-card">
                        <div class="card-illustration">M</div>
                        <h3>Milo</h3>
                        <p>
                            A curious, funny and adventurous character
                            who always finds himself in unexpected situations.
                        </p>
                        <span class="coming-label">Coming soon</span>
                    </div>

                    <div class="experience-card">
                        <div class="card-illustration">L</div>
                        <h3>Luna</h3>
                        <p>
                            A creative problem-solver who loves drawing,
                            discovering and exploring.
                        </p>
                        <span class="coming-label">Coming soon</span>
                    </div>

                    <div class="experience-card">
                        <div class="card-illustration">Z</div>
                        <h3>Zippy</h3>
                        <p>
                            A friendly magical alien with a universe
                            of surprises.
                        </p>
                        <span class="coming-label">Coming soon</span>
                    </div>

                </div>

            </section>

            <section class="welcome-section">
                <span class="section-label">MORE STORIES</span>
                <h2>Comics from Different Creators</h2>
                <p>
                    Our library is intended to feature stories from
                    independent creators and publishers as well as
                    PROGALAXY Originals.
                </p>
                <span class="coming-label">Library coming soon</span>
            </section>

            ${footer()}

        </main>
    `;
}


/* =========================================================
   ADULTS STORE
========================================================= */

function adultsPage() {
    const categories = [
        'Home Management',
        'Parenting',
        'Family Finance',
        'Cooking & Meal Planning',
        'Self-Care',
        'Education & Homeschooling',
        'Business',
        'Productivity',
        'Personal Development'
    ];

    return `
        ${header()}

        <main class="page-container adults-page">

            ${pageTitle(
                'THE ADULTS STORE',
                'Useful Resources for Everyday Life.',
                'Discover practical digital products designed to help with home, family, personal growth and business.'
            )}

            <section class="welcome-section">

                <h2>Explore Categories</h2>

                <div class="genre-grid">

                    ${categories.map(category => `
                        <div class="genre-card">
                            <span>◇</span>
                            <h3>${category}</h3>
                        </div>
                    `).join('')}

                </div>

            </section>

            <section class="welcome-section">

                <h2>Collections for Different Lifestyles</h2>

                <div class="experience-grid">

                    <div class="experience-card">
                        <h3>Working Mothers</h3>
                        <p>Resources for balancing work and family life.</p>
                    </div>

                    <div class="experience-card">
                        <h3>Stay-at-Home Mothers</h3>
                        <p>Practical home and family resources.</p>
                    </div>

                    <div class="experience-card">
                        <h3>Single Mothers</h3>
                        <p>Useful planning and everyday-life resources.</p>
                    </div>

                    <div class="experience-card">
                        <h3>Women Starting Businesses</h3>
                        <p>Digital tools for planning and productivity.</p>
                    </div>

                </div>

            </section>

            <section class="welcome-section">
                <span class="coming-label">
                    DIGITAL PRODUCT CATALOGUE COMING SOON
                </span>
                <p>
                    All products in this store are digital.
                    No physical products or shipping.
                </p>
            </section>

            ${footer()}

        </main>
    `;
}


/* =========================================================
   PARENT ZONE
========================================================= */

function parentPage() {

    if (!currentUser) {
        return `
            ${header()}

            <main class="page-container">

                ${pageTitle(
                    'PARENT ZONE',
                    'Your Family Experience Starts Here.',
                    'Sign in or create an account to access parent features.'
                )}

                <section class="welcome-section">
                    <a href="#login" class="primary-button">Log In</a>
                    <a href="#signup" class="secondary-button">Create Account</a>
                </section>

            </main>

            ${footer()}
        `;
    }

    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'PARENT ZONE',
                'Welcome to Your Family Space.',
                'Manage your family experience and account.'
            )}

            <section class="experience-grid">

                <div class="experience-card">
                    <h3>Child Profiles</h3>
                    <p>Child profile management is coming soon.</p>
                    <span class="coming-label">Coming soon</span>
                </div>

                <div class="experience-card">
                    <h3>Purchase Approvals</h3>
                    <p>Parent approval tools are coming soon.</p>
                    <span class="coming-label">Coming soon</span>
                </div>

                <div class="experience-card">
                    <h3>Purchased Products</h3>
                    <p>Your digital purchases will appear here.</p>
                    <span class="coming-label">Coming soon</span>
                </div>

                <div class="experience-card">
                    <h3>Family Settings</h3>
                    <p>Family controls are coming soon.</p>
                    <span class="coming-label">Coming soon</span>
                </div>

            </section>

        </main>

        ${footer()}
    `;
}


/* =========================================================
   VIDEOS AND GAMES
========================================================= */

function videosPage() {
    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'SPACE THEATRE',
                'Stories Worth Watching.',
                'Explore entertaining and educational videos.'
            )}

            ${comingSoon(
                'The Space Theatre Is Preparing',
                'Our video library is being prepared. Check back soon.'
            )}

        </main>

        ${footer()}
    `;
}

function gamesPage() {
    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'GAME UNIVERSE',
                'Play. Think. Discover.',
                'Enjoy fun games and brain challenges.'
            )}

            <section class="experience-grid">

                <div class="experience-card">
                    <h3>Star Catcher</h3>
                    <p>Catch as many stars as possible in 30 seconds.</p>
                    <a href="#star-catcher" class="primary-button">
                        Play Now
                    </a>
                </div>

                <div class="experience-card">
                    <h3>Memory Challenge</h3>
                    <p>Test your memory with matching challenges.</p>
                    <span class="coming-label">Coming soon</span>
                </div>

                <div class="experience-card">
                    <h3>Math Challenge</h3>
                    <p>Practice numbers and problem-solving.</p>
                    <span class="coming-label">Coming soon</span>
                </div>

            </section>

        </main>

        ${footer()}
    `;
}

function creativePage() {
    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'CREATIVE PLACE',
                'Imagine. Create. Explore.',
                'A place for creativity, drawing and fun activities.'
            )}

            ${comingSoon(
                'Your Creative Space Is Coming',
                'Drawing tools, colouring activities and creative challenges are being prepared.'
            )}

        </main>

        ${footer()}
    `;
}

function kidsShopPage() {
    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'KIDS DIGITAL SHOP',
                'Digital Resources for Young Explorers.',
                'Discover digital activity books, colouring books, workbooks and printable games.'
            )}

            ${comingSoon(
                'The Kids Shop Is Coming',
                'Our digital product catalogue is being prepared. Purchases will require parent approval.'
            )}

        </main>

        ${footer()}
    `;
}


/* =========================================================
   PLANET EXPLORER
========================================================= */

const planets = [
    {
        name: 'Mercury',
        fact: 'Mercury is the closest planet to the Sun.'
    },
    {
        name: 'Venus',
        fact: 'Venus is the hottest planet in our Solar System.'
    },
    {
        name: 'Earth',
        fact: 'Earth is the only known planet with life.'
    },
    {
        name: 'Mars',
        fact: 'Mars is often called the Red Planet.'
    },
    {
        name: 'Jupiter',
        fact: 'Jupiter is the largest planet in our Solar System.'
    },
    {
        name: 'Saturn',
        fact: 'Saturn is famous for its beautiful ring system.'
    },
    {
        name: 'Uranus',
        fact: 'Uranus rotates on its side compared with most planets.'
    },
    {
        name: 'Neptune',
        fact: 'Neptune is a distant, cold and windy planet.'
    }
];

function planetPage() {
    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'PLANET EXPLORER',
                'Discover Our Solar System.',
                'Select a planet to discover an interesting fact.'
            )}

            <div class="planet-grid">

                ${planets.map((planet, index) => `
                    <button
                        class="planet-button"
                        data-planet="${index}">
                        <span class="planet-symbol">●</span>
                        <strong>${planet.name}</strong>
                    </button>
                `).join('')}

            </div>

            <div id="planet-fact" class="planet-fact">
                Select a planet to begin exploring.
            </div>

        </main>

        ${footer()}
    `;
}

function setupPlanets() {
    document.querySelectorAll('[data-planet]').forEach(btn => {

        btn.addEventListener('click', () => {

            const planet = planets[Number(btn.dataset.planet)];

            const output = $('planet-fact');

            if (output) {
                output.innerHTML = `
                    <h2>${escapeHTML(planet.name)}</h2>
                    <p>${escapeHTML(planet.fact)}</p>
                `;
            }

        });

    });
}


/* =========================================================
   SPACE STORIES
========================================================= */

const shows = {
    moon: {
        title: 'Trip to the Moon',
        scenes: [
            'Welcome, space explorer!',
            'Our spaceship is leaving Earth.',
            'Look! The Moon is getting closer.',
            'We have arrived at the Moon.',
            'What an amazing adventure!'
        ]
    },

    giants: {
        title: 'Visit the Giants',
        scenes: [
            'Welcome to the outer Solar System.',
            'Jupiter is enormous!',
            'Look at Saturn and its rings.',
            'The giant planets are amazing.',
            'What a wonderful discovery!'
        ]
    },

    sun: {
        title: 'The Busy Sun',
        scenes: [
            'Meet our nearest star: the Sun.',
            'The Sun gives Earth light and warmth.',
            'It is at the centre of our Solar System.',
            'The planets travel around the Sun.',
            'Thanks for exploring with us!'
        ]
    }
};

function theatrePage() {
    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'SPACE THEATRE',
                'Choose Your Adventure.',
                'Enjoy short interactive space stories.'
            )}

            <section class="experience-grid">

                <button class="experience-card story-button" data-story="moon">
                    <h3>Trip to the Moon</h3>
                    <p>Join an imaginary journey to the Moon.</p>
                    <span class="card-link">Watch Story →</span>
                </button>

                <button class="experience-card story-button" data-story="giants">
                    <h3>Visit the Giants</h3>
                    <p>Discover Jupiter and Saturn.</p>
                    <span class="card-link">Watch Story →</span>
                </button>

                <button class="experience-card story-button" data-story="sun">
                    <h3>The Busy Sun</h3>
                    <p>Learn about our nearest star.</p>
                    <span class="card-link">Watch Story →</span>
                </button>

            </section>

            <section class="story-screen" id="story-screen">
                <h2>Your story will appear here.</h2>
                <p>Select a story above to begin.</p>
            </section>

        </main>

        ${footer()}
    `;
}

function setupStories() {
    document.querySelectorAll('[data-story]').forEach(btn => {

        btn.addEventListener('click', () => {

            const story = shows[btn.dataset.story];

            if (!story) return;

            const screen = $('story-screen');

            let index = 0;

            function renderScene() {
                screen.innerHTML = `
                    <span class="section-label">
                        ${escapeHTML(story.title)}
                    </span>

                    <h2>${escapeHTML(story.scenes[index])}</h2>

                    <p>Scene ${index + 1} of ${story.scenes.length}</p>

                    <div class="story-controls">

                        <button id="story-next" class="primary-button">
                            ${index === story.scenes.length - 1
                                ? 'Finish Story'
                                : 'Next Scene'}
                        </button>

                    </div>
                `;

                $('story-next').addEventListener('click', () => {

                    if (index < story.scenes.length - 1) {
                        index++;
                        renderScene();
                    } else {
                        screen.innerHTML = `
                            <h2>Adventure Complete!</h2>
                            <p>Thanks for exploring with PROGALAXY.</p>
                        `;
                    }

                });
            }

            renderScene();

        });

    });
}


/* =========================================================
   STAR CATCHER GAME
========================================================= */

function starCatcherPage() {
    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'STAR CATCHER',
                'Catch the Falling Stars.',
                'Tap the stars before time runs out.'
            )}

            <section class="game-container">

                <div class="game-score">
                    <span>Score: <strong id="game-score">0</strong></span>
                    <span>Time: <strong id="game-time">30</strong>s</span>
                </div>

                <div id="game-field" class="game-field">
                    <div class="game-instructions">
                        <h2>Ready, Explorer?</h2>
                        <p>Catch the stars to earn points.</p>
                        <button id="game-start" class="primary-button">
                            Start Game
                        </button>
                    </div>
                </div>

                <p id="game-result"></p>

            </section>

        </main>

        ${footer()}
    `;
}

function setupGame() {

    const startButton = $('game-start');

    if (!startButton) return;

    startButton.addEventListener('click', startGame);

}

function startGame() {

    clearInterval(gameTimer);

    const field = $('game-field');

    if (!field) return;

    gameScore = 0;
    gameActive = true;

    let timeLeft = 30;

    $('game-score').textContent = gameScore;
    $('game-time').textContent = timeLeft;

    $('game-result').textContent = '';

    field.innerHTML = '';

    function addStar() {

        if (!gameActive) return;

        const star = document.createElement('button');

        star.className = 'game-star';
        star.textContent = '✦';

        star.style.left = `${Math.random() * 85}%`;
        star.style.top = `${Math.random() * 80}%`;

        star.addEventListener('click', () => {

            if (!gameActive) return;

            gameScore++;

            $('game-score').textContent = gameScore;

            star.remove();

        });

        field.appendChild(star);

        setTimeout(() => {
            star.remove();
        }, 1200);

    }

    const starSpawner = setInterval(() => {

        if (!gameActive) {
            clearInterval(starSpawner);
            return;
        }

        addStar();

    }, 650);

    gameTimer = setInterval(() => {

        timeLeft--;

        $('game-time').textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(gameTimer);
            clearInterval(starSpawner);

            gameActive = false;

            field.innerHTML = `
                <div class="game-instructions">
                    <h2>Time's Up!</h2>
                    <p>Your final score: ${gameScore}</p>
                    <button id="game-again" class="primary-button">
                        Play Again
                    </button>
                </div>
            `;

            $('game-result').textContent =
                `You collected ${gameScore} stars!`;

            $('game-again').addEventListener('click', startGame);

        }

    }, 1000);

}


/* =========================================================
   ABOUT, CONTACT AND POLICY PAGES
========================================================= */

const pages = {

    about: {
        title: 'About PROGALAXY',
        description:
            'PROGALAXY is a digital platform bringing together children’s entertainment, learning, creativity, digital comics and useful resources for adults.',
        label: 'OUR STORY'
    },

    contact: {
        title: 'Contact PROGALAXY',
        description:
            'For questions and support, contact our team through our official support email when it becomes available.',
        label: 'GET IN TOUCH'
    },

    privacy: {
        title: 'Privacy Policy',
        description:
            'We aim to protect account information and respect the privacy of families using our platform. Our privacy policy must be reviewed and completed before launch.',
        label: 'YOUR PRIVACY'
    },

    terms: {
        title: 'Terms & Conditions',
        description:
            'These terms will explain the rules for using PROGALAXY, accounts, digital products, content and purchases. Full terms must be completed before launch.',
        label: 'PLATFORM RULES'
    },

    refunds: {
        title: 'Refund Policy',
        description:
            'Our refund policy will explain how refund requests for digital products are handled. Full policy details must be published before paid purchases begin.',
        label: 'PURCHASE INFORMATION'
    },

    cookies: {
        title: 'Cookie Information',
        description:
            'Cookie information and any applicable consent controls will be provided here.',
        label: 'WEBSITE INFORMATION'
    }
};

function informationPage(key) {

    const page = pages[key];

    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                page.label,
                page.title,
                page.description
            )}

            <section class="welcome-section">
                <a href="#home" class="primary-button">
                    Return Home
                </a>
            </section>

        </main>

        ${footer()}
    `;
}


/* =========================================================
   AUTHENTICATION
========================================================= */

function authPage(type) {

    const settings = {

        signup: {
            title: 'Create Your Account',
            description: 'Start exploring the PROGALAXY universe.',
            button: 'Create Account'
        },

        login: {
            title: 'Welcome Back',
            description: 'Log in to continue your journey.',
            button: 'Log In'
        },

        forgot: {
            title: 'Reset Your Password',
            description: 'Enter your email to receive a password reset link.',
            button: 'Send Reset Link'
        },

        newpass: {
            title: 'Choose a New Password',
            description: 'Create a new password for your account.',
            button: 'Update Password'
        }

    };

    const config = settings[type];

    if (!config) return '';

    return `
        ${header()}

        <main class="auth-page">

            <section class="auth-card">

                <div class="auth-symbol">✦</div>

                <h1>${config.title}</h1>

                <p>${config.description}</p>

                <form id="auth-form" data-auth="${type}">

                    ${
                        type === 'signup'
                        ? `
                            <label for="auth-name">Your Name</label>
                            <input
                                id="auth-name"
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                required>
                        `
                        : ''
                    }

                    ${
                        type !== 'newpass'
                        ? `
                            <label for="auth-email">Email Address</label>
                            <input
                                id="auth-email"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                required>
                        `
                        : ''
                    }

                    ${
                        type === 'signup' ||
                        type === 'login' ||
                        type === 'newpass'
                        ? `
                            <label for="auth-password">Password</label>
                            <input
                                id="auth-password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                minlength="8"
                                required>
                        `
                        : ''
                    }

                    <button
                        type="submit"
                        class="primary-button auth-submit">
                        ${config.button}
                    </button>

                    <p id="auth-message" class="auth-message"></p>

                </form>

                <div class="auth-links">

                    ${
                        type !== 'login'
                        ? `<a href="#login">Already have an account? Log in</a>`
                        : `<a href="#signup">Create an account</a>`
                    }

                    ${
                        type === 'login'
                        ? `<a href="#forgot">Forgot password?</a>`
                        : ''
                    }

                </div>

            </section>

        </main>

        ${footer()}
    `;
}


/* =========================================================
   AUTH FORM SUBMISSION
========================================================= */

async function handleAuth(event) {

    event.preventDefault();

    if (!db) {
        showMessage('Authentication service is unavailable.', 'error');
        return;
    }

    const form = event.target;

    const type = form.dataset.auth;

    const data = new FormData(form);

    const email = data.get('email');
    const password = data.get('password');
    const name = data.get('name');

    const message = $('auth-message');
    const submit = form.querySelector('button[type="submit"]');

    submit.disabled = true;
    submit.textContent = 'Please wait...';

    if (message) message.textContent = '';

    try {

        let result;

        if (type === 'signup') {

            result = await db.auth.signUp({

                email,
                password,

                options: {
                    data: {
                        name
                    },

                    emailRedirectTo: location.origin + location.pathname
                }

            });

        }

        else if (type === 'login') {

            result = await db.auth.signInWithPassword({
                email,
                password
            });

        }

        else if (type === 'forgot') {

            result = await db.auth.resetPasswordForEmail(email, {

                redirectTo: location.origin +
                    location.pathname +
                    '#newpass'

            });

        }

        else if (type === 'newpass') {

            result = await db.auth.updateUser({
                password
            });

        }

        if (result.error) {
            throw result.error;
        }

        if (type === 'signup') {

            if (message) {
                message.textContent =
                    'Account request received. Check your email if confirmation is required.';
            }

            showMessage('Please check your email.', 'success');

        }

        else if (type === 'login') {

            currentUser = result.data.user;

            showMessage('Login successful.', 'success');

            go('account');

        }

        else if (type === 'forgot') {

            if (message) {
                message.textContent =
                    'If the email is registered, a password reset link will be sent.';
            }

        }

        else if (type === 'newpass') {

            showMessage('Your password has been updated.', 'success');

            go('login');

        }

    } catch (error) {

        if (message) {
            message.textContent = error.message;
        }

        showMessage(error.message || 'Something went wrong.', 'error');

    } finally {

        submit.disabled = false;
        submit.textContent = {
            signup: 'Create Account',
            login: 'Log In',
            forgot: 'Send Reset Link',
            newpass: 'Update Password'
        }[type];

    }

}


/* =========================================================
   ACCOUNT PAGE
========================================================= */

function accountPage() {

    if (!currentUser) {
        return `
            ${header()}

            <main class="page-container">
                ${pageTitle(
                    'YOUR ACCOUNT',
                    'Please Log In',
                    'You need to log in to access your account.'
                )}

                <section class="welcome-section">
                    <a href="#login" class="primary-button">Log In</a>
                </section>
            </main>

            ${footer()}
        `;
    }

    const name =
        currentUser.user_metadata?.name ||
        currentUser.email;

    return `
        ${header()}

        <main class="page-container">

            ${pageTitle(
                'YOUR ACCOUNT',
                `Welcome, ${escapeHTML(name)}.`,
                'Manage your PROGALAXY account.'
            )}

            <section class="account-card">

                <p><strong>Email:</strong> ${escapeHTML(currentUser.email)}</p>

                <p><strong>Account ID:</strong> ${escapeHTML(currentUser.id)}</p>

                <a href="#parent" class="primary-button">
                    Parent Zone
                </a>

                <button id="logout-button" class="secondary-button">
                    Log Out
                </button>

            </section>

        </main>

        ${footer()}
    `;
}


/* =========================================================
   ROUTING
========================================================= */

function route() {

    const requested = location.hash.replace('#', '') || 'home';

    const routeMap = {

        home: home,

        children: childrenPage,
        comics: comicsPage,
        adults: adultsPage,
        parent: parentPage,

        videos: videosPage,
        games: gamesPage,
        creative: creativePage,
        'kids-shop': kidsShopPage,

        planets: planetPage,
        theatre: theatrePage,
        'star-catcher': starCatcherPage,

        signup: () => authPage('signup'),
        login: () => authPage('login'),
        forgot: () => authPage('forgot'),
        newpass: () => authPage('newpass'),

        account: accountPage

    };

    let content;

    if (routeMap[requested]) {

        content = routeMap[requested]();

    }

    else if (pages[requested]) {

        content = informationPage(requested);

    }

    else {

        content = home();

    }

    app.innerHTML = content;

    window.scrollTo(0, 0);

    setupAgeButtons();
    setupPlanets();
    setupStories();
    setupGame();

    const authForm = $('auth-form');

    if (authForm) {
        authForm.addEventListener('submit', handleAuth);
    }

    const logoutButton = $('logout-button');

    if (logoutButton) {

        logoutButton.addEventListener('click', async () => {

            const { error } = await db.auth.signOut();

            if (error) {
                showMessage(error.message, 'error');
                return;
            }

            currentUser = null;

            showMessage('You have logged out.', 'success');

            go('home');

        });

    }

}


/* =========================================================
   SUPABASE AUTH STATE
========================================================= */

async function initializeAuth() {

    if (!db) {
        route();
        return;
    }

    const { data } = await db.auth.getSession();

    currentUser = data.session?.user || null;

    db.auth.onAuthStateChange((event, session) => {

        currentUser = session?.user || null;

        if (event === 'PASSWORD_RECOVERY') {
            go('newpass');
            return;
        }

        if (
            event === 'SIGNED_IN' ||
            event === 'SIGNED_OUT' ||
            event === 'USER_UPDATED'
        ) {
            route();
        }

    });

    route();

}


/* =========================================================
   START APPLICATION
========================================================= */

window.addEventListener('hashchange', route);

initializeAuth();