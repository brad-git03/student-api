const express = require('express');
const app = express();
const PORT = 3000;

const studentRoutes = require('./routes/student');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

app.use(express.json());
app.use(logger);

let students = [
  {
    id: 1,
    firstname: 'Juan',
    lastname: 'Dela Cruz',
    course: 'BSIT',
    year_level: 1,
    section: 'A',
    gender: 'Male',
  },
  {
    id: 2,
    firstname: 'Maria',
    lastname: 'Santos',
    course: 'BSCS',
    year_level: 2,
    section: 'B',
    gender: 'Female',
  },
  {
    id: 3,
    firstname: 'Jose',
    lastname: 'Reyes',
    course: 'BSIS',
    year_level: 3,
    section: 'C',
    gender: 'Male',
  },
  {
    id: 4,
    firstname: 'Ana',
    lastname: 'Cruz',
    course: 'BSIT',
    year_level: 4,
    section: 'A',
    gender: 'Female',
  },
  {
    id: 5,
    firstname: 'Mark',
    lastname: 'Garcia',
    course: 'BSCS',
    year_level: 1,
    section: 'D',
    gender: 'Male',
  },
];

app.use('/api/students', studentRoutes(students));

app.get('/', (req, res) => {
  res.send("Welcome to express server");
});

app.use((req, res, next) => {
  res.status(404).json({
    message: 'Not Found'
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});