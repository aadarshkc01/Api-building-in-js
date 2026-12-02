const express = require("express");

const app = express();
const port = 3000;

// tasks list
let tasks = [
  { id: 1, title: "Design login page", status: "done", assignee: "Sita" },
  { id: 2, title: "Build tasks API", status: "in-progress", assignee: "Ram" },
  { id: 3, title: "Write Postman tests", status: "todo", assignee: "Gita" },
];

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Task API is running" });
});

// tasks read all API
app.get("/api/tasks", (req, res) => {
  const status = req.query.status;
  const id = req.query.id;

  let result = tasks;
  // filter by status
  if (status) {
    result = tasks.filter((t) => t.status === status);
  }
  // filter by id
  if (id) {
    result = tasks.filter((t) => t.id == id);
  }

  if (result.length < 1) {
    res.status(404).json({
      message: "Please try with other filters!",
    });
  } else {
    res.status(200).json(result);
  }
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
        id: 4,
        title: title,
        status: "todo",
        assignee: assignee
    }

    tasks.push(task);
    res.json(task);
});

app.listen(port, () => {
  console.log(`Task API listening on http://localhost:${port}`);
});
