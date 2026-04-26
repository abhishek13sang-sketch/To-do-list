let username = document.querySelector(".inp_user");
let password = document.querySelector(".inp_pass");
let signup = document.querySelector(".sign_up");
let previous = document.querySelector(".previous");

let credentials = JSON.parse(localStorage.getItem("credentials"));

previous.addEventListener("click",()=>{
    document.location.href = "register.html";
})

function validation(){
    let status = credentials ? true : false;
    let flag = 0;
    if (status){
        for (let obj of credentials){
            if (obj.user === username.value && obj.password === password.value){
                flag = 1;
                break;
            }
            else {
                flag = 0;
            }
        }
    }
    else {
        alert("You will have to register first!");
        document.location.href = "register.html";
    }
    if (flag){
        alert("Successful login!");
        //

        localStorage.setItem("currentUser",username.value);
        //

        document.location.href = "index.html";
    }
    else {
        alert("No data found!  Register first.");
        document.location.href = "register.html";  
    }
}

signup.addEventListener("click",()=>{
    validation();
})