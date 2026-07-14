const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// Get All Tasks

app.get("/tasks",(req,res)=>{
    db.query("SELECT * FROM tasks",(err,result)=>{
        if(err) return res.send(err);
        res.send(result);
    });
});


// Add Task

app.post("/tasks",(req,res)=>{

    const {title,status}=req.body;

    db.query(
        "INSERT INTO tasks(title,status) VALUES(?,?)",
        [title,status],
        (err,result)=>{
            if(err) return res.send(err);
            res.send("Task Added");
        }
    );
});


// Update Task

app.put("/tasks/:id",(req,res)=>{

    const {title,status}=req.body;

    db.query(
        "UPDATE tasks SET title=?,status=? WHERE id=?",
        [title,status,req.params.id],
        (err,result)=>{
            if(err) return res.send(err);
            res.send("Task Updated");
        }
    );
});


// Delete Task

app.delete("/tasks/:id",(req,res)=>{

    db.query(
        "DELETE FROM tasks WHERE id=?",
        [req.params.id],
        (err,result)=>{
            if(err) return res.send(err);
            res.send("Task Deleted");
        }
    );
});


app.listen(5000,()=>{
    console.log("Server Running on Port 5000");
});
