const express = require("express");
const router = express.Router(); 
const {
    createTask,
    getTaskById,
    getTasks,
    updateTaskByID,
    deleteTaskByID
} = require("../controllers/taskController");

// Create Task "/"
router.post("/", createTask); 

// GetTasks "/"
router.get("/", getTasks);

// GetTaskByID "/id"
router.get("/:id", getTaskById);

// UpdateTaskByID "/id"
router.put("/:id", updateTaskByID);

// DeleteTaskByID "/id"
router.delete("/:id", deleteTaskByID); 

module.exports = router;