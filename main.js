const TasksForm = document.forms["TasksForm"];

let Tasks = [];
if (localStorage.getItem("Tasks") !== null) {
    Tasks = JSON.parse(localStorage.getItem("Tasks"));
}


const displayTasks = () => {
    const result = Tasks.map((task, index) => {
        return `
        <tr>
            <td>
                <input 
                    class="form-check-input checkbox" 
                    type="checkbox"
                    ${task.Completed ? "checked" : ""}
                    onchange="checkTask(${index})"
                >
            </td>
            <td class="task-text">
                ${task.Content}
            </td>
            <td>
                <button class="btn btn-danger" onclick="deleteTask(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    }).join("");
    document.querySelector(".data").innerHTML = result;
};


TasksForm.onsubmit = (e) => {
    e.preventDefault();
    const Task = {
        Content: TasksForm.Content.value,
        Completed: false
    };

    Tasks.push(Task);
    localStorage.setItem("Tasks", JSON.stringify(Tasks));
    displayTasks();
    TasksForm.reset();
};

const checkTask = (index) => {
    Tasks[index].Completed = !Tasks[index].Completed;
    localStorage.setItem(
        "Tasks",
        JSON.stringify(Tasks)
    );
};



const deleteTask = (index) => {
    Tasks.splice(index, 1);
    localStorage.setItem(
        "Tasks",
        JSON.stringify(Tasks)
    );

    displayTasks();
};



displayTasks();