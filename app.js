window.onload = function () {
    let currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
        window.location.href = "register.html";
    }
};

// First of all : we will have to access the html elements in the js file 
let input = document.querySelector("#input");
let add_btn = document.querySelector("#add_btn");
let list = document.querySelector("#list_container");
let mode_btn = document.querySelector("#mode");
let body = document.querySelector("body");
let filter_div = document.querySelector("#filter");
let all_span = document.querySelector("#all");
let comp_span = document.querySelector("#comp");
let not_comp_span = document.querySelector("#not_comp");
let logout_btn = document.querySelector(".logout-btn");

logout_btn.addEventListener("click",()=>{
    document.location.href = "register.html";
    localStorage.setItem("currentUser","");
})

// now create the seperate individual functions

function create_todo(input_value){
    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "checkbox";
    checkbox.style.marginRight = "25px";

    let text = document.createElement("span");
    text.id = "text";
    text.textContent = input_value;
    text.style.marginRight = "25px";

    let del_btn = document.createElement("span");
    del_btn.id = "del_btn";
    del_btn.textContent = "X";

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(del_btn);

    list.appendChild(li);
    input.value = "";
}

add_btn.addEventListener("click",()=>{
    if (input.value.trim()!==""){
        create_todo(input.value.trim());
        saveTodos();

    }
    else {
        alert("Enter valid input.");
    }
})

input.addEventListener("keydown",(e)=>{
    if (e.key === "Enter"){
        create_todo(input.value.trim());
        saveTodos();

    }
})

function notChecked(element){
    element.style.textDecoration = "none";
}

function checked(element){
    element.style.textDecoration = "line-through";
    element.style.textDecorationColor = "green";
    element.style.textDecorationThickness = "2px";
}

list.addEventListener("click",(e)=>{
    if (e.target.id === "text"){
        if (e.target.previousElementSibling.checked){
            e.target.previousElementSibling.checked = false;
            notChecked(e.target);
        }
        else {
            e.target.previousElementSibling.checked = true;
            checked(e.target);

        }
        saveTodos();
    }

    if (e.target.id === "checkbox"){
        if (e.target.checked){
            checked(e.target.nextElementSibling);
            
    }
        else {
            notChecked(e.target.nextElementSibling);
        }
        saveTodos();
    }
    if (e.target.id === "del_btn"){
        e.target.parentElement.remove();
        saveTodos();
    }
})

// writing the function for theme

function dark_theme(){
    mode_btn.textContent = "🌙";
    mode_btn.style.backgroundColor = "#3a3737";
    body.classList.add("dark");
}
function light_theme(){
    mode_btn.textContent = "☀️";
    mode_btn.style.backgroundColor = "white";
    body.classList.remove("dark");
}

// adding the event listner on the mode_btn to toggle the body class

mode_btn.addEventListener("click",()=>{
    body.classList.toggle("dark");
    if (body.classList.contains("dark")){
        mode_btn.textContent = "🌙";
        mode_btn.style.backgroundColor = "#3a3737";

        // saving the theme choice
        localStorage.setItem("theme","dark");

    }
    else {
        mode_btn.textContent = "☀️";
        mode_btn.style.backgroundColor = "white";

        // saving the theme choice
        localStorage.setItem("theme","light");
    }
})

// filter choice

function all(){

    all_span.style.scale = 1.25;
    comp_span.style.scale = 1;
    not_comp_span.style.scale = 1;

    let li_s = list.querySelectorAll("li");
    li_s.forEach((li)=>{
        li.style.display = "flex";
    })
}

function comp(){

    comp_span.style.scale = 1.25;
    all_span.style.scale = 1;
    not_comp_span.style.scale = 1;

    let li_s = list.querySelectorAll("li");
    li_s.forEach((li)=>{
            let status = li.querySelector("#checkbox").checked;
            li.style.display = status ? "flex" : "none";
        })
}

function not_comp(){

    not_comp_span.style.scale = 1.25;
    comp_span.style.scale = 1;
    all_span.style.scale = 1;

    let li_s = list.querySelectorAll("li");
    li_s.forEach((li)=>{
            let status = li.querySelector("#checkbox").checked;
            li.style.display = status ? "none" : "flex";
    })
}

filter_div.addEventListener("click",(e)=>{
    let li_s = list.querySelectorAll("li");
    if (e.target.id === "all"){
        all();

        // Saving filter choice

        localStorage.setItem("filter", "all");
    }
    else if (e.target.id === "comp"){

        comp();

        // Saving filter choice

        localStorage.setItem("filter", "comp");
            
    }
    else {

            not_comp();

        // Saving filter choice

        localStorage.setItem("filter", "not_comp");
            
    }
})

let currentUser = localStorage.getItem("currentUser");

// saving the todos 

function saveTodos(){
    let todos = [];
    list.querySelectorAll("li").forEach((li)=>{
        let text = li.querySelector("#text").textContent;
        let done = li.querySelector("#checkbox").checked;

        todos.push({text, done});
    })
    localStorage.setItem(currentUser, JSON.stringify(todos));
}

// loading the saved todos

function showTodos(){
    let todos = JSON.parse(localStorage.getItem(currentUser)) || [];
    todos.forEach((todo)=>{
        create_todo(todo.text);
        let lastLi = list.lastElementChild;
        lastLi.querySelector("#checkbox").checked = todo.done;
        if (todo.done){
            checked(lastLi.querySelector("#text"));
        }
    })
}
showTodos();

// loading the theme choice

function theme_choice(){
    let theme = localStorage.getItem("theme");
    if (theme === "dark"){
        dark_theme();
    }
    else {
        light_theme();
    }
}
theme_choice();

// loading filter

function filter_choice(){
    let filter = localStorage.getItem("filter");
    if (filter === "all"){
        all();
    }
    else if (filter === "comp"){
        comp();
    }
    else {
        not_comp();
    }
}
filter_choice();