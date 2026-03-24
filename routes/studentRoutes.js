const express = require('express');
const router = express.Router();
const {
    addStudent,
    getAllStudents,
    getOneStudent,
    deleteStudent
} = require('../controllers/studentController');

router.post('/', addStudent);
router.get('/', getAllStudents);
router.get('/:id', getOneStudent);
router.delete('/:id', deleteStudent);

module.exports = router;