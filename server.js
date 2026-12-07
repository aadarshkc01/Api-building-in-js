const express = require("express");

const app = express();
const port = 3000;

// task list
let tasks = [
  { id: 1, title: "Design login page", status: "done", assignee: "Sita" },
  { id: 2, title: "Build tasks API", status: "inprogress", assignee: "Ram" },
  { id: 3, title: "Write Postman tests", status: "todo", assignee: "Gita" },
];

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Task Api is running!" });
});

/*
app.get('/api/tasks', (req, res) => {
  const status = req.query.status;
  const id = req.query.id;

  let result = tasks;

  if (status) {
    result = tasks.filter((t) => t.status === status);
  }

  result = tasks.filter((t) => t.id == id);

  if (result.length < 1) {
    res.status(404).json({ message: 'No task found' });
  }

  res.json(result);
});
*/

// get all tasks
app.get("/api/tasks", (req, res) => {
  res
    .status(200)
    .json({
      message: "All tasks fetched successfully",
      tasks: tasks,
    });
});

// get a task by id
app.get("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({
      message: `Task not found with taskId ${taskId}`,
    });
  }

  res.status(200).json({
    message: `Task fetched with taskId ${taskId}`,
    task: task,
  });
});

let nextId = 3;
// create a new task
app.post("/api/tasks", (req, res) => {
  let { title, assignee, status } = req.body;

  title = title?.trim();
  assignee = assignee?.trim();
  status = status?.trim();

  const existingTask = tasks.find((t) => t.title === title);

  if (existingTask) {
    return res.status(400).json({
      message: `Task with title ${title} already exists`,
    });
  }

  if (!title || title.length < 3) {
    return res.status(400).json({
      message: "Title is required and must be at least 3 characters long",
    });
  }

  if (!assignee || assignee.length < 2) {
    return res.status(400).json({
      message: "Assignee is required and must be at least 2 characters long",
    });
  }


  const newTask = {
    id: ++nextId,
    title,
    status,
    assignee,
  };

  tasks.push(newTask);

  res.status(201).json({
    message: `Task created with title ${title}`,
    task: newTask,
  });
});

// update a task
app.patch("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);

  let { title, status, assignee } = req.body;

  title = title?.trim();
  status = status?.trim();
  assignee = assignee?.trim();

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({
      message: `Task not found with taskId ${taskId}`,
    });
  }

  if (!title || title.length < 3) {
    return res.status(400).json({
      message: "Title is required and must be at least 3 characters long",
    });
  }

  if (!assignee || assignee.length < 2) {
    return res.status(400).json({
      message: "Assignee is required and must be at least 2 characters long",
    });
  }

  if (
    task.title === title &&
    task.status === status &&
    task.assignee === assignee
  ) {
    return res.status(400).json({
      message: "No changes detected in the task",
    });
  }

  const updatedTask = {
    ...task,
    title,
    status,
    assignee,
  };

  tasks = tasks.map((t) =>
    t.id === taskId ? updatedTask : t
  );

  res.status(200).json({
    message: `Task updated with taskId ${taskId}`,
    task: updatedTask,
  });
});

// delete a task
app.delete("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);

  const index = tasks.findIndex((t) => t.id === taskId);

  if (index === -1) {
    return res.status(404).json({
      message: `Task not found with taskId ${taskId}`,
    });
  }

  const deletedTask = tasks.splice(index, 1);

  res.status(200).json({
    message: `Task deleted with taskId ${taskId}`,
    task: deletedTask[0],
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});