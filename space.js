(() => {
    const canvas = document.createElement("canvas");
    canvas.id = "galaxy-canvas";

    Object.assign(canvas.style, {
        position: "fixed",
        inset: "0",
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: "0"
    });

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");

    let width, height, stars = [], dust = [], comets = [];
    let frame = 0;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createStars();
    }

    function createStars() {
        stars = [];
        dust = [];

        const amount = Math.min(
            Math.floor(width * height / 1800),
            700
        );

        for (let i = 0; i < amount; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 1.8 + .3,
                alpha: Math.random(),
                speed: Math.random() * .025 + .005
            });
        }

        for (let i = 0; i < 65; i++) {
            dust.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2 + .5,
                speed: Math.random() * .35 + .08
            });
        }
    }

    function nebula() {
        const clouds = [
            [width * .15, height * .25, 180, "#7928CA"],
            [width * .85, height * .35, 200, "#28B8F5"],
            [width * .45, height * .8, 190, "#FF69B4"]
        ];

        clouds.forEach(([x, y, radius, color]) => {
            const gradient = ctx.createRadialGradient(
                x, y, 0,
                x, y, radius
            );

            gradient.addColorStop(0, color + "22");
            gradient.addColorStop(.5, color + "0c");
            gradient.addColorStop(1, "transparent");

            ctx.fillStyle = gradient;
            ctx.fillRect(
                x - radius,
                y - radius,
                radius * 2,
                radius * 2
            );
        });
    }

    function drawStars() {
        stars.forEach(star => {
            star.alpha += star.speed;

            const opacity = .25 +
                Math.abs(Math.sin(star.alpha)) * .75;

            ctx.beginPath();
            ctx.arc(
                star.x,
                star.y,
                star.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(255,255,255,${opacity})`;
            ctx.fill();
        });
    }

    function drawDust() {
        dust.forEach(p => {
            p.y -= p.speed;

            if (p.y < -5) {
                p.y = height + 5;
                p.x = Math.random() * width;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

            ctx.fillStyle = "rgba(150,190,255,.35)";
            ctx.fill();
        });
    }

    function createComet() {
        if (Math.random() > .004) return;

        comets.push({
            x: Math.random() * width,
            y: Math.random() * height * .55,
            vx: 7 + Math.random() * 5,
            vy: 3 + Math.random() * 3,
            life: 1
        });
    }

    function drawComets() {
        comets.forEach(c => {
            const gradient = ctx.createLinearGradient(
                c.x, c.y,
                c.x - c.vx * 9,
                c.y - c.vy * 9
            );

            gradient.addColorStop(0, "#FFFFFF");
            gradient.addColorStop(1, "transparent");

            ctx.strokeStyle = gradient;
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.moveTo(c.x, c.y);
            ctx.lineTo(
                c.x - c.vx * 9,
                c.y - c.vy * 9
            );
            ctx.stroke();

            c.x += c.vx;
            c.y += c.vy;
            c.life -= .012;
        });

        comets = comets.filter(c => c.life > 0);
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        nebula();
        drawStars();

        if (!reducedMotion) {
            drawDust();
            createComet();
            drawComets();
        }

        frame++;

        requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resize);

    resize();
    animate();

})();