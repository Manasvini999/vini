const employees = [
    { name:"swetha", salary:25000},
    { name:"manaswini", salary:40000},
    { name:"parimala", salary:45000},
    { name:"meghana", salary:47000},
    { name:"vinay", salary:20000}
];

const sortedEmployees = employees.sort((a, b) => {
    return b.salary - a.salary;
});

console.log("Sorted Employees:", sortedEmployees);

