const todos = document.getElementById("todos");

async function getTodos() {
  const response = await fetch("http://localhost:5005/todos", {
    method: "GET",
  });
  const { data } = await response.json();
  renderTodo(data);

  return data;
}

async function renderTodo(data) {
  console.log(data);
  data.forEach((todo) => {
    let ul = document.createElement("ul");
    let li = document.createElement("li");
    let p = document.createElement("p");
    li.textContent = todo.title;
    p.textContent = todo.description;
    ul.append(li, p); 
    todos.append(ul);
  });
}

getTodos();
