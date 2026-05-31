// Task 6 — Prototype Pattern

function Student(name) {
    this.name = name;
}

Student.prototype.study = function () {
    console.log(`${this.name} is studying`);
};

Student.prototype.exam = function () {
    console.log(`${this.name} is taking exam`);
};

const s1 = new Student("Mudassir");
const s2 = new Student("Ali");

s1.study();
s2.exam();

console.log(s1.study === s2.study); // true