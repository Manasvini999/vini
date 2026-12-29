const employees = [
    {id:101, name:"swetha", salary:25000, experience:1},
    {id:102, name:"manaswini", salary:40000, experience:3},
    {id:103, name:"parimala", salary:45000, experience:4},
    {id:104, name:"meghana", salary:47000, experience:4},
    {id:105, name:"vinay", salary:20000, experience:3},
];

let result = [];

employees.forEach((employee) => {
    if (employee.experience > 2) {
        result.push({
            name: employee.name,
            salary: employee.salary
        });
    }
});

console.log("Employees having experience greater than 2:", result);



