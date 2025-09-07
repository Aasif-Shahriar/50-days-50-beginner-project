function showSidebar(){
    const sideBar = document.querySelector(".sidebar")
    sideBar.style.display = 'flex'
}
function hideSidebar(){
    const topBar = document.querySelector(".sidebar")
    topBar.style.display = "none";
}

/* ----------Swiper Script----------- */
const cardSwiper = new Swiper('.card-swiper', {
    loop: true,
    grabCursor: true,
    slidsePerView: 'auto',
    centeredSlides: 'auto',
  })
