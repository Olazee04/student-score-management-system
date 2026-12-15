// STUDENT SCORE MANAGEMENT SYSTEM

// 1. Array of student objects
let students = [
    { name: "Ada", score: 85, department: "Computer Science" },
    { name: "John", score: 45, department: "Software Engineering" },
    { name: "Zainab", score: 92, department: "Computer Science" },
    { name: "Chidi", score: 38, department: "Information Technology" },
    { name: "Fatima", score: 67, department: "Software Engineering" }
];

// 2. Function that checks if a score is a pass or a fail (conditional statement)
function getStatus(score) {
    if (score >= 50) {
        return "Passed";
    } else {
        return "Failed";
    }
}

// 3. Function that calculates and returns the average score of all students
function calculateAverage(studentList) {
    let total = 0;
    for (let i = 0; i < studentList.length; i++) {
        total = total + studentList[i].score;
    }
    return total / studentList.length; 
}

// 4. Function that displays the details of one particular student
function displayStudentDetails(studentName) {
    for (let i = 0; i < students.length; i++) {
        if (students[i].name === studentName) {
            console.log("Name: " + students[i].name);
            console.log("Score: " + students[i].score);
            console.log("Department: " + students[i].department);
            console.log("Status: " + getStatus(students[i].score));
            return;
        }
    }
    console.log("Student not found: " + studentName);
}

// 5. Use push() to add a new student
students.push({ name: "Emeka", score: 55, department: "Information Technology" });

// 6. Display all students and their scores (using a for loop)
console.log("===== ALL STUDENTS AND THEIR SCORES =====");
for (let i = 0; i < students.length; i++) {
    console.log(
        students[i].name + " | " +
        students[i].department + " | " +
        students[i].score + " | " +
        getStatus(students[i].score)
    );
}

// 7. Use filter() to get students who passed and students who failed
let passedStudents = students.filter(function (student) {
    return student.score >= 50;
});

let failedStudents = students.filter(function (student) {
    return student.score < 50;
});

console.log("\n===== STUDENTS WHO PASSED =====");
for (let i = 0; i < passedStudents.length; i++) {
    console.log(passedStudents[i].name + " - " + passedStudents[i].score);
}

console.log("\n===== STUDENTS WHO FAILED =====");
for (let i = 0; i < failedStudents.length; i++) {
    console.log(failedStudents[i].name + " - " + failedStudents[i].score);
}

// 8. Display the class average
let average = calculateAverage(students);
console.log("\n===== CLASS AVERAGE =====");
console.log("The average score is: " + average.toFixed(2));

// 9. Use map() to create a new array containing only the names
let studentNames = students.map(function (student) {
    return student.name;
});

console.log("\n===== LIST OF STUDENT NAMES =====");
console.log(studentNames);

// 10. Display the details of one particular student
console.log("\n===== DETAILS OF ONE STUDENT =====");
displayStudentDetails("Ada");