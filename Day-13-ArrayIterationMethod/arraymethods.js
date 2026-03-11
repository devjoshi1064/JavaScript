console.log("Array iteration methods in js");

//! Array Iteration Methods:
    //  Array iteration method are also known as advanced array methods for morden js as well as react js.
    //* Array iteration methods are used to loop through automatically on an array and perform some operations for each and every element.

    let numbers=[1,2,3,4,5];
    //! traditional way to iterate on an array:

    // for(let i=0;i<numbers.length;i++){
    //     console.log(numbers[i]);
    // }

    //! 1. map():
    //* the map() methos is used to iterate on an array and it transforms each and every element present inside the array.
    //* it will craete a new array instead of modifying the original array.
    //? syntax:
    // array.map((currentValue,currentindex,currentArray)=>{})

    let squareNumber = numbers.map((cvalue,cindex,cArray)=>{
        console.log(cvalue);
        console.log(cindex);
        console.log(cArray);
        console.log("cValue :",cvalue,"cindex:",cindex);
        
        
        return cvalue*cvalue; // return element after modification
    });
    console.log("squareNumber Array:",squareNumber);



    //! 2. filter():
    //* the filter() method is used to filter out the elements based on some condition.
    //? syntax: filter((currentValue,currentindex,currentArray)=>{})
    //? return: new Array(true/false)
    //~ if condition is true then element will be added to new array otherwise not.

    let randomNumbers=[10,23,45,67,89,90,34,22,12,5,3,2,1];

    let evenNumbers = randomNumbers.filter((num)=>{
        return num % 2 == 0; // return true or false
    });
    console.log(evenNumbers);

//! real world example:
    let products = [
  {
    name: "Himalaya Herbals Purifying Neem Face Wash",
    price: 180.0,
    category: "Personal Care",
  },
  {
    name: "Mamaearth Onion Hair Oil",
    price: 399.0,
    category: "Personal Care",
  },
  {
    name: "Saffola Gold Blended Edible Oil (5L)",
    price: 680.0,
    category: "Groceries",
  },
  {
    name: "Amul Butter (500g)",
    price: 260.0,
    category: "Groceries",
  },
  {
    name: "Prestige Svachh Pressure Cooker (3L)",
    price: 1350.0,
    category: "Home Appliances",
  },
  {
    name: "Bajaj Pulsar 150 Motorcycle",
    price: 110000.0,
    category: "Vehicles",
  },
  {
    name: "Tata Salt (1kg)",
    price: 30.0,
    category: "Groceries",
  },
  {
    name: "Fastrack Analogue Watch (Men's)",
    price: 2500.0,
    category: "Accessories",
  },
  {
    name: "Mi Super Bass Wireless Headphones",
    price: 1799.0,
    category: "Electronics",
  },
  {
    name: "Patanjali Dant Kanti Toothpaste",
    price: 90.0,
    category: "Personal Care",
  },
];

// console.log(products);

// filter
let personalCare= products.filter((product)=>{
    return product.category === "Personal Care";
});
console.log("Personal Care Products:",personalCare);

let price100 = products.filter((product)=>{
    return product.price <= 100;
});
console.log("Products with price <= 100:",price100);
console.log(products.length);

//! difference between map() and filter():

    let evenByMap = randomNumbers.map((num)=>{
        if(num % 2 == 0){
            return num; // it will print even numbers but it will return undefined for odd numbers
        }else{
            return "odd"; // undefined
        }
    });
    console.log(evenByMap);
    