const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');
  const p1 = document.querySelector('#p1');

  if (isNaN(height) || height <= 0) {
    results.innerHTML = `Please enter a valid height`;
  } 
  else if (isNaN(weight) || weight <= 0) {
    results.innerHTML = `Please enter a valid weight`;
  } 
  else {
    const bmi = parseFloat((weight / ((height * height) / 10000)).toFixed(2));
    results.innerHTML = `<span>Your BMI is ${bmi}</span>`;

    if (bmi < 18.5) {
      p1.innerHTML = `You are Underweight`;
    } 
    else if (bmi >= 18.5 && bmi < 25) {
      p1.innerHTML = `You are Normal weight`;
    } 
    else if (bmi >= 25 && bmi < 30) {
      p1.innerHTML = `You are Overweight`;
    } 
    else {
      p1.innerHTML = `You are Obese`;
    }
  }
});