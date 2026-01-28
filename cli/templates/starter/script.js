const messages = [
  'Sketching flows... ready to build.',
  'Sharpening components for Abdul Salam aesthetic.',
  'Collecting inspiration from timeless experiences.',
  'Shipping a little bit of magic ✨'
];

const btn = document.getElementById('action');
const log = document.getElementById('log');

btn.addEventListener('click', () => {
  const message = messages[Math.floor(Math.random() * messages.length)];
  const timestamp = new Date().toLocaleTimeString();
  log.textContent = `[${timestamp}] ${message}`;
});
