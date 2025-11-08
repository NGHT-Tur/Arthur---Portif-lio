// Formulário de contato
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Mensagem enviada! Obrigada por entrar em contato.');
  e.target.reset();
});