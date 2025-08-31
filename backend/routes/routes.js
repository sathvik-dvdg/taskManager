const express = require("express");
const {
  allTask,
  singleTask,
  addTask,
  updateTask,
  deleteTask,
} = require("../controller/controller");

const routes = express.Router();
routes.use(express.json());
routes.get("/", allTask);

routes.get("/:id", singleTask);

routes.post("/", addTask);

routes.put("/:id", updateTask);

routes.delete("/:id", deleteTask);

module.exports = routes;
