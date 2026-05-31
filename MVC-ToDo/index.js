const model = new TodoModel();
const view = new TodoView();

const controller = new TodoController(model, view);

// Button event
document.getElementById("addBtn")
    .addEventListener("click", () => {
        controller.addTask();
    });