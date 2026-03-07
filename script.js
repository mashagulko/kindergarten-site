// загрузка мероприятий

fetch("events.json")

.then(response => response.json())

.then(events => {

const container = document.getElementById("events-container");
const latest = document.getElementById("latest-events");


// сортировка по дате

events.sort((a,b)=> new Date(b.date) - new Date(a.date));


// вывод всех мероприятий

events.forEach(event=>{

let photos="";

event.photos.forEach(photo=>{

photos+=`<img src="${photo}">`;

});


let card = document.createElement("div");

card.className="event-card";

card.innerHTML=`

<div class="event-title">${event.title}</div>

<div class="event-date">${event.date}</div>

<p>${event.description}</p>

<div class="event-gallery">

${photos}

</div>

`;

container.appendChild(card);

});


// последние мероприятия на главной

events.slice(0,2).forEach(event=>{

let block=document.createElement("div");

block.className="event-card";

block.innerHTML=`

<div class="event-title">${event.title}</div>

<div class="event-date">${event.date}</div>

<p>${event.description}</p>

`;

latest.appendChild(block);

});


});