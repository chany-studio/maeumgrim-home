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
