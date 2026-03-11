console.log("Datatypes in JS")

//! What are Datatypes?
//* The datatypes means which type or kind of data we can store inside the variable.
//* There are mainly tow types of datatypes:

//? 1. Primitive Datatypes
//? 2. Non-primitive Datatypes

//! 1. Primitive Datatype:
//* Primitive datatypes are the inbuilt datatypes which is provided by the langauge itself.
//* It can capabale to store only single value or data.

//? There are 7 types of primitive datatypes in JS:
//~1. number
//~2. string
//~3. boolean
//~4. null
//~5. undefined
//~6. bigint
//~7. symbol()


//! 1. number:
//* The number includes everything like integers, decimal values, floating values, etc.

let num = 10;
console.log(num);

//! typeof operator:
//* The typeof operator it is used to check the which type of data stored inside the given variable.
//? syntex: typeof(variable) or typeof variable
console.log(typeof (num)); // number
console.log(typeof num); //number

//! 2. string
//* String is the collection of characters
//? char : a-z,A-Z,0-9,Special chars(!,@,#,%,^,_),whitespace char.

//*there are 3 ways to create a string in js
//? 1 by using single Quotes('')
let str = "hello dev0";
console.log(str);
console.log(typeof str);

//? 2 by using Double Quotes("")
let str2 = "hello dev joshi";
console.log(str2);
console.log(typeof str2);

let task =" i Can`t help you"
console.log(task);

//? 3 by using String Template literals(``)
let hero = "hello nani";
console.log(hero, `is knoen as rebel start`);

//Advantage :
let multilineString = `this is first line 
this is sceond line
this is third line`;
console.log(multilineString);

//! 3 boolean:
//* boolean will represent the true and false
//? true -> 1 >yes
//? false -> 1 >no

let bool = true;
console.log(bool);
console.log(typeof bool);//boolean

//! 4 null :
//* null means nothing and empty but not equal to 0.

let nullValue = null;
console.log(null);
console.log(typeof null);//object

//! 5. undefined:
//* the variable has been declared but not yet assingn value to the variable.

let undefinedVar;
console.log(undefinedVar);

//! 6. bigint:
//* the value is which is greter then 2^53-1 is considered as big value.(beyond safe limet)

let bigValue = 1234567897894561236547895146713873137384373831348153n;
console.log(bigValue);

//! 7. Symbol();
//* the Symbol is a primitive value which is used to create the unique value.
//? Syntax: symbol(value)

let value1 = Symbol("hello");
let value2 = Symbol("HELLO");

console.log(value1 == value2);//false
console.log(value1);
console.log(value1.description);

console.log(typeof(value1.description));//String

