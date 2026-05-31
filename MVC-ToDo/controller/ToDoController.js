class TodoController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    addTask() {

        const input = document.getElementById("taskInput");

        if (input.value.trim() === "") return;

        this.model.addTask(input.value);

        input.value = "";

        this.view.render(this.model.tasks);
    }

    removeTask(index) {
        this.model.deleteTask(index);
        this.view.render(this.model.tasks);
    }

    completeTask(index) {
        this.model.toggleTask(index);
        this.view.render(this.model.tasks);
    }
}