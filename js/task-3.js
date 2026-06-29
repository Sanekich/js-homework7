const input = document.getElementById('name-input');
const output = document.getElementById('name-output');

input.addEventListener('change', (event) => {
  const name = event.target.value.trim();
  output.textContent = name || 'Anonymous';
});