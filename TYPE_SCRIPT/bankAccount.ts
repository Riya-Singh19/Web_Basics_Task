class BankAccount {
    public accountHolder: string;
    private balance: number;
    protected branch: string;

    constructor(name: string, balance: number, branch: string) {
        this.accountHolder = name;
        this.balance = balance;
        this.branch = branch;
    }

    getBalance() {
        return this.balance;
    }
}

const acc1 = new BankAccount("Riya", 500000, "Delhi");

console.log(acc1.accountHolder);

console.log(acc1.getBalance());   