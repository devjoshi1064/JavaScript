console.log(" fetch Api ");

//! what is fetch()Api?
    //* A fetch is a function in js.
    //* also it is  consiidered as api in between client and server to communicate or transfer that data
    //* A fetch is promise based api.

    //? return type: promise -> pending
    //? syntax: fetch(url)

//! by using async & await:
     //? step-1: create one async function which is responsible to fetch the data.
     let fetchUserData = async ()=>{
        try{
            //? step-2: use the fetch() and pass the url
            let response = await fetch("http://localhost:3000/user");
            console.log(response);
            //? step-3: convert the response into json object.
            let data = await response.json();
            console.log(data);
            document.getElementById("container").innerHTML = data.map((user,index)=>{
                return `
                <div class="user-card">
                    <h2 class="user-id">${user.id}</h2>
                    <h2 class="user-name">${user.name}</h2>
                    <p class="user-roll">${user.role}</p>
                </div>`;
            }).join("");
        }
        catch(error){
            console.error("could not fetch the user data",error);
            document.getElementById("container").innerHTML = `<p>Error loading users.is the server running?</p>`;
        }
     }
     fetchUserData();