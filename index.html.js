<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>问答比赛系统</title>
    <style>
        :root {
            --bg: #0a0a1a;
            --card: #12123a;
            --primary: #4f6ef6;
            --accent: #ff6b9d;
            --gold: #ffc107;
            --success: #2ecc71;
            --danger: #e74c3c;
            --text: #e0e0f0;
            --text-secondary: #a0a0c0;
            --border: #2a2a5a;
            --radius: 16px;
            --shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
            --transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
            background: var(--bg);
            color: var(--text);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background-image:
                radial-gradient(ellipse at 20% 20%, rgba(79, 110, 246, 0.08) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 80%, rgba(255, 107, 157, 0.06) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 50%, rgba(120, 80, 255, 0.04) 0%, transparent 60%);
            padding: 20px;
        }

        .container {
            width: 100%;
            max-width: 600px;
            background: var(--card);
            border-radius: var(--radius);
            box-shadow: var(--shadow);
            border: 1px solid var(--border);
            padding: 30px 25px;
            position: relative;
            overflow: hidden;
            animation: fadeInUp 0.5s ease-out;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        @keyframes pulse {
            0%,
            100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.04);
            }
        }
        @keyframes shake {
            0%,
            100% {
                transform: translateX(0);
            }
            20% {
                transform: translateX(-8px);
            }
            40% {
                transform: translateX(8px);
            }
            60% {
                transform: translateX(-5px);
            }
            80% {
                transform: translateX(5px);
            }
        }
        @keyframes glowPulse {
            0%,
            100% {
                box-shadow: 0 0 10px rgba(79, 110, 246, 0.4);
            }
            50% {
                box-shadow: 0 0 30px rgba(79, 110, 246, 0.8), 0 0 60px rgba(79, 110, 246, 0.3);
            }
        }
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(40px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        @keyframes countDownPulse {
            0%,
            100% {
                transform: scale(1);
                color: #fff;
            }
            50% {
                transform: scale(1.3);
                color: #ff4757;
            }
        }

        h1 {
            text-align: center;
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 8px;
            background: linear-gradient(135deg, #fff, #c0c8ff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            letter-spacing: 1px;
        }
        .subtitle {
            text-align: center;
            color: var(--text-secondary);
            font-size: 0.9rem;
            margin-bottom: 25px;
            letter-spacing: 2px;
        }

        /* 输入区域 */
        .input-group {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 20px;
        }
        .input-group input {
            padding: 14px 18px;
            border-radius: 12px;
            border: 2px solid var(--border);
            background: rgba(255, 255, 255, 0.04);
            color: var(--text);
            font-size: 1rem;
            transition: var(--transition);
            outline: none;
            letter-spacing: 0.5px;
        }
        .input-group input:focus {
            border-color: var(--primary);
            box-shadow: 0 0 20px rgba(79, 110, 246, 0.2);
            background: rgba(255, 255, 255, 0.07);
        }
        .input-group input::placeholder {
            color: #555;
        }

        /* 按钮 */
        .btn {
            padding: 14px 28px;
            border-radius: 30px;
            border: none;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            letter-spacing: 1px;
            position: relative;
            overflow: hidden;
            text-transform: uppercase;
            letter-spacing: 2px;
        }
        .btn-primary {
            background: var(--primary);
            color: #fff;
            width: 100%;
            box-shadow: 0 6px 20px rgba(79, 110, 246, 0.35);
        }
        .btn-primary:hover {
            background: #5f7fff;
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(79, 110, 246, 0.5);
        }
        .btn-primary:active {
            transform: scale(0.96);
        }
        .btn-primary:disabled {
            background: #3a3a6a;
            cursor: not-allowed;
            box-shadow: none;
            transform: none;
            opacity: 0.5;
        }
        .btn-accent {
            background: var(--accent);
            color: #fff;
            width: 100%;
            box-shadow: 0 6px 20px rgba(255, 107, 157, 0.3);
        }
        .btn-accent:hover {
            background: #ff7fae;
            transform: translateY(-2px);
        }
        .btn-sm {
            padding: 8px 20px;
            font-size: 0.85rem;
            letter-spacing: 1px;
            border-radius: 20px;
        }
        .btn-outline {
            background: transparent;
            border: 2px solid var(--border);
            color: var(--text);
        }
        .btn-outline:hover {
            border-color: var(--primary);
            background: rgba(79, 110, 246, 0.08);
        }

        /* 选项按钮 */
        .options-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            margin-top: 16px;
        }
        .option-btn {
            padding: 16px 14px;
            border-radius: 12px;
            border: 2px solid var(--border);
            background: rgba(255, 255, 255, 0.03);
            color: var(--text);
            cursor: pointer;
            font-size: 1rem;
            transition: var(--transition);
            text-align: left;
            display: flex;
            align-items: center;
            gap: 10px;
            position: relative;
            overflow: hidden;
            letter-spacing: 0.5px;
        }
        .option-btn:hover {
            border-color: var(--primary);
            background: rgba(79, 110, 246, 0.1);
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }
        .option-btn:active {
            transform: scale(0.95);
        }
        .option-btn.selected {
            border-color: var(--primary);
            background: rgba(79, 110, 246, 0.25);
            animation: glowPulse 1.5s ease-in-out;
        }
        .option-btn.correct {
            border-color: var(--success) !important;
            background: rgba(46, 204, 113, 0.3) !important;
            animation: pulse 0.5s ease-out;
        }
        .option-btn.wrong {
            border-color: var(--danger) !important;
            background: rgba(231, 76, 60, 0.25) !important;
            animation: shake 0.5s ease-out;
        }
        .option-btn:disabled {
            cursor: not-allowed;
            opacity: 0.7;
        }
        .option-letter {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: var(--primary);
            color: #fff;
            font-weight: 700;
            font-size: 0.9rem;
            flex-shrink: 0;
            letter-spacing: 0;
        }

        /* 倒计时 */
        .countdown-bar-wrap {
            width: 100%;
            height: 6px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 3px;
            margin: 16px 0;
            overflow: hidden;
        }
        .countdown-bar {
            height: 100%;
            background: linear-gradient(90deg, var(--success), #ffc107, var(--danger));
            border-radius: 3px;
            transition: width 0.1s linear;
            width: 100%;
        }
        .countdown-bar.urgent {
            background: var(--danger);
            animation: pulse 0.5s ease-in-out infinite;
        }
        .countdown-number {
            text-align: center;
            font-size: 2.5rem;
            font-weight: 900;
            letter-spacing: 2px;
            transition: color 0.3s;
        }
        .countdown-number.urgent {
            animation: countDownPulse 0.5s ease-in-out infinite;
            color: #ff4757;
        }

        /* 分数显示 */
        .score-display {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 16px;
            background: rgba(255, 255, 255, 0.04);
            border-radius: 12px;
            margin-bottom: 12px;
            flex-wrap: wrap;
            gap: 8px;
        }
        .score-display .score {
            font-size: 1.3rem;
            font-weight: 700;
            color: var(--gold);
            letter-spacing: 1px;
        }
        .score-display .info-label {
            font-size: 0.8rem;
            color: var(--text-secondary);
            letter-spacing: 1px;
        }

        /* 排名表 */
        .ranking-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 16px;
            font-size: 0.9rem;
        }
        .ranking-table th,
        .ranking-table td {
            padding: 10px 12px;
            text-align: center;
            border-bottom: 1px solid var(--border);
        }
        .ranking-table th {
            color: var(--text-secondary);
            font-weight: 600;
            font-size: 0.75rem;
            letter-spacing: 2px;
            text-transform: uppercase;
        }
        .ranking-table .rank-1 {
            color: #ffd700;
            font-weight: 700;
            font-size: 1.1rem;
        }
        .ranking-table .rank-2 {
            color: #c0c0c0;
            font-weight: 700;
        }
        .ranking-table .rank-3 {
            color: #cd7f32;
            font-weight: 700;
        }
        .ranking-table .highlight-row {
            background: rgba(79, 110, 246, 0.15);
            border-radius: 8px;
        }
        .ranking-table .me-tag {
            display: inline-block;
            background: var(--primary);
            color: #fff;
            padding: 2px 10px;
            border-radius: 10px;
            font-size: 0.7rem;
            letter-spacing: 1px;
        }

        /* 状态标签 */
        .status-badge {
            display: inline-block;
            padding: 6px 16px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            letter-spacing: 1px;
        }
        .status-waiting {
            background: rgba(255, 193, 7, 0.2);
            color: #ffc107;
        }
        .status-live {
            background: rgba(46, 204, 113, 0.2);
            color: #2ecc71;
            animation: pulse 1.5s ease-in-out infinite;
        }
        .status-ended {
            background: rgba(160, 160, 192, 0.2);
            color: #a0a0c0;
        }

        /* 消息提示 */
        .toast {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 12px 24px;
            border-radius: 30px;
            font-weight: 600;
            letter-spacing: 1px;
            z-index: 9999;
            animation: slideInRight 0.4s ease-out;
            pointer-events: none;
            font-size: 0.9rem;
        }
        .toast-success {
            background: var(--success);
            color: #fff;
        }
        .toast-info {
            background: var(--primary);
            color: #fff;
        }
        .toast-warning {
            background: #ffc107;
            color: #000;
        }

        /* 响应式 */
        @media (max-width: 480px) {
            .container {
                padding: 20px 14px;
                border-radius: 12px;
            }
            h1 {
                font-size: 1.5rem;
            }
            .options-grid {
                grid-template-columns: 1fr;
                gap: 8px;
            }
            .option-btn {
                padding: 12px 10px;
                font-size: 0.9rem;
            }
            .countdown-number {
                font-size: 1.8rem;
            }
            .btn {
                padding: 12px 20px;
                font-size: 0.9rem;
            }
        }

        .hidden {
            display: none !important;
        }
        .text-center {
            text-align: center;
        }
        .mt-16 {
            margin-top: 16px;
        }
        .mt-20 {
            margin-top: 20px;
        }
        .mb-16 {
            margin-bottom: 16px;
        }
        .gap-8 {
            gap: 8px;
        }
        .flex-wrap {
            display: flex;
            flex-wrap: wrap;
        }

        /* 管理员面板 */
        .admin-tabs {
            display: flex;
            gap: 4px;
            margin-bottom: 20px;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 12px;
            padding: 4px;
        }
        .admin-tab {
            flex: 1;
            padding: 10px;
            text-align: center;
            border-radius: 10px;
            cursor: pointer;
            font-weight: 600;
            letter-spacing: 1px;
            font-size: 0.85rem;
            transition: var(--transition);
            border: none;
            background: transparent;
            color: var(--text-secondary);
        }
        .admin-tab.active {
            background: var(--primary);
            color: #fff;
        }
        .admin-tab:hover:not(.active) {
            background: rgba(255, 255, 255, 0.05);
            color: #fff;
        }
        textarea {
            width: 100%;
            min-height: 200px;
            padding: 14px;
            border-radius: 12px;
            border: 2px solid var(--border);
            background: rgba(255, 255, 255, 0.04);
            color: var(--text);
            font-family: 'Consolas', 'Monaco', monospace;
            font-size: 0.85rem;
            resize: vertical;
            outline: none;
            transition: var(--transition);
            line-height: 1.6;
        }
        textarea:focus {
            border-color: var(--primary);
            box-shadow: 0 0 20px rgba(79, 110, 246, 0.2);
        }
        .badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 0.75rem;
            font-weight: 600;
            letter-spacing: 1px;
            background: var(--primary);
            color: #fff;
        }
        .card-mini {
            background: rgba(255, 255, 255, 0.03);
            border-radius: 10px;
            padding: 12px 16px;
            margin-bottom: 8px;
            border: 1px solid var(--border);
        }
    </style>
