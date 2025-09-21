const express = require('express');
const cors = require('cors');
const app = express('cors');
const port = 5000;

app.use(cors());
app.use(express.json());

let items = [
    {id: 1, name: 'Item 1', description: 'description 1'},
    {id: 2, name: 'Item 2', description: 'description 2'}
];

app.get('/api/items', (req, res) => {
    res.json(items);
});

app.post('/api/items', (req, res) => {
    const newItem = {
        id: items.length + 1,
        ...req.body
    };
    items.push(newItem);
    res.status(201).json(newItem);
});

app.listen(port, () => {
    console.log(`Backend srver running on port ${port}`)
})