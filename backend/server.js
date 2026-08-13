const express = require("express");
const cors = require("cors"); // Cross origin resource sharing

const app = express(); // creating the server 
app.use(cors());
app.use(express.json()); // app will use the data in json data format

const taskRoutes = require("./routes/taskRoutes");

app.use("/api/tasks", taskRoutes); 

// health api 
app.get("/", (req, res) => res.json("hello world")); 
// why json: bcoz api uses standard format (JSON) for transferring data 

const PORT = process.env.PORT || 5000; 

app.listen(PORT, () => console.log("Server is listening", PORT)); 