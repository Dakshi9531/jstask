const config = {
    host: "localhost",
    port: 8080,
    db: {
        name: "orders",
        replica: null
    }
};

/*
1.
We can extract properties from an object using
object destructuring.

Here:
- host is extracted normally.
- port is renamed to PORT.
- db.name is renamed to dbName.
- replica has a default value of "primary".
- timeout has a default value of 5000.
*/

const {
    host,
    port: PORT,
    db: {
        name: dbName,
        replica = "primary"
    },
    timeout = 5000
} = config;

console.log("host:", host);
console.log("PORT:", PORT);
console.log("dbName:", dbName);
console.log("replica:", replica);
console.log("timeout:", timeout);


/*
2.
The value of replica in the object is null.

Default values in destructuring are used only when
the value is undefined.

Since replica is null, the default value "primary"
is NOT used.

Therefore:

replica = null
*/

console.log("Replica is null:", replica === null);


/*
3.
The timeout property does not exist in the config object.

Since timeout is undefined, its default value of
5000 is used.

Therefore:

timeout = 5000
*/

console.log("Timeout:", timeout);


/*
4.
The port property is renamed while destructuring.

The original property name is:

port

But the variable created is:

PORT

Therefore PORT contains the value 8080.
*/

console.log("Port using renamed variable:", PORT);


/*
5.
Nested destructuring is used to access properties
inside the db object.

The db object contains:

name: "orders"
replica: null

The name property is renamed to dbName.
*/

console.log("Database name:", dbName);


/*
6.
Array destructuring can also be used with arrays.

The array contains a hole at index 2.

The hole gives undefined when it is destructured.

Because third has a default value of 99,
the default value is used.
*/

const arr = [1, 2, , 4];

const [
    first,
    second,
    third = 99,
    fourth
] = arr;

console.log("first:", first);
console.log("second:", second);
console.log("third:", third);
console.log("fourth:", fourth);


/*
7.
The third element of arr is missing.

Therefore:

arr[2] = undefined

During destructuring, third receives undefined.

Since third has a default value of 99,
the value becomes 99.
*/

console.log("arr[2]:", arr[2]);


/*
8.
We can also give a default value to a completely
missing object property.

The config object does not contain region.

Therefore the default value "ap-south-1" is used.
*/

const {
    region = "ap-south-1"
} = config;

console.log("region:", region);


/*
9.
Important rule:

Default values are used only for undefined.

Example:

undefined -> default value is used
null      -> default value is NOT used

Therefore:

replica = null
timeout = 5000
region = "ap-south-1"
*/


/*
10.
Final values:

host     = "localhost"
PORT     = 8080
dbName   = "orders"
replica  = null
timeout  = 5000
region   = "ap-south-1"
third    = 99
*/