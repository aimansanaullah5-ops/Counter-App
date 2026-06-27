let count = 0;
let counter = document.querySelector("#count");
let inc = document.querySelector("#increase");
let dec = document.querySelector("#decrease");
let reset = document.querySelector("#reset");

inc.addEventListener("click", () => {
    console.dir("increase");
    count++;
    counter.textContent = count;
});

dec.addEventListener("click", () => {
    console.dir("decrease");
    count--;
    counter.textContent = count;
});

reset.addEventListener("click", () => {
    counter.textContent = 0;
});