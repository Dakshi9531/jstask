// Q3 - Module Pattern

const bankAccount = (() => {
    let balance = 0;

    return {
        deposit: (amount) => {
            balance += amount;
            return balance;
        },

        withdraw: (amount) => {
            if (amount > balance) {
                return "Insufficient balance";
            }

            balance -= amount;
            return balance;
        },

        getBalance: () => balance
    };
})();

console.log("Initial Balance:", bankAccount.getBalance());

console.log("After Deposit:", bankAccount.deposit(4000));

console.log("After Deposit:", bankAccount.deposit(3000));

console.log("After Withdraw:", bankAccount.withdraw(1000));

console.log("Current Balance:", bankAccount.getBalance());

console.log("Withdraw:", bankAccount.withdraw(8000));

console.log("Final Balance:", bankAccount.getBalance());