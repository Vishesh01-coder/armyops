const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); // Serve static files from this directory

// Mock Database (JSON file based or in-memory)
let userProfile = {
    username: 'Raptor',
    rank: 'Specialist',
    bio: 'Ready for deployment.',
    theme: 'default'
};

// API Endpoints

// GET Profile
app.get('/api/profile', (req, res) => {
    res.json(userProfile);
});

// POST Update Profile
app.post('/api/profile', (req, res) => {
    const { bio, theme } = req.body;
    if (bio) userProfile.bio = bio;
    if (theme) userProfile.theme = theme;
    
    console.log('[LOG] Profile updated:', userProfile);
    res.json({ message: 'Profile updated successfully', profile: userProfile });
});

// Serve Frontend
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n================================`);
    console.log(`   TACTICAL COMMAND INTERFACE   `);
    console.log(`   STATUS: ONLINE               `);
    console.log(`   PORT: ${PORT}                 `);
    console.log(`   URL: http://localhost:${PORT}`);
    console.log(`================================\n`);
});
