fetch('events.json')
.then(res => res.json())
.then(data => {

const container = document.getElementById("events-container");

// сортировка по дате
data.sort((a,b)=> new Date(b.date)-new Date(a.date));

data.forEach(event=>{

let block=document.createElement("div");
block.className="event";

let photos="";

event.photos.forEach(photo=>{
photos+=`<img src="${photo}" class="event-photo">`;
});

block.innerHTML=`
<h3>${event.title}</h3>
<p><b>Дата:</b> ${event.date}</p>
<p>${event.description}</p>
<div class="event-gallery">${photos}</div>
`;

container.appendChild(block);

});

enableImageViewer();

});


// функция открытия фото
function enableImageViewer(){

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const close = document.querySelector(".close");

document.querySelectorAll(".event-photo").forEach(img=>{

img.onclick=function(){

modal.style.display="block";
modalImg.src=this.src;

}

});

close.onclick=function(){
modal.style.display="none";
}

modal.onclick=function(){
modal.style.display="none";
}

}