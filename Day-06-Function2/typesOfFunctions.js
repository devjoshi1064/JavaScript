//! types of function :

//!named functios:
        //*the function which is defines with identefires is called as named function.
        //* in simple words,the function which has a named function

        function faltuKaGhyan(){
            console.log("work like a madeness and achive like a greateness!");
        }
        faltuKaGhyan();

//! 2. anonymos Function:
        //* the function which don't have any name is called as Anonymos Function

        //! 1st Way:
        //? Store the Anonymous Function inside A variable and call that variable with empty().
        let mrHAasmi = function (){
            console.log("mr.x"); 
        };
        console.log(mrHAasmi);
        mrHAasmi();
        
        
        //! 2nd. way to call anonymous function:
        //?wrap the entire anonymous function inside the empty() and call the empty() inside the outer() or just after the function block.
        
        (function(){
            console.log("this is anonymous function");
        }());
        
        //! 3. function as an expression:
        //* the function which is assigned to a variable as a expression is call funcrion as an expression.


    //! 3. Arguments obj:
        //* the arguments obj is used to store all the values which is passed inside the fcs As a actual values.

        function getNumbers(){
            console.log(arguments);
            let argumentsObject = arguments;
            console.log(Array.isArray(argumentsObject));//false
            console.log(arguments[0]);
            console.log(typeof arguments);//object
        }
        getNumbers(10,20,30);
    
    //! 4. IIFE:
        //* the IIFE stands for immediate invoking function expression.
        //* the IIFE function executed only once.

        (function (){
            alert("Hello!");
        })();

    //! 5. Arrow Function:
        //* the arrow function is shorthand syntax to create function in js 
        //* Arrow function is introduced in es6 concept which was released in 2015.

        //? Syntax:()=>{}

            let add = (num1,num2) => {
                console.log(num1 + num2);
                return num1 + num2;
            };
            console.log(add);
            add(10,20);
            console.log(add(30,50)); // 80,80
            
            

