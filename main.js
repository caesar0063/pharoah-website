let currentSlide = 0;
function showSlide(index) {
  const slides = document.querySelectorAll('.slider-image');
  if (!slides.length) return;
  slides.forEach(slide => slide.classList.remove('active'));
  currentSlide = ((index % slides.length) + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}
function moveSlide(dir) {
  showSlide(currentSlide + dir);
}
document.addEventListener('DOMContentLoaded', () => showSlide(currentSlide));

document.getElementById('contactForm').onsubmit = async function (e) {
  e.preventDefault();

  const form = e.target;
  const data = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value
  };
  document.getElementById('formResponse').textContent = 'Sending…';

  try {
    // Update the endpoint below for your serverless backend
      const response = await fetch('/.netlify/functions/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
    });

    if (response.ok) {
      document.getElementById('formResponse').textContent = "Thank you! We'll get back to you soon.";
      form.reset();
    } else {
      let result = await response.json();
      document.getElementById('formResponse').textContent = 'Error: ' + (result.error || 'Submission failed.');
    }
  } catch (err) {
    document.getElementById('formResponse').textContent = 'Network error. Please try another method or contact us directly.';
  }
}
