// Загружаем мероприятия из JSON

fetch('events.json')
.then(response => response.json())
.then(data => {

const eventsContainer = document.getElementById("events-container");
const latestContainer = document.getElementById("latest-events");

// сортировка мероприятий по дате (новые сверху)
data.sort((a,b)=> new Date(b.date) - new Date(a.date));

// вывод всех мероприятий
data.forEach(event => {

let eventBlock = document.createElement("div");
eventBlock.className="event";

let photos="";

event.photos.forEach(photo=>{
photos+=`<img src="${photo}">`;
});

eventBlock.innerHTML=`
<h3>${event.title}</h3>
<p><b>Дата:</b> ${event.date}</p>
<p>${event.description}</p>
<div class="event-gallery">${photos}</div>
`;

eventsContainer.appendChild(eventBlock);

});

// вывод последних 2 мероприятий на главной

data.slice(0,2).forEach(event=>{

let block=document.createElement("div");

block.innerHTML=`
<h4>${event.title}</h4>
<p>${event.date}</p>
`;

latestContainer.appendChild(block);

});

});