class Employee {
    name: string;
    salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    getDetails() {
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
    }
}

class Manager extends Employee {
    department: string;

    constructor(name: string, salary: number, department: string) {
        super(name, salary);   // calling parent constructor
        this.department = department;
    }

    manageTeam() {
        console.log(this.name + " is managing " + this.department + " department");
    }
}

const m1 = new Manager("Riya", 500000, "IT");

m1.getDetails();   // from parent class
m1.manageTeam();   // from child class