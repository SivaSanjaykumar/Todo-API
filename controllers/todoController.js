const Todo = require("../models/Model")

const createTodo = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title) {
            res.status(404).json({
                message: "Title not Provided"
            })
        }
        const todo = await Todo.create(
            {
                title: title,
                description: description,
                user: req.user.id
            }
        )
        return res.status(201).json({
            message: "Todo created Successfully"
        })
    } catch (error) {
        res.status(404).json({
            message: "Server Error in TodoController.js"
        })
    }
}

const getTodo = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const total = await Todo.countDocuments({ user: req.user.id });
        const todos = await Todo.find({ user: req.user.id }).sort({ createdAt: -1 }).skip(skip).limit(limit)

        return res.status(200).json({
            message: "Todos fetched successfully",
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            count: todos.length,
            todos
        })
    } catch (error) {
        return res.status(404).json({
            message: "Server Error"
        })
    }
}

const updateTodo = async (req, res) => {
    try {
        const { title, description } = req.body;

        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            res.status(404).json({
                message: "todo not found"
            })
        }

        if (todo.user.toString() !== req.user.id) {
            res.status(403).json({
                message: "Forbidden... You can only modify your own todos"
            })
        }
        todo.title = title || todo.title
        todo.description = description || todo.description

        const updatedTodo = await todo.save();

        res.status(201).json({
            message: "Todo Updated Successfully",
            updatedTodo
        })
    } catch (error) {
        res.status(500).json(
            {
                message: "Server Error"
            }
        )
    }
}

const deleteTodo = async (req, res) => {
    try {


        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            res.status(404).json({
                message: "todo not found"
            })
        }

        if (todo.user.toString() !== req.user.id) {
            res.status(403).json({
                message: "Forbidden... You only update your Own Todos"
            })
        }
        await todo.deleteOne();



        res.status(201).json({
            message: "Todo deleted Successfully",

        })
    } catch (error) {
        res.status(500).json(
            {
                message: "Server Error"
            }
        )
    }
}





module.exports = { createTodo, getTodo, updateTodo, deleteTodo }
