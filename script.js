  const loaderBar = document.getElementById('loaderBar');
  const loaderPct = document.getElementById('loaderPct');
  const loader = document.getElementById('loader');
  let pct = 0;
  const loaderInterval = setInterval(() => {
    pct += Math.random() * 12;
    if (pct >= 100) { pct = 100; clearInterval(loaderInterval); }
    loaderBar.style.width = pct + '%';
    loaderPct.textContent = Math.floor(pct) + '%';
    if (pct === 100) {
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.6s ease';
        setTimeout(() => { loader.style.display = 'none'; }, 600);
      }, 300);
    }
  }, 80);

  /* ─── CURSOR ─── */
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
  function animRing() {
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();
  document.querySelectorAll('a,button,.gallery-item,.play-btn,.filter-btn,.ctrl-btn').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.width = '6px'; cursor.style.height = '6px'; ring.style.width = '52px'; ring.style.height = '52px'; });
    el.addEventListener('mouseleave', () => { cursor.style.width = '12px'; cursor.style.height = '12px'; ring.style.width = '36px'; ring.style.height = '36px'; });
  });

  /* ─── SCROLL REVEAL ─── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ─── VIDEO CONTROLS ─── */
  const video = document.getElementById('actorVideo');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const progressFill = document.getElementById('progressFill');
  const timeLabel = document.getElementById('timeLabel');
  const videoPlaceholder = document.getElementById('videoPlaceholder');

  function formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2,'0');
    return m + ':' + sec;
  }
  function toggleVideo() {
    if (video.paused) { video.play(); playPauseBtn.textContent = '⏸'; videoPlaceholder.style.display = 'none'; }
    else { video.pause(); playPauseBtn.textContent = '▶'; }
  }
  video.addEventListener('timeupdate', () => {
    if (video.duration) {
      progressFill.style.width = (video.currentTime / video.duration * 100) + '%';
      timeLabel.textContent = formatTime(video.currentTime) + ' / ' + formatTime(video.duration);
    }
  });
  video.addEventListener('ended', () => { playPauseBtn.textContent = '▶'; videoPlaceholder.style.display = 'flex'; });
  function seekVideo(e) {
    if (!video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    video.currentTime = ((e.clientX - rect.left) / rect.width) * video.duration;
  }
  function setVolume(v) { video.volume = v; }
  function toggleMute() { video.muted = !video.muted; }
  function toggleFullscreen() {
    if (!document.fullscreenElement) document.getElementById('videoWrapper').requestFullscreen();
    else document.exitFullscreen();
  }

  /* ─── GALLERY FILTER ─── */
  function filterGallery(type) {
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.toggle('active', b.textContent.toLowerCase() === type || (type === 'all' && b.textContent === 'All'));
    });
    document.querySelectorAll('.gallery-item').forEach(item => {
      const match = type === 'all' || item.dataset.type === type;
      item.style.opacity = match ? '1' : '0.2';
      item.style.transform = match ? 'scale(1)' : 'scale(0.97)';
      item.style.transition = 'opacity 0.4s, transform 0.4s';
      item.style.pointerEvents = match ? 'auto' : 'none';
    });
  }

  /* ─── LIGHTBOX ─── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbType = document.getElementById('lbType');
  let currentIdx = 0;
  let galleryItems = [];

  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });

  function openLightbox(idx) {
    galleryItems = [...document.querySelectorAll('.gallery-item')];
    currentIdx = idx;
    showLightboxItem(idx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function showLightboxItem(idx) {
    const item = galleryItems[idx];
    const img = item.querySelector('img');
    lightboxImg.src = img ? img.src : '';
    lightboxImg.alt = item.dataset.title;
    lbTitle.textContent = item.dataset.title;
    lbType.textContent = item.dataset.type;
    if (!img) lightboxImg.style.display = 'none';
    else lightboxImg.style.display = 'block';
  }
  function closeLightbox() { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
  function lightboxNav(dir) {
    currentIdx = (currentIdx + dir + galleryItems.length) % galleryItems.length;
    showLightboxItem(currentIdx);
  }
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') lightboxNav(1);
    if (e.key === 'ArrowLeft') lightboxNav(-1);
  });

  /* ─── CONTACT FORM ─── */
  function sendEmail(e) {
    e.preventDefault();
    
    const fname = document.getElementById('fname').value;
    const lname = document.getElementById('lname').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    const emailBody = `Name: ${fname} ${lname}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    const mailtoLink = `mailto:pakanatishiva67@gmail.com?subject=${encodeURIComponent(subject)}&body=${emailBody}`;
    
    window.location.href = mailtoLink;
    
    const btn = e.target.querySelector('.form-submit');
    btn.textContent = '✓ Opening Email Client...';
    btn.style.background = '#2d6a2d';
    btn.style.color = '#fff';
    
    setTimeout(() => { 
      btn.textContent = 'Send Message →'; 
      btn.style.background = ''; 
      btn.style.color = ''; 
      e.target.reset(); 
    }, 3000);
  }