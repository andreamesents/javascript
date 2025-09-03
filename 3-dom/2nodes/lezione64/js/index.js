// createElement('element')
// createTextNode('text content')
// element.appendChild(childElement)


const root = document.querySelector(`#root`);

const div = document.createElement("div");

const divText = document.createTextNode("testo del div");
div.appendChild(divText);

root.appendChild(div);

const heading = document.createElement("h4");
heading.classList.add("blue");

heading.appendChild(document.createTextNode("sono un h4"));
div.appendChild(heading);