</head>
<body>

    <!-- Toast容器 -->
    <div id="toastContainer"></div>

    <!-- ==================== 参赛者界面 ==================== -->
    <div class="container" id="playerContainer">
        <!-- 加入比赛 -->
        <div id="joinPanel">
            <h1>🏆 问答比赛</h1>
            <p class="subtitle">限时作答 · 极速得分</p>
            <div class="input-group">
                <input type="text" id="nicknameInput" placeholder="输入你的昵称..." maxlength="20" autocomplete="off">
                <button class="btn btn-primary" id="btnJoin" onclick="joinCompetition()">
                    🚀 加入比赛
                </button>
            </div>
            <p style="text-align:center;color:var(--text-secondary);font-size:0.75rem;margin-top:8px;">
                当前在线参赛者：<strong id="onlineCount">0</strong> 人
            </p>
            <div id="rejoinHint" class="hidden text-center mt-16">
                <p style="color:#ffc107;font-size:0.8rem;">检测到你之前的参赛记录，点击加入即可恢复</p>
            </div>
        </div>

        <!-- 等待比赛开始 -->
        <div id="waitingPanel" class="hidden">
            <h1>⏳ 等待比赛开始</h1>
            <p class="subtitle" id="waitingStatus">管理员正在准备题库...</p>
            <div class="score-display">
                <span class="info-label">👤 昵称</span>
                <strong id="displayNickname">--</strong>
                <span class="info-label">⭐ 总分</span>
                <span class="score" id="displayScore">0</span>
            </div>
            <p class="text-center" style="color:var(--text-secondary);font-size:0.85rem;">
                题目数量：<strong id="waitingQuestionCount">--</strong> 题
            </p>
            <p class="text-center mt-16" style="color:var(--text-secondary);">
                请耐心等待管理员开始比赛...
            </p>
            <div class="countdown-bar-wrap mt-20">
                <div class="countdown-bar" style="width:100%;background:var(--primary);animation:pulse 2s ease-in-out infinite;"></div>
            </div>
        </div>

        <!-- 答题中 -->
        <div id="answerPanel" class="hidden">
            <div class="score-display">
                <span class="info-label">👤 <span id="answerNickname">--</span></span>
                <span class="info-label">⭐ <span class="score" id="answerScore">0</span></span>
                <span class="info-label">📝 <span id="questionProgress">1/10</span></span>
            </div>
            <div class="countdown-bar-wrap">
                <div class="countdown-bar" id="countdownBar"></div>
            </div>
            <div class="countdown-number" id="countdownNumber">16</div>
            <h3 id="questionText" style="line-height:1.5;margin-bottom:6px;">问题加载中...</h3>
            <div class="options-grid" id="optionsContainer"></div>
            <p id="answerFeedback" class="text-center hidden mt-16" style="font-weight:600;letter-spacing:1px;"></p>
        </div>

        <!-- 比赛结束 -->
        <div id="resultPanel" class="hidden">
            <h1>🎉 比赛结束</h1>
            <p class="subtitle">最终排名</p>
            <div class="score-display">
                <span class="info-label">👤 <span id="resultNickname">--</span></span>
                <span class="info-label">🏅 排名</span>
                <span class="score" id="resultRank">--</span>
                <span class="info-label">⭐ 总分</span>
                <span class="score" id="resultScore">0</span>
            </div>
            <div style="max-height:400px;overflow-y:auto;">
                <table class="ranking-table" id="rankingTable">
                    <thead><tr><th>排名</th><th>昵称</th><th>总分</th><th>正确率</th></tr></thead>
                    <tbody id="rankingBody"></tbody>
                </table>
            </div>
            <button class="btn btn-accent mt-20" onclick="location.reload()">🔄 参加新一轮比赛</button>
        </div>

        <!-- 连接状态 -->
        <div id="connectionStatus" style="text-align:center;margin-top:12px;font-size:0.7rem;color:var(--text-secondary);">
            🟢 已连接
        </div>
    </div>

    <!-- ==================== 管理员界面 ==================== -->
    <div class="container hidden" id="adminContainer" style="max-width:700px;">
        <h1>⚙️ 管理面板</h1>
        <p class="subtitle">题库管理 · 比赛控制</p>
        <div class="admin-tabs">
            <button class="admin-tab active" onclick="switchAdminTab('questions')">📋 题库</button>
            <button class="admin-tab" onclick="switchAdminTab('players')">👥 参赛者</button>
            <button class="admin-tab" onclick="switchAdminTab('control')">🎮 控制</button>
            <button class="admin-tab" onclick="switchAdminTab('results')">🏆 结果</button>
        </div>

        <!-- 题库面板 -->
        <div id="adminTabQuestions">
            <p style="color:var(--text-secondary);font-size:0.8rem;margin-bottom:8px;">
                当前题库：<strong id="adminQuestionCount">0</strong> 题
            </p>
            <textarea id="questionJsonInput" placeholder='粘贴JSON格式题库...&#10;&#10;示例：&#10;[&#10;  {&#10;    "question": "中国的首都是？",&#10;    "options": ["北京","上海","广州","深圳"],&#10;    "answer": 0&#10;  },&#10;  {&#10;    "question": "2+2等于多少？",&#10;    "options": ["3","4","5","6"],&#10;    "answer": 1&#10;  }&#10;]'></textarea>
            <div class="flex-wrap gap-8 mt-16">
                <button class="btn btn-primary btn-sm" onclick="importQuestions()">📥 导入题库</button>
                <button class="btn btn-outline btn-sm" onclick="loadSampleQuestions()">📝 加载示例题库</button>
                <button class="btn btn-outline btn-sm" onclick="clearQuestions()">🗑️ 清空题库</button>
            </div>
            <div id="importStatus" class="mt-16 text-center" style="font-size:0.85rem;"></div>
            <p style="color:var(--text-secondary);font-size:0.7rem;margin-top:12px;line-height:1.5;">
                💡 JSON格式说明：<br>
                · <code>question</code> - 题目文字<br>
                · <code>options</code> - 选项数组（通常4个）<br>
                · <code>answer</code> - 正确答案索引（0-based，即0表示第一个选项）
            </p>
        </div>

        <!-- 参赛者面板 -->
        <div id="adminTabPlayers" class="hidden">
            <p style="color:var(--text-secondary);font-size:0.8rem;">
                在线参赛者：<strong id="adminPlayerCount">0</strong> 人
            </p>
            <div id="adminPlayerList" style="max-height:350px;overflow-y:auto;"></div>
            <button class="btn btn-outline btn-sm mt-16" onclick="kickAllPlayers()">🚫 清退所有参赛者</button>
        </div>

        <!-- 控制面板 -->
        <div id="adminTabControl" class="hidden">
            <div class="card-mini">
                <p><strong>题库状态：</strong><span id="controlQuestionCount">0</span> 题就绪</p>
                <p><strong>参赛者：</strong><span id="controlPlayerCount">0</span> 人在线</p>
                <p><strong>比赛状态：</strong><span id="controlGameStatus" class="status-badge status-waiting">等待中</span></p>
            </div>
            <button class="btn btn-accent mt-16" id="btnStartGame" onclick="startGame()" disabled>
                🚀 开始比赛
            </button>
            <button class="btn btn-outline btn-sm mt-8" id="btnEndGame" onclick="endGame()" disabled>
                ⏹️ 提前结束比赛
            </button>
            <button class="btn btn-outline btn-sm mt-8" onclick="resetGame()">
                🔄 重置比赛
            </button>
            <div id="gameProgress" class="hidden mt-16">
                <p class="text-center" style="color:var(--text-secondary);">
                    当前进度：<strong id="progressText">0/0</strong>
                </p>
                <div class="countdown-bar-wrap">
                    <div class="countdown-bar" id="progressBar" style="width:0%;background:var(--primary);"></div>
                </div>
            </div>
        </div>

        <!-- 结果面板 -->
        <div id="adminTabResults" class="hidden">
            <div style="max-height:400px;overflow-y:auto;">
                <table class="ranking-table" id="adminRankingTable">
                    <thead><tr><th>排名</th><th>昵称</th><th>总分</th><th>正确率</th></tr></thead>
                    <tbody id="adminRankingBody"></tbody>
                </table>
            </div>
            <p id="adminNoResults" class="text-center" style="color:var(--text-secondary);">暂无比赛结果</p>
        </div>

        <div id="adminConnectionStatus" style="text-align:center;margin-top:12px;font-size:0.7rem;color:var(--text-secondary);">
            🟢 管理面板已连接
        </div>
    </div>

    <!-- Socket.IO CDN -->
    <script src="https://cdn.socket.io/4.7.5/socket.io.min.js">
    </script>

    <script>
        // ==================== 全局状态 ====================
        const IS_ADMIN_PAGE = window.location.pathname.includes('admin') || window.location.search.includes(
        'admin=true');
        let socket = null;
        let myPlayerId = localStorage.getItem('quiz_player_id') || '';
        let myNickname = localStorage.getItem('quiz_player_nickname') || '';
        let gameState = 'idle'; // idle | waiting | playing | ended
        let currentQuestionIndex = -1;
        let totalQuestions = 0;
        let myScore = 0;
        let myCorrectCount = 0;
        let myAnsweredCount = 0;
        let questionStartTime = 0;
        let hasAnswered = false;
        let countdownInterval = null;
        let countdownValue = 16;
        let allPlayers = [];
        let finalResults = [];

        // ==================== 初始化 ====================
        function init() {
            if (IS_ADMIN_PAGE) {
                document.getElementById('playerContainer').classList.add('hidden');
                document.getElementById('adminContainer').classList.remove('hidden');
                initAdmin();
            } else {
                document.getElementById('playerContainer').classList.remove('hidden');
                document.getElementById('adminContainer').classList.add('hidden');
                initPlayer();
            }
        }

        function initPlayer() {
            // 检查是否有之前的参赛记录
            if (myPlayerId && myNickname) {
                document.getElementById('nicknameInput').value = myNickname;
                document.getElementById('rejoinHint').classList.remove('hidden');
            }
            connectSocket('player');
            setupPlayerSocketListeners();
        }

        function initAdmin() {
            connectSocket('admin');
            setupAdminSocketListeners();
            switchAdminTab('questions');
        }

        function connectSocket(role) {
            const serverUrl = window.location.origin;
            socket = io(serverUrl, {
                transports: ['websocket', 'polling'],
                reconnection: true,
                reconnectionAttempts: 20,
                reconnectionDelay: 500,
                reconnectionDelayMax: 3000,
                query: { role: role, playerId: myPlayerId, nickname: myNickname }
            });

            socket.on('connect', () => {
                console.log('Socket connected:', socket.id);
                updateConnectionStatus(true);
            });

            socket.on('disconnect', () => {
                console.log('Socket disconnected');
                updateConnectionStatus(false);
                gameState = 'idle';
            });

            socket.on('connect_error', (err) => {
                console.error('Connection error:', err);
                updateConnectionStatus(false);
                showToast('连接服务器失败，请刷新重试', 'warning');
            });
        }

        function updateConnectionStatus(connected) {
            const statusEl = document.getElementById('connectionStatus');
            const adminStatusEl = document.getElementById('adminConnectionStatus');
            const text = connected ? '🟢 已连接' : '🔴 连接断开...';
            if (statusEl) statusEl.textContent = text;
            if (adminStatusEl) adminStatusEl.textContent = text;
        }

        // ==================== 参赛者Socket监听 ====================
        function setupPlayerSocketListeners() {
            socket.on('welcome', (data) => {
                myPlayerId = data.playerId;
                localStorage.setItem('quiz_player_id', myPlayerId);
                document.getElementById('rejoinHint').classList.add('hidden');
                if (data.gameState === 'waiting') {
                    enterWaitingState(data);
                } else if (data.gameState === 'playing') {
                    // 比赛中重连
                    enterPlayingStateReconnect(data);
                } else if (data.gameState === 'ended') {
                    enterResultState(data);
                }
            });

            socket.on('onlineCount', (count) => {
                document.getElementById('onlineCount').textContent = count;
            });

            socket.on('gameWaiting', (data) => {
                gameState = 'waiting';
                totalQuestions = data.totalQuestions;
                myScore = 0;
                myCorrectCount = 0;
                myAnsweredCount = 0;
                enterWaitingState(data);
            });

            socket.on('gameStarted', (data) => {
                gameState = 'playing';
                totalQuestions = data.totalQuestions;
                myScore = 0;
                myCorrectCount = 0;
                myAnsweredCount = 0;
                showPanel('answerPanel');
                document.getElementById('answerNickname').textContent = myNickname;
                document.getElementById('answerScore').textContent = '0';
                updateQuestionProgress(0, totalQuestions);
            });

            socket.on('newQuestion', (data) => {
                if (gameState !== 'playing') {
                    gameState = 'playing';
                    showPanel('answerPanel');
                }
                currentQuestionIndex = data.questionIndex;
                totalQuestions = data.totalQuestions;
                questionStartTime = Date.now();
                hasAnswered = false;
                countdownValue = 16;
                updateQuestionProgress(data.questionIndex + 1, totalQuestions);
                displayQuestion(data);
                startCountdown();
            });

            socket.on('answerResult', (data) => {
                if (data.playerId === myPlayerId && hasAnswered) {
                    const pts = data.points || 0;
                    const correct = data.correct || false;
                    if (correct) {
                        myCorrectCount++;
                        myScore += pts;
                    }
                    myAnsweredCount++;
                    document.getElementById('answerScore').textContent = myScore;
                    showFeedback(correct, pts);
                }
            });

            socket.on('questionEnded', (data) => {
                stopCountdown();
                hasAnswered = true;
                // 高亮正确答案
                highlightCorrectAnswer(data.correctAnswer);
                disableAllOptions();
            });

            socket.on('gameEnded', (data) => {
                gameState = 'ended';
                stopCountdown();
                finalResults = data.results || [];
                enterResultState(data);
            });

            socket.on('gameReset', () => {
                gameState = 'idle';
                stopCountdown();
                myScore = 0;
                myCorrectCount = 0;
                myAnsweredCount = 0;
                showPanel('joinPanel');
                document.getElementById('rejoinHint').classList.add('hidden');
            });

            socket.on('kicked', () => {
                gameState = 'idle';
                stopCountdown();
                myScore = 0;
                showPanel('joinPanel');
                showToast('你已被管理员移出比赛', 'warning');
            });

            socket.on('playerUpdate', (data) => {
                allPlayers = data.players || [];
                updatePlayerListUI();
            });
        }

        function enterWaitingState(data) {
            gameState = 'waiting';
            showPanel('waitingPanel');
            document.getElementById('displayNickname').textContent = myNickname;
            document.getElementById('displayScore').textContent = '0';
            document.getElementById('waitingQuestionCount').textContent = data.totalQuestions || totalQuestions || '--';
            document.getElementById('waitingStatus').textContent = '管理员正在准备，请耐心等待...';
        }

        function enterPlayingStateReconnect(data) {
            gameState = 'playing';
            showPanel('answerPanel');
            document.getElementById('answerNickname').textContent = myNickname;
            document.getElementById('answerScore').textContent = myScore;
            totalQuestions = data.totalQuestions || totalQuestions;
            updateQuestionProgress(data.currentQuestionIndex + 1 || 1, totalQuestions);
            if (data.currentQuestion) {
                displayQuestion(data.currentQuestion);
                questionStartTime = Date.now() - (data.elapsed || 0);
                countdownValue = Math.max(0, Math.ceil((16000 - (data.elapsed || 0)) / 1000));
                startCountdown();
                if (data.alreadyAnswered) {
                    hasAnswered = true;
                    disableAllOptions();
                }
            }
        }

        function enterResultState(data) {
            gameState = 'ended';
            stopCountdown();
            showPanel('resultPanel');
            finalResults = data.results || [];
            document.getElementById('resultNickname').textContent = myNickname;
            document.getElementById('resultScore').textContent = myScore;
            const myRank = findMyRank();
            document.getElementById('resultRank').textContent = myRank > 0 ? '#' + myRank : '--';
            renderRanking(finalResults);
        }

        function findMyRank() {
            for (let i = 0; i < finalResults.length; i++) {
                if (finalResults[i].playerId === myPlayerId) return i + 1;
            }
            return -1;
        }

        function renderRanking(results) {
            const tbody = document.getElementById('rankingBody');
            if (!tbody) return;
            tbody.innerHTML = results.map((p, i) => {
                const rankClass = i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : '';
                const isMe = p.playerId === myPlayerId;
                const accuracy = p.totalAnswered > 0 ? Math.round((p.correctCount / p.totalAnswered) *
                    100) : 0;
                return `
                        <tr class="${isMe ? 'highlight-row' : ''} ${rankClass}">
                            <td class="${rankClass}">${i + 1}</td>
                            <td>${escapeHtml(p.nickname)} ${isMe ? '<span class="me-tag">我</span>' : ''}</td>
                            <td><strong>${p.score}</strong></td>
                            <td>${accuracy}% (${p.correctCount}/${p.totalAnswered})</td>
                        </tr>`;
            }).join('');
        }

        function updatePlayerListUI() {
            // 可在等待面板显示在线人数
            document.getElementById('onlineCount').textContent = allPlayers.length;
        }

        // ==================== 管理员Socket监听 ====================
        function setupAdminSocketListeners() {
            socket.on('welcome', (data) => {
                updateAdminUI(data);
            });

            socket.on('onlineCount', (count) => {
                document.getElementById('adminPlayerCount').textContent = count;
                document.getElementById('controlPlayerCount').textContent = count;
            });

            socket.on('playerUpdate', (data) => {
                allPlayers = data.players || [];
                document.getElementById('adminPlayerCount').textContent = allPlayers.length;
                document.getElementById('controlPlayerCount').textContent = allPlayers.length;
                renderAdminPlayerList();
            });

            socket.on('gameStateUpdate', (data) => {
                updateAdminUI(data);
            });

            socket.on('adminGameProgress', (data) => {
                document.getElementById('progressText').textContent = `${data.current}/${data.total}`;
                const bar = document.getElementById('progressBar');
                if (bar) bar.style.width = (data.total > 0 ? (data.current / data.total) * 100 : 0) + '%';
            });

            socket.on('gameEnded', (data) => {
                finalResults = data.results || [];
                document.getElementById('controlGameStatus').textContent = '已结束';
                document.getElementById('controlGameStatus').className = 'status-badge status-ended';
                document.getElementById('btnStartGame').disabled = true;
                document.getElementById('btnEndGame').disabled = true;
                document.getElementById('gameProgress').classList.add('hidden');
                renderAdminRanking(finalResults);
                switchAdminTab('results');
                showToast('比赛已结束！', 'info');
            });

            socket.on('gameReset', () => {
                finalResults = [];
                document.getElementById('controlGameStatus').textContent = '等待中';
                document.getElementById('controlGameStatus').className = 'status-badge status-waiting';
                document.getElementById('btnStartGame').disabled = false;
                document.getElementById('btnEndGame').disabled = true;
                document.getElementById('gameProgress').classList.add('hidden');
                document.getElementById('adminNoResults').classList.remove('hidden');
                document.getElementById('adminRankingBody').innerHTML = '';
                updateAdminUI({ gameState: 'idle', totalQuestions: 0, playerCount: allPlayers.length });
            });
        }

        function updateAdminUI(data) {
            const qCount = data.totalQuestions || 0;
            document.getElementById('adminQuestionCount').textContent = qCount;
            document.getElementById('controlQuestionCount').textContent = qCount;
            document.getElementById('controlPlayerCount').textContent = data.playerCount || allPlayers.length || 0;
            document.getElementById('adminPlayerCount').textContent = data.playerCount || allPlayers.length || 0;

            if (data.gameState === 'idle') {
                document.getElementById('controlGameStatus').textContent = '等待中';
                document.getElementById('controlGameStatus').className = 'status-badge status-waiting';
                document.getElementById('btnStartGame').disabled = (qCount < 2);
                document.getElementById('btnEndGame').disabled = true;
                document.getElementById('gameProgress').classList.add('hidden');
            } else if (data.gameState === 'waiting') {
                document.getElementById('controlGameStatus').textContent = '参赛者等待中';
                document.getElementById('controlGameStatus').className = 'status-badge status-waiting';
                document.getElementById('btnStartGame').disabled = (qCount < 2);
                document.getElementById('btnEndGame').disabled = true;
            } else if (data.gameState === 'playing') {
                document.getElementById('controlGameStatus').textContent = '比赛中...';
                document.getElementById('controlGameStatus').className = 'status-badge status-live';
                document.getElementById('btnStartGame').disabled = true;
                document.getElementById('btnEndGame').disabled = false;
                document.getElementById('gameProgress').classList.remove('hidden');
            } else if (data.gameState === 'ended') {
                document.getElementById('controlGameStatus').textContent = '已结束';
                document.getElementById('controlGameStatus').className = 'status-badge status-ended';
                document.getElementById('btnStartGame').disabled = true;
                document.getElementById('btnEndGame').disabled = true;
            }
        }

        function renderAdminPlayerList() {
            const container = document.getElementById('adminPlayerList');
            if (!container) return;
            if (allPlayers.length === 0) {
                container.innerHTML = '<p style="color:var(--text-secondary);text-align:center;">暂无参赛者</p>';
                return;
            }
            container.innerHTML = allPlayers.map(p => `
                    <div class="card-mini" style="display:flex;justify-content:space-between;align-items:center;">
                        <span>👤 ${escapeHtml(p.nickname)}</span>
                        <span style="font-size:0.75rem;color:var(--text-secondary);">分数: ${p.score || 0}</span>
                    </div>
                `).join('');
        }

        function renderAdminRanking(results) {
            const tbody = document.getElementById('adminRankingBody');
            const noResults = document.getElementById('adminNoResults');
            if (!tbody) return;
            if (!results || results.length === 0) {
                tbody.innerHTML = '';
                if (noResults) noResults.classList.remove('hidden');
                return;
            }
            if (noResults) noResults.classList.add('hidden');
            tbody.innerHTML = results.map((p, i) => {
                const rankClass = i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : '';
                const accuracy = p.totalAnswered > 0 ? Math.round((p.correctCount / p.totalAnswered) * 100) :
                    0;
                return `
                        <tr class="${rankClass}">
                            <td class="${rankClass}">${i + 1}</td>
                            <td>${escapeHtml(p.nickname)}</td>
                            <td><strong>${p.score}</strong></td>
                            <td>${accuracy}% (${p.correctCount}/${p.totalAnswered})</td>
                        </tr>`;
            }).join('');
        }

        // ==================== 参赛者操作 ====================
        function joinCompetition() {
            const nickname = document.getElementById('nicknameInput').value.trim();
            if (!nickname) {
                showToast('请输入昵称', 'warning');
                document.getElementById('nicknameInput').focus();
                return;
            }
            if (nickname.length < 1 || nickname.length > 20) {
                showToast('昵称长度需在1-20个字符之间', 'warning');
                return;
            }
            myNickname = nickname;
            localStorage.setItem('quiz_player_nickname', myNickname);
            document.getElementById('btnJoin').disabled = true;
            document.getElementById('btnJoin').textContent = '加入中...';

            socket.emit('join', { nickname: myNickname, playerId: myPlayerId }, (response) => {
                document.getElementById('btnJoin').disabled = false;
                document.getElementById('btnJoin').textContent = '🚀 加入比赛';
                if (response.success) {
                    myPlayerId = response.playerId;
                    localStorage.setItem('quiz_player_id', myPlayerId);
                    document.getElementById('rejoinHint').classList.add('hidden');
                    showToast('✅ 成功加入比赛！', 'success');
                    if (response.gameState === 'waiting') {
                        enterWaitingState({ totalQuestions: response.totalQuestions });
                    } else if (response.gameState === 'playing') {
                        showToast('比赛正在进行中，你已加入', 'info');
                    }
                } else {
                    showToast(response.message || '加入失败', 'warning');
                }
            });
        }

        function displayQuestion(data) {
            document.getElementById('questionText').textContent = data.question;
            const container = document.getElementById('optionsContainer');
            const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
            container.innerHTML = data.options.map((opt, i) => `
                    <button class="option-btn" data-index="${i}" onclick="selectAnswer(${i})">
                        <span class="option-letter">${letters[i] || i + 1}</span>
                        <span>${escapeHtml(opt)}</span>
                    </button>
                `).join('');
            document.getElementById('answerFeedback').classList.add('hidden');
            document.getElementById('answerFeedback').textContent = '';
            hasAnswered = false;
        }

        function selectAnswer(index) {
            if (hasAnswered) return;
            if (gameState !== 'playing') return;
            hasAnswered = true;
            const elapsed = Date.now() - questionStartTime;

            // 视觉反馈
            const allOptions = document.querySelectorAll('#optionsContainer .option-btn');
            allOptions.forEach(btn => btn.disabled = true);
            const selectedBtn = document.querySelector(`#optionsContainer .option-btn[data-index="${index}"]`);
            if (selectedBtn) selectedBtn.classList.add('selected');

            // 发送答案
            socket.emit('submitAnswer', {
                questionIndex: currentQuestionIndex,
                answer: index,
                elapsed: elapsed,
                playerId: myPlayerId
            });
            stopCountdown();
        }

        function highlightCorrectAnswer(correctIndex) {
            const allOptions = document.querySelectorAll('#optionsContainer .option-btn');
            allOptions.forEach((btn, i) => {
                btn.disabled = true;
                if (i === correctIndex) {
                    btn.classList.add('correct');
                }
            });
            // 如果用户选错了，标记错误选项
            const selectedBtn = document.querySelector('#optionsContainer .option-btn.selected');
            if (selectedBtn && parseInt(selectedBtn.dataset.index) !== correctIndex) {
                selectedBtn.classList.add('wrong');
            }
        }

        function disableAllOptions() {
            const allOptions = document.querySelectorAll('#optionsContainer .option-btn');
            allOptions.forEach(btn => btn.disabled = true);
        }

        function showFeedback(correct, points) {
            const feedbackEl = document.getElementById('answerFeedback');
            feedbackEl.classList.remove('hidden');
            if (correct) {
                feedbackEl.textContent = `✅ 回答正确！+${points}分`;
                feedbackEl.style.color = 'var(--success)';
            } else {
                feedbackEl.textContent = '❌ 回答错误 +0分';
                feedbackEl.style.color = 'var(--danger)';
            }
        }

        function startCountdown() {
            stopCountdown();
            countdownValue = 16;
            updateCountdownUI();
            countdownInterval = setInterval(() => {
                const elapsed = Date.now() - questionStartTime;
                const remaining = Math.max(0, 16000 - elapsed);
                countdownValue = Math.ceil(remaining / 1000);
                updateCountdownUI();
                if (remaining <= 0) {
                    stopCountdown();
                    if (!hasAnswered) {
                        hasAnswered = true;
                        disableAllOptions();
                        showFeedback(false, 0);
                    }
                }
            }, 100);
        }

        function stopCountdown() {
            if (countdownInterval) {
                clearInterval(countdownInterval);
                countdownInterval = null;
            }
        }

        function updateCountdownUI() {
            const bar = document.getElementById('countdownBar');
            const num = document.getElementById('countdownNumber');
            const elapsed = Date.now() - questionStartTime;
            const remaining = Math.max(0, 16000 - elapsed);
            const pct = (remaining / 16000) * 100;

            if (bar) {
                bar.style.width = pct + '%';
                if (remaining <= 4000) {
                    bar.classList.add('urgent');
                } else {
                    bar.classList.remove('urgent');
                }
            }
            if (num) {
                num.textContent = countdownValue;
                if (countdownValue <= 4) {
                    num.classList.add('urgent');
                } else {
                    num.classList.remove('urgent');
                }
            }
        }

        function updateQuestionProgress(current, total) {
            document.getElementById('questionProgress').textContent = `${current}/${total}`;
        }

        function showPanel(panelId) {
            ['joinPanel', 'waitingPanel', 'answerPanel', 'resultPanel'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.toggle('hidden', id !== panelId);
            });
        }

        // ==================== 管理员操作 ====================
        function switchAdminTab(tab) {
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('[id^="adminTab"]').forEach(el => el.classList.add('hidden'));
            const tabBtn = document.querySelector(`.admin-tab[onclick*="${tab}"]`);
            if (tabBtn) tabBtn.classList.add('active');
            const tabPanel = document.getElementById('adminTab' + tab.charAt(0).toUpperCase() + tab.slice(1));
            if (tabPanel) tabPanel.classList.remove('hidden');

            if (tab === 'players') {
                socket.emit('requestPlayerList');
            }
            if (tab === 'results' && finalResults.length > 0) {
                renderAdminRanking(finalResults);
                document.getElementById('adminNoResults').classList.add('hidden');
            }
            if (tab === 'control') {
                socket.emit('requestGameState');
            }
            if (tab === 'questions') {
                socket.emit('requestGameState');
            }
        }

        function importQuestions() {
            const raw = document.getElementById('questionJsonInput').value.trim();
            if (!raw) {
                showToast('请先粘贴题库JSON数据', 'warning');
                return;
            }
            let questions;
            try {
                questions = JSON.parse(raw);
            } catch (e) {
                showToast('JSON格式错误，请检查', 'warning');
                document.getElementById('importStatus').innerHTML =
                    '<span style="color:var(--danger);">❌ JSON解析失败：' + e.message + '</span>';
                return;
            }
            if (!Array.isArray(questions) || questions.length < 2) {
                showToast('题库至少需要2道题目', 'warning');
                document.getElementById('importStatus').innerHTML =
                '<span style="color:var(--danger);">❌ 题库至少需要2道题目</span>';
                return;
            }
            // 验证每道题
            for (let i = 0; i < questions.length; i++) {
                const q = questions[i];
                if (!q.question || !Array.isArray(q.options) || q.options.length < 2 || typeof q.answer !== 'number' || q
                    .answer < 0 || q.answer >= q.options.length) {
                    showToast(`第${i+1}题格式有误，请检查`, 'warning');
                    document.getElementById('importStatus').innerHTML =
                        `<span style="color:var(--danger);">❌ 第${i+1}题格式有误（需要question、options数组、有效的answer索引）</span>`;
                    return;
                }
            }

            socket.emit('adminImportQuestions', { questions }, (response) => {
                if (response.success) {
                    document.getElementById('importStatus').innerHTML =
                        `<span style="color:var(--success);">✅ 成功导入 ${response.count} 道题目！</span>`;
                    document.getElementById('adminQuestionCount').textContent = response.count;
                    document.getElementById('controlQuestionCount').textContent = response.count;
                    document.getElementById('btnStartGame').disabled = (response.count < 2);
                    showToast(`成功导入 ${response.count} 道题目`, 'success');
                } else {
                    document.getElementById('importStatus').innerHTML =
                        '<span style="color:var(--danger);">❌ 导入失败</span>';
                    showToast('导入失败', 'warning');
                }
            });
        }

        function loadSampleQuestions() {
            const sample = [
                { "question": "中国的首都是哪个城市？", "options": ["上海", "北京", "广州", "深圳"], "answer": 1 },
                { "question": "以下哪个是地球的卫星？", "options": ["太阳", "火星", "月球", "金星"], "answer": 2 },
                { "question": "水的化学式是什么？", "options": ["CO2", "H2O", "NaCl", "O2"], "answer": 1 },
                { "question": "一年有多少天？（平年）", "options": ["360", "365", "366", "364"], "answer": 1 },
                { "question": "世界上最长的河流是？", "options": ["长江", "亚马逊河", "尼罗河", "密西西比河"], "answer": 2 },
                { "question": "光速大约是多少？", "options": ["30万km/s", "3万km/s", "300万km/s", "3000km/s"], "answer": 0 },
                { "question": "人体最大的器官是？", "options": ["心脏", "肝脏", "皮肤", "大脑"], "answer": 2 },
                { "question": "π（圆周率）的前两位小数是？", "options": ["3.12", "3.14", "3.16", "3.18"], "answer": 1 },
                { "question": "以下哪个是哺乳动物？", "options": ["鳄鱼", "鸵鸟", "鲸鱼", "乌龟"], "answer": 2 },
                { "question": "HTML的全称是？", "options": [
                        "HyperText Markup Language", "HighText Markup Language",
                        "HyperText Makeup Language", "HighTech Markup Language"
                    ], "answer": 0 }
            ];
            document.getElementById('questionJsonInput').value = JSON.stringify(sample, null, 2);
            document.getElementById('importStatus').innerHTML =
                '<span style="color:var(--primary);">📝 示例题库已加载，点击"导入题库"即可使用</span>';
            showToast('示例题库已加载', 'info');
        }

        function clearQuestions() {
            if (confirm('确定要清空题库吗？')) {
                socket.emit('adminClearQuestions', {}, (response) => {
                    if (response.success) {
                        document.getElementById('questionJsonInput').value = '';
                        document.getElementById('importStatus').innerHTML = '';
                        document.getElementById('adminQuestionCount').textContent = '0';
                        document.getElementById('controlQuestionCount').textContent = '0';
                        document.getElementById('btnStartGame').disabled = true;
                        showToast('题库已清空', 'info');
                    }
                });
            }
        }

        function startGame() {
            socket.emit('adminStartGame', {}, (response) => {
                if (response.success) {
                    showToast('比赛开始！', 'success');
                    document.getElementById('btnStartGame').disabled = true;
                    document.getElementById('btnEndGame').disabled = false;
                    document.getElementById('gameProgress').classList.remove('hidden');
                    document.getElementById('controlGameStatus').textContent = '比赛中...';
                    document.getElementById('controlGameStatus').className = 'status-badge status-live';
                } else {
                    showToast(response.message || '无法开始比赛', 'warning');
                }
            });
        }

        function endGame() {
            if (confirm('确定要提前结束比赛吗？')) {
                socket.emit('adminEndGame', {}, (response) => {
                    if (response.success) showToast('比赛已结束', 'info');
                });
            }
        }

        function resetGame() {
            if (confirm('确定要重置比赛吗？所有参赛者将被移出。')) {
                socket.emit('adminResetGame', {}, (response) => {
                    if (response.success) {
                        showToast('比赛已重置', 'info');
                        finalResults = [];
                        document.getElementById('adminRankingBody').innerHTML = '';
                        document.getElementById('adminNoResults').classList.remove('hidden');
                    }
                });
            }
        }

        function kickAllPlayers() {
            if (confirm('确定要清退所有参赛者吗？')) {
                socket.emit('adminKickAll', {}, (response) => {
                    if (response.success) showToast('已清退所有参赛者', 'info');
                });
            }
        }

        // ==================== 工具函数 ====================
        function showToast(message, type = 'info') {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = `toast toast-${type}`;
            toast.textContent = message;
            container.appendChild(toast);
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transition = 'opacity 0.4s';
                setTimeout(() => toast.remove(), 400);
            }, 2000);
        }

        function escapeHtml(str) {
            const div = document.createElement('div');
            div.textContent = str;
            return div.innerHTML;
        }

        // ==================== 键盘快捷键 ====================
        document.addEventListener('keydown', (e) => {
            if (gameState === 'playing' && !hasAnswered) {
                const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
                const index = keyMap[e.key.toLowerCase()];
                if (index !== undefined) {
                    e.preventDefault();
                    selectAnswer(index);
                }
            }
            if (e.key === 'Enter' && document.getElementById('joinPanel') && !document.getElementById('joinPanel')
                .classList.contains('hidden')) {
                e.preventDefault();
                joinCompetition();
            }
        });

        // ==================== 启动 ====================
        init();

        // 定时请求在线人数
        setInterval(() => {
            if (socket && socket.connected) {
                socket.emit('requestOnlineCount');
            }
        }, 5000);

        console.log('🏆 问答比赛系统已就绪');
        console.log('  参赛者页面：' + window.location.origin + '/');
        console.log('  管理页面：' + window.location.origin + '/?admin=true');
        console.log('  或访问：' + window.location.origin + '/admin');
    </script>
</body>
</html>