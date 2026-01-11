// arrays-objects-assignment.js
// Name: Arrays & Objects Practice
// ---------------------------------

/*
QUESTION 1: Create Student Objects
Create an array called 'students' with at least 5 student objects
*/

const students = [
  { id: 1, name: "Alice Johnson", age: 20, grades: [85, 92, 78] },
  { id: 2, name: "Brian Smith", age: 19, grades: [55, 60, 58] },
  { id: 3, name: "Cynthia Brown", age: 21, grades: [72, 80, 75] },
  { id: 4, name: "David Wilson", age: 22, grades: [45, 50, 40] },
  { id: 5, name: "Esther Green", age: 18, grades: [90, 88, 94] }
];

console.log("Students:", students);

/*
QUESTION 2: Calculate Averages
Function to calculate average of grades
*/

function calculateAverage(grades) {
  const sum = grades.reduce((total, grade) => total + grade, 0);
  const avg = sum / grades.length;
  return Number(avg.toFixed(2));
}

// Add average property using map()
const studentsWithAverage = students.map(student => {
  return {
    ...student,
    average: calculateAverage(student.grades)
  };
});

console.log("Students with Average:", studentsWithAverage);

/*
QUESTION 3: Filter Passing Students (average >= 60)
*/

function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}

const passing = getPassingStudents(studentsWithAverage);
console.log("Passing Students:", passing);

/*
QUESTION 4: Calculate Class Average
*/

function calculateClassAverage(students) {
  const total = students.reduce((sum, student) => sum + student.average, 0);
  const avg = total / students.length;
  return Number(avg.toFixed(2));
}

const classAvg = calculateClassAverage(studentsWithAverage);
console.log("Class Average:", classAvg);

/*
QUESTION 5: Find Student by ID
*/

function findStudentById(students, id) {
  const student = students.find(student => student.id === id);
  return student || null;
}

const studentById = findStudentById(studentsWithAverage, 3);
console.log("Student with ID 3:", studentById);

const missingStudent = findStudentById(studentsWithAverage, 10);
console.log("Student with ID 10:", missingStudent);
