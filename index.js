  const video = document.getElementById('scrollVideo');
  const loader = document.getElementById('loader');
  const blocks = document.querySelectorAll('.text-block');

  video.addEventListener('canplaythrough', () => {
    loader.style.display = 'none';
  });

  setTimeout(() => { loader.style.display = 'none'; }, 6000);

  video.addEventListener('loadedmetadata', () => {
    const scrollHeight = document.body.scrollHeight - window.innerHeight;
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const p = window.scrollY / scrollHeight;
          video.currentTime = p * video.duration;

          blocks.forEach(b => {
            const start = parseFloat(b.dataset.start);
            const end = parseFloat(b.dataset.end);
            if (p >= start && p <= end) {
              const pr = (p - start) / (end - start);
              const op = pr < 0.25 ? pr / 0.25 : pr > 0.75 ? (1 - pr) / 0.25 : 1;
              const ty = (1 - Math.min(pr / 0.25, 1)) * 30;
              b.style.opacity = Math.max(0, Math.min(1, op));
              if (b.classList.contains('center')) {
                b.style.transform = 'translateX(-50%) translateY(' + ty + 'px)';
              } else {
                b.style.transform = 'translateY(' + ty + 'px)';
              }
            } else {
              b.style.opacity = 0;
            }
          });

          ticking = false;
        });
        ticking = true;
      }
    });
  });