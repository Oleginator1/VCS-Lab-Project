const greetingEl = document.getElementById('greeting');
const btnGreet = document.getElementById('btnGreet');
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');

const greetings = ["Hello!", "Salut!", "Bună!", "Hi there!", "Bonjour!", "Ciao!"];
let greetIndex = 0;

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

btnGreet.addEventListener('click', () => {
  greetIndex = (greetIndex + 1) % greetings.length;
  greetingEl.textContent = greetings[greetIndex];
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameEl = document.getElementById('name');
  const emailEl = document.getElementById('email');
  const name = nameEl.value.trim();
  const email = emailEl.value.trim();

  if (!name || !email) {
    msg.textContent = 'Please enter both name and email.';
    msg.style.color = 'crimson';
    return;
  }

  if (!isValidEmail(email)) {
    msg.textContent = 'Please enter a valid email address.';
    msg.style.color = 'crimson';
    return;
  }

  msg.textContent = `Thanks, ${name}! We will contact you at ${email}.`;
  msg.style.color = 'green';

  form.reset();
});