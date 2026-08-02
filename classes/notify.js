function rahul(msg) {
    console.log("Rahul:", msg);
}

function priya(msg) {
    console.log("Priya:", msg);
}

const students = [rahul, priya];

students.some(function(student) {
    student("Tomorrow is holiday");
    return false;
});
