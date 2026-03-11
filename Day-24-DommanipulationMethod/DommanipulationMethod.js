console.log("DommanipulationMethod");

//! Dom Manipulation Method:
//* Dom Manipulation Method are allows us to craete, remove and change or modify the html element inside the js.
//* Basically we will create  the html element dyamically inside the js itself instead of writting in html doc.


//! Types of Dom Manipulation Method:
//? 1. document.createElement()
//? 2. document.appendChild()
//? 3. document.removeChild()

//! createing the html element:

let para = document.createElement("p");
console.log(para);

//! how to add attribute to the created element:
para.className = "para";
para.id = "para1";
console.log(para);

para.innerText = " the paragraph is created dynamically with the help of createElement()";

document.getElementById("btn").addEventListener("click",()=>{
    document.getElementById("container").appendChild(para);
});

document.getElementById("remove-btn").addEventListener("click",()=>{
    document.getElementById("container").removeChild(para);
});
