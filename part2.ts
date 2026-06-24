let studentName: string = "Tunde";

let studentsAge: number = 21;

let isEnrolled: boolean = true;


// Incorrect

// let courseName: number = "Frontend Development";

// Fixed

let courseName: string = "Frontend Development";

// Problem:
// The variable was declared as number
// but assigned a string value.



function addNumbers(
  a: number,
  b: number
): number {
  return a + b;
}


function isAdult(
  age: number
): boolean {
  return age >= 18;
}


function getArea(
  width: number,
  height: number
): number {
  return width * height;
}


console.log(addNumbers(4, 6));

console.log(isAdult(20));

console.log(getArea(8, 5));


interface Student {
  id: number;
  name: string;
  age: number;
  course: string;
  isActive: boolean;
}


const student1: Student = {
  id: 1,
  name: "Amaka",
  age: 22,
  course: "Frontend Development",
  isActive: true
};


const student2: Student = {
  id: 2,
  name: "Tunde",
  age: 24,
  course: "Backend Development",
  isActive: false
};


console.log(student1);
console.log(student2);



interface Instructor {
  name: string;
  cohort: number;
  subjects: string[];
}


function introduceInstructor(
  instructor: Instructor
): string {

  return `${instructor.name} teaches Cohort ${instructor.cohort} and covers: ${instructor.subjects.join(", ")}`;
}


const instructor1: Instructor = {
  name: "Stanley",
  cohort: 8,
  subjects: ["HTML", "CSS", "JavaScript"]
};


console.log(
  introduceInstructor(instructor1)
);



let names: string[] = [
  "Ada",
  "Bola",
  "Chidi"
];

let scores1: number[] = [
  78,
  90,
  55,
  88
];


// Union Type

function formatId(
  id: string | number
): string {

  return String(id);
}


console.log(formatId(42));     // "42"

console.log(formatId("abc"));  // "abc"