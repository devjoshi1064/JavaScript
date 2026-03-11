console.log("String in JS");

//! String:
//* String is the collection of characters.
//* String is immutable in nature.

//? How many ways we can create the string:
//* 1. By using single quotes ('')
//* 2. By using double quotes ("")
//* 3. By using String Template Literal (Backticks) (``)

//! We can create a string with the help of String() constructor:

let strObject = new String("Hello");
console.log(strObject);
console.log(typeof strObject);

//! String Properties: length
    //* The length property it is used to count the characters present inside the given string.
    //? Return Type: number

    let str1 = "Hello World!";
    console.log(str1.length); // 12

//! String Methods:

//! 1. charAt():
//* Returns the character at the specified index.
//? Syntax: str.charAt()
    //? Return Type: Character
    let str2 = "   Java Script    ";
    console.log(str2.charAt(4)); // S
    console.log(str2.charAt(3)); // a

//! 2. indexOf():
    //*
    //? Syntax:
    //? Return Type:
    console.log(str2.indexOf("va"));

//! 3. includes():
    //*
    //? Syntax:
    //? Return Type:
    console.log(str2.includes("script")); // true

//! 4. slice():
    //* Extracts a section of a string and returns it as a new string.
    //? Syntax:  String.slice(startIndex,endIndex)
    //? Return Type: String
    console.log(str2.slice(4, 9));

//! 5. substring():
    //* Extracts a part of a string between two specified indexes.
    //*substring() does not support negative indexes (treats them as 0).
    //? Syntax: String.subString(startIndex,endIndex)
    //? Return Type: String
    console.log(str2.substring(4, 9)); 

//! 6. Trim():
    //* Removes whitespace from both ends of a string.
    //*
    //? Syntax: string.trim();
    //? Return Type: string
    console.log(str2.trim()); 

//! 7. trimstart():
    //* Removes whitespace from the beginning of a string.
    //*
    //? Syntax: string.trimstart();
    //? Return Type: String
    console.log(str2.trimStart()); 

//! 8. trimend():
    //* Removes whitespace from the end of a string.
    //*
    //? Syntax: string.trimstart();
    //? Return Type: String
    console.log(str2.trimEnd()); 

//! 9. lastIndexOf():
    //* Returns the last occurrence index of a substring, or -1 if not found.
    //? Syntax: string.lastIndexOf();
    //? Return Type: Number
    console.log(str2.lastIndexOf()); 

//! 10. Split():
    //* Splits a string into an array based on a specified separator.
    //? Syntax: string.split();
    //? Return Type: Array
    console.log(str2.split(" ")); 

//! 11. toUpperCase():
    //* Converts a string to uppercase.
    //? Syntax: string.toUpperCase();
    //? Return Type: Number
    console.log(str2.toUpperCase()); 

//! 12. toLowerCase():
    //* Converts a string to uppercase.
    //? Syntax: string.toUpperCase();
    //? Return Type: Number
    console.log(str2.toLowerCase()); 

//! 13. concat():
    //* Converts a string to uppercase.
    //? Syntax: string.concat();
    //? Return Type: Number
    // console.log(str2.concat("," str1)); 

// craete a function getextantion that returns extantion  without filename
// input resume.pdf , output : pdf
function getExtension(filename) {
    return filename.split(".").pop();
}
console.log(getExtension("resume.pdf"));

// 2 craete a function getfilename that returns filename without extantion 
// input: resume.pdf ,output:resume
function getFilename(filename) {
    return filename.split(".").slice(0, -1).join();
}
console.log(getFilename("resume.pdf"));


// craete a function countcharacters to count total char
function countChar(str){
    return str.length;

}
console.log(countChar("javascript"));


// craete a function getUserName from email
function getUserName(email){
    return email.slice(0,email.indexOf("@"))
}
console.log(getUserName("devjoshi882@gmail.com"));

// careate a function maskemail to mask email address

// careate a function maskemail to mask email address
function maskEmail(email) {
    let [user, domain] = email.split("@");
    let maskedUser = user[0] + "*".repeat(user.length - 2);
    return maskedUser + "@" + domain;
}
console.log(maskEmail("devjoshi882@gmail.com"));





