let english = parseFloat(prompt("Enter the mark of English"));
let science = parseFloat(prompt("Enter the mark of Science"));
let malayalam = parseFloat(prompt("Enter the mark of Malayalam"));
let maths = parseFloat(prompt("Enter the mark of Maths"));
let social = parseFloat(prompt("Enter the mark of Social Studies"));

let total = english + science + malayalam + maths + social;
let average = (english + science + malayalam + maths + social) / 5;

let grade;
if (average >= 90) {
  grade = "A+";
} else if (average <= 89 && average >= 80) {
  grade = "A";
} else if (average <= 79 && average >= 70) {
  grade = "B";
} else if (average <= 69 && average >= 60) {
  grade = "C";
} else if (average <= 59 && average >= 50) {
  grade = "D";
} else if (average < 50) {
  grade = "F";
}

alert(`Total score: ${total}\nAverage: ${average}\nGrade: ${grade}`);
