import express from "express";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import cors from "cors"

const app = express();
const PORT = 5005;
app.use(express.json());
app.use(cors())

app.get("/", (req, res) => {
  res.send("ok");
});

async function getTodosFromFile() {
  let data = [];
  try {
    let raw = await fs.readFile("todos.json", "utf8");
    data = JSON.parse(raw) || [];
  } catch (error) {
    if (error.code === "ENOENT") {
      await fs.writeFile("todos.json", "[]");
    }
  }
  return data;
}

// create todo api
app.post("/todos", async (req, res) => {
  const { title, description } = req.body || {};

  //validation
  if (!title?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  if (!description?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Description is required",
    });
  }

  let newTodo = {
    id: crypto.randomUUID(),
    title,
    description,
    isCompleted: false,
    createdAt: Date.now(),
  };

  let data = await getTodosFromFile();

  data.push(newTodo);

  await fs.writeFile("todos.json", JSON.stringify(data, null, 2));

  res.status(201).json({
    success: true,
    message: "Todo created successfully",
    data: newTodo,
  });
});

// get all todos
app.get("/todos", async (req, res) => {
  let data = await getTodosFromFile();
//   res.setHeader("Access-Control-Allow-Origin" , "http://127.0.0.1:5501")
  res.status(200).json({
    success: true,
    message: "Todos fetched successfully",
    data,
  });
});

app.get("/todos/:id", async (req, res) => {
  const { id } = req.params;

  const todos = await getTodosFromFile();

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Todo fetched successfully",
    data: todo,
  });
});

app.patch("/todos/:id", async (req, res) => {
  const { id } = req.params;
  const { title, description, isCompleted } = req.body || {};

  const todos = await getTodosFromFile();

  const updateTodo = todos.find((todo) => todo.id === id);

  if (!updateTodo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found.",
    });
  }

  if (title?.trim()) {
    updateTodo.title = title;
  }

  if (description?.trim()) {
    updateTodo.description = description;
  }

  if (typeof isCompleted === "boolean") {
    updateTodo.isCompleted = isCompleted;
  }

  await fs.writeFile("todos.json", JSON.stringify(todos, null, 2));

  res.status(200).json({
    success: true,
    message: "Todo update successfully",
    data: updateTodo,
  });
});

app.delete("/todos/:id", async (req, res) => {
  const { id } = req.params;

  let todos = await getTodosFromFile();

//   [1, 3, 5,6] => filter => 5 => after filter => [1,3,6] => save in file

  const deleteTodo = todos.find((todo) => todo.id === id);

  if (!deleteTodo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found.",
    });
  }

  todos = todos.filter((todo) => {
    if (todo.id !== id) {
      return todo;
    }
  });

  await fs.writeFile("todos.json", JSON.stringify(todos, null, 2));

  res.status(200).json({
    success: true,
    message: "Todo deleted successfully",
  });
});

app.listen(PORT, () => {
  console.log("Server is running on port :", PORT);
});
