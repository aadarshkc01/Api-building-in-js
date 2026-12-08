const express = require("express");
const db = require("./db");

const app = express();
const port = process.env.PORT || 3000;

// tasks list
let tasks = [
  { id: 1, title: "Design login page", status: "done", assignee: "Sita" },
  { id: 2, title: "Build tasks API", status: "in-progress", assignee: "Ram" },
  { id: 3, title: "Write Postman tests", status: "todo", assignee: "Gita" },
];

let nextId = 4;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Task API is running" });
});

// tasks read all API
app.get("/api/tasks", async (req, res) => {
  const status = req.query.status;
  const id = req.query.id;

  const tasks = await db.getAllTasks(status);
  res.json(tasks);
});

// task read one api
app.get("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    res.status(404).json({
      message: `Task with ID: ${taskId} not found`,
    });
  } else {
    res.json(task);
  }
});

// create a new task
app.post("/api/tasks", (req, res) => {
  const title = req.body.title;
  const assignee = req.body.assignee;

  const task = {
    id: nextId++,
    title: title,
    status: "todo",
    assignee: assignee,
  };

  if (!title || title === "" || title.trim().length < 3) {
    res.status(400).json({
      message: "Title must be at least greater than 3 characters!",
    });
  }

  if (!assignee || assignee === "" || assignee.trim().length < 3) {
    res.status(400).json({
      message: "Assingee must be at least greater than 3 characters!",
    });
  }

  tasks.push(task);
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const objectToBeDeleted = tasks.find((t) => t.id === Number(req.params.id));
  if (!objectToBeDeleted)
    return res.status(404).json({ message: "Task not found!" });

  const indexToBeDel = parseInt(objectToBeDeleted.id) - 1;
  tasks.splice(indexToBeDel, 1);
  res.status(204).send();
});

db.testConnection()
  .then(() => {
    console.log("Connected to MySQL");
    app.listen(port, () => {
      console.log(`Task API listening on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Couldn't connect to MySQL", err.message);
    process.exit(1);
  });
