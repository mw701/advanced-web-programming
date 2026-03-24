const Person = require('./Person');

class Student extends Person {
    constructor(id, name, age, major) {
        super(id, name, age);
        this.major = major;
    }

    getInfo() {
        return `${super.getInfo()}, Major: ${this.major}`;
    }
}

module.exports = Student;