//creating a class
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.greet = function () {
        console.log("Hi, I am " + this.name);
    };
    return Person;
}());
//creating object
var s1 = new Person("Riya", 21);
//Accessing the property
console.log(s1.name);
console.log(s1.age);
//calling the method 
s1.greet();
