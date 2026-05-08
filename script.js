// Selecting elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Function to add task
function addTask() {

    // Get input value
    const taskText = taskInput.value.trim();

    // Empty check
    if (taskText === "") {
        alert("Please enter a jungle mission 🌿");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Add class
    li.classList.add("task-item");

    // Add HTML
    li.innerHTML = `
        <span>🌱 ${taskText}</span>
        <span class="delete-btn">❌</span>
    `;

    // Add to list
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";

    // Delete functionality
    const deleteBtn = li.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function () {

        li.style.transform = "translateX(100px)";
        li.style.opacity = "0";

        setTimeout(() => {
            li.remove();
        }, 300);

    });
}

// Button click
addBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});