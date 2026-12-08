(function () {
  var slides = document.querySelectorAll('.slide');
  var current = 0;
  var DURATION = 15000; // 15 seconds per image
  setInterval(function () {
    slides[current].className = 'slide';
    current = (current + 1) % slides.length;
    slides[current].className = 'slide active';
  }, DURATION);
})();
