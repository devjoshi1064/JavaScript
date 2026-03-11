console.log("var variable in JS");

// ! What is let?
//* The let variable is intoduced in es6 concept which was relased in 2015.
//* the Scope of let variable is block Scope :

//? 1. Declaration (D): Possible✅
//* variable_type identifire;
 let num;
console.log(num); // undefined

//? 2.Initialization (I): Possible✅
num = 10;
console.log(num); // 10

//? 3. D+I: Possible✅
let num2 = 20;
console.log(num2);

//? 4. R-D: Not-Possible❌
//* The r-d means same variable type and identifire.
// let num;
console.log(num);

//? 5. R-I: possible✅
//* The r-i means re-assigning the value.
num2 = 50;
console.log(num2);

//! Drawback: variable pollution