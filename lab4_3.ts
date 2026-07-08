class BankAccount{
    ownerName: string;
    balance: number;

    constructor(o: string, b: number){
        this.ownerName = o;
        this.balance = b;
    }
    displayBalance():void{
        console.log("Account : ",this.ownerName, "Balance: ", this.balance);
    }
    deposit(amount: number):void{
        this.balance += amount;
        console.log("Deposit: ", amount, "New Balance: ", this.balance);
    }
    withdraw(amount: number):void{
        if(amount > this.balance){
            console.log("Insufficient funds");
        } else {
            this.balance -= amount;
            console.log("Withdrawal: ", amount, "New Balance: ", this.balance);
        }
    }
}
const account1 = new BankAccount("Bank",1000);
account1.displayBalance();
account1.deposit(500);
account1.withdraw(200);