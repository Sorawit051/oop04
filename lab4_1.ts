class anime{
    constructor(public species:string, public sound:string){
    }
    makeSound():void{
        console.log(`species: ${this.species}, sound: ${this.sound}`);
    }
}
const anime1 = new anime("Dog","Woof");
const anime2 = new anime("Cat","Meow");
anime1.makeSound();
anime2.makeSound();