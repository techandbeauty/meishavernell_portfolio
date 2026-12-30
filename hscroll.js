/* hscroll.js - desktop: vertical scroll drives a sideways track; mobile: normal vertical feed.
   Needs: #home > #stage > #track, optional #bar, #nav. Call HS.measure() after content changes. */
(function () {
    var home = document.getElementById('home'), track = document.getElementById('track'),
        bar = document.getElementById('bar'), nav = document.getElementById('nav');
    var mq = window.matchMedia('(min-width:901px) and (hover:hover)');
    var cur = 0, tgt = 0, max = 0, raf = null;
    function measure() {
        if (mq.matches) {
            max = Math.max(0, track.scrollWidth - innerWidth);
            home.style.height = (max + innerHeight) + 'px';
            tick();
        } else { home.style.height = ''; track.style.transform = ''; max = 0; }
    }
    function tick() {
        if (!mq.matches) return;
        tgt = Math.min(scrollY, max);
        cur += (tgt - cur) * 0.12;
        if (Math.abs(tgt - cur) < 0.3) cur = tgt;
        track.style.transform = 'translate3d(' + (-cur) + 'px,0,0)';
        if (bar) bar.style.width = (max ? cur / max * 100 : 0) + '%';
        if (nav) nav.classList.toggle('scrolled', cur > 40);
        raf = (cur !== tgt) ? requestAnimationFrame(tick) : null;
    }
    addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    if (mq.addEventListener) mq.addEventListener('change', measure); else mq.addListener(measure);
    document.querySelectorAll('#track img').forEach(function (im) { im.addEventListener('load', measure); });
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 }) : null;
    function watch(el) { if (io) io.observe(el); else el.classList.add('in'); }
    document.querySelectorAll('.reveal').forEach(watch);
    /* scroll so that element el is centered (works in both layouts) */
    function goTo(el) {
        if (mq.matches) {
            var x = el.offsetLeft + el.offsetWidth / 2 - innerWidth / 2;
            scrollTo({ top: Math.max(0, Math.min(x, max)), behavior: 'smooth' });
        } else { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }
    window.HS = { measure: measure, watch: watch, goTo: goTo, isDesktop: function () { return mq.matches; } };
    measure();
})();
