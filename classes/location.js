const location=[
    {id:1 , name:"Hydrabad"},
    {id:2 , name:"Bangalore"},
    {id:3 , name:"Chennai"}
];
//list of employees
const employees=[
    {id:1 , name:"Moksha", locationId:2},
    {id:2 , name:"Tabu", locationId:1},
    {id:3 , name:"Swetha", locationId:3},
    {id:4 , name:"Rishi", locationId:2}
];
//check each employee location
employees.forEach((employee)=>{
    const loc=location.find((loc)=>loc.id===employee.locationId);
    console.log(
        `Employee ${employee.name} works in ${loc.name}`);
});