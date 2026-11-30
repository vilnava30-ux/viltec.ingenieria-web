const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  navLinks.forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Animaciones discretas al entrar cada sección en pantalla.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

// Envío AJAX: mantiene al visitante en la página y muestra el resultado aquí.
// Importante: FormSubmit no admite pruebas abriendo el HTML directamente como file://.
// La web debe estar publicada en GitHub Pages o servida desde un servidor web.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const statusBox = document.getElementById('formStatus');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const originalButtonText = submitButton ? submitButton.innerHTML : '';

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    // Evita el error conocido de FormSubmit al abrir index.html desde el disco.
    if (window.location.protocol === 'file:') {
      statusBox.textContent = 'Para enviar consultas, primero publica la página en GitHub Pages y ábrela mediante su dirección https://. La vista previa local no permite enviar el formulario.';
      statusBox.className = 'form-status form-status-error';
      return;
    }

    const formData = new FormData(contactForm);
    const payload = {};
    formData.forEach((value, key) => { payload[key] = value; });

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'ENVIANDO...';
    }
    statusBox.textContent = 'Enviando tu consulta...';
    statusBox.className = 'form-status';

    try {
      const endpoint = contactForm.action.replace(
        'https://formsubmit.co/',
        'https://formsubmit.co/ajax/'
      );

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'No se pudo procesar el envío. Verifica la activación de FormSubmit.');
      }

      statusBox.textContent = '¡Gracias! Tu consulta fue enviada. Nos pondremos en contacto contigo pronto.';
      statusBox.className = 'form-status form-status-success';
      contactForm.reset();
    } catch (error) {
      statusBox.textContent = error.message || 'No se pudo enviar la consulta. Inténtalo nuevamente desde la página publicada.';
      statusBox.className = 'form-status form-status-error';
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
      }
    }
  });
}
