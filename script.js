const form = document.getElementById('contact-form');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Mensaje enviado, gracias!');
  form.reset();
});