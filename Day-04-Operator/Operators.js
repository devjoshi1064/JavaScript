console.log("operators in js");

//! what is operators?

//Operators are symbols or keywords that perform specific actions, computations, or manipulations on data (operands) in programming

//! Q. what is the difference between == and ===?
let num1 = 10;
let num2 = "10";

//*here, == will only checks the value not the datatype.

console.log(num1 == num2);//true

//* here, === will only checks the value As well as the datatype

console.log(num1 === num2);//false

//! String Concentation Operators:(+)
let firstName = "baburao";
let middleName = "Ganpatrao";
let lastName = "aapte";

let fullName = firstName + " " + middleName + " " + lastName;
console.log(fullName);


//!Assignment operator:(=)

let value = 10;
value += 20;//vlaue = value + 20
console.log(value);

//! Ternary Operator:
let statusCode = 200;
let result = statusCode === 200 ? "ok" : "not Ok";
console.log(result);

console.log(null+10);//10
console.log(undefined+10);//nan(Not a Number)


