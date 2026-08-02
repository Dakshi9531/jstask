{
    const dbEmployeeId = 101;   //
    const apiEmployeeId = "101";

    console.log(dbEmployeeId == apiEmployeeId);
    console.log(dbEmployeeId === apiEmployeeId);

    //best practice
    console.log(Number(apiEmployeeId)=== dbEmployeeId);


}


console.log("\n==== Example 4 : student marks validation ===");
{
    function validateMarks(marks){
        if (!marks){
            return "marks are required";
        }
        return "marks accepted";
    }
    function validateMarksFixed(marks){
        if(marks ===undefined || marks === null) {
            return "marks are required";
        }
        return "Marks accepted";
    } 
    console.log(validateMarks(10));
    console.log(validateMarksFixed(0));
}

console.log("\n===== Example 6: Login validation ====");
{
    function login(username){
        if (!username) {
            return "username is required";
        }
        return `Welcome ${username}`;
    }
    console.log(login(""));
    console.log(login("dakshi"));
}


console.log("\n=== Example1(realworld)! typeof//instanceof quirks and checks ===");
{
    console.log(typeof 42);  //number
    console.log(typeof "tdr");   //string
    console.log(typeof undefined);
    console.log(typeof null); 
    console.log(typeof []); 

    console.log(Array.isArray([]));

    class ApiError extends Error {}
    const err = new ApiError("failed");
    console.log(err instanceof Error);
    console.log(err instanceof ApiError);

}


console.log("\n=== Example2(realworld)! safely narrating an unknown API payload ===");
{

    function parseApiResult(data){
        if (data instanceof Error) {
            throw data;  //already an error objrct -rethrow
        }
        if (Array.isArray(data)) {
            return data.map(parseApiResult);  //result into a list
        }
        if(data ===null || typeof data !== "object") {
            return "data";
        }
        return {...data, receivedAt: new Date() };
    } 
        
    }
    console.log(parseApiResult(42));
    //-primitive passes through
    console.log(parseApiResult([1, "two", null])); 
    //-recurses into each ClipboardItem
    console.log(parseApiResult({id : 1, name: "dakshi"})); 
    //gets a receivedAt stamp

//step1: create your own error
class AgeError extends Error {}

//step2:Function
function checkAge(age) {
    if (age < 18) {
        throw newAgeError("Age must be 18 or above");
    }

    console.log("you can vote.");
}

//step 3:call the function 
try {
    checkAge(15);
}catch(err){
    console.log("Error:", err.message);
}finally


