class Hero{
    name: string;
    hp: number;
    attackPower: number;

    constructor(n: string, h: number, a: number){
        this.name = n;
        this.hp = h;
        this.attackPower = a;
    }
    attack(target : Hero):void{
        target.hp -= this.attackPower;
        console.log(this.name, "attacks", target.name, "for", this.attackPower, "damage. Target HP:", target.hp);
        if(target.hp <= 0){
            console.log(target.name, "has fainted!");
        }
    }

}
const hero1 = new Hero("Hero1",100,100);
const hero2 = new Hero("Hero2",100,20);
hero1.attack(hero2);