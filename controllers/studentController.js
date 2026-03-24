const Student = require('../models/Student');
const students = require('../data/studentData');

let nextId = 1;

const addStudent = (req, res) => {
    const { name, age, major } = req.body;
    const student = new Student(nextId++, name, age, major);
    students.push(student);
    res.status(201).json(student);
};

const getAllStudents = (req, res) => {
    res.json(students);
};

const getOneStudent = (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
};

const deleteStudent = (req, res) => {
    const index = students.findIndex(s => s.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'Student not found' });
    const deleted = students.splice(index, 1);
    res.json(deleted[0]);
};

module.exports = { addStudent, getAllStudents, getOneStudent, deleteStudent };