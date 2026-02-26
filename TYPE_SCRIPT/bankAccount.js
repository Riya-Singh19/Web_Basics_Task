var BankAccount = /** @class */ (function () {
    function BankAccount(name, balance, branch) {
        this.accountHolder = name;
        this.balance = balance;
        this.branch = branch;
    }
    BankAccount.prototype.getBalance = function () {
        return this.balance;
    };
    return BankAccount;
}());
var acc1 = new BankAccount("Riya", 500000, "Delhi");
console.log(acc1.accountHolder);
console.log(acc1.getBalance());
