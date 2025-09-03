// insertAdjacentElement('posizione', Elemento)

const root = document.querySelector(`#root`);
const heading = document.createElement("h2");

heading.innerText = "titolo";
heading.classList.add("blue");

root.insertAdjacentElement("afterbegin", heading); //prepend
root.insertAdjacentElement("beforeend", heading); // appendchild
root.insertAdjacentElement("afterend", heading); // alla fine 
root.insertAdjacentElement("beforebegin", heading); // all'inizio


