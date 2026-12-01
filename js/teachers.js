(function () {
  const directorEl = document.getElementById("director");
  const d = STAFF.director;
  directorEl.innerHTML =
    `<h2>Руководство</h2>
     <div class="card director">
       <h3>${d.name}</h3>
       <p><strong>${d.position}</strong></p>
       <p>Тел.: ${d.phone}</p>
       <p>E-mail: ${d.email}</p>
     </div>`;

  const list = document.getElementById("staff-list");
  const search = document.getElementById("search");
  const filter = document.getElementById("subject-filter");
  const empty = document.getElementById("empty");

  const subjects = [...new Set(STAFF.teachers.map(t => t.subject))].sort();
  subjects.forEach(s => {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    filter.appendChild(o);
  });

  function render() {
    const q = search.value.trim().toLowerCase();
    const subj = filter.value;
    const items = STAFF.teachers.filter(t =>
      (!subj || t.subject === subj) &&
      (!q || t.name.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q))
    );
    list.innerHTML = items.map(t =>
      `<div class="card">
         <h3>${t.name}</h3>
         <p>${t.position}</p>
         <p>Предмет: ${t.subject}</p>
         <p>Классы: ${t.classes}</p>
       </div>`
    ).join("");
    empty.hidden = items.length > 0;
  }

  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  render();
})();
