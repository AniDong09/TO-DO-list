const input = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const totalList = document.getElementById("totalList");
const completedTask = document.getElementById("completedTask");

let total = 0;
let completed = 0;


function addTask() {
    //get input value
    let task = input.value;
    
    //check input is empty
    if (task == "") {
        alert ("Please Enter a task");
    return;

    }

    //create list item
    let li = document.createElement ("li");

    li.innerText = task;

    //create complete button
    let completeBtn = document.createElement ("button");
    completeBtn.innerText = "Complete" ;
    completeBtn.className = "completeBtn" ;

    //create delete button
    let deleteBtn = document.createElement ("button");
    deleteBtn.innerText = "Delete" ;
    deleteBtn.className = "2deleteBtn" ;

    //add button inside li
    li.appendChild ( completeBtn );
    li.appendChild ( deleteBtn );

    taskList.appendChild (li);

    total++;
    totalTask.innerText = total;

    input.value = "" ;

    completeBtn.onclick = function () {
    if (li.classList.contains("done")) {
        li.classList.remove("done");
        completed--;
    } else {
        li.classList.add("done");
        completed++;
    }
    completedTask.innerText = completed;
    };

    deleteBtn.onclick = function () {
        if(li.classList.contains("done")) {
            completed--;
            completedTask.innerText = completed;
        }
            total--;
            totalTask.innerText = total;

            li.remove();
        };
    }


    function ClearTask() {
        taskList.innerText = "";

        total = 0;
        completed = 0;

        totalTask.innerText = total;
        completedTask.innerText  = completed;
    }

    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });