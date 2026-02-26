// Abstract class
abstract class Shape {
    abstract calculateArea(): number;  // abstract method
}

// Child class
class Circle extends Shape {
    radius: number;

    constructor(radius: number) {
        super();
        this.radius = radius;
    }

    calculateArea(): number {
        return 3.14 * this.radius * this.radius;
    }
}

// Create object
const c1 = new Circle(5);
console.log("Area of Circle:", c1.calculateArea());