const employees = [
    {id:101, name:"swetha", salary:25000, experience:1},
    {id:102, name:"manaswini", salary:40000, experience:3},
    {id:103, name:"parimala", salary:45000, experience:4},
    {id:104, name:"meghana", salary:47000, experience:4},
    {id:105, name:"vinay", salary:20000, experience:3},
];

const findEmployee = employees.reduce((accumal, employee) => {
    if (employee.salary > accumal.salary) {
        return employee;
    } else {
        return accumal;
    }
}, employees[0]);

console.log(findEmployee);



