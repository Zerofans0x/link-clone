const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// File paths
const CONFIG_FILE = path.join(__dirname, 'config.json');
const LOGS_FILE = path.join(__dirname, 'user_logs.json');

let config = { botToken: '', chatId: '' };
let logs = [];

// Load data if files exist
if (fs.existsSync(CONFIG_FILE)) config = JSON.parse(fs.readFileSync(CONFIG_FILE));
if (fs.existsSync(LOGS_FILE)) logs = JSON.parse(fs.readFileSync(LOGS_FILE));

// Init Bot
let bot = config.botToken ? new TelegramBot(config.botToken, { polling: false }) : null;

// Helper functions
const saveConfig = () => fs.writeFileSync(CONFIG_FILE, JSON.stringify(config));
const saveLogs = () => fs.writeFileSync(LOGS_FILE, JSON.stringify(logs));
const generateUserId = (ip) => `USER-${ip.split('.').join('-')}`;

// Endpoint: Save Telegram Settings
app.post('/api/admin/config', (req, res) => {
    const { botToken, chatId } = req.body;
    config = { botToken, chatId };
    saveConfig();
    bot = new TelegramBot(botToken, { polling: false });
    res.json({ success: true });
    console.log("Config saved");
});

// Endpoint: Get Logs for Admin Panel
app.get('/api/admin/logs', (req, res) => {
    res.json(logs);
});

// Endpoint: Track User Activity
app.post('/api/track', (req, res) => {
    const { type, data } = req.body;
    const clientIp = req.ip || req.headers['x-forwarded-for'] || 'Unknown';
    const userId = generateUserId(clientIp);

    const newLog = { userId, type, details: data, timestamp: new Date().toISOString() };
    logs.push(newLog);
    saveLogs();

    // Send Message to Telegram
    if (bot && config.chatId) {
        const msg = `🚨 **NEW EVENT: ${type.toUpperCase()}**\nUser: *${userId}*\n${JSON.stringify(data)}`;
        bot.sendMessage(config.chatId, msg);
    }

    res.json({ success: true, userId });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
