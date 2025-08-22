let allH3InTitle = document.querySelectorAll(
  ".sec-five .right article .title h3"
);
let allContent = document.querySelectorAll(".sec-five .right article .content");
let allTitle = document.querySelectorAll(".sec-five .right article .title");

allTitle.forEach((title, i) => {
  title.addEventListener("click", () => {
    let isActive = allContent[i].classList.contains("active");

    allContent.forEach((c) => c.classList.remove("active"));
    allTitle.forEach((t) => t.classList.remove("active"));

    if (!isActive) {
      allContent[i].classList.add("active");
      title.classList.add("active");
    }
  });
});
