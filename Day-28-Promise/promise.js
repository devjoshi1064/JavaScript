console.log("promise in js");

//! what is promise?
    //* A promise is an object in js.
    //* a promise is an eventual complition or failure of an asynchronous operation and it results the output.

//! States of promise:
    //? 1. pending -> initial state -> neither fullfiled nor rejected
    //? 2. resolved -> fullfiled -> Success -> data -> use the data
    //? 3. rejected -> rejection -> error -> handle the error
    //? 4. settled -> either resolved or rejected

//! how to create the promise?
    let myPromise = new Promise((resolve,reject) => {
        let network = (Math.floor(Math.random() * 100) );
        console.log(network);
        if (network > 80) {
            resolve("Network is good");
            resolve([10,20,30,40,50,60,70])
        } else {
            reject("Network is bad");
        }
    });
    //log(myPromise);

//! how to handle promise?
    //? we can handle the promise in two ways:
    //? 1. using then and catch
    //? 2. using async and await

    // myPromise.then((data) => {
    //    console.log(data);
    // }).catch((error) => {
    //     console.log("error while network fixing:",error);
    // });

//! what is callback hell?
    //* callback hell happenswhen you have multiple asynchronous operations that depend on each other, and you nest callbacks inside callbacks inside callbacks, which can make the code difficult to read and maintain.

    // function getUser(id,callback) {
    //     setTimeout(() => {
    //         let user = {id:id,name:"john",role:"user"};
    //         callback(user);
    //     }, 1000);
    // }
    // function addToCart(user,callback) {
    //     setTimeout(() => {
    //         let orders = ["orders-1","orders-2"]
    //         callback(orders);
    //     }, 2000);
    // }

    // function orderDetails(orders,callback) {
    //     setTimeout(() => {
    //         let orderInfo = {product:orders,price:1000};
    //         callback(orderInfo);
    //     }, 3000);
    // }

    // let data = getUser(1,function (user){
    //     console.log("user:",user);
    //     addToCart(user,function (orders){
    //         console.log("orders:",orders);
    //         orderDetails(orders[0],function (){
    //             console.log("orders[0]:",orders[0]);
    //             console.log("orders completed");
    //         });
    //     });
    // });


    function getUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: id, name: "John", role: "user" });
    }, 1000);
  });
}

function addToCart(user) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Order-1", "Order-1"]);
    }, 2000);
  });
}

function orderDetails(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ product: order, price: 500 });
    }, 3000);
  });
}

// //! Promise Chaining:
// let fun = getUser(1);
// console.log(fun);
// fun
//   .then((user) => {
//     console.log(user);
//     return addToCart(user);
//   })
//   .then((orders) => {
//     console.log(orders);
//     return orderDetails(orders[0]);
//   })
//   .then((orderInfo) => {
//     console.log(orderInfo);
//     console.log("order Completed");
//   })
//   .catch((error) => {
//     console.log("Something went wrong:", error);
//   });

  //! promise handling using async and await:
  async function handlepromise(){
    try {
      let user = await getUser(1);
      let orders = await addToCart(user);
      let orderInfo = await orderDetails(orders[0]);
      console.log(user);
      console.log(orders);
      console.log(orderInfo);
      console.log("order completed");
    } catch (error) {
      console.log(error);
    }
  }
  handlepromise();