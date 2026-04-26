let username = document.querySelector(".inp_user");
let email = document.querySelector(".inp_mail");
let pass = document.querySelector(".inp_pass");
let confirm = document.querySelector(".inp_confirm");
let login = document.querySelector(".login");
let signup = document.querySelector(".sign_up");
let user_error = document.querySelector(".user_error");
let email_error = document.querySelector(".email_error");
let pass_error = document.querySelector(".pass_error");
let confirm_error = document.querySelector(".confirm_error");

login.addEventListener("click", ()=>{
    document.location.href = "login.html";
})

let pattern = /^\w+@[a-zA-Z_+-]+\.[a-zA-Z]{2,3}$/;

function formValidation(){
    if (username.value.length < 4 || username.value.length > 15){
        user_error.style.visibility = "visible";
        user_error.style.color = "red";
        return 0;
    }
    else if (!(email.value.match(pattern))){
        email_error.style.visibility = "visible";
        email_error.style.color = "red";
        return 0;
    }
    else if (pass.value.length < 4 || pass.value.length > 15){
        pass_error.style.visibility = "visible";
        pass_error.style.color = "red";
        return 0;
    }
    else if (pass.value !== confirm.value){
        confirm_error.style.visibility = "visible";
        confirm_error.style.color = "red";
        return 0;
    }
    else {
        let storage = localStorage.getItem("credentials");
        let credentials = storage ? JSON.parse(storage) : [];
        let user = username.value;
        let password = pass.value;
        let details = {user,password};
        credentials.push(details);
        //
        
        localStorage.setItem("currentUser",username.value);
        //
        
        localStorage.setItem("credentials",JSON.stringify(credentials));
        return 1;
    }
}

signup.addEventListener("click",()=>{
    if (formValidation()){
        alert("Successfully registered!");
        document.location.href = "index.html";
    }
})