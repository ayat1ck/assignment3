require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Blog = require('./models/Blog');

const app = express();
app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('Database connection error:', err));

app.post('/blogs', async (req, res) => {
    try {
        const blog = new Blog(req.body);
        const saved = await blog.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: "Title and Body are required" });
    }
});

app.get('/blogs', async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.status(200).json(blogs);
    } catch (err) {
        res.status(500).json({ error: "Database issues" });
    }
});

app.get('/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ error: "Post not found" });
        res.status(200).json(blog);
    } catch (err) {
        res.status(400).json({ error: "Invalid request" });
    }
});

app.put('/blogs/:id', async (req, res) => {
    try {
        const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ error: "Post not found" });
        res.status(200).json(updated);
    } catch (err) {
        res.status(400).json({ error: "Update failed" });
    }
});

app.delete('/blogs/:id', async (req, res) => {
    try {
        const deleted = await Blog.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: "Post not found" });
        res.status(200).json({ message: "Post deleted" });
    } catch (err) {
        res.status(500).json({ error: "Delete failed" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));