import "../css/main.css";
import { ui_elements } from "./_modules/_ui_elements.js";

ui_elements();

const burger = document.querySelector(".hamburger");
burger.addEventListener("click", () => {
  console.log("click");
  burger.classList.toggle("active");
});
console.log("test");
