class TodoModel {

    constructor() {
        this.tasks = [];
    }

    addTask(text) {
        this.tasks.push({
            text,
            completed: false
        });
    }

    deleteTask(index) {
        this.tasks.splice(index, 1);
    }

    toggleTask(index) {
        this.tasks[index].completed =
            !this.tasks[index].completed;
    }
}