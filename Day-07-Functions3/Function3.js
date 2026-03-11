console.log("function in js");

//! 5. Arrow function:

//~ note: Arrorw function don't have their arguments object

    function getNumbers(){
        console.log(arguments);
    }
    getNumbers(10,20,30,40,50);

    // let numbers = () => {
    //     console.log(arguments);
    // };
    // numbers(60,70,80);
    //! error:Uncaught ReferenceError: arguments is not defined.

//! Implicit Return:
    //? Implicit return means of only one statement is present inside your function their is no need to mention curly brackets as well as return keyword.

    //? you can comit the{} and return keyword.
    let add = (num1,num2) => num1 + num2;
    //internally it is covered like this:
    // let add = (num1,num2) => {return num1 + num2};
    console.log(add(10,20));//30
    let demo = () => console.log("hello implicit return");
    demo();
    
    //! explicit return:
    //* if there are multiple  Statements is present inside the given function then you have to mention manually curly brackts and return keyword.

    //* if you are mentining the return keyword mannually then you have to must use the curly brackets.

    let explicitFun =() =>{
        console.log("first Statements");
        console.log("second Statements");
        return "2 statements are present inside the function";
    };
    // console.log(explicitFun);
    
    let demo2 = () => console.log("first statement");console.log("second statment");

    demo2();

//! 6. Callback function:
    //* THe function which is passed to another function as a argument is called as callback function.

    
    //! orderFood:
    function orderFood(waiter){
        console.log(`🧑‍🍳:Sir what you want?
            1. Bhakari with chai
            2. Chaas`);
        
        //console.log(waiter);
        waiter();
    }

    // orderFood(serveFood);
    //orderFood(reviewFood);

    //! serveFood
    function reviewFood(){
        console.log("It was a delicious food and I loved it 👌");
    }

    document.getElementById("orderserve").addEventListener("click", () => {
        orderFood(serveFood);
    })

    document.getElementById("orderreview").addEventListener(
        "click",() => {
            orderFood(reviewFood);
        }
    )

    