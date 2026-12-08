
const express = require('express');
const fs = require('fs');

const app = express();

app.get('/', (req, res) => {
    fs.readFile('home.html', 'utf8', (err, data) => {
        if (err) return res.send('Error loading Home');
        res.send(data);
    });
});

app.get('/about', (req, res) => {
    fs.readFile('about.html', 'utf8', (err, data) => {
        if (err) return res.send('Error loading About');
        res.send(data);
    });
});

app.get('/contact', (req, res) => {
    fs.readFile('contact.html', 'utf8', (err, data) => {
        if (err) return res.send('Error loading Contact');
        res.send(data);
    });
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
