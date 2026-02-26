//defining the interface
interface Payment {
    amount: number;
    method: "cash" | "card" | "upi";
}

//Creating object of payment
const payment1: Payment = {
    amount: 1000,
    method: "upi"
};

console.log(payment1);