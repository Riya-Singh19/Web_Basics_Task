abstract class Vehicle {
    constructor(public brand: string) { }

    abstract move(): void;
}
class Car extends Vehicle {
    move() {
        console.log(this.brand);
    }
}
const c = new Car("BMW");
c.move();