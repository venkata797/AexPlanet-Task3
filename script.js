// Image Carousel Logic
let currentIndex = 0;
const images = document.querySelectorAll('.carousel-image');

function showSlide(index) {
  const totalImages = images.length;
  if (index >= totalImages) currentIndex = 0;
  else if (index < 0) currentIndex = totalImages - 1;
  else currentIndex = index;

  images.forEach((img, i) => {
    img.style.transform = `translateX(-${currentIndex * 100}%)`;
  });
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

// API Fetch Example - Joke API
function fetchJoke() {
  fetch('https://official-joke-api.appspot.com/random_joke')
    .then(response => response.json())
    .then(data => {
      document.getElementById('joke').textContent = `${data.setup} - ${data.punchline}`;
    })
    .catch(error => {
      document.getElementById('joke').textContent = 'Failed to fetch joke.';
      console.error(error);
    });
}
