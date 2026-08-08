const orders = [
    { id: 1, amount: 250, status: "paid" },
    { id: 2, amount: 400, status: "pending" },
    { id: 3, amount: 150, status: "paid" }
];

/*
1.
The reduce() method can be used to create our own
version of map().

The function receives:
- the result array
- the current item
- the index
- the original array

For every item, we apply the function and push
the result into a new array.
*/

function myMap(array, fn) {
    return array.reduce(
        (result, item, index, original) => {

            result.push(
                fn(item, index, original)
            );

            return result;

        },
        []
    );
}


/*
2.
The reduce() method can also be used to create our
own version of filter().

If the condition is true, the current item is pushed
into the result array.

If the condition is false, the item is skipped.
*/

function myFilter(array, fn) {
    return array.reduce(
        (result, item, index, original) => {

            if (fn(item, index, original)) {
                result.push(item);
            }

            return result;

        },
        []
    );
}


/*
3.
Use myFilter() to get only the orders whose
status is "paid".
*/

const paidOrders = myFilter(
    orders,
    (order) => order.status === "paid"
);

console.log("Paid orders:", paidOrders);


/*
4.
Use myMap() to extract only the amount
from each paid order.
*/

const paidAmounts = myMap(
    paidOrders,
    (order) => order.amount
);

console.log("Paid amounts:", paidAmounts);


/*
5.
Now use reduce() to add all the paid amounts.

The initial value is 0 because the accumulator
should start as a number.
*/

const total = paidAmounts.reduce(
    (sum, amount) => sum + amount,
    0
);

console.log("Final total:", total);


/*
6.
What happens if we do not give an initial value?

reduce() uses the first element of the array
as the initial accumulator.

This can produce an unexpected result when the
array contains objects and we are trying to
calculate a number.
*/

const resultWithoutInitialValue = orders.reduce(
    (sum, order) => sum + order.amount
);

console.log(
    "Result without initial value:",
    resultWithoutInitialValue
);


/*
7.
Providing an initial value is safer when the
accumulator has a different type from the
array elements.

Here we want the accumulator to be a number.

Therefore we use:

reduce((sum, amount) => sum + amount, 0)

The 0 is the initial value.
*/