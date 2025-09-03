// event propagation - Direzione di emessione degli eventi
// event bubbling - propagazione a catena
// event capturing - Da window verso target
// target - Elemento dal quale viene scaturito l'evento

const list = document.querySelector("#list");
const root = document.querySelector("#root");

function showBubbling(e) {
    console.log("currentTarget", e.currentTarget);
    console.log("target",  e.Target);
}

list.addEventListener("click", showBubbling);
root.addEventListener("click", showBubbling);
document.addEventListener("click", showBubbling);
