import { menu_items } from "./_menu_items.js";

export const ui_elements = function () {
  const body = document.body;
  const hamburger_container = document.createElement("div");
  hamburger_container.classList.add("hamburger_container");

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.classList.add("hamburger");

  const lineWidth = 60;
  const lineHeight = 10;
  const gap = 20;
  const centerX = 50;
  const centerY = 50;

  const yPositions = [centerY - gap, centerY, centerY + gap];

  yPositions.forEach((y, i) => {
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", centerX - lineWidth / 2);
    rect.setAttribute("y", y - lineHeight / 2);
    rect.setAttribute("width", lineWidth);
    rect.setAttribute("height", lineHeight);
    rect.setAttribute("rx", "5");
    rect.setAttribute("ry", "5");
    rect.setAttribute("class", `st0 line${i + 1}`);
    svg.appendChild(rect);
  });

  const menu_container = document.createElement("div");
  menu_container.classList.add("menu_container");
  Object.values(menu_items).forEach(function (i) {
    console.log(i.title, i.link);
    const menu_item = document.createElement("a");
    menu_item.textContent = i.title;
    menu_item.href = i.link;
    menu_container.append(menu_item);
  });

  hamburger_container.append(svg, menu_container);
  body.append(hamburger_container);
};
