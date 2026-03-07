// Загрузка мероприятий из events.json
fetch('events.json')
.then(res => res.json())
.then(data => {

const eventsContainer = document.getElementById("events-container");
const latestContainer = document.getElementById("latest-events");

// сортировка по дате (новые сверху)
data.sort((a,b)=> new Date(b.date)-new Date(a.date));

// вывод всех мероприятий
data.forEach(event=>{
let block=document.createElement('div');
block.className="event";

let photos='';
event.photos.forEach(p=>{photos+=`<img src="${p}" alt="${event.title}">`;});

block.innerHTML=`
<h3>${event.title}</h3>
<p><b>Дата:</b> ${event.date}</p>
<p>${event.description}</p>
<div class="event-gallery">${photos}</div>
`;

eventsContainer.appendChild(block);
});

// последние 2 мероприятия на главной
data.slice(0,2).forEach(event=>{
let block=document.createElement('div');
block.innerHTML=`<h4>${event.title}</h4><p>${event.date}</p>`;
latestContainer.appendChild(block);
});

});