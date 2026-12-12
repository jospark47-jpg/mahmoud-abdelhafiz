(function(){
  var nav = document.getElementById('nav');
  var toggle = nav.querySelector('.nav__toggle');

  function onScroll(){
    if (window.scrollY > 24) nav.classList.add('is-stuck');
    else nav.classList.remove('is-stuck');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  toggle.addEventListener('click', function(){
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('.nav__links a').forEach(function(a){
    a.addEventListener('click', function(){
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded','false');
      document.body.style.overflow = '';
    });
  });

  // reveal on scroll
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, {rootMargin:'0px 0px -8% 0px', threshold:0.08});
    items.forEach(function(el){ io.observe(el); });
  } else {
    items.forEach(function(el){ el.classList.add('is-in'); });
  }

  // lightbox
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  document.querySelectorAll('.tile').forEach(function(tile){
    tile.addEventListener('click', function(){
      var img = tile.querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      if (typeof lb.showModal === 'function') lb.showModal();
      else window.open(img.src, '_blank');
    });
  });
  lb.addEventListener('click', function(e){
    if (e.target === lb || e.target.classList.contains('lightbox__close')) lb.close();
  });

  // video overlay play
  var v = document.getElementById('showVideo');
  var frame = document.getElementById('videoFrame');
  var playBtn = frame ? frame.querySelector('.video__play') : null;
  if (frame && playBtn){
    playBtn.addEventListener('click', function(){
      v.setAttribute('controls','');
      v.play();
      frame.classList.add('is-playing');
    });
    v.addEventListener('pause', function(){ if (v.currentTime === 0 || v.ended) frame.classList.remove('is-playing'); });
    v.addEventListener('ended', function(){ frame.classList.remove('is-playing'); v.currentTime = 0; });
  }

  // video: pause when it leaves the viewport
  if (v && 'IntersectionObserver' in window){
    new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(!e.isIntersecting && !v.paused) v.pause(); });
    }, {threshold:0.15}).observe(v);
  }

  // footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // subtle hero parallax
  var heroImg = document.querySelector('.hero__img');
  if (heroImg && window.matchMedia('(prefers-reduced-motion: no-preference)').matches){
    var ticking = false;
    window.addEventListener('scroll', function(){
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function(){
        var y2 = Math.min(window.scrollY, window.innerHeight);
        heroImg.style.transform = 'scale(1.06) translateY(' + (y2 * 0.12) + 'px)';
        ticking = false;
      });
    }, {passive:true});
  }
})();
