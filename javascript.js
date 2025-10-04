function appendToDisplay(value) {
  document.getElementById('a').value += value;
}

function clearDisplay() {
  document.getElementById('a').value = '';
}

function calculate() {
  try {
    const result = eval(document.getElementById('a').value);
    document.getElementById('a').value = result;
  } catch {
    document.getElementById('a').value = 'Error';
  }
}
