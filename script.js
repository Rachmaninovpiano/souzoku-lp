document.addEventListener('DOMContentLoaded', () => {
    // 1. ヘッダーのスクロール制御
    const header = document.querySelector('.js-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    });

    // 2. ハンバーガーメニュー制御 (SP)
    const hamburger = document.querySelector('.js-hamburger');
    const nav = document.querySelector('.js-nav');
    const body = document.body;
    const navLinks = document.querySelectorAll('.js-nav-link');

    if (hamburger && nav) {
        // トグルボタン押下時
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('is-active');
            nav.classList.toggle('is-active');
            body.classList.toggle('is-locked'); // 背景スクロール禁止
        });

        // リンク押下時にメニューを閉じる
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('is-active');
                nav.classList.remove('is-active');
                body.classList.remove('is-locked');
            });
        });
    }

    // 3. 上品なフェードイン & ズーム アニメーション (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-inview');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // .js-fade-up の監視
    const fadeElements = document.querySelectorAll('.js-fade-up');
    fadeElements.forEach(el => {
        fadeInObserver.observe(el);
    });

    // .zoom-anim の監視 (特徴セクションの画像など)
    const zoomElements = document.querySelectorAll('.zoom-anim');
    zoomElements.forEach(el => {
        fadeInObserver.observe(el);
    });

    // 4. ウォーターマークのパララックス効果
    const parallaxElements = document.querySelectorAll('.js-parallax');
    window.addEventListener('scroll', () => {
        let scrolled = window.scrollY;
        parallaxElements.forEach(el => {
            let speed = el.dataset.speed || 0.05;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // 5. ヒーロースライダー (6秒ごとに切り替え＋Ken Burnsエフェクト連動)
    const heroBgs = document.querySelectorAll('.js-hero-bg');
    if (heroBgs.length > 1) {
        let currentBgIndex = 0;
        setInterval(() => {
            heroBgs[currentBgIndex].classList.remove('is-active');
            currentBgIndex = (currentBgIndex + 1) % heroBgs.length;
            heroBgs[currentBgIndex].classList.add('is-active');
        }, 6000); // 6000ms = 6秒表示
    }

    // 6. ビデオ風演出 (キャンバスを用いた光の粒のアニメーション)
    const canvas = document.getElementById('hero-particles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height, particles;

        const initCanvas = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = document.querySelector('.hero').offsetHeight || window.innerHeight;
            particles = [];
            const particleCount = window.innerWidth < 768 ? 40 : 80; // 数を少し増やす
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius: Math.random() * 3 + 1.5, // 粒子を大きくする (1.5px 〜 4.5px)
                    vx: (Math.random() - 0.5) * 0.4, // 揺れを少し大きく
                    vy: Math.random() * -0.6 - 0.3,  // 昇る速度を少し早める
                    alpha: Math.random() * 0.6 + 0.2 // 透明度を上げて濃くする (0.2 〜 0.8)
                });
            }
        };

        const drawParticles = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;

                // 揺らぎを加える
                p.x += Math.sin(p.y * 0.015) * 0.3;

                // 画面外に出たら下・横から再配置
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
                ctx.shadowBlur = 10; // 発光を強める
                ctx.shadowColor = "rgba(255, 255, 255, 1)";
                ctx.fill();
            });
            requestAnimationFrame(drawParticles);
        };

        window.addEventListener('resize', initCanvas);
        initCanvas();
        drawParticles();
    }
});
