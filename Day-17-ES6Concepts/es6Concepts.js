console.log("es6 Concepts");

//! es6Concepts:
//* es6 stands for ecma script which was released in the year 2015.
//* es6  was major update in javascript history.
//* they have inroduced some important features such as:

//? 1. let ans const varriable
//? 
//? 3. symbol()-> Premitive Datatype
//? 4. function with default parameters
//? 5. Destructuring
//? 6. spread operator & rest Parameter
//? 7. Modules 
//? 8. Promise
//? 9. asnyc and await
//? 10.class
//? 11.Staring Template literal(Backticks)(``)

//! 4. function with default parameters:
//* the parameters which is passed inside the function definition with default value is called default parameters.
function greet(name = "Guest") {
    console.log(`Hello, ${name}! Welcome to our website.`);
}
greet("dev");
greet();

//! 5. Destructuring:
//* destructuring means divide or breaking down big-Structure into small values variable for easy use or access.
//* we can perform destructuring on arrays and objects.
    //? 1. Array Destructuring:
    let mixedArray = [10, "dev", true, null,{name:"dev joshi", age:"immortal"}, function () {
        console.log("Hello from function inside array")
    }, [10, 20, 30],
    ];


    //! traditional way of accessing array elements:
    console.log(mixedArray[0]); // 10

    //! destructuring way of accessing array elements:
    let[a,b,c,d,e,f,g] = mixedArray;
    console.log(a); 
    console.log(b);
    console.log(g);

    //! Again we are destructuring:
    let [x,y,z] = g;
    console.log(x);

    console.log(e);// {name:"dev joshi", age:"immortal"}
    console.log(e.name);// dev joshi
    console.log(e.age);// immortal

    //? 2. Object Destructuring:
    ///~ imp Note: when you are destructuring object, ypu must use same keyname of an object inside the destructuring.
    let employee = {
        eName:"dev joshi",
        eAge:22,
        ePackage:"4LPA",
        eGender:"male",
        eSkills:["html","css","js","reactjs","nodejs"],
        eAddress:{
            city:"Ahmedabad",
            pincode:380015,
            state:"Gujarat",
            country:"India"
        },
        eCompanyDetails:{
            edesg:"data migration engineer",
            eshift:"2 to 11 ",
        },
        eManagerDetails:{
            eName: "mr.x",
        },
    };
    
    //! destructuring the employee object:
    let {eName, eAge,ePackage,eGender, eSkills, eAddress, eCompanyDetails,eManagerDetails} = employee;
    console.log(eName);
    console.log(ePackage);
    console.log(eSkills);
    let [p,q,r,s] = eSkills
    console.log(r);
    console.log(eCompanyDetails);
    
    //! Again we are destructuring :
    let {edesg,eshift} = eCompanyDetails;
    console.log(edesg);
    console.log(eshift);

    //! Aliasing the key which is already present in the object:
    let {eName : eManagerName} = eManagerDetails;
    console.log(eManagerName);
    

//! 6. spread operator & rest Parameter: