const {
  getAllTasks,
  getTaskByID,
  getTasksStats,
  createOneTask,
  deleteTask,
  toggleTask,
  updateTask,
} = require("../controller/tasks_controller");
const auth = require("../middlewares/auth");
const taskRoute = (app) => {
  app.get("/tasks", auth, getAllTasks);
  app.get("/tasks/stats", auth, getTasksStats);
  app.get("/tasks/:id", auth, getTaskByID);
  app.put("/tasks/:id", auth, updateTask);
  app.post("/tasks", auth, createOneTask);
  app.delete("/tasks/:id", auth, deleteTask);
  app.patch("/tasks/:id/toggle", auth, toggleTask);
};

module.exports = taskRoute;
