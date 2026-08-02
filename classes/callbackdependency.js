console.log(".........Student Details.......");
//API  1
function getStudent() {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ id: 105 }), 1000);
    });
}
//API  2
function getMarks(studentId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ marks: 90 }), 1000);
    });
}

//API changing
getStudent()

    .then((student) => {
        console.log("Student Found");
        console.log(student);

        //using the result of API 1
        return getMarks(student);
    })
    .then((marks) => {
        console.log("marks Founds");
        console.log(marks);
    })
    .catch((err) => {
        console.log("Error:", err.message);
    })
    .finally(() => {
        //console.log("Process Completed");
    });
