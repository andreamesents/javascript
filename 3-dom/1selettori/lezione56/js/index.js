// Permette di selezione uno o più elementi in base alla classe

//getElementsByClassName('class')
//HTMLCollections = array-link object
//stesse proprietà di un array ma non stessi metodi


list = document.getElementsByClassName("item");

const newArray = [...list];
newArray.forEach((item) => (item.style.color = "green"));