class TodoView {

    render(tasks) {

        const list = document.getElementById("taskList");
        list.innerHTML = "";

        tasks.forEach((task, index) => {

            const li = document.createElement("li");

            li.innerHTML = `
                <span style="text-decoration:
                ${task.completed ? "line-through" : "none"}">
                    ${task.text}
                </span>

                <button onclick="controller.completeTask(${index})">
                    Complete
                </button>

                <button onclick="controller.removeTask(${index})">
                    Delete
                </button>
            `;

            list.appendChild(li);
        });
    }
}