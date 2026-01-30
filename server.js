const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// ➕ CREATE TASK
app.post('/addTask', (req, res) => {
    const { task } = req.body;
    const sql = "INSERT INTO tasks (task) VALUES (?)";
    db.query(sql, [task], (err, result) => {
        if (err) return res.send(err);
        res.send("Task Added");
    });
});

// 📋 READ TASKS
app.get('/tasks', (req, res) => {
    db.query("SELECT * FROM tasks", (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
});

// ✏ UPDATE TASK
app.put('/updateTask/:id', (req, res) => {
    const { id } = req.params;
    const { task, status } = req.body;
    const sql = "UPDATE tasks SET task=?, status=? WHERE id=?";
    db.query(sql, [task, status, id], (err, result) => {
        if (err) return res.send(err);
        res.send("Task Updated");
    });
});

// ❌ DELETE TASK
app.delete('/deleteTask/:id', (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM tasks WHERE id=?", [id], (err, result) => {
        if (err) return res.send(err);
        res.send("Task Deleted");
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));
