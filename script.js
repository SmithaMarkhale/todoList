function addTask() {
    var taskInput = document.getElementById("new-task");
    var taskText = taskInput.value.trim();

    if (taskText !== "") {
        var taskList = document.getElementById("task-list");

        var newTask = document.createElement("li");

        var taskContent = document.createElement("span");
        taskContent.textContent = taskText;
        newTask.appendChild(taskContent);

        var deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = function () {
            taskList.removeChild(newTask);
        };
        newTask.appendChild(deleteButton);

        newTask.onclick = function () {
            newTask.classList.toggle("completed");
        };

        taskList.appendChild(newTask);
        taskInput.value = "";
    }
}