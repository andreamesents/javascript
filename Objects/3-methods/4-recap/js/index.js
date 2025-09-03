const btn = document.getElementById("btn");

const counter = {
    count : 0,
    increment() {
        console.log(this);
        this.count++;
        console.log(this.count);
    },
};

// btn.addEventListener("click", counter.increment);
const increment = counter.increment.bind(counter);

btn.addEventListener("click", increment);
btn.removeEventListener("click", increment);

