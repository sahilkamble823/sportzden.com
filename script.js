
(function () {
    var $ = function (s, r) { return (r || document).querySelector(s) }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) };
    var pre = $('.pre'), rm = matchMedia('(prefers-reduced-motion: reduce)').matches;


    var cur = 'home', H = [], ctx = null, anim = false, first = true, PG = ['about', 'services', 'partner', 'careers', 'contact'];
    function go() {
        var h = location.hash.slice(1), v = PG.indexOf(h) > -1 ? h : 'home';
        if (v !== cur || first) {
            first = false;
            if (anim) { if (ctx) { ctx.revert(); ctx = null } if (v === 'home') H.forEach(function (t) { t.enable() }); else if (cur === 'home') H.forEach(function (t) { t.disable() }) }
            $$('.view').forEach(function (e) { e.style.display = e.id === 'v-' + v ? 'block' : 'none' });
            cur = v; $$('.links a,.mi a').forEach(function (a) { a.classList.toggle('act', a.getAttribute('href') === '#' + v) });
            scrollTo(0, 0); if (lenis) lenis.scrollTo(0, { immediate: true });
            if (anim) { if (v !== 'home') ctx = gsap.context(function () { initPage(v) }, $('#v-' + v)); ScrollTrigger.refresh() }
        }
        if (v === 'home') { if (h === 'home') { lenis ? lenis.scrollTo(0) : scrollTo(0, 0) } else if (h && $('#' + h)) { setTimeout(function () { var t = $('#' + h); lenis ? lenis.scrollTo(t) : t.scrollIntoView() }, 80) } }
    }
    function splitEl(h) {
        var w = h.textContent.trim().split(/\s+/); h.setAttribute('aria-label', h.textContent.trim());
        h.innerHTML = w.map(function (x) { return '<span class="w" aria-hidden="true"><span>' + x + '</span></span>' }).join(' '); return $$('.w>span', h)
    }
    function initPage(v) {
        var r = $('#v-' + v);
        gsap.from(splitEl($('.ph h1', r)), { yPercent: 115, duration: 1.1, stagger: .07, ease: 'expo.out', delay: .1 });
        gsap.from($('.ph p', r), { opacity: 0, y: 24, duration: .9, delay: .5 });
        gsap.from($('.bar', r), { scaleX: 0, duration: 1.3, ease: 'expo.inOut' });
        $$('.sp', r).forEach(function (h) { gsap.from(splitEl(h), { yPercent: 110, duration: 1, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } }) });
        var rv = $$('.rv', r); gsap.set(rv, { opacity: 0, y: 50, scale: .97 });
        ScrollTrigger.batch(rv, { start: 'top 92%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, scale: 1, stagger: .1, duration: .8, ease: 'power3.out' }) } });
        if ($('.pin', r)) gsap.from('.pin', { y: -90, opacity: 0, duration: 1, ease: 'bounce.out', scrollTrigger: { trigger: '.mapbox', start: 'top 80%', once: true } })
    }
    function openGmail(toEmail, subjectText, bodyText) {
        var url = 'https://mail.google.com/mail/?view=cm&fs=1'
            + '&to=' + encodeURIComponent(toEmail)
            + '&su=' + encodeURIComponent(subjectText)
            + '&body=' + encodeURIComponent(bodyText);
        window.open(url, '_blank', 'noopener');
        return url;
    }
    var cf = $('#cf');
    if (cf) {
        $$('input,select,textarea', cf).forEach(function (i) { i.addEventListener('input', function () { i.closest('.fld').classList.remove('bad') }) });
        cf.addEventListener('submit', function (e) {
            e.preventDefault(); var bad = null;
            $$('[required]', cf).forEach(function (i) { var b = i.type === 'checkbox' ? !i.checked : !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.closest('.fld').classList.toggle('bad', b); if (b && !bad) bad = i });
            if (bad) { bad.focus(); return }
            var name = $('#f1').value.trim(), email = $('#f2').value.trim(), mobile = $('#f3').value.trim(),
                role = $('#f4').value, topic = $('#f5').value, msg = $('#f6').value.trim();
            var body = 'Full Name: ' + name + '\n'
                + 'Email: ' + email + '\n'
                + 'Mobile: ' + (mobile || 'N/A') + '\n'
                + 'I am a: ' + role + '\n'
                + 'Topic: ' + topic + '\n\n'
                + 'Message:\n' + msg;
            var gmailUrl = openGmail('Siddharth@sportzden.com', 'SportzDen Contact - ' + topic + ' - ' + name, body);
            var okGmail = $('#okGmail'); if (okGmail) okGmail.href = gmailUrl;
            $('#em').textContent = email; cf.style.display = 'none'; $('#ok').style.display = 'block';
            if (window.gsap && !rm) gsap.from('#ok', { scale: .9, opacity: 0, duration: .7, ease: 'back.out(2)' })
        })
    }
    var careerForm = $('#careerForm');
    if (careerForm) {
        careerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!careerForm.reportValidity()) return;

            var formData = new FormData(careerForm);
            var body = '';

            formData.forEach(function (value, key) {
                var val = value instanceof File ? (value.name || 'None') : value;
                body += key + ': ' + val + '\n';
            });

            var gmailLink = openGmail('Siddharth@sportzden.com', 'New Career Application', body);

            var btn = $('button[type="submit"]', careerForm), ok = $('#careerOk');
            btn.textContent = 'Application submitted ✓';
            if (ok) {
                ok.style.background = '#e8f5e9';
                ok.style.color = '#1b5e20';
                ok.innerHTML = 'Application submitted successfully! <a href="' + gmailLink + '" target="_blank" rel="noopener" style="text-decoration:underline;color:inherit">Open Gmail to send</a>.';
                ok.style.display = 'block';
                if (window.gsap && !rm) gsap.from(ok, { scale: .95, opacity: 0, duration: .45, ease: 'power2.out' });
            }
        });
    }
    var mm = $('#mm'), mb = $('.mb'), mtl, mopen = false;
    function mbuild() {
        mtl = gsap.timeline({ paused: true, onReverseComplete: function () { mm.classList.remove('open'); document.body.classList.remove('mo') } })
            .fromTo(mm, { clipPath: 'circle(0% at 92% 5%)' }, { clipPath: 'circle(150% at 92% 5%)', duration: .85, ease: 'expo.inOut' }, 0)
            .fromTo('.mi a', { yPercent: 110 }, { yPercent: 0, duration: .8, stagger: .07, ease: 'expo.out' }, .35)
            .fromTo('.mf', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, .75)
            .to('.mb i:nth-child(1)', { y: 3.5, rotate: 45, duration: .4 }, 0).to('.mb i:nth-child(2)', { y: -3.5, rotate: -45, duration: .4 }, 0)
    }
    function mtoggle(o) {
        if (o === mopen) return; mopen = o; mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); mm.setAttribute('aria-hidden', !o); mm.inert = !o; document.body.style.overflow = o ? 'hidden' : '';
        if (anim) { if (!mtl) mbuild(); if (o) { document.body.classList.add('mo'); mm.classList.add('open'); mtl.timeScale(1).play() } else mtl.timeScale(1.4).reverse(); if (lenis) o ? lenis.stop() : lenis.start() }
        else { mm.classList.toggle('open', o); document.body.classList.toggle('mo', o) }
    }
    mb.addEventListener('click', function () { mtoggle(!mopen) });
    $$('.mi a,.mf a').forEach(function (a) { a.addEventListener('click', function () { mtoggle(false) }) });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') mtoggle(false) });
    matchMedia('(min-width:821px)').addEventListener('change', function (e) { if (e.matches) mtoggle(false) });
    /* FAQ works with or without animation */
    $$('.q').forEach(function (q) {
        var b = $('button', q), p = $('div', q); b.addEventListener('click', function () {
            var open = q.classList.toggle('o'); b.setAttribute('aria-expanded', open);
            if (window.gsap && !rm) gsap.to(p, { height: open ? 'auto' : 0, duration: .5, ease: 'power3.out' }); else p.style.height = open ? 'auto' : '0';
            if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh() }, 600)
        })
    });

    if (rm || !window.gsap) { pre.style.display = 'none'; addEventListener('hashchange', go); go(); return }
    gsap.registerPlugin(ScrollTrigger);

    /* smooth scroll */
    var lenis;
    if (window.Lenis) {
        lenis = new Lenis({ lerp: .09 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000) }); gsap.ticker.lagSmoothing(0); lenis.stop();
        $$('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t && cur === 'home') { e.preventDefault(); lenis.scrollTo(t) } }) })
    }

    /* initial states */
    gsap.set('.hero h1 .w>span', { yPercent: 115 });
    gsap.set('.hero .sub,.hero .cta', { opacity: 0, y: 30 });
    gsap.set('.hero .phone', { y: 140, rotate: 8, opacity: 0 });
    gsap.set('.hero .chip', { scale: 0 });
    gsap.set('nav', { yPercent: -100 });

    /* preloader -> hero */
    var o = { v: 0 }, num = $('b', pre);
    gsap.to('.pre i', { y: -70, repeat: -1, yoyo: true, duration: .32, ease: 'power2.out' });
    gsap.timeline()
        .to(o, { v: 100, duration: 1.7, ease: 'power2.inOut', onUpdate: function () { num.textContent = Math.round(o.v) } })
        .to(pre, { yPercent: -100, duration: .9, ease: 'expo.inOut' })
        .add(heroIn, '-=.35')
        .set(pre, { display: 'none' });

    function heroIn() {
        if (lenis) lenis.start();
        var t = gsap.timeline({ defaults: { ease: 'expo.out' } });
        t.to('.court *', { strokeDashoffset: 0, duration: 2.2, stagger: .15, ease: 'power2.inOut' }, 0)
            .to('.hero h1 .w>span', { yPercent: 0, duration: 1.2, stagger: .14 }, 0)
            .to('.hero .sub,.hero .cta', { opacity: 1, y: 0, duration: 1, stagger: .12 }, .5)
            .to('.hero .phone', { y: 0, rotate: 0, opacity: 1, duration: 1.4 }, .3)
            .to('nav', { yPercent: 0, duration: .8 }, .6)
            .to('.hero .chip', { scale: 1, duration: .7, stagger: .15, ease: 'back.out(2)' }, 1.1);
        /* looping phone player */
        var pf = $('.hero .pbar i'), tc = $('.tcur'), pr = { p: 0 };
        if (pf && tc) {
            gsap.to(pr, { p: 1, duration: 12, ease: 'none', repeat: -1, onUpdate: function () { gsap.set(pf, { scaleX: pr.p }); var s = Math.floor(pr.p * 720); tc.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) } });
        }
        $$('.pitch .b').forEach(function (b) { gsap.timeline({ repeat: -1 }).to(b, { x: 150, y: -70, duration: .7, ease: 'power1.out' }).to(b, { x: 190, y: 0, duration: .6, ease: 'bounce.out' }).to(b, { x: 0, y: 0, duration: .01, delay: .5 }) });
    }

    /* floating chips + mouse parallax */
    $$('.hero .chip').forEach(function (c, i) { gsap.to(c, { y: '+=14', duration: 2 + i * .4, yoyo: true, repeat: -1, ease: 'sine.inOut' }) });
    addEventListener('mousemove', function (e) {
        var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        gsap.to('.hero .chip', { x: function (i, el) { return x * el.dataset.d * 2 }, duration: 1.2, overwrite: 'auto' });
        gsap.to('.court', { x: x * -30, y: y * -20, duration: 1.5, overwrite: 'auto' });
        gsap.to('.hero .phone', { rotateY: x * 12, rotateX: y * -8, duration: 1, overwrite: 'auto', transformPerspective: 800 })
    });

    /* cursor ball */
    if (matchMedia('(pointer:fine)').matches) {
        var cur = $('.cur'), qx = gsap.quickTo(cur, 'x', { duration: .25 }), qy = gsap.quickTo(cur, 'y', { duration: .25 });
        addEventListener('mousemove', function (e) { qx(e.clientX); qy(e.clientY) });
        $$('a,button').forEach(function (a) { a.addEventListener('mouseenter', function () { gsap.to(cur, { scale: 3, duration: .3 }) }); a.addEventListener('mouseleave', function () { gsap.to(cur, { scale: 1, duration: .3 }) }) })
    }

    /* nav bg */
    ScrollTrigger.create({ id: 'nv', start: 60, onUpdate: function (s) { $('nav').classList.toggle('s', s.scroll() > 60) } });

    /* marquee reacts to scroll speed */
    var mq = $('.mq div'), mx = 0, dir = -1, sp = 1;
    gsap.ticker.add(function () {
        var v = ScrollTrigger.isTouch ? 0 : gsap.utils.clamp(-60, 60, ScrollTrigger.getAll().length ? (lenis ? lenis.velocity : 0) : 0);
        sp += ((1 + Math.abs(v) * .35) - sp) * .1; mx += dir * sp * 1.2; var w = mq.scrollWidth / 2; if (mx <= -w) mx = 0; gsap.set(mq, { x: mx })
    });

    /* split headings */
    $$('[data-split]').forEach(function (h) {
        var words = h.textContent.trim().split(/\s+/); h.setAttribute('aria-label', h.textContent.trim());
        h.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true"><span>' + w + '</span></span>' }).join(' ');
        gsap.from($$('.w>span', h), { yPercent: 110, duration: 1, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true } })
    });

    /* streaming spotlight */
    var items = $$('.feat li'), scenes = $$('.scene'), activeIdx = 0, timer = null;
    function showScene(idx) {
        activeIdx = idx;
        items.forEach(function (el, j) { el.classList.toggle('on', j === idx); });
        scenes.forEach(function (sc, j) {
            sc.classList.toggle('on', j === idx);
            gsap.to(sc, { autoAlpha: j === idx ? 1 : 0, scale: j === idx ? 1 : 1.02, duration: .45, ease: 'power2.out', overwrite: 'auto' });
        });
    }
    if (items.length && scenes.length) {
        gsap.set(scenes.slice(1), { autoAlpha: 0 });
        showScene(0);
        items.forEach(function (el, j) {
            el.addEventListener('click', function () {
                showScene(j);
                if (timer) { clearInterval(timer); timer = null; }
            });
        });
        ScrollTrigger.create({
            trigger: '.stream',
            start: 'top 75%',
            end: 'bottom 25%',
            onEnter: function () { if (!timer) timer = setInterval(function () { showScene((activeIdx + 1) % items.length); }, 3500); },
            onEnterBack: function () { if (!timer) timer = setInterval(function () { showScene((activeIdx + 1) % items.length); }, 3500); },
            onLeave: function () { if (timer) { clearInterval(timer); timer = null; } },
            onLeaveBack: function () { if (timer) { clearInterval(timer); timer = null; } }
        });
    }
    gsap.to('.stream .phone', { y: -10, yoyo: true, repeat: -1, duration: 2.6, ease: 'sine.inOut' });

    /* horizontal scroll */
    var tr = $('.track'), dist = function () { return Math.max(0, tr.scrollWidth - innerWidth) };
    var hz = gsap.timeline({ scrollTrigger: { trigger: '.hz', start: 'top top', end: function () { return '+=' + dist() }, pin: true, scrub: true, invalidateOnRefresh: true }, defaults: { ease: 'none' } });
    hz.to(tr, { x: function () { return -dist() } }, 0).to('.rail i', { left: '100%' }, 0);
    gsap.to('.c1 .on', { opacity: .25, repeat: -1, yoyo: true, duration: .8 });
    var tm = { s: 0 }; gsap.to(tm, { s: 20, duration: 6, ease: 'none', repeat: -1, onUpdate: function () { $('#tm').textContent = '0:' + ('0' + Math.floor(tm.s)).slice(-2) + ' / 0:20' } });
    gsap.to('.br i', { opacity: .9, stagger: { each: .25, repeat: -1, yoyo: true }, duration: .5 });

    /* stacked cards */
    var sc = $$('.sc'); sc.forEach(function (c, i) { if (i < sc.length - 1) gsap.to(c, { scale: .93, opacity: .55, ease: 'none', scrollTrigger: { trigger: sc[i + 1], start: 'top 75%', end: 'top 20%', scrub: true } }) });

    /* roadmap */
    gsap.to('.rl i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.road', start: 'top 55%', end: 'bottom 85%', scrub: true } });
    gsap.from('.step', { opacity: 0, y: 40, stagger: .2, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 80%', once: true } });

    /* CTA headline drifts */
    gsap.from('.store-badges', { y: 24, opacity: 0, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '.app h3', start: 'top 85%', once: true } });
    gsap.from('.big', { yPercent: 30, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: 'footer', start: 'top 85%', once: true } });
    addEventListener('load', function () { ScrollTrigger.refresh() });
    H = ScrollTrigger.getAll().filter(function (t) { return t.vars.id !== 'nv' }); anim = true; addEventListener('hashchange', go); go();
})();
