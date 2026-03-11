console.log("dOM IN jS");

//! What Is Dom?
    //*document object model
    //* Dom is an application programing interface(API) which will allow us to access the html element inside the js to provide functionalities.
    //* the hierarchical represention of a html structure in form nodes.
    //? or
    //* the inverted treelike structure of an html document is called dom.

//! Why Do We Need Dom?
    //? 1. Dom is a bridge between the html document and js logic.
    //? 2. without dom we cannot manipulate(create,modify,or remove)the html structure.

//! how to craete a dom?
    //? when a browser load html document:
    //* 1. it reads a html structure.
    //* 2. it will convert the html element into tree-like structure.
    //* 3. this tree is called dom.

    //? that means js can`t talk directly to the html structure instade of it will talk to the dom.

//! Types of Dom:
    //? 1. Core Dom -> All types Of Documents
    //? 2. html Dom -> Only For Html Document
    //? 3. xml Dom -> Only for xml Document
    //? 4. react Dom -> Virtual Dom

//! what is node?
    //* A node is a basic building blocks in js.
    //* or A node is a pice of item in js which will represent different type of item is called node.

    //? Types Of Node:
    //* 1. Document node-> Top-most-Node
    //* 2. element node -> h1,p,div,img,ul etc -> all html element.
    //* 3. Attribute node -> id,class,src,herf etc -> Attribute
    //* 4. comment node -> comment inside html.
    //* 5. leaf Node -> the node present at the enf od the hierarchy is called as leaf node.
    //* 6. text node -> text node represent the content or text inside html elements
    //* 7. DocumentFragement Node

//! What is Document?
    //? the Document is global Obj provided by the browser.
    //?  here Document represent the html Structure

//! Document Properties: (direct Assces Properties)
    //? syntax: document.PropertyName
    
    //? 1. Document.title 
    console.log(document.title);
    document.title = "updated my document";
    console.log(document.title);
    
    //? 2. Document.head
    console.log(document.head);
    //? 3. document.body
    console.log(document.body);
    //? 4. Document.url
    console.log(document.URL);
    //? 4. Document.all
    console.log(document.all); // HtmlCollection

//! Indirect Access Of Html Elements:
    //* Indirect access means accessing the html element by taking referance of an another element.

    let list = document.getElementById("list");
    console.log(list); //1st li
    
    //! 1. parentElement
    console.log(list.parentElement);
    console.log(list.parentNode);
    console.log(list.parentElement.parentElement);
    
    //! 2. nextElementSibling:
    console.log(list.nextElementSibling);
    
    //! 3. childNodes:
    //* the childNodes returns all types of Node(element,text,comment,whiteSpace considered as text node, etc)
    let box = document.getElementById("box");
    console.log(box.childNodes);//NodeList(7) [text, h1, text, p, text, span, text]
    

    //! 4. children:
    //* the children returns only html node(html element only)
    //* it ignores the text,attributes,and comment node.
    console.log(box.children);//HTMLCollection(3) [h1, p, span]
    

