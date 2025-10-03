// Unit 0 Example Code

// Values, Data Types, and Operations
// Pseudocode: Store two numbers and calculate their sum
// Skill: Using variables, number data type, and performing operations
let num1 = 10; 
let num2 = 20; 
let sum = num1 + num2; 
console.log("Sum is:", sum); 


// Stringing Characters Together
// Pseudocode: Create a welcome message with a username
// Skill: Creating and combining strings
let username = "Alex";
let welcomeMessage = "Welcome, " + username + "!";
console.log(welcomeMessage);


// Control Structures and Logic
// Pseudocode: Check if user is old enough to access feature
// Skill: Using if/else with a boolean expression
let age = 17;
if (age >= 18) {
  console.log("Access granted.");
} else {
  console.log("Access denied.");
}


// Building Arrays
// Pseudocode: Create a list of favorite foods
// Skill: Creating an array and logging it
let favoriteFoods = ["Pizza", "Sushi", "Tacos"];
console.log(favoriteFoods);

// Using Arrays
// Pseudocode: Add and remove items from an array
// Skill: Using push() to add, pop() to remove
favoriteFoods.push("Burgers"); 
let lastFood = favoriteFoods.pop(); 
console.log("Foods now:", favoriteFoods);
console.log("Removed food:", lastFood);

// Creating and Using Objects
// Pseudocode: Create a user object with properties and a method
// Skill: Creating an object with properties and methods
let user = {
  name: "Taylor",
  email: "taylor@example.com",
  login: function() {
    console.log(this.name + " has logged in.");
  }
};
user.login(); 
