//! 6.
//! Example of callback function:
//? 1st way to create callback function:

//~ we will create the seprate another function and pass it as reference to the main function

function sir(sName,callback){
    console.log("🖊️ sir,is checking papers!");
    
    setTimeout(() => {
        console.log("paper Checked");
        console.log(`result for${sName}:`);
        callback();
    }, 3000);
}

//~ callback function
function result(){
    console.log("pass ");
    
}

// sir(" john",result);

//? 2ed way : Directly mention the callback function inside the main function.

// hear orderFood is higher order Function(HOF)
function orderFood(callback){
    console.log("Food is ordered!");
    callback();
}

orderFood(()=>{
    console.log("madan is delivery boy!");
    
});

orderFood(function(){
    console.log("suresh is your delivery boy!");
    
}); 

//! 7. HOF:
//* A HOF function which will accept another function as a argument or it will return another function is called as Higher Order Function.

//! example of HOF:

function calculate(num1,num2,operation){
    return operation(num1,num2);
}

//! callback function
function add(num1,num2) {
    return num1+num2;
}
function sub(num1,num2) {
    return num1-num2
}

console.log(calculate(10,20,add));
console.log(calculate(10,20,sub));

//! 8. Nested Function:
    //* the function which is present inside function is called Nested Function

    function outer() {

        console.log("this is outer function");
        function inner() {
            console.log("this is inner function");

        }
        return inner();
    }
    outer();

//! 9. closure function: 
    //* if you are trying to access the outer function variables or data inside the inner function that time    it will create the closure by the outer function.

    //? here,closure means remeberring the value of outer function inside the inner function.


//! 10. generator Function:
    //* the generator function is a special type of function which will pause and resume ites execution

    //* yield: pause the execution and store the value
    //* .next() -> resume the execution and again pause it.
    //? syntax: function* identifier(){} 
 
    function* netflixSeries() {
        yield "Epsode-1";
        yield "Epsode-2";
        yield "Epsode-3";
    }

    let episode = netflixSeries();
    console.log(episode.next());
    console.log(episode.next());
    console.log(episode.next());
    console.log(episode.next());
    