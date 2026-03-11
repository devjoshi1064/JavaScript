console.log("events in js");

//! 2. Form Events:

    let username = document.querySelector("input[type='text']");
    console.log(username);


    username.addEventListener("focus",() =>{
        username.style.outline = "none";
        username.style.border = "2px solid green";
    });
    
    username.addEventListener("blur",() =>{
        username.style.outline = "none";
        username.style.border = "2px solid red";
    });

//! 3. keyboard Events:

    document.getElementById("myText").addEventListener
    ("keypress",(e) => {
        console.log(e.key);
    });

    document.getElementById("coding").addEventListener("keydown",
        (e) => {
            if(e.ctrlKey && e.key == 'c'){
                e.preventDefault();
            alert("ctrl+c is disable")
            }
    });

//! 4. clipboard Events:
    //? copy,cut,paste

    let editor = document.getElementById("editor");

    editor.addEventListener("copy", (e) => {
        console.log("text copied to clipboard");
        e.clipboardData.setData("text/plan", "copy nyy thi bhai");
        e.preventDefault();
    });

    editor.addEventListener("cut", (e) => {
        console.log("text is cut");
    });
    editor.addEventListener("paste", (e) => {
        console.log("text is pasted");
    });

    document.addEventListener('copy',(event) => {
        //get the data currently being copied
        const selection = document.getSelection().toString();
        console.log('user copied:',selection);
        //example: modify the data before it enters the clipboard
        event.clipboardData.setData('text/plain',selection.toUpperCase());
        event.preventDefault();//require to override default behavior
    });
