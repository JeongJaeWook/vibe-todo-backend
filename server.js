require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 5050;

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Request Logger & Header Setup
app.use((req, res, next) => {
    res.setHeader('Referrer-Policy', 'no-referrer-when-downgrade');
    res.setHeader('Access-Control-Allow-Private-Network', 'true');
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// File path for history
const HISTORY_FILE = path.join(__dirname, 'prompt_history.txt');

// Ensure history file exists
if (!fs.existsSync(HISTORY_FILE)) {
    fs.writeFileSync(HISTORY_FILE, '', 'utf8');
}

// MongoDB Connection
console.log('📡 MongoDB 연결을 시도하는 중...');
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/todo_db')
    .then(() => {
        console.log('    ✅ 데이터베이스 연결 성공!');
    })
    .catch((err) => {
        console.error('    ❌ MongoDB 연결 에러:', err);
    });

// Routes
const taskRouter = require('./routers/tasks');
app.use('/api/tasks', taskRouter);

// 1. Root route
app.get('/', (req, res) => {
    res.send('Todo Backend is running with modular routers!');
});

// 2. Record Prompt History Endpoint (기존 파일 기록 기능 유지)
app.post('/api/record-prompt', (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }

    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${prompt}\n---\n`;

    fs.appendFile(HISTORY_FILE, logEntry, 'utf8', (err) => {
        if (err) {
            console.error('Error writing to file:', err);
            return res.status(500).json({ error: 'Failed to record prompt' });
        }
        console.log('Prompt recorded:', prompt);
        res.json({ success: true, message: 'Prompt recorded successfully' });
    });
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`✅ 서버가 성공적으로 시작되었습니다!`);
    console.log(`🚀 주소: http://localhost:${PORT}`);
    console.log(`📂 기록 저장소: ${HISTORY_FILE}`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ 오류: 포트 ${PORT}가 이미 사용 중입니다.`);
        console.error(`💡 해결책: 이미 다른 터미널에서 서버가 실행 중일 수 있습니다. 기존 터미널을 확인하거나 종료 후 다시 시도하세요.`);
        process.exit(1); // 프로세스 종료하여 혼동 방지
    } else {
        console.error('❌ 서버 실행 중 에러 발생:', err);
    }
});

