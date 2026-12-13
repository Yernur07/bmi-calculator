document.getElementById('bmi-form').addEventListener('submit', (e) => {
  const weight = Number(document.getElementById('weight').value);
  const height = Number(document.getElementById('height').value);
  if (!(weight > 0 && height > 0 && height <= 3)) {
    e.preventDefault();
    alert('Enter a positive weight and a height in meters, for example 1.75');
  }
});