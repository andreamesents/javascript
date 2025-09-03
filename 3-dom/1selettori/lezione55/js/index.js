// Permette di selezione uno o più elementi in base al nome del loro tag

//getElementsByTagName('tagname')
//HTMLCollections = array-link object
//stesse proprietà di un array ma non stessi metodi


// const titoli = document.getElementsByTagName("h1");
// console.log(titoli);

// titoli[0].style.color = "orange";
// // titoli[1].style.color = "red";
// console.log(titoli.length)



const list = document.getElementsByTagName("li");

const newArray = Array.from(list);
newArray.forEach(function ( item){
    item.style.color = "green";
})

