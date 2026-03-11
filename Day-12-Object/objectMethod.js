//! What is methods in Object?
//* A simple javascript function which is stored inside in key of an object is called as method of an object.
let laptop ={
    brand: "Lenovo",
    model: "LOQ16",
    Gaming:function(){
        console.log("This laptop is good for gaming");
    }
};
console.log(laptop);
laptop.Gaming(); // Calling the method of an object

const smartbulb={
    brand:"lumina",
    birghtness:80,
    isOn:false,
};
console.log(smartbulb);


//! 1. object.keys():
//* it will return all the keys of an object in the form of an array.
console.log(Object.keys(smartbulb));

//! 2. object.values():
//* it will return all the values of an object in the form of an array.
console.log(Object.values(smartbulb));

//! 3. object.Assign():
    //* it is used to create a new object.
    //? syntax: Object.assign(target_obj,new_obj);
    let newalyCreatedObj=Object.assign({},{name:"john",age:25});
    console.log(newalyCreatedObj);

    //* it is used to merge two different objects.
    let obj1={name:"john"};
    let obj2={age:25};
    let mergedObj=Object.assign(obj1,obj2);
    console.log(mergedObj);

//! 4. object.entries():
    //* it will return a nested array with each key value pair.
    console.log(Object.entries(smartbulb));
    // (3) [["brand", "lumina"],...]

//! 5. object.fromEntries():
    //* it is used to create an object using entries which is present in the form of key value pairs.
    let mobile=[["brand","samsung"],["model","galaxys26"]];
    console.log(Object.fromEntries(mobile));