// Interagire con un API
// metodo fetch

const container = document.getElementById("root");
const url = "https://jsonplaceholder.typicode.com/posts";
const errorUrl = "https://jsonplaceholder.typicode.com/po";


// promise
// const getData = () => {
//     fetch(url)
//     .then(function(result){
//      return result.json();
//     })
//     .then((data) => console.log(data));
// }
// getData();


// async 
const getData = async () => {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
}
getData();