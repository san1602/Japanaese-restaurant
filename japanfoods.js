
// let navigation=document.getElementsByClassName('image1')[0]
// // console.log(japaneserestaurant , 'japaneserestaurant')
// let navbar=document.getElementsByClassName('blackcolor')
// console.log(blackcolor , 'blackcolor')
// cmaelcase
let navbar = document.getElementsByClassName('blackcolor')[0]
window.addEventListener("scroll", (Event) => {
    // console.log(scrollY, 'scrolly')

    if (window.scrollY > 150) {
        //  navbar.classList.add('forimage');
        navbar.style.backgroundColor = "#000"
    }

    else {
        //   navbar.classList.add('forimage');
        navbar.style.backgroundColor = "transparent"
    }

}
)

const lines = document.getElementsByClassName("page3")[0];
const forline = document.getElementsByClassName("forlines")[0];
const secondline = document.getElementsByClassName("forlines")[1];


function widthanime() {
    const x = lines.getBoundingClientRect();
    const visible = x.top < window.innerHeight && x.bottom > 0;

    if (visible) {
        forline.style.animationPlayState = "running";
        secondline.style.animationPlayState = "running";
    } else {
        forline.style.animationPlayState = "paused";
        secondline.style.animationPlayState = "paused";
    }
}

window.addEventListener("scroll", widthanime);
window.addEventListener("resize", widthanime);


const imagepage5 = document.getElementsByClassName("page4bottomimage")[0];
function imageamimation() {
    const y = imagepage5.getBoundingClientRect();
    const reached = y.top < window.innerHeight && y.bottom > 0;

    if (reached) {

    }
}

const image4 = document.getElementsByClassName("page4bottomimage")[0];
const imagein = document.getElementsByClassName("imageforpage4bottom")[0];
function imageanime(){

    const i = image4.getBoundingClientRect();
    const anime = i.top<window.innerHeight && i.bottom > 0;
    if(anime){
           image4.classList.add("page4bottomimage")
    }else{
         image4.classList.remove("page4bottomimage")
    }
}
window.addEventListener("scroll", imageanime);
window.addEventListener("resize", imageanime);