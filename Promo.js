// Get the DOM elements for the image carousel
const wrapper = document.querySelector(".wrapper"),
  carousel = document.querySelector(".carousel"),
  images = document.querySelectorAll(".carousel img"),
  buttons = document.querySelectorAll(".button");

let imageIndex = 0,
  intervalId;

// Define function to start automatic image slider
const autoSlide = () => {
  intervalId = setInterval(() => slideImage(imageIndex + 1), 3000);
};

// Function to slide image based on index
const slideImage = (index) => {
  if (index >= images.length) {
    imageIndex = 0;
  } else if (index < 0) {
    imageIndex = images.length - 1;
  } else {
    imageIndex = index;
  }
  carousel.style.transform = `translateX(-${imageIndex * 100}%)`;
};

// Handle click on prev/next buttons
const updateClick = (e) => {
  clearInterval(intervalId);
  if (e.target.id === "next") {
    slideImage(imageIndex + 1);
  } else if (e.target.id === "prev") {
    slideImage(imageIndex - 1);
  }
  autoSlide();
};

// Event listeners
buttons.forEach((button) => button.addEventListener("click", updateClick));
wrapper.addEventListener("mouseover", () => clearInterval(intervalId));
wrapper.addEventListener("mouseleave", autoSlide);

// Start auto slide on page load
autoSlide();
