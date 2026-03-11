console.log( "Timing Function");

//! timing Functions:


//! 1. setTimeout():
    //* setTimeout() method is used to delay the task by certain period of time.
    //* setTimeout() will execute only once.
    //? syntax:setTimeout(()=>{}timeout(ms))

    // console.log("start");
    // let task = setTimeout(()=>{
    //     alert("paused");
    // },5000);
    console.log("END");
    document.getElementById("btn"),addEventListener("click",()=>{
        clearTimeout(task);
    });

//! 2. setInterval():
    //* setInterval()is used to repeat a task after particular givan interval of time
    //*setInterval() will execute again and again.

    let count = 10;
    let timer = setInterval(()=>{
        console.log("count:",count--);
        if (count == 0) {
            clearInterval(timer);
            console.log("Boom Bhago💣💥💥💥");
            
        }
    },1000)
//! 3. clearTimeout():
//! 4. clearInterval():
