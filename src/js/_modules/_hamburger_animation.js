const burger = document.querySelector(".hamburger_element");
burger.addEventListener("click", () => {
  console.log("click");
  burger.classList.toggle("active");
});
