let inpTodo = document.getElementById("inpTodo");
let todoBtn = document.getElementById("todobtn");
let tasksList = document.getElementById("taskslist");
let counterDisplay = document.getElementById("counterDisplay"); 

let countTodo = 0;

if (counterDisplay) {
    counterDisplay.textContent = countTodo; 
}

todoBtn.addEventListener("click", () =>{
    const text = inpTodo.value.trim(); 
    if(!text) return;

    let li = document.createElement("li");
    li.classList.add('task'); 
    let p = document.createElement("p");
    let buttonDelete = document.createElement("button");
    let buttonAccept = document.createElement("button"); 

    p.textContent = text;
    buttonDelete.textContent = "Delete";
    buttonAccept.textContent = "Accept"; 
    
    buttonDelete.classList.add('delete-btn');
    buttonAccept.classList.add('accept-btn');
    
    li.append(p, buttonAccept, buttonDelete); 
    tasksList.appendChild(li);
    inpTodo.value = "";

    countTodo++;
    counterDisplay.textContent = countTodo; 
    
    // --- Обработчики событий ---

    // Логика для кнопки "Accept" (меняет фон на желтый)
    buttonAccept.addEventListener("click", () =>{
        li.classList.toggle('accepted');
        li.classList.remove('highlight-red'); 
    });

    // Логика удаления
    buttonDelete.addEventListener("click", () =>{
        li.remove();
        countTodo--;
        counterDisplay.textContent = countTodo; 
    });
    
    // !!! КЛЮЧЕВАЯ ЛОГИКА: При клике на текст задачи (p) меняется фон (li) !!!
    p.addEventListener("click", () =>{
        li.classList.toggle('highlight-red'); 
        li.classList.remove('accepted'); 
    });
});