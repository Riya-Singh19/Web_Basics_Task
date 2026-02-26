//creating a class
class Student {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log("Hi, I am " + this.name);
    }
}
//creating object
const s1 = new Student("Riya", 21);
//Accessing the property
console.log(s1.name);
console.log(s1.age);

//calling the method 
s1.greet();
