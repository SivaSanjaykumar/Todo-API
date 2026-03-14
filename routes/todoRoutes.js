const express = require("express")
const router = express.Router();
const {createTodo, getTodo, updateTodo} = require("../controllers/todoController")

const authMiddleware = require("../middleware/authMiddleware")



router.post("/todo",authMiddleware,createTodo);
router.get("/todo",authMiddleware,getTodo);
router.post("/todo/:id",authMiddleware,updateTodo)
module.exports = router