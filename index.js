require("dotenv").config()

const express = require("express")
const { connection } = require("./config/db")

const userRouter = require("./routes/user.route")
const bookRouter = require("./routes/book.route")

const app = express()

app.use(express.json())
// Home route
app.get("/", (req, res) => {
  res.send("LibSpace API running successfully")
})

// Routes
app.use("/users", userRouter)
app.use("/books", bookRouter)

const PORT = process.env.PORT || 5000


app.listen(PORT, async () => {
  try {
    await connection
    console.log("Database connected")
  } catch (err) {
    console.log(err)
  }

  console.log('Server running on port ${PORT}')
})
