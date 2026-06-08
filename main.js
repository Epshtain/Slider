let block = document.querySelector(".block");
let images = document.querySelectorAll(".img-block__img");

let counter = 0;
let interval;

function nextFunc() {
    images[counter].classList.remove("img-block__img-show");

    counter++;

    if (counter === images.length) {
        counter = 0;
    }

    images[counter].classList.add("img-block__img-show");
}

function autoplay() {
    interval = setInterval(() => {
        nextFunc();
    }, 1000);
}

autoplay();

block.addEventListener("mouseenter", () => {
    clearInterval(interval);
});

block.addEventListener("mouseleave", () => {
    autoplay();
});