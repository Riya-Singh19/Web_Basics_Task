interface TODO {
    id: string;
    task: string;

}

//to store data
//we need to push them , store them like in a data base
let todos: TODO[] = [];  //whatever we will get  data , willbe pushed in []


//Targeting the elements
let form = document.getElementById("form") as HTMLFormElement;  //type assertion--i know more than TS about type ..HTMLFORMELEMENT is a class
let input = document.getElementById("inputValue") as HTMLInputElement;
let listItems = document.getElementById("items") as HTMLUListElement;
let delbtn = document.getElementById("delbtn") as HTMLButtonElement;

//we needto add task ADDING TASK

//stoping the deafult behviour
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let value = input.value;
    // console.log(value);
    let newTask: TODO = {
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
    for (let i = 0; i < todos.length; i++) {

        let display = todos[i];
        let li = document.createElement("li");
        //to give data
        li.textContent = display.task;
        listItems.appendChild(li);
    }
}
//deleting task
delbtn.addEventListener("click", (e) => {
    todos = [];
    listItems.innerHTML = ""; //empty UI
});
