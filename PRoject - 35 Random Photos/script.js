const containerEl = document.querySelector(".container");
const btnEl = document.querySelector(".btn");

btnEl.addEventListener("click", () => {
    imgNum = 10;
    addNewImg();
});

function addNewImg() {
    for (let index = 0; index < imgNum; index++) {
        const newImgEl = document.createElement("img");
        newImgEl.src = `https://picsum.photos/300?random=${Math.floor(Math.random()*2000)}`;
        containerEl.appendChild(newImgEl);
    }
}