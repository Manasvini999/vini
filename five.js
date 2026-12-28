
// Redeclaration
var a = 10;
var a = 20;

// Function Scope
function myFunction() {
    var x = 30;
    return x;
}

// Block Scope
{
    let y = 40;
    console.log("Block Scope:", y);
}

// Void Function
function display() {
    console.log("Void Function: No return value");
}

// String
let name = "JavaScript";

// Redefinition
let num = 50;
num = 60;

// Create Table
console.log("\nJavaScript Concepts Table");

console.table([
    { Concept: "Redeclaration", Value: a },
    { Concept: "Function Scope", Value: myFunction() },
    { Concept: "Block Scope", Value: 40 },
    { Concept: "Void", Value: "No return value" },
    { Concept: "String", Value: name },
    { Concept: "Redefinition", Value: num }
]);

display();
