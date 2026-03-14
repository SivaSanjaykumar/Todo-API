const express = require("express")
const dotenv = require("dotenv")
const connectDB = require("./config/db")
const authRoutes = require("./routes/authRoutes")
const todoRoutes = require("./routes/todoRoutes")


const app = express();
dotenv.config();
connectDB();

app.use(express.json())


app.use('/',authRoutes)
app.use('/',todoRoutes)

const PORT = process.env.PORT

app.listen(PORT,()=>{
    console.log(`Server is Listening on Port:${PORT}`)
})