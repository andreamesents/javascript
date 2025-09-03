//prepend
//innerText
const root = document.querySelector(`#root`);

const heading = document.createElement("h2");
heading.innerText= "sono il titolo";
heading.className = "blue";

root.prepend(heading);

