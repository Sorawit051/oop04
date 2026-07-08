class Rectangle{
    width: number;
    high: number;
    
    constructor(w: number, h: number){
        this.width = w;
        this.high = h;
    }
    getarea(): number{
        return this.width * this.high;
    }
    getperimeter(): number{
        return 2 * (this.width + this.high);
    }
}
const Rectangle1 = new Rectangle(10, 5);
console.log(`Rectangle1 area: ${Rectangle1.getarea()}`);
console.log(`Rectangle1 perimeter: ${Rectangle1.getperimeter()}`);