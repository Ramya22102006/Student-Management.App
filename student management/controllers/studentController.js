let students = require("../data/students");

// GET all students
exports.getStudents = (req, res) => {
  res.json(students);
};

// GET student by ID
exports.getStudentById = (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  res.json(student);
};

// POST add student
exports.addStudent = (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age
  };
  students.push(newStudent);
  res.json(newStudent);
};

// PUT update student
exports.updateStudent = (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  student.name = req.body.name;
  student.age = req.body.age;
  res.json(student);
};

// DELETE student
exports.deleteStudent = (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.json({ message: "Student deleted" });
};
