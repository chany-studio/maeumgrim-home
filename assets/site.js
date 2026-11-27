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
