const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

const connection = mysql.createConnection({
    host: "todo.ccnkyk040s4h.us-east-1.rds.amazonaws.com",
    user: "admin",
    password: "Jaanukanna411",
    database: "todo"
});

connection.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});

app.get("/", (req, res) => {
    res.send("Todo Backend Running");
});

app.get("/tasks", (req, res) => {

    connection.query(
        "SELECT * FROM tasks",
        (err, results) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json(results);
        }
    );
});

app.post("/tasks", (req, res) => {

    const { task } = req.body;

    connection.query(
        "INSERT INTO tasks(task,status) VALUES(?,?)",
        [task, "Pending"],
        (err) => {

            if(err){
                return res.status(500).json(err);
            }

            res.send("Task Added");
        }
    );
});

app.put("/tasks/:id", (req, res) => {

    connection.query(
        "UPDATE tasks SET status='Completed' WHERE id=?",
        [req.params.id],
        (err) => {

            if(err){
                return res.status(500).json(err);
            }

            res.send("Task Completed");
        }
    );
});

app.delete("/tasks/:id", (req, res) => {

    connection.query(
        "DELETE FROM tasks WHERE id=?",
        [req.params.id],
        (err) => {

            if(err){
                return res.status(500).json(err);
            }

            res.send("Task Deleted");
        }
    );
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
