class House{
    constructor(public room:number,public bathroom:number,public area:number,public price:number){
    }
    show():void{
        console.log(`House = ${this.room} bedrooms, ${this.bathroom} bathrooms, ${this.area} sqm,  Price: ${this.price}`);
    }
    changePrice(newPrice:number):void{
        this.price = newPrice;
    }
}
const House1 = new House(3,2,150,120000);
House1.show();
House1.changePrice(200000);
House1.show();