// Your Todo List App implementation will go here!

// Array to store all todo objects
const todos = [];
// String to track current view (all, active, completed)
let currentFilter = "all";

// DOM selection and setup
const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const errorMessage = document.querySelector("#error-message");
const todoCount = document.querySelector("#todo-count");
const filterButtons = document.querySelectorAll(".filter-buttons button");
const todoList = document.querySelector("#todo-list");
const clearButton = document.querySelector("#clear-completed");

// Initialize the app when DOM content is loaded
document.addEventListener("DOMContentLoaded", () => initApp());

// initApp function
function initApp() {
  const storedTodos = localStorage.getItem("todos");
  if (storedTodos) {
    todos.length = 0;
    todos.push(...JSON.parse(storedTodos));
  }
  // Add event listeners
  todoForm.addEventListener("submit", handleAddTodo);
  todoList.addEventListener("click", handleTodoInteractions);
  todoList.addEventListener("dblclick", handleTodoInteractions);
  filterButtons.forEach((button) => {
    button.addEventListener("click", handleFilterChange);
  });
  clearButton.addEventListener("click", handleClearCompleted);
  renderTodos();
}

// Handle form submission
function handleAddTodo(event) {
  event.preventDefault();
  const todoText = todoInput.value.trim(); // Take the value from todoInput, trim the whitespace and store it to todoText
  if (todoText === "" || todoText.length < 3) {
    errorMessage.textContent = "Todo text cannot be empty.";
  } else {
    const newTodo = {
      id: Date.now().toString(),
      text: todoText,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    todos.push(newTodo); // Push the new object into todos array
    // Clear the error message, input value and state
    errorMessage.textContent = "";
    todoInput.value = "";
    saveTodos();
    todoInput.focus();
    renderTodos();
  }
}

// Helper function to save the todo items
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// renderTodo function
function renderTodos() {
  todoList.innerHTML = "";
  const filteredTodos = todos.filter((todo) => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    else return true;
  });
  // Handle empty state with appropriate message
  if (filteredTodos.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent =
      "Your todo list is empty! Add a todo item above.";
    emptyMessage.classList.add("empty-state-message");
    todoList.appendChild(emptyMessage);
  } else {
    filteredTodos.forEach((todo) => {
      const todoElement = createTodoElement(todo);
      todoList.appendChild(todoElement);
    });
  }
  updateTodoCount(); //Update todo count display
}

// Create todo elements dynamically <li>
function createTodoElement(todo) {
  // Create the <li> element
  const li = document.createElement("li");
  // Set the attribute for <li>
  li.setAttribute("data-id", todo.id);
  // Set the class for <li>
  li.classList.add("todo-item");
  // Add "active" class if the to-do item is completed
  if (todo.completed) {
    li.classList.add("completed");
  }
  // Create the checckbox <input>
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("todo-checkbox");
  checkbox.checked = todo.completed;
  // Create the text <p> const
  textElement = document.createElement("p");
  textElement.classList.add("todo-text");
  textElement.textContent = todo.text;
  // Create the delete <button>
  const deleteButton = document.createElement("button");
  deleteButton.classList.add("delete-btn");
  deleteButton.textContent = "Delete";
  // Create the edit <button>
  const editButton = document.createElement("button");
  editButton.classList.add("edit-btn");
  editButton.textContent = "Edit";
  // Append <li> element
  li.appendChild(checkbox);
  li.appendChild(textElement);
  li.appendChild(editButton);
  li.appendChild(deleteButton);
  return li;
}

// updateTodoCount function
function updateTodoCount() {
  const activeTodos = todos.filter((todo) => !todo.completed);
  todoCount.textContent = `${activeTodos.length} item(s) left.`;
}

// Handle todo interactions
function handleTodoInteractions(event) {
  // Toggle completion
  if (event.target.matches(".todo-checkbox")) {
    const listItem = event.target.closest(".todo-item");
    if (listItem) {
      const todoId = listItem.getAttribute("data-id");
      const todo = todos.find((todo) => todo.id === todoId);
      if (todo) {
        todo.completed = !todo.completed;
        localStorage.setItem("todos", JSON.stringify(todos));
        saveTodos();
        renderTodos();
      }
    }
  }
  // Delete todo item
  if (event.target.matches(".delete-btn")) {
    const deleteItem = event.target.closest(".todo-item");
    if (deleteItem) {
      const todoId = deleteItem.getAttribute("data-id");
      const updatedTodos = todos.filter((todo) => todo.id !== todoId);
      todos.length = 0;
      todos.push(...updatedTodos);
      localStorage.setItem("todos", JSON.stringify(todos));
      saveTodos();
      renderTodos();
    }
  }
  // Edit todo item via edit button
  if (
    (event.type === "click" && event.target.matches(".edit-btn")) ||
    (event.type === "dblclick" && event.target.matches(".todo-text"))
  ) {
    const todoItem = event.target.closest(".todo-item");
    const itemText = todoItem.querySelector(".todo-text");
    const originalText = itemText.textContent;
    if (itemText) {
      const input = document.createElement("input");
      input.type = "text";
      input.value = originalText;
      input.classList.add("edit-input");
      itemText.replaceWith(input);
      input.focus();

      input.addEventListener("input", () => {
        errorMessage.textContent = "";
      });

      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          saveEditedTodo(input);
        } else if (event.key === "Escape") {
          input.replaceWith(itemText);
        }
      });
      input.addEventListener("blur", () => {
        saveEditedTodo(input);
      });
    }
  }
}

// saveEditedTodo function
function saveEditedTodo(inputElement) {
  const trimmedValue = inputElement.value.trim();

  if (trimmedValue === "" || trimmedValue.length < 3) {
    errorMessage.textContent = "Todo text cannot be empty";
    errorMessage.classList.add("show");
    inputElement.focus();
    return;
  }

  const editedTodo = inputElement.closest(".todo-item");
  const todoId = editedTodo.getAttribute("data-id");
  const updatedTodo = todos.find((updatedTodo) => updatedTodo.id === todoId);

  updatedTodo.text = trimmedValue;
  errorMessage.textContent = "";
  errorMessage.classList.remove("show");
  localStorage.setItem("todos", JSON.stringify(todos));
  saveTodos();
  renderTodos();
}

// Handle filter change function when user select one of 'All', 'Active' or 'Completed' view
function handleFilterChange(event) {
  const selectedFilter = event.target.dataset.filter;
  currentFilter = selectedFilter;
  filterButtons.forEach((button) => button.classList.remove("active"));
  event.target.classList.add("active");
  renderTodos();
}

// Handle clear completed
function handleClearCompleted() {
  const updatedTodos = todos.filter((todo) => !todo.completed);
  todos.length = 0;
  todos.push(...updatedTodos);
  saveTodos();
  renderTodos();
}
