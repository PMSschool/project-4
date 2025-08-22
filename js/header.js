let myheader = document.querySelector("nav");

window.onscroll = () => {
  if (scrollY >= 100) {
    myheader.classList.add("show");
  } else {
    myheader.classList.remove("show");
  }
};
