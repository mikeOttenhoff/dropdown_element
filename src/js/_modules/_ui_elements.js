export const ui_elements = function () {
  const body = document.body;
  const hamburger_container = document.createElement("div");
  hamburger_container.classList.add("hamburger_container");

  const svgNS = "http://www.w3.org/2000/svg";

  // Create the SVG element
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("xmlns", svgNS);
  svg.setAttribute("preserveAspectRatio", "xMidYMin");
  svg.classList.add("hamburger");

  const lineHeight = 15;
  const centerY = 50;
  const gap = 20;

  const yPositions = [centerY - gap, centerY, centerY + gap];

  yPositions.forEach((y, i) => {
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("width", "100");
    rect.setAttribute("height", lineHeight);
    rect.setAttribute("rx", "5");
    rect.setAttribute("ry", "5");
    rect.setAttribute("y", y);
    rect.setAttribute("class", `st0 line${i + 1}`);

    svg.appendChild(rect);
  });

  hamburger_container.append(svg);
  body.append(hamburger_container);

  hamburger_container.addEventListener("click", () => {
    hamburger_container.classList.toggle("active");
  });
};
