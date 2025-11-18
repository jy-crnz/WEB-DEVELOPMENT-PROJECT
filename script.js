//Cerniaz, Jay Lawrence C.
//BSIT - 3A
//WEB DEVELOPMENT PROJECT
const programCards = document.querySelectorAll('.program-card');

programCards.forEach(card => {
  card.addEventListener('click', () => {
    const details = card.querySelector('.program-details');
    const isActive = card.classList.contains('active');
    if (isActive) {
      card.classList.remove('active');
      details.style.maxHeight = null;
      details.style.opacity = 0;
      details.style.marginTop = "0";
    } else {
      card.classList.add('active');
      details.style.maxHeight = details.scrollHeight + "px";
      details.style.opacity = 1;
      details.style.marginTop = "15px";
    }
  });
});

const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    programCards.forEach(card => {
      const details = card.querySelector('.program-details');

      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
        card.classList.remove('active');
        details.style.maxHeight = null;
        details.style.opacity = 0;
        details.style.marginTop = "0";
      }
    });
  });
});

function calculateBMI() {
  const heightCm = document.getElementById('bmi-height').value;
  const weightKg = document.getElementById('bmi-weight').value;

  if (!heightCm || !weightKg) {
    document.getElementById('bmi-result').textContent = "Please enter height and weight.";
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  let category = '';

  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 24.9) category = 'Normal weight';
  else if (bmi < 29.9) category = 'Overweight';
  else category = 'Obese';

  document.getElementById('bmi-result').textContent = `BMI: ${bmi.toFixed(2)} (${category})`;
}

function calculateCalories() {
  const age = document.getElementById('cal-age').value;
  const weight = document.getElementById('cal-weight').value;
  const height = document.getElementById('cal-height').value;
  const activity = document.getElementById('cal-activity').value;

  if (!age || !weight || !height) {
    document.getElementById('cal-result').textContent = "Please enter all values.";
    return;
  }

  const bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  const calories = bmr * activity;

  document.getElementById('cal-result').textContent = `Estimated daily calories: ${Math.round(calories)} kcal`;
}

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (!name || !email || !message) {
    document.getElementById('form-status').textContent = "Please fill in all fields.";
    return;
  }

  document.getElementById('form-status').textContent = "Thank you! Your message has been sent.";
  contactForm.reset();
});
