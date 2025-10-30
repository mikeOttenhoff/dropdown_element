import "../css/main.css";
import { ui_elements } from "./_modules/_ui_elements.js";

ui_elements();

const burger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu_container");
const hamburger_container = document.querySelector(".hamburger_container");
hamburger_container.addEventListener("click", () => {
  burger.classList.toggle("active");
  menu.classList.toggle("active");
  hamburger_container.classList.toggle("active");
});
