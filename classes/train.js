setInterval(( ) => {
   console.log("Station Announcement: Train is running....");
}, 2000);

setTimeout(( ) => {
   console.log("signal turned GREEN. Train departed.");
},1000);

Promise.resolve("Chennai parcel")
   .then((parcel) => {
   console.log("Station 1 received:",parcel);

   console.log("parcel destination changed to banglore");
   return "Banglore Parcel"; 
   })
   .then((parcel) => {
      console.log("station 2 reached",parcel);
      console.log("Repair the parcel");
      throw new Error("getting delayed")
   })
   .catch((error) => {
      console.log("repair",error.message);
   })
   .finally(() => {
      console.log("successfully delivered");
   })