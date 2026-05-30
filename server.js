require('dotenv').config();
const dns = require('dns');
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const Project = require('./models/Project');

// Force Node DNS resolver to use public DNS for Atlas SRV lookups
dns.setServers(['8.8.8.8', '8.8.4.4']);
console.log('DNS resolver configured for Atlas SRV lookup');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// MongoDB Connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolioDB';
const usingAtlas = Boolean(process.env.MONGODB_URI);

console.log(`MongoDB URI source: ${usingAtlas ? 'MONGODB_URI' : 'local fallback (127.0.0.1:27017)'}`);

mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => {
    console.error('MongoDB Error:', err.message || err);
    if (!usingAtlas) {
      console.error('Local MongoDB is not running. Start MongoDB locally or set MONGODB_URI to your Atlas connection string.');
    }
  });

// Home Route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Add Project API
app.post('/api/add-project', async (req, res) => {
    try {
        const project = new Project({
            title: req.body.title,
            description: req.body.description,
            technology: req.body.technology,
            image: req.body.image || ''
        });

        await project.save();

        res.status(201).json({ message: 'Project Saved Successfully', project });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// View All Projects API
app.get('/api/projects', async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
    console.log(`Website available at http://localhost:${PORT}/`);
});