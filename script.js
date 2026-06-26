let terbuka = 0;

function startWeb(){

document.getElementById("music").play();

showSlide("s2");
}

function showSlide(id){

document.querySelectorAll(".slide").forEach(slide=>{
slide.classList.remove("active");
});

document.getElementById(id).classList.add("active");
}

function pecah(el,pesan){

if(el.classList.contains("pop")) return;

el.classList.add("pop");

document.getElementById("popup").innerText = pesan;

terbuka++;

if(terbuka === 5){

setTimeout(()=>{
showSlide("s5");
},2000);

}
}