const post = {
  id: 42,
  isLiked: true,
  likeCount: 15,
};

function createLikeButton(data) {
  // 1. Create the button element
  const button = document.createElement("button");

  // 2. Set the data-id attribute (CRITICAL for interaction)
  // Hint: Use setAttribute()
  button.setAttribute("data-post-id", data.id);

  // 3. Set the base CSS class
  button.classList.add("like-btn");

  // 4. Add the 'active' class ONLY if data.isLiked is true
  if (data.isLiked) {
    button.classList.add("active");
  }

  // 5. Set the button's visible content (text + count)
  // Hint: The ternary operator (condition ? true_value : false_value) is great here!
  const emoji = data.isLiked ? "❤️" : "🤍"; // Decide the emoji based on state
  button.textContent = emoji + " " + data.likeCount;

  // 6. Return the fully constructed element
  return button;
}

// --- Test your function in your browser's console or a separate JS file ---
const myButton = createLikeButton(post);
console.log(myButton);
document.body.appendChild(myButton); // If testing in a browser





// Practice array state update with toggle
const users = [
  { id: 101, name: "Alice", isActive: true },
  { id: 102, name: "Bob", isActive: false }, // Target user to change
  { id: 103, name: "Charlie", isActive: true },
];

function toggleUserStatus(targetId) {
    // 1. Find the INDEX (position) of the user object in the 'users' array
    // HINT: Use the .findIndex() array method
    const userIndex = users.findIndex(user => user.id === targetId); 
    /* Condition to match user.id to targetId */

    // 2. Check if the user was found (index should be >= 0)
    if (userIndex !== -1) {
        // 3. Update the isActive property using the found index
        // HINT: Flip the boolean value using the NOT operator (!)
        users[userIndex].isActive = !users[userIndex].isActive;
    }
}

// --- Test ---
console.log("Before Toggle:", users[1]); // Expected: isActive: false
toggleUserStatus(102);
console.log("After Toggle:", users[1]);  // Expected: isActive: true





function handleCardClick(event) {
    // 1. Check if the clicked element is the 'like-button'
    // HINT: Use event.target.classList.contains()
    if (/* Check if event.target has the class 'like-button' */ event.target.classList.contains("like-button")) {
        
        // 2. Find the closest parent element with the class 'product-card'
        // HINT: Use event.target.closest()
        const productCard = event.target.closest(".product-card"/* Selector for the parent card */);
        
        // Safety check: ensure we found the parent
        if (productCard) {
            // 3. Extract the product ID from the parent card's data attribute
            // HINT: Use getAttribute()
            const productId = productCard.getAttribute("data-product-id"/* Data attribute name */);

            console.log(`Action: Like, Target Product ID: ${productId}`);
            // This is where you would call your update function (e.g., toggleLike(productId))
        }
    }
}










console.log("Hello, world!");
// Your Todo List App implementation will go here!

// State Variables
// Array to hold all todo objects;
const todos = [];
// Variable: a string to track the current view
let currentFilter = "all";

// DOM selection
const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const errorMessage = document.querySelector("#error-message");
const todoCount = document.querySelector("#todo-count");
const todoList = document.querySelector("#todo-list");
const filterButton = document.querySelectorAll(".filter-buttons");
const clearButton = document.querySelector("#clear-completed");

function initApp() {
  loadTodos();
  setupEventListeners();
  renderTodos();
}

function renderTodos() {
  // Clear the old list before rendering the new state
  todoList.innerHTML = "";

  // Check for empty state
  if (todos.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "You have no tasks yet! Add one above.";
    emptyMessage.classList.add("empty-state-message");
    todoList.appendChild(emptyMessage);
  } else {
    // Iterate over the global 'todos' array and append each item
    todos.forEach((todo) => {
      const todoElement = createTodoElement(todo);
      todoList.appendChild(todoElement);
    });
  }
  // Update stats
  updateTodoCount();
}

function updateTodoCount() {
  const remaining = todos.filter((todo) => !todo.completed).length;
  document.querySelector(
    "#todo-count"
  ).textContent = `${remaining} items remaining.`;
}

function setupEventListeners() {
  todoForm.addEventListener("submit", handleAddTodo);
  todoList.addEventListener("click", handleTodoInteractions);
  filterButton.forEach((button) => {
    button.addEventListener("click", handleFilterChange);
  });
  clearButton.addEventListener("click", handleClearCompleted);
}

document.addEventListener("DOMContentLoaded", () => {
  const storedTodos = JSON.parse(localStorage.getItem("todos"));
  if (storedTodos) {
    todos.push(...storedTodos);
  }
});

// Function for each listener
function handleAddTodo(event) {
  event.preventDefault();
  let todoText = todoInput.value.trim();
  if (todoText === "") {
    errorMessage.textContent = "Todo text cannot be empty.";
    return;
  }
  errorMessage.textContent = "";
  // Create a new todo object
  const newTodo = {
    id: Date.now().toString(),
    text: todoText,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  // Push the new object into the global state
  todos.push(newTodo);
  // Reset the input value and state
  todoInput.value = "";
  localStorage.setItem("todos", JSON.stringify(todos));
  todoInput.focus();

  renderTodos();
  console.log("Form submitted. Next step: implement todo adding!");
}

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
  // Create the text <p>
  const textElement = document.createElement("p");
  textElement.classList.add("todo-text");
  textElement.textContent = todo.text;
  // Create the delete <button>
  const deleteButton = document.createElement("button");
  deleteButton.classList.add("delete-btn");
  deleteButton.textContent = "X";
  // Append <li> element
  li.appendChild(checkbox);
  li.appendChild(textElement);
  li.appendChild(deleteButton);

  return li;
}

/**
 * Finds a todo by ID and flips its 'completed' status in the todos array.
 * @param {string} id - The unique ID of the todo item.
 */

function toggleTodo(id) {
  // 1. Use findIndex to locate the todo in the array
  const todoIndex = todos.findIndex((todo) => todo.id === id);

  // 2. Check if the todo exists
  if (todoIndex !== -1) {
    // 3. Flip the boolean value of the 'completed' property
    todos[todoIndex].completed = !todos[todoIndex].completed;

    // 4. Update the display and save state
    renderTodos();
    // saveTodos(); // Placeholder for Phase 4
  }
}

function handleTodoInteractions(event) {
  // 1. Check if the clicked element is the 'todo-checkbox'
  if (
    event.target.classList.contains(
      "todo-checkbox"
    ) /* Use classList.contains() here */
  ) {
    // 2. Find the closest parent <li> (which has the ID)
    const listItem = event.target.closest(
      ".todo-item" /* Use the 'li' selector or '.todo-item' class */
    );

    // Safety check
    if (listItem) {
      // 3. Extract the todo ID from the data-id attribute
      const todoId = listItem.getAttribute(
        "data-id" /* The data attribute name */
      );

      // 4. Call the state update function
      toggleTodo(todoId);
    }
  }
}

function handler(event) {
  if (event.target.matches("[some-selector]")) {
    const parentElement = event.target.closest("[some-parent]");
    const itemId = parentElement.getAttribute("data-id");
    const item = items.find((i) => i.id === itemId);
    if (item) {
      // Modify item
      save();
      render();
    }
  }
}