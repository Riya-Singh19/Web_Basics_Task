//to store data
//we need to push them , store them like in a data base
var todos = []; //whatever we will get  data , willbe pushed in []
//Targeting the elements
var form = document.getElementById("form"); //type assertion--i know more than TS about type ..HTMLFORMELEMENT is a class
var input = document.getElementById("inputValue");
var listItems = document.getElementById("items");
var delbtn = document.getElementById("delbtn");
//we needto add task ADDING TASK
//stoping the deafult behviour
form.addEventListener("submit", function (e) {
    e.preventDefault();
    var value = input.value;
    // console.log(value);
    var newTask = {
        id: Date.now().toString(), //to get current time .now()
        task: value,
    };
    //to add data to that array []
    todos.push(newTask);
    console.log(newTask);
    input.value = "";
    render();
});
function render() {
    listItems.innerHTML = "";
    for (var i = 0; i < todos.length; i++) {
        var display = todos[i];
        var li = document.createElement("li");
        //to give data
        li.textContent = display.task;
        listItems.appendChild(li);
    }
}
//deleting task
delbtn.addEventListener("click", function (e) {
    todos = [];
    listItems.innerHTML = ""; //empty UI
});
