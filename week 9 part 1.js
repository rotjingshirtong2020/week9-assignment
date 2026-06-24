// Original:
// function square(n) { return n * n }

const square = n => n * n;

// Original:
// function greet(name) { return "Hello, " + name + "!" }

const greet = name => `Hello, ${name}!`;

// Original:
// function multiply(a, b) { return a * b }

const multiply = (a, b) => a * b;

// New function

const getFullName = (firstName, lastName) =>
  `${firstName} ${lastName}`;


console.log(square(5)); // 25
console.log(greet("John")); // Hello, John!
console.log(multiply(4, 6)); // 24
console.log(getFullName("John", "Doe")); // John Doe
// 
const student = {
  name: "Amaka",
  age: 22,
  course: "Frontend Development",
  city: "Abuja"
};

const scores = [88, 72, 95, 60, 45];

// Destructure name and course
const { name, course } = student;

// Rename age to studentAge
const { age: studentAge } = student;

// First and second scores
const [firstScore, secondScore] = scores;

console.log(name);
console.log(course);
console.log(studentAge);
console.log(firstScore);
console.log(secondScore);
// part 3
const frontend = ["HTML", "CSS", "JavaScript"];

const backend = ["Node.js", "Express", "MongoDB"];

const userProfile = {
  username: "coder_ade",
  email: "ade@example.com"
};

// Combine arrays
const fullStack = [...frontend, ...backend];

console.log(fullStack);

// Create new object with changed email
const updatedProfile = {
  ...userProfile,
  email: "newemail@example.com"
};

console.log(userProfile);      // Original remains unchanged
console.log(updatedProfile);   // New object

const name = "Fatima";
const age = 24;

const intro =
  `My name is ${name} and I am ${age} years old.`;

console.log(intro);


// Rectangle area

const width = 8;
const height = 5;

console.log(
  `The area of the rectangle is ${width * height}`
);
// array methods
const products = [
  { name: "Laptop", price: 450000, inStock: true },
  { name: "Mouse", price: 8000, inStock: true },
  { name: "Monitor", price: 120000, inStock: false },
  { name: "Keyboard", price: 15000, inStock: true }
];


// Product names

const productNames =
  products.map(product => product.name);

console.log(productNames);


// Products in stock

const inStockProducts =
  products.filter(product => product.inStock);

console.log(inStockProducts);


// Uppercase names of products in stock

const availableNames = products
  .filter(product => product.inStock)
  .map(product => product.name.toUpperCase());

console.log(availableNames);
// tenary and logical &&
const role = "editor";
const cartItems = 0;


// Multiple ternary

const access =
  role === "admin"
    ? "Full Access"
    : role === "editor"
    ? "Edit Access"
    : role === "viewer"
    ? "Read Only"
    : "No Access";

console.log(access);


// Logical AND

console.log(cartItems && "View Cart");

// Result: 0
// Because && returns the first falsy value.
// Since cartItems is 0 (falsy), "View Cart" is not returned.


// Fixed version

console.log(
  cartItems > 0 && "View Cart"
);
