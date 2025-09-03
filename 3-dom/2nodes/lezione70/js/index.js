// innerHTML

const root = document.querySelector(`#root`);
const heading = document.querySelector(`#heading`);
const list = document.querySelector(".list");

console.log(list.textContent); // restituisce il testo della lista
console.log(list.innerHTML); // restituisce l'HTML della lista

list.innerHTML = `<li> primo </li> <li> secondo </li> <li> terzo </li>`; // modifica l'HTML della lista

list.innerHTML = `<li> primo </li> <li> secondo </li>`;

list.insertAdjacentHTML(
    "beforeend",
    `<li>primo </li>
    <li>secondo </li>`
);

