const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const add = document.getElementById("add-btn"); 

const todos= []

const saveToLocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
}

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputValue = todoInput.value.trim();
    if (inputValue === "") return;
    console.log(inputValue);

    const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false
    }
    todos.push(newTodo);
    console.log(todos);
    saveToLocalStorage(); 
     
    const li = document.createElement("li"); 
    todoList.appendChild(li); 
    const div = document.createElement("div"); 
    li.appendChild(div); 
    const p = document.createElement("p"); 
    div.appendChild(p); 
        const btn = document.createElement("button"); 
    btn.textContent = "Delete"; 
    div.appendChild(btn); 
    div.id = Date.now(); 
     p.textContent = newTodo.text; 
     div.style.display = "flex"; 
     div.style.gap = "10px";
    btn.addEventListener("click", () => { 
        li.remove();
        todos.splice(todos.findIndex(todo => todo.id === li.id), 1);
        saveToLocalStorage();
    });


}) 


