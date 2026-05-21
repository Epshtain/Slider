let block = document.querySelector(".block");
let images = document.querySelector(".img-block__img");
let prevBtn = document.querySelector(".prev");
let nextBtn = document.querySelector(".next");
let counter = 0;

function prevFunc() {
    images[counter].classList.remore("img-block__img-show");
    counter--;
    if (counter === -1) {
        conter = images.length -1;
    }
    images[counter].classList.add("img-block__img-show");
}
prevBtn.addEventListener("click", prevFunc);

function nextFunc() {
    images[counter].classList.remore("img-block__img-show");
    counter++;
    if (counter === images.length) {
        counter = 0;
    }
    images[counter].classList.add("img-block__img-show");
}
nextBtn.addEventListener("click", nextFunc);
autoplay();
function autoplay() {
    return interval = setInterval(() => {
        nextFunc();
    }, 1000);
}

block.addEventListener("mouseenter", () => {
    clearInterval(interval);
});
block.addEventListener("mouseleave", () => {
    autoplay(interval);
});