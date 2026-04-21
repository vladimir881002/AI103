/**
 * Beisbol101 – Lógica de la interfaz
 *
 * Responsabilidades:
 *  - Activar el enlace de navegación según la sección visible
 *  - Scroll suave al hacer clic en los botones CTA
 *  - Feedback visual de "ripple" en los botones
 */

'use strict';

/* --------------------------------------------------
   1. Navegación activa al hacer scroll
   -------------------------------------------------- */
function initActiveNav() {
  const links = document.querySelectorAll('.nav a');

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      links.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

/* --------------------------------------------------
   2. Scroll suave para los botones CTA
   -------------------------------------------------- */
function initCTAButtons() {
  const btnGuia = document.querySelector('.btn-primary');
  const btnDiamante = document.querySelector('.btn-secondary');
  const diamante = document.querySelector('.diamond');

  if (btnGuia) {
    btnGuia.addEventListener('click', () => {
      document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (btnDiamante && diamante) {
    btnDiamante.addEventListener('click', () => {
      diamante.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
}

/* --------------------------------------------------
   3. Efecto ripple en botones
   -------------------------------------------------- */
function initRipple() {
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const circle = document.createElement('span');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);

      circle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        top: ${e.clientY - rect.top - size / 2}px;
        left: ${e.clientX - rect.left - size / 2}px;
        background: rgba(255, 255, 255, 0.25);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.55s ease-out forwards;
        pointer-events: none;
      `;

      /* Aseguramos position:relative en el botón para el posicionamiento del ripple */
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(circle);

      circle.addEventListener('animationend', () => circle.remove());
    });
  });

  /* Inyectamos el keyframe solo si no existe ya */
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes ripple {
        to { transform: scale(2.5); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
}

/* --------------------------------------------------
   4. Inicialización
   -------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initActiveNav();
  initCTAButtons();
  initRipple();
});
