// 메뉴 열고 닫기
(function () {
  var d = document.getElementById('drawer');
  if (!d) return;
  var openBtn = document.querySelector('[data-open]');
  var closeBtn = d.querySelector('.close');
  function set(open) {
    d.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    (open ? closeBtn : openBtn).focus();
  }
  openBtn.addEventListener('click', function () { set(true); });
  closeBtn.addEventListener('click', function () { set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && d.classList.contains('open')) set(false); });
})();

// 스크롤하면 카드가 살짝 떠오르며 나타나고, 시장 통계 숫자는 세어 올라간다
(function () {
  if (!('IntersectionObserver' in window)) return;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.mosaic .say, .feature > *, .gcard, .shots .shot, .vcard, .story > *, .frow, .tcard, .panel, .stat, .total, .ask li, .cta .in');
  if (!still) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el, i) {
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(sib, 4) * 90 + 'ms';
      el.classList.add('rv');
      io.observe(el);
    });
  }
  var nums = document.querySelectorAll('.stat strong');
  if (still || !nums.length) return;
  var co = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      co.unobserve(en.target);
      var el = en.target, text = el.textContent, m = text.match(/[\d,]+/);
      if (!m) return;
      var goal = parseInt(m[0].replace(/,/g, ''), 10), t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min((t - t0) / 1400, 1), v = Math.round(goal * (1 - Math.pow(1 - k, 3)));
        el.textContent = text.replace(m[0], v.toLocaleString('ko-KR'));
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: .5 });
  nums.forEach(function (n) { co.observe(n); });
})();

// 왼쪽 목차: 지금 보이는 카드에 표시
(function () {
  var links = document.querySelectorAll('.toc a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('on'); });
      var a = map[en.target.id];
      if (a) a.classList.add('on');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
})();
