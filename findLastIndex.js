const employees = [
    {id:101, name:"swetha", salary:25000, experience:1},
    {id:102, name:"manaswini", salary:40000, experience:3},
    {id:103, name:"parimala", salary:45000, experience:2},
    {id:104, name:"meghana", salary:47000, experience:5},
    {id:105, name:"vinay", salary:20000, experience:1},
];

const findEmployee = employees.findLastIndex((employee) => {
    return employee.experience == 2;
});

console.log("Employee having 2 years experience:", findEmployee);

