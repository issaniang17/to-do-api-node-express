const express = require("express");
const app = express();
const cors = require("cors");
const taskRoute = require("./routes/tasks_routes");
const userRoute = require('./routes/user_routes')
const connectDB = require("./models/connectDB");
const connectNeonDB = require('./models/connectNeonDB')

connectDB()
connectNeonDB()
app.use(express.json());
app.use(cors());



app.get("/", (req, res) => {
  res
    .status(200)
    .json({ message: "Bonjour et bienvenue dans votre  To-Do API" });
});

taskRoute(app)
app.use('/auth', userRoute)


module.exports = app;
