const express = require("express")
const router = express.Router();
const { createTodo, getTodo, updateTodo, deleteTodo } = require("../controllers/todoController")

const authMiddleware = require("../middleware/authMiddleware")



router.post("/todo", authMiddleware, createTodo);
router.get("/todo", authMiddleware, getTodo);
router.put("/todo/:id", authMiddleware, updateTodo)
router.delete("/todo/:id", authMiddleware, deleteTodo)
module.exports = router