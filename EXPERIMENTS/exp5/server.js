
const express = require('express');
const app = express();

app.use(express.json());

let users = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Aman" }
];

// GET - Fetch all users
app.get('/users', (req, res) => {
    res.json(users);
});

// POST - Add a new user
app.post('/users', (req, res) => {
    const user = req.body;
    users.push(user);
    res.send("User added successfully");
});

// PUT - Update a user
app.put('/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) return res.status(404).send("User not found");

    user.name = req.body.name;
    res.send("User updated successfully");
});

// DELETE - Delete a user
app.delete('/users/:id', (req, res) => {
    const id = Number(req.params.id);
    users = users.filter(u => u.id !== id);
    res.send("User deleted successfully");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
