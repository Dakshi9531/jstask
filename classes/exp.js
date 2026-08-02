function fetchUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
            reject(new Error("server is down"));
        }, 2000);
    } );


}
async function getUser() {
    try{
        console.log("Inside try block");
        const user = await fetchUser();
        console.log("User:", user);
    }catch(err){
        console.log("Inside catch block");
        console.log("Error:", err.message);
    }
    finally{
        console.log("Inside finally Block");
        console.log("Request failed");
    }   
    
}
console.log("program started");
getUser();
console.log("program finished");

//Global Error handler
process.on("uncaughtException", (err))