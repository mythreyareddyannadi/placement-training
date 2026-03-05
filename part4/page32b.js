import { checkBalance, deposit, withdraw, showTranctions } from "./bank.js";

console.log(checkBalance(1))
console.log(deposit(1, 1000));
console.table(showTranctions(1));
console.log(withdraw(1, 500));
console.table(showTranctions(1));