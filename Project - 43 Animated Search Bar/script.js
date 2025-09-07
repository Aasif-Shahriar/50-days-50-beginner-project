const srchBarContainerEl = document.querySelector(".srch-bar-container");
const magnifierEl = document.querySelector(".magnifier")

magnifierEl.addEventListener("click", ()=>{
    srchBarContainerEl.classList.toggle("active")
})