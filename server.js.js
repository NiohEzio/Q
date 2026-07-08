const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname)));

let questions = [];
let players = new Map();
let gameState = 'idle';
let currentQuestionIndex = -1;
let questionTimer = null;
const QUESTION_TIME = 16000;
const TIME_BETWEEN_QUESTIONS = 2000;

function calculateScore(elapsedMs) {
    const seconds = elapsedMs / 1000;
    if (seconds <= 2) return 20;
    if (seconds <= 4) return 18;
    if (seconds <= 6) return 16;
    if (seconds <= 8) return 14;
    if (seconds <= 10) return 12;
    if (seconds <= 12) return 10;
    if (seconds <= 14) return 8;
    if (seconds <= 16) return 6;
    return 0;
}

function broadcastGameState() {
    io.to('admin').emit('gameStateUpdate', {
        gameState,
        totalQuestions: questions.length,
        playerCount: players.size
    });
}

function broadcastPlayerUpdate() {
    const list = Array.from(players.values()).map(p => ({
        playerId: p.id,
        nickname: p.nickname,
        score: p.score
    }));
    io.emit('playerUpdate', { players: list });
    io.emit('onlineCount', players.size);
}

function sendNextQuestion() {
    if (currentQuestionIndex >= questions.length - 1) {
        endGame();
        return;
    }
    currentQuestionIndex++;
    const question = questions[currentQuestionIndex];
    io.emit('newQuestion', {
        questionIndex: currentQuestionIndex,
        totalQuestions: questions.length,
        question: question.question,
        options: question.options
    });
    io.to('admin').emit('adminGameProgress', {
        current: currentQuestionIndex + 1,
        total: questions.length
    });
    clearTimeout(questionTimer);
    questionTimer = setTimeout(() => {
        io.emit('questionEnded', {
            correctAnswer: question.answer
        });
        setTimeout(sendNextQuestion, TIME_BETWEEN_QUESTIONS);
    }, QUESTION_TIME);
}

function startGame() {
    if (questions.length < 2) return;
    gameState = 'playing';
    currentQuestionIndex = -1;
    players.forEach(p => {
        p.score = 0;
        p.correctCount = 0;
        p.totalAnswered = 0;
    });
    io.emit('gameStarted', { totalQuestions: questions.length });
    broadcastGameState();
    broadcastPlayerUpdate();
    sendNextQuestion();
}

function endGame() {
    clearTimeout(questionTimer);
    gameState = 'ended';
    const results = Array.from(players.values())
        .map(p => ({
            playerId: p.id,
            nickname: p.nickname,
            score: p.score,
            correctCount: p.correctCount,
            totalAnswered: p.totalAnswered
        }))
        .sort((a, b) => b.score - a.score);
    io.emit('gameEnded', { results });
    broadcastGameState();
}

io.on('connection', (socket) => {
    const role = socket.handshake.query.role;
    const playerId = socket.handshake.query.playerId || socket.id;
    const nickname = socket.handshake.query.nickname || '匿名';

    if (role === 'admin') {
        socket.join('admin');
        socket.emit('welcome', {
            gameState,
            totalQuestions: questions.length,
            playerCount: players.size
        });
    } else {
        let existingPlayer = players.get(playerId);
        if (existingPlayer) {
            existingPlayer.socketId = socket.id;
        } else {
            const newPlayer = {
                id: playerId,
                socketId: socket.id,
                nickname: nickname,
                score: 0,
                correctCount: 0,
                totalAnswered: 0
            };
            players.set(playerId, newPlayer);
        }
        socket.playerId = playerId;
        socket.join('players');
        socket.emit('welcome', {
            playerId: playerId,
            gameState: gameState,
            totalQuestions: questions.length
        });
        broadcastPlayerUpdate();
    }

    socket.on('join', (data, callback) => {
        const nick = data.nickname || '匿名';
        let pid = data.playerId || socket.id;
        if (gameState === 'playing' || gameState === 'ended') {
            callback({ success: false, message: '比赛已开始或结束' });
            return;
        }
        let player = players.get(pid);
        if (!player) {
            player = { id: pid, socketId: socket.id, nickname: nick, score: 0, correctCount: 0, totalAnswered: 0 };
            players.set(pid, player);
        } else {
            player.nickname = nick;
            player.socketId = socket.id;
        }
        socket.playerId = pid;
        callback({
            success: true,
            playerId: pid,
            gameState: gameState,
            totalQuestions: questions.length
        });
        if (gameState === 'idle') {
            gameState = 'waiting';
            io.emit('gameWaiting', { totalQuestions: questions.length });
            broadcastGameState();
        }
        broadcastPlayerUpdate();
    });

    socket.on('submitAnswer', (data) => {
        if (gameState !== 'playing') return;
        if (data.questionIndex !== currentQuestionIndex) return;
        const player = players.get(data.playerId);
        if (!player) return;
        const question = questions[currentQuestionIndex];
        if (!question) return;
        const isCorrect = (data.answer === question.answer);
        let points = 0;
        if (isCorrect) {
            points = calculateScore(data.elapsed || 16000);
            player.score += points;
            player.correctCount++;
        }
        player.totalAnswered++;
        socket.emit('answerResult', {
            playerId: data.playerId,
            correct: isCorrect,
            points: points
        });
        broadcastPlayerUpdate();
    });

    socket.on('adminImportQuestions', (data, callback) => {
        questions = data.questions || [];
        callback({ success: true, count: questions.length });
        broadcastGameState();
        io.emit('gameWaiting', { totalQuestions: questions.length });
        gameState = 'waiting';
        broadcastGameState();
    });

    socket.on('adminClearQuestions', (data, callback) => {
        questions = [];
        gameState = 'idle';
        clearTimeout(questionTimer);
        callback({ success: true });
        broadcastGameState();
    });

    socket.on('adminStartGame', (data, callback) => {
        if (questions.length < 2) {
            callback({ success: false, message: '题库至少需要2道题' });
            return;
        }
        if (players.size === 0) {
            callback({ success: false, message: '没有参赛者' });
            return;
        }
        startGame();
        callback({ success: true });
    });

    socket.on('adminEndGame', (data, callback) => {
        endGame();
        callback({ success: true });
    });

    socket.on('adminResetGame', (data, callback) => {
        clearTimeout(questionTimer);
        gameState = 'idle';
        players.clear();
        currentQuestionIndex = -1;
        io.emit('gameReset');
        broadcastGameState();
        broadcastPlayerUpdate();
        callback({ success: true });
    });

    socket.on('adminKickAll', (data, callback) => {
        players.clear();
        io.emit('kicked');
        broadcastPlayerUpdate();
        callback({ success: true });
    });

    socket.on('requestPlayerList', () => {
        broadcastPlayerUpdate();
    });

    socket.on('requestGameState', () => {
        broadcastGameState();
    });

    socket.on('requestOnlineCount', () => {
        socket.emit('onlineCount', players.size);
    });

    socket.on('disconnect', () => {
        if (role !== 'admin') {
            const pid = socket.playerId;
            if (pid && players.has(pid)) {
                console.log(`玩家断开: ${players.get(pid).nickname}`);
            }
        }
        broadcastPlayerUpdate();
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});