const games = [
    {
        id: 1,
        name: 'Snake Game',
        emoji: '🐍',
        category: 'classic',
        description: 'Classic snake game - grow and don\'t hit yourself!',
        game: 'snake'
    },
    {
        id: 2,
        name: 'Tic Tac Toe',
        emoji: '⭕',
        category: 'puzzle',
        description: 'Play against the computer',
        game: 'tictactoe'
    },
    {
        id: 3,
        name: 'Pong',
        emoji: '🎾',
        category: 'action',
        description: 'Classic Pong - don\'t miss the ball!',
        game: 'pong'
    },
    {
        id: 4,
        name: 'Memory Game',
        emoji: '🧠',
        category: 'puzzle',
        description: 'Match pairs of cards',
        game: 'memory'
    },
    {
        id: 5,
        name: 'Flappy Bird',
        emoji: '🐦',
        category: 'action',
        description: 'Tap to fly through the pipes',
        game: 'flappy'
    },
    {
        id: 6,
        name: '2048',
        emoji: '🎯',
        category: 'puzzle',
        description: 'Combine tiles to reach 2048',
        game: '2048'
    }
];

let currentFilter = 'all';

function initializeGames() {
    displayGames(games);
}

function displayGames(gamesToShow) {
    const gamesGrid = document.getElementById('gamesGrid');
    gamesGrid.innerHTML = '';

    gamesToShow.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        gameCard.onclick = () => playGame(game.game);
        
        gameCard.innerHTML = `
            <div class="game-image">${game.emoji}</div>
            <div class="game-info">
                <h3>${game.name}</h3>
                <p>${game.description}</p>
                <span class="game-tag">${game.category}</span>
            </div>
        `;
        
        gamesGrid.appendChild(gameCard);
    });
}

function filterGames(category) {
    currentFilter = category;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter and display
    if (category === 'all') {
        displayGames(games);
    } else {
        const filtered = games.filter(game => game.category === category);
        displayGames(filtered);
    }
}

function playGame(gameType) {
    const modal = document.getElementById('gameModal');
    const gameContainer = document.getElementById('gameContainer');
    
    let gameHTML = '';
    
    switch(gameType) {
        case 'snake':
            gameHTML = getSnakeGame();
            break;
        case 'tictactoe':
            gameHTML = getTicTacToe();
            break;
        case 'pong':
            gameHTML = getPongGame();
            break;
        case 'memory':
            gameHTML = getMemoryGame();
            break;
        case 'flappy':
            gameHTML = getFlappyBird();
            break;
        case '2048':
            gameHTML = get2048Game();
            break;
    }
    
    gameContainer.innerHTML = gameHTML;
    modal.style.display = 'block';
    
    // Initialize game scripts
    if (gameType === 'snake') initSnakeGame();
    if (gameType === 'tictactoe') initTicTacToe();
    if (gameType === 'pong') initPongGame();
    if (gameType === 'memory') initMemoryGame();
    if (gameType === 'flappy') initFlappyBird();
    if (gameType === '2048') init2048Game();
}

function closeGame() {
    document.getElementById('gameModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('gameModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// SNAKE GAME
function getSnakeGame() {
    return `<style>
        #snakeCanvas { border: 2px solid #667eea; display: block; margin: 0 auto; background: #000; }
        #snakeScore { color: #667eea; text-align: center; font-size: 1.5em; margin-top: 10px; }
    </style>
    <canvas id="snakeCanvas" width="400" height="400"></canvas>
    <div id="snakeScore">Score: 0 | Use Arrow Keys to move</div>`;
}

function initSnakeGame() {
    const canvas = document.getElementById('snakeCanvas');
    const ctx = canvas.getContext('2d');
    const box = 20;
    let snake = [{x: 10, y: 10}];
    let food = {x: 15, y: 15};
    let score = 0;
    let direction = {x: 1, y: 0};
    let nextDirection = {x: 1, y: 0};

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' && direction.y === 0) nextDirection = {x: 0, y: -1};
        if (e.key === 'ArrowDown' && direction.y === 0) nextDirection = {x: 0, y: 1};
        if (e.key === 'ArrowLeft' && direction.x === 0) nextDirection = {x: -1, y: 0};
        if (e.key === 'ArrowRight' && direction.x === 0) nextDirection = {x: 1, y: 0};
    });

    function gameLoop() {
        direction = nextDirection;
        let head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};

        if (head.x === food.x && head.y === food.y) {
            snake.unshift(head);
            score++;
            food = {x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 20)};
        } else {
            snake.unshift(head);
            snake.pop();
        }

        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20 || snake.slice(1).some(s => s.x === head.x && s.y === head.y)) {
            alert('Game Over! Score: ' + score);
            closeGame();
            return;
        }

        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00ff00';
        snake.forEach(s => ctx.fillRect(s.x * box, s.y * box, box, box));

        ctx.fillStyle = '#ff0000';
        ctx.fillRect(food.x * box, food.y * box, box, box);

        document.getElementById('snakeScore').textContent = 'Score: ' + score + ' | Use Arrow Keys to move';

        setTimeout(gameLoop, 100);
    }
    gameLoop();
}

// TIC TAC TOE GAME
function getTicTacToe() {
    return `<style>
        #tictacBoard { display: grid; grid-template-columns: repeat(3, 100px); gap: 5px; margin: 20px auto; width: fit-content; }
        .tictacCell { width: 100px; height: 100px; background: #667eea; color: white; font-size: 2em; cursor: pointer; border: none; border-radius: 5px; }
        .tictacCell:hover { background: #764ba2; }
        #tictacStatus { text-align: center; font-size: 1.2em; color: #667eea; margin-top: 20px; }
        #resetBtn { display: block; margin: 20px auto; padding: 10px 30px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 1em; }
    </style>
    <div id="tictacBoard"></div>
    <div id="tictacStatus">Your turn (X)</div>
    <button id="resetBtn" onclick="initTicTacToe()">New Game</button>`;
}

function initTicTacToe() {
    const board = Array(9).fill('');
    let isXNext = true;
    let gameOver = false;

    const boardElement = document.getElementById('tictacBoard');
    if (!boardElement) return;
    boardElement.innerHTML = '';

    function calculateWinner(squares) {
        const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
        for (let line of lines) {
            if (squares[line[0]] && squares[line[0]] === squares[line[1]] && squares[line[0]] === squares[line[2]]) {
                return squares[line[0]];
            }
        }
        return null;
    }

    function updateBoard() {
        boardElement.innerHTML = '';
        board.forEach((cell, index) => {
            const button = document.createElement('button');
            button.className = 'tictacCell';
            button.textContent = cell;
            button.onclick = () => makeMove(index);
            boardElement.appendChild(button);
        });
    }

    function makeMove(index) {
        if (board[index] || gameOver) return;
        board[index] = isXNext ? 'X' : 'O';
        isXNext = !isXNext;
        updateBoard();
        checkGame();
    }

    function checkGame() {
        const winner = calculateWinner(board);
        if (winner) {
            document.getElementById('tictacStatus').textContent = '🎉 ' + winner + ' wins!';
            gameOver = true;
        } else if (board.every(cell => cell !== '')) {
            document.getElementById('tictacStatus').textContent = "It's a draw!";
            gameOver = true;
        } else {
            document.getElementById('tictacStatus').textContent = (isXNext ? 'Your turn (X)' : 'Computer\'s turn (O)');
            if (!isXNext) setTimeout(() => makeMove(board.findIndex(c => c === '')), 500);
        }
    }

    updateBoard();
}

// PONG GAME
function getPongGame() {
    return `<style>
        #pongCanvas { border: 2px solid #667eea; display: block; margin: 0 auto; background: #000; }
        #pongScore { color: #667eea; text-align: center; font-size: 1.5em; margin-top: 10px; }
    </style>
    <canvas id="pongCanvas" width="600" height="400"></canvas>
    <div id="pongScore">Use Mouse or Arrow Keys to move</div>`;
}

function initPongGame() {
    const canvas = document.getElementById('pongCanvas');
    const ctx = canvas.getContext('2d');
    let paddle = {x: canvas.width / 2 - 40, y: canvas.height - 20, width: 80, height: 10};
    let ball = {x: canvas.width / 2, y: canvas.height / 2, radius: 5, dx: 3, dy: -3};
    let score = 0;

    document.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        paddle.x = e.clientX - rect.left - paddle.width / 2;
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') paddle.x = Math.max(0, paddle.x - 20);
        if (e.key === 'ArrowRight') paddle.x = Math.min(canvas.width - paddle.width, paddle.x + 20);
    });

    function gameLoop() {
        ball.x += ball.dx;
        ball.y += ball.dy;

        if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvas.width) ball.dx *= -1;
        if (ball.y - ball.radius < 0) ball.dy *= -1;

        if (ball.y + ball.radius > canvas.height) {
            if (ball.x > paddle.x && ball.x < paddle.x + paddle.width) {
                ball.dy *= -1;
                score++;
            } else {
                alert('Game Over! Score: ' + score);
                closeGame();
                return;
            }
        }

        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00ff00';
        ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);

        ctx.fillStyle = '#ff0000';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();

        document.getElementById('pongScore').textContent = 'Score: ' + score + ' | Use Mouse or Arrow Keys';

        setTimeout(gameLoop, 50);
    }
    gameLoop();
}

// MEMORY GAME
function getMemoryGame() {
    return `<style>
        #memoryGrid { display: grid; grid-template-columns: repeat(4, 80px); gap: 10px; margin: 20px auto; width: fit-content; }
        .memoryCard { width: 80px; height: 80px; background: #667eea; color: white; font-size: 2em; cursor: pointer; border: none; border-radius: 5px; display: flex; align-items: center; justify-content: center; }
        .memoryCard:hover { background: #764ba2; }
        #memoryStatus { text-align: center; font-size: 1.2em; color: #667eea; margin-top: 20px; }
    </style>
    <div id="memoryGrid"></div>
    <div id="memoryStatus">Moves: 0 | Matched: 0</div>`;
}

function initMemoryGame() {
    const emojis = ['🍎', '🍌', '🍊', '🍋', '🍌', '🍎', '🍊', '🍋', '🐶', '🐱', '🐭', '🐹', '🐱', '🐶', '🐹', '🐭'];
    const shuffled = emojis.sort(() => Math.random() - 0.5);
    let flipped = [];
    let matched = 0;
    let moves = 0;

    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';

    shuffled.forEach((emoji, i) => {
        const card = document.createElement('button');
        card.className = 'memoryCard';
        card.dataset.emoji = emoji;
        card.dataset.index = i;
        card.textContent = '?';
        card.onclick = () => flipCard(card);
        grid.appendChild(card);
    });

    function flipCard(card) {
        if (flipped.length === 2 || card.textContent !== '?') return;
        card.textContent = card.dataset.emoji;
        flipped.push(card);

        if (flipped.length === 2) {
            moves++;
            if (flipped[0].dataset.emoji === flipped[1].dataset.emoji) {
                matched++;
                flipped = [];
            } else {
                setTimeout(() => {
                    flipped.forEach(c => c.textContent = '?');
                    flipped = [];
                }, 500);
            }
            document.getElementById('memoryStatus').textContent = `Moves: ${moves} | Matched: ${matched}`;
            if (matched === 8) {
                setTimeout(() => alert(`You won! Moves: ${moves}`), 300);
            }
        }
    }
}

// FLAPPY BIRD
function getFlappyBird() {
    return `<style>
        #flappyCanvas { border: 2px solid #667eea; display: block; margin: 0 auto; background: #87CEEB; }
        #flappyScore { color: #667eea; text-align: center; font-size: 1.5em; margin-top: 10px; }
    </style>
    <canvas id="flappyCanvas" width="400" height="600"></canvas>
    <div id="flappyScore">Score: 0 | Click or press SPACE to flap</div>`;
}

function initFlappyBird() {
    const canvas = document.getElementById('flappyCanvas');
    const ctx = canvas.getContext('2d');
    let bird = {x: 50, y: canvas.height / 2, width: 30, height: 30, dy: 0, gravity: 0.5};
    let pipes = [];
    let score = 0;
    let gameOver = false;

    document.addEventListener('click', () => { bird.dy = -10; });
    document.addEventListener('keydown', (e) => { if (e.code === 'Space') bird.dy = -10; });

    function gameLoop() {
        bird.dy += bird.gravity;
        bird.y += bird.dy;

        if (bird.y + bird.height > canvas.height || bird.y < 0) gameOver = true;

        if (Math.random() < 0.02) {
            let gapSize = 150;
            let pipeY = Math.random() * (canvas.height - gapSize - 100) + 50;
            pipes.push({x: canvas.width, y: pipeY, width: 50, passed: false});
        }

        pipes.forEach(pipe => {
            pipe.x -= 5;
            if (pipe.x + pipe.width < bird.x && !pipe.passed) {
                pipe.passed = true;
                score++;
            }
            if (pipe.x < bird.x + bird.width && pipe.x + pipe.width > bird.x &&
                (bird.y < pipe.y || bird.y + bird.height > pipe.y + 150)) {
                gameOver = true;
            }
        });

        pipes = pipes.filter(p => p.x > -50);

        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#FFD700';
        ctx.fillRect(bird.x, bird.y, bird.width, bird.height);

        ctx.fillStyle = '#228B22';
        pipes.forEach(pipe => {
            ctx.fillRect(pipe.x, 0, pipe.width, pipe.y);
            ctx.fillRect(pipe.x, pipe.y + 150, pipe.width, canvas.height);
        });

        document.getElementById('flappyScore').textContent = `Score: ${score} | Click or press SPACE to flap`;

        if (gameOver) {
            alert('Game Over! Score: ' + score);
            closeGame();
            return;
        }

        setTimeout(gameLoop, 50);
    }
    gameLoop();
}

// 2048 GAME
function get2048Game() {
    return `<style>
        #board2048 { display: grid; grid-template-columns: repeat(4, 100px); gap: 10px; margin: 20px auto; width: fit-content; }
        .tile2048 { width: 100px; height: 100px; display: flex; align-items: center; justify-content: center; font-size: 2em; font-weight: bold; border-radius: 5px; }
        .empty { background: #cdc1b4; }
        .t2 { background: #eee4da; color: #776e65; }
        .t4 { background: #ede0c8; color: #776e65; }
        .t8 { background: #f2b179; color: #f9f6f2; }
        .t16 { background: #f59563; color: #f9f6f2; }
        .t32 { background: #f67c5f; color: #f9f6f2; }
        .t64 { background: #f65e3b; color: #f9f6f2; }
        .t128 { background: #edcf72; color: #095f6b; font-size: 1.5em; }
        .t256 { background: #edcc61; color: #095f6b; font-size: 1.5em; }
        .t512 { background: #edc850; color: #095f6b; font-size: 1.5em; }
        .t1024 { background: #edc53f; color: #095f6b; font-size: 1.2em; }
        .t2048 { background: #edc22e; color: #095f6b; font-size: 1.2em; }
        #score2048 { text-align: center; color: #667eea; font-size: 1.2em; margin-top: 20px; }
    </style>
    <div id="board2048"></div>
    <div id="score2048">Score: 0 | Use Arrow Keys</div>`;
}

function init2048Game() {
    const board = Array(16).fill(0);
    let score = 0;

    function addNewTile() {
        const empty = board.map((v, i) => v === 0 ? i : null).filter(v => v !== null);
        if (empty.length > 0) {
            board[empty[Math.floor(Math.random() * empty.length)]] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    function render() {
        const grid = document.getElementById('board2048');
        grid.innerHTML = '';
        board.forEach(val => {
            const tile = document.createElement('div');
            tile.className = 'tile2048 ' + (val === 0 ? 'empty' : 't' + val);
            tile.textContent = val || '';
            grid.appendChild(tile);
        });
        document.getElementById('score2048').textContent = `Score: ${score} | Use Arrow Keys`;
    }

    document.addEventListener('keydown', (e) => {
        if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        let moved = false;
        const oldBoard = [...board];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            for (let i = 0; i < 4; i++) {
                let row = [board[i*4], board[i*4+1], board[i*4+2], board[i*4+3]];
                if (e.key === 'ArrowRight') row.reverse();
                row = mergeRow(row);
                if (e.key === 'ArrowRight') row.reverse();
                [board[i*4], board[i*4+1], board[i*4+2], board[i*4+3]] = row;
            }
        } else {
            for (let i = 0; i < 4; i++) {
                let col = [board[i], board[i+4], board[i+8], board[i+12]];
                if (e.key === 'ArrowDown') col.reverse();
                col = mergeRow(col);
                if (e.key === 'ArrowDown') col.reverse();
                [board[i], board[i+4], board[i+8], board[i+12]] = col;
            }
        }
        moved = JSON.stringify(oldBoard) !== JSON.stringify(board);
        if (moved) {
            addNewTile();
            render();
            if (board.includes(2048)) setTimeout(() => alert('You reached 2048!'), 100);
        }
    });

    function mergeRow(row) {
        row = row.filter(v => v !== 0);
        for (let i = 0; i < row.length - 1; i++) {
            if (row[i] === row[i+1]) {
                row[i] *= 2;
                score += row[i];
                row.splice(i+1, 1);
            }
        }
        while (row.length < 4) row.push(0);
        return row;
    }

    addNewTile();
    addNewTile();
    render();
}

// Initialize on page load
window.addEventListener('load', initializeGames);