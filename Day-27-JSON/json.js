console.log("");


//! JSON:
//* JavaScript Object Notation
//* it is lightweight formate for structuring the data.

//*whenever we want to send thr data from browser (client/app) to server,data must be in string formate.
//* whenever you want accecc the data from server to browser (client/app),data must be in object formate.
//* JSON is a string formate of JavaScript object.
//* JSON is used to exchange data between client and server.
//* JSON is language independent, it can be used in any programming language.


//! json will provide two methods:
    //? 1.json.parse():
    //*JSON.parse() : it converts JSON string to JavaScript object.
    //? syntax: JSON.parse(jsonString)
    let jsonString = '{"name":"John","age":20,"status":true}';
    console.log(jsonString);
    console.log(JSON.parse(jsonString));
    
    //* 2. JSON.stringify() : it converts JavaScript object to JSON string.
    //? syntax: JSON.stringify(jsObject)
    let employee = {
        eName : "dev",
        eSalary : 50000,
        eAge : 23
    };
    console.log(JSON.stringify(employee));

    //! what is collection?
    //* collection is a group of multiple documents.
    //* it is represented by --[]
    
    //! what is document?
    //* document is a group of key-value pairs.
    //* it is represented by --{}