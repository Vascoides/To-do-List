let draggedTask = null;

// Abrir modal
function openModal(columnId) {
  document.getElementById("taskModal").style.display = "flex";
  document.getElementById("targetColumn").value = columnId;
}

// Fechar modal
function closeModal() {
  document.getElementById("taskModal").style.display = "none";
  document.getElementById("taskForm").reset();
}

// Adicionar tarefa
document.getElementById("taskForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.getElementById("taskTitle").value.trim();
  const desc = document.getElementById("taskDesc").value.trim();
  const day = document.getElementById("taskDay").value;
  const time = document.getElementById("taskTime").value;
  const columnId = document.getElementById("targetColumn").value;

  if (!title) {
    alert("O título é obrigatório!");
    return;
  }

  const task = document.createElement("div");
  task.classList.add("task");
  task.setAttribute("draggable", "true");

  task.innerHTML = `
    <h4>${title}</h4>
    ${desc ? `<p>${desc}</p>` : ""}
    ${day || time ? `<small>⏰ ${day} ${time}</small>` : ""}
  `;

  // eventos de drag
  task.addEventListener("dragstart", () => {
    draggedTask = task;
    setTimeout(() => task.style.display = "none", 0);
  });
  task.addEventListener("dragend", () => {
    draggedTask = null;
    task.style.display = "block";
  });

  document.getElementById(columnId).appendChild(task);

  closeModal();
});

// Drag and Drop
const columns = document.querySelectorAll(".column");

columns.forEach(column => {
  column.addEventListener("dragover", e => {
    e.preventDefault();
    column.classList.add("drag-over");
  });

  column.addEventListener("dragleave", () => {
    column.classList.remove("drag-over");
  });

  column.addEventListener("drop", () => {
    column.classList.remove("drag-over");
    if (draggedTask) {
      column.appendChild(draggedTask);
    }
  });
});
