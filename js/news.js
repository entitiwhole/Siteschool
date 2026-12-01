// Новости для главной страницы. Добавляйте записи сюда.
const NEWS = [
  { date: "28.08.2026", title: "Безопасность — прежде всего!", text: "Напоминаем правила безопасности в начале учебного года." },
  { date: "27.08.2026", title: "День российского кино", text: "Школьные мероприятия, посвящённые Дню российского кино." },
  { date: "26.08.2026", title: "Новости ВСОШ", text: "Информация о всероссийской олимпиаде школьников." }
];

(function () {
  const el = document.getElementById("news-list");
  if (!el) return;
  el.innerHTML = NEWS.slice(0, 3).map(n =>
    `<article class="card">
       <p class="date">${n.date}</p>
       <h3>${n.title}</h3>
       <p>${n.text}</p>
     </article>`
  ).join("");
})();
