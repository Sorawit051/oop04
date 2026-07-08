class Car{
    brand: string;
    model: string;
    type: string;
    doors: number;
    engine: number;

    constructor(b: string, m: string, t: string, d: number, e: number){
        this.brand = b;
        this.model = m;
        this.type = t;
        this.doors = d;
        this.engine = e;
    }
    show():void{
        console.log(`Brand: ${this.brand}, Model: ${this.model}, Type: ${this.type}, Doors: ${this.doors}, Engine: ${this.engine}`);
    }
    changeEngine(newEngine: number):void{
        this.engine = newEngine;
        console.log(this.brand, this.model, ": engine changed to: ", this.engine);
    }

}
let Car1 = new Car("Toyota", "Camry", "Sedan", 4, 20000);
Car1.show();
let Car2 = new Car("Honda", "Civic", "Sedan", 4, 28000);
Car2.show();
Car1.changeEngine(2500);
Car2.changeEngine(3000);