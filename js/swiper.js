let prevButton = document.querySelector(".sec-four .prev");
let nextButton = document.querySelector(".sec-four .next");
let slides = document.querySelector(".sec-four .slides");
let allBox = document.querySelectorAll(".sec-four .slides .box");
let pagination = document.querySelectorAll(".sec-four .pagination span");

index = 0;
nextButton.addEventListener("click", () => {
  index++;
  if (index >= allBox.length - 0.5 * allBox.length + 1) {
    index = 0;
  }
  if (index <= allBox.length - 0.5 * allBox.length) {
    slides.style.transform = `translateX(${index * -349}px)`;
    updatePagination();
  }
});

prevButton.addEventListener("click", () => {
  if (index > 0) {
    index--;
    slides.style.transform = `translateX(${index * -349}px)`;
    updatePagination();
  }
});

function updatePagination() {
  pagination.forEach((p, i) => {
    p.classList.toggle("active", i === index);
  });
}

pagination.forEach((span, i) => {
  span.addEventListener("click", () => {
    index = i;
    slides.style.transform = `translateX(${index * -349}px)`;
    updatePagination();
  });
});
