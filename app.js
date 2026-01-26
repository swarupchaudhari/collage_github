

addTodoBtn.addEventListener("click", () => {
  const todoText = inputTag.value;

  // check if the length of todo is greater than 3
  if (todoText.trim().length < 4) {
    alert("You cannot add a todo that small!");
    return;
  }

  inputTag.value = "";

  let todo = {
    id: "todo-" + Date.now(),
    title: todoText,
    isCompleted: false
  };

  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
  populateTodos();
});


function populateTodos() {
  // your existing render logic
}

const todoCheckboxes = document.querySelectorAll(".todo-checkbox");

todoCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", (e) => {
    const parent = checkbox.parentNode;
    const todoId = parent.id; // example: "todo-2"

    todos = todos.map((todo) => {
      if ("todo-" + todo.id === todoId) {
        return { ...todo, isCompleted: e.target.checked };
      }
      return todo;
    });

    if (e.target.checked) {
      parent.classList.add("completed");
    } else {
      parent.classList.remove("completed");
    }

    localStorage.setItem("todos", JSON.stringify(todos));
  });
});