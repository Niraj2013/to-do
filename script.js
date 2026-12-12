let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        renderTasks();
    });
});

let filteredTasks = tasks;

if (currentFilter === "active") {
    filteredTasks = tasks.filter(task => !task.completed);
}

else if (currentFilter === "completed") {
    filteredTasks = tasks.filter(task => task.completed);
}
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function addTask(){
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if(!text) return;

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });
    input.value = "";
    saveTasks();
    renderTasks();
}
document.getElementById("taskInput").addEventListener("keydown", e => {
    if(e.key === "Enter") addTask();
});
function toggleTask(id){
    tasks = tasks.map(task => task.id === id ?{...task, completed: !task.completed} :task );
    saveTasks();
    renderTasks();
}
function deleteTask(id){
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}
function setFilter(filter, button){
    currentFilter = filter;
    document.querySelectorAll(".filter").forEach(btn => {
    btn.classList.remove("active");
    });
    button.classList.add("active");
    renderTasks();
}
function renderTasks(){
    const list = document.getElementById("taskList");
    const empty= document.getElementById("emptyState");
    list.innerHTML="";

    const visibleTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });
    visibleTasks.forEach(task => {
        const li = document.createElement("Li");
        li.className= `task ${task.completed ? "done" : ""}`;
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => toggleTask(task.id));
        const span = document.createElement("span");
        span.textContent = task.text;
        const remove = document.createElement("button");
        remove.className = "delete";
        remove.textContent = "x";
        remove.addEventListener("click", () => deleteTask(task.id));
        li.append(checkbox, span, remove);
        list.appendChild(li);
    });
    empty.style.display = visibleTasks.length ? "none" : "block";
    const remaining = tasks.filter(task => !task.completed).length;
    document.getElementById("remaining").textContent = `${remaining} tasks left`;
}
renderTasks();