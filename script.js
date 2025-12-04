// Basic interactions: date, service click animation, contact form simulation, gallery modal, parallax

document.addEventListener('DOMContentLoaded', () => {
  // current year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Hero clipper tiny interaction
  const clipper = document.querySelector('.clipper');
  clipper && clipper.addEventListener('click', () => {
    clipper.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.06) rotate(-3deg)' },
      { transform: 'scale(1)' }
    ], { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1)' });
  });

  // Service card click animation and small info popup
  document.querySelectorAll('.service-card .btn-animate').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.service-card');
      card.classList.add('clicked');
      setTimeout(()=> card.classList.remove('clicked'), 900);

      // small info toast (simple)
      const name = card.querySelector('h4').textContent;
      showToast(`Wybrano usługę: ${name}`);
    });
  });

  // Gallery modal
  const modal = document.getElementById('galleryModal');
  const modalImg = document.getElementById('modalImg');
  const galleryItems = document.querySelectorAll('.gallery-item img');
  galleryItems.forEach(img => {
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      modal.setAttribute('aria-hidden', 'false');
    });
  });
  document.querySelectorAll('.modal-close, .modal').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.classList.contains('modal-close')) {
        modal.setAttribute('aria-hidden', 'true');
        modalImg.src = '';
      }
    });
  });

  // Contact form simulation
  const form = document.getElementById('contactForm');
  const result = document.getElementById('formResult');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const obj = Object.fromEntries(data.entries());
    // simulate "sending" and display summary
    result.textContent = `Symulacja wysyłki:\nImię: ${obj.name || '-'}\nKontakt: ${obj.contact || '-'}\nWiadomość: ${obj.message || '-'}\nTelefon salonu: 000000000`;
    showToast('Wiadomość przygotowana (symulacja).');
    form.reset();
  });

  // Quick call button
  document.getElementById('callQuick').addEventListener('click', () => {
    // mobile: opens dialer; desktop: copies number
    if (navigator.userAgent.match(/Mobi/)) {
      window.location.href = 'tel:000000000';
    } else {
      navigator.clipboard?.writeText('000000000').then(() => {
        showToast('Numer 000000000 skopiowany do schowka.');
      }).catch(()=> {
        showToast('Numer: 000000000');
      });
    }
  });

  // small toast helper
  window.showToast = function(msg, ms = 2000){
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    Object.assign(t.style, {
      position: 'fixed', bottom: '18px', left: '50%', transform: 'translateX(-50%)',
      background: 'linear-gradient(90deg, #ffd75a, #ffb347)', color:'#111', padding:'10px 16px',
      borderRadius:'999px', boxShadow:'0 10px 30px rgba(0,0,0,0.4)', zIndex:9999
    });
    document.body.appendChild(t);
    setTimeout(()=> t.style.opacity = '0.01', ms - 300);
    setTimeout(()=> t.remove(), ms);
  };

  // Parallax simple effect
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    document.querySelectorAll('.parallax-layer').forEach((layer, idx) => {
      const speed = (idx + 1) * 0.12; // different speed per layer
      layer.style.transform = `translateY(${y * speed}px)`;
    });
  });

  // small accessibility: close modal with Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.getElementById('galleryModal').setAttribute('aria-hidden', 'true');
    }
  });
});
