import "../css/main.css";
import { ui_elements } from "./_modules/_ui_elements.js";

ui_elements();

const burger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu_container");
const hamburger_container = document.querySelector(".hamburger_container");
hamburger_container.addEventListener("mouseover", () => {
  burger.classList.add("active");
  menu.classList.add("active");
  hamburger_container.classList.add("active");
});

hamburger_container.addEventListener("mouseout", () => {
  burger.classList.remove("active");
  menu.classList.remove("active");
  hamburger_container.classList.remove("active");
});
