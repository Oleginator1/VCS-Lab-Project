const greetingEl = document.getElementById('greeting');
const btnGreet = document.getElementById('btnGreet');
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');

const greetings = ["Hello!", "Salut!", "Bună!", "Hi there!", "Bonjour!", "Ciao!"];

btnGreet.addEventListener('click', () => {
  const next = greetings[Math.floor(Math.random() * greetings.length)];
  greetingEl.textContent = next;
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!name || !email) {
    msg.textContent = 'Please enter both name and email.';
    msg.style.color = 'crimson';
    return;
  }

  msg.textContent = `Thanks, ${name}! We will contact you at ${email}.`;
  msg.style.color = 'green';
});
