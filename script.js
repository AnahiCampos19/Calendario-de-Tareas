const addTaskBtn = document.getElementById("addTaskBtn");
const taskDateInput = document.getElementById("taskDate");
const taskDescriptionInput = document.getElementById("taskDescription");
const taskListContainer = document.getElementById("taskList");
const calendarContainer = document.getElementById("calendar");

let tasks = JSON.parse(localStorage.getItem("tasks")) || {}; // Recupera las tareas de localStorage si existen

// Mostrar calendario de días
function displayCalendar() {
    const today = new Date();
    const month = today.getMonth(); // Mes actual
    const year = today.getFullYear(); // Año actual
    const firstDay = new Date(year, month, 1).getDay(); // Día de la semana del primer día del mes
    const lastDay = new Date(year, month + 1, 0).getDate(); // Último día del mes

    calendarContainer.innerHTML = ''; // Limpiar calendario previo

    for (let i = 1; i <= lastDay; i++) {
        const day = document.createElement('div');
        day.classList.add('calendar-day');
        day.textContent = i;
        day.dataset.date = `${year}-${month + 1}-${i}`; // Formato: YYYY-MM-DD
        day.addEventListener('click', loadTasksForDay);

        // Si hay tareas guardadas para ese día, aplicar la clase 'task-day'
        if (tasks[day.dataset.date] && tasks[day.dataset.date].length > 0) {
            day.classList.add('task-day');
        }

        calendarContainer.appendChild(day);
    }
}

// Mostrar tareas para el día seleccionado
function loadTasksForDay(event) {
    const date = event.target.dataset.date;
    const tasksForDay = tasks[date] || [];

    taskListContainer.innerHTML = ''; // Limpiar lista de tareas

    if (tasksForDay.length > 0) {
        tasksForDay.forEach(task => {
            const taskItem = document.createElement('li');
            taskItem.textContent = task;
            taskListContainer.appendChild(taskItem);
        });
    } else {
        taskListContainer.innerHTML = '<p>No hay tareas para este día.</p>';
    }
}

// Agregar tarea al localStorage
addTaskBtn.addEventListener("click", () => {
    const taskDate = taskDateInput.value;
    const taskDescription = taskDescriptionInput.value.trim();

    if (!taskDate || !taskDescription) {
        alert("Por favor, ingresa una fecha y una descripción.");
        return;
    }

    if (!tasks[taskDate]) {
        tasks[taskDate] = [];
    }

    tasks[taskDate].push(taskDescription); // Agregar tarea al día correspondiente
    localStorage.setItem("tasks", JSON.stringify(tasks)); // Guardar tareas en localStorage

    alert(`Tarea agregada para el ${taskDate}`);
    loadTasksForDay({ target: { dataset: { date: taskDate } } }); // Actualizar la lista de tareas para ese día

    taskDateInput.value = ''; // Limpiar campo de fecha
    taskDescriptionInput.value = ''; // Limpiar campo de descripción

    displayCalendar(); // Actualizar el calendario
});

// Inicializar calendario y mostrar tareas
document.addEventListener("DOMContentLoaded", () => {
    displayCalendar();
});
