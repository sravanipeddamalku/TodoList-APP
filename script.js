const API = "http://localhost:5000";

// Load tasks on page load
window.onload = fetchTasks;

function fetchTasks() {
    fetch(API + "/tasks")
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("taskList");
            list.innerHTML = "";
            data.forEach(task => {
                list.innerHTML += `
                    <li>
                        <b>${task.task}</b> - ${task.status}
                        <button onclick="updateTask(${task.id}, '${task.task}')">Update</button>
                        <button onclick="deleteTask(${task.id})">Delete</button>
                    </li>
                `;
            });
        });
}

function addTask() {
    const task = document.getElementById("taskInput").value;
    fetch(API + "/addTask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task })
    }).then(() => {
        fetchTasks();
        document.getElementById("taskInput").value = "";
    });
}

function updateTask(id, oldTask) {
    const newTask = prompt("Update task:", oldTask);
    const status = "completed";
    fetch(API + "/updateTask/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: newTask, status })
    }).then(fetchTasks);
}

function deleteTask(id) {
    fetch(API + "/deleteTask/" + id, {
        method: "DELETE"
    }).then(fetchTasks);
}
