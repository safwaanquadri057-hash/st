const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let subscriptions = [];

app.get('/api/subscriptions', (req, res) => {
    res.json(subscriptions);
});

app.post('/api/subscriptions', (req, res) => {
    const newSub = {
        id: Date.now().toString(),
        ...req.body
    };
    subscriptions.push(newSub);
    res.json(newSub);
});

app.delete('/api/subscriptions/:id', (req, res) => {
    subscriptions = subscriptions.filter(s => s.id !== req.params.id);
    res.json({ success: true });
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});