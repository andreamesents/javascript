// getAttribute()
// setAttribute()

const first = document.querySelector('.button-md');
const classValue = first.getAttribute('class');
console.log(classValue);

const second = first.nextElementSibling;
second.setAttribute("class", classValue);

