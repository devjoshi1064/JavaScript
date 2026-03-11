console.log("var variable in JS");

// ! What is const?
//* Here const stands for constant value
//* The const variable is intoduced in es6 concept which was relased in 2015.
//* the Scope of const variable is block Scope :

//? 1. Declaration (D): Not-Possible❌
//* variable_type identifire;
//  const num;
// error : 'const' declarations must be initialized.

//? 2.Initialization (I): Not-Possible❌

//? 3. D+I: Possible✅
const num2 = 20;
console.log(num2);

//? 4. R-D: Not-Possible❌
//* The r-d means same variable type and identifire.
// const num;

// error :'const' declarations must be initialized
// Cannot redeclare block-scoped variable 'num'.

//? 5. R-I: Not-Possible❌
//* The r-i means re-assigning the value.
// const num2 = 50;
// error:Cannot redeclare block-scoped variable 'num2'.
console.log(num2);
