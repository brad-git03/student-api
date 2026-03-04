const express = require('express');

module.exports = (students) => {
  const router = express.Router();

  // GET ALL STUDENTS
  router.get('/', (req, res) => {
    res.json(students);
  });

  // GET specific student by ID
  router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const student = students.find((s) => s.id === id);

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  });

  // CREATE student
  router.post('/', (req, res) => {
    const { firstname, lastname, course, year_level, section, gender } = req.body[0];

    const newStudent = {
      id: students.length + 1,
      firstname,
      lastname,
      course,
      year_level,
      section,
      gender,
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
  });

  return router;
};