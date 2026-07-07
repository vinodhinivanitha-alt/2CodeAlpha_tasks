function openImage(img){

document.getElementById("lightbox").style.display="flex";

document.getElementById("lightbox-img").src=img.src;

}

function closeImage(){

document.getElementById("lightbox").style.display="none";

}

function toggleDarkMode(){

document.body.classList.toggle("dark");

}

function filterImages(category){

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

let text=card.querySelector("img").alt;

if(category==="all" || text===category){

card.style.display="block";

}

else{

card.style.display="none";

}

});

}

document.getElementById("searchBox")
.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{

let text=card.querySelector("img").alt.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});