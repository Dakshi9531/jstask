const emptyQueue = [];

const ticketPrices = [
    120,
    85,
    300,
    60
];

/*
1.
The every() method returns true for an empty array.

This happens because there is no element that violates
the condition.

This is known as vacuous truth.
*/

const emptyEvery = emptyQueue.every(
    (price) => price > 0
);

console.log(
    "Empty every:",
    emptyEvery
);


/*
2.
The some() method returns false for an empty array.

There is no element that can satisfy the condition.
*/

const emptySome = emptyQueue.some(
    (price) => price > 0
);

console.log(
    "Empty some:",
    emptySome
);


/*
3.
The some() method stops as soon as it finds the
first matching element.

The prices are:

120
85
300
60

The condition is price > 250.

When 300 is found, some() immediately returns true.

Therefore 60 is never checked.
*/

const someResult = ticketPrices.some(
    (price) => {

        console.log(
            "some checking:",
            price
        );

        return price > 250;
    }
);

console.log(
    "Some result:",
    someResult
);


/*
4.
The every() method stops as soon as it finds an
element that does not satisfy the condition.

Here every price is greater than 0.

Therefore all four prices are checked and
the result is true.
*/

const everyResult = ticketPrices.every(
    (price) => {

        console.log(
            "every checking:",
            price
        );

        return price > 0;
    }
);

console.log(
    "Every result:",
    everyResult
);


/*
5.
The find() method returns the first element that
satisfies the condition.

Here we need the first ticket price greater than 250.

The value 300 is the first matching value.
*/

const firstExpensiveTicket = ticketPrices.find(
    (price) => price > 250
);

console.log(
    "First ticket above 250:",
    firstExpensiveTicket
);


/*
6.
find() is better than filter()[0] when we only need
the first matching element.

find() stops after finding the first match.

filter() checks the complete array and creates
a new array containing all matching elements.
*/