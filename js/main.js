// เมนูมือถือ + ไฮไลต์เมนูหน้าปัจจุบัน + หัวเว็บตอนเลื่อน + ปีปัจจุบันใน footer
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(function (a) {
    if (a.getAttribute('href').split('/').pop() === page) a.classList.add('active');
  });

  // หัวเว็บเปลี่ยนเป็นแถบทึบเมื่อเลื่อนลง
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 120); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var y = document.querySelector('.year');
  if (y) y.textContent = new Date().getFullYear();
});
