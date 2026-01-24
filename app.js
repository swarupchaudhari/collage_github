addTodoBtn.addEventListener("click", () => {
  const todoText = inputTag.value.trim();
  if (todoText === "") return;

  const todo = {
    id: todos.length,
    title: todoText,
    isCompleted: false
  };

  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
  inputTag.value = "";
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