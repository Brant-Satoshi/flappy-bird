// 获取 Canvas 元素
const canvas = document.querySelector('#gameCanvas');

// 获取 2D 渲染上下文
const ctx = canvas.getContext('2d');

// 基础尺寸（保持游戏逻辑比例）
const BASE_WIDTH = 320;
const BASE_HEIGHT = 480;

// 设置 Canvas 尺寸（自适应）
function resizeCanvas() {
    const maxWidth = Math.min(window.innerWidth, 480);
    const maxHeight = Math.min(window.innerHeight, 720);

    // 保持宽高比
    const ratio = BASE_WIDTH / BASE_HEIGHT;

    if (maxWidth / maxHeight > ratio) {
        canvas.height = maxHeight;
        canvas.width = maxHeight * ratio;
    } else {
        canvas.width = maxWidth;
        canvas.height = maxWidth / ratio;
    }

    console.log('Canvas resized to:', canvas.width, 'x', canvas.height);
}

// 初始化尺寸
resizeCanvas();

// 监听窗口大小变化
window.addEventListener('resize', resizeCanvas);

// 游戏状态
let gameState = 'start'; // 'start', 'playing', 'gameover'
let score = 0;
let highScore = localStorage.getItem('flappyBirdHighScore') || 0;

// 小鸟对象
const bird = {
    x: 80,  // 初始位置离管道更远
    y: 240,
    width: 34,
    height: 24,
    velocity: 0,
    gravity: 0.2  // 减小重力，下落更平滑
};

// 更新小鸟状态
function updateBird() {
    // 应用重力
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    // 限制顶部边界
    if (bird.y < 0) {
        bird.y = 0;
        bird.velocity = 0;
    }

    // 检测地面碰撞
    if (bird.y + bird.height >= canvas.height) {
        bird.y = canvas.height - bird.height;
        gameOver();
    }
}

// 游戏结束
function gameOver() {
    gameState = 'gameover';
    // 更新最高分
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('flappyBirdHighScore', highScore);
    }
    console.log('Game Over! Final score:', score);
}

// 更新得分
function updateScore() {
    pipes.forEach(pipe => {
        // 当小鸟通过管道中心线时得分
        if (!pipe.passed && bird.x > pipe.x + pipeConfig.width / 2) {
            score++;
            pipe.passed = true;
            console.log('Score:', score);
        }
    });
}

// 绘制分数
function drawScore() {
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(score, canvas.width / 2, 50);
    ctx.strokeText(score, canvas.width / 2, 50);
}

// 绘制开始界面
function drawStartScreen() {
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('点击开始游戏', canvas.width / 2, canvas.height / 2);
    ctx.strokeText('点击开始游戏', canvas.width / 2, canvas.height / 2);
}

// 绘制游戏结束界面
function drawGameOverScreen() {
    // 半透明背景
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Game Over 文字
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.font = '40px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2 - 40);
    ctx.strokeText('Game Over', canvas.width / 2, canvas.height / 2 - 40);

    // 分数
    ctx.font = '30px Arial';
    ctx.fillText('得分: ' + score, canvas.width / 2, canvas.height / 2 + 10);
    ctx.strokeText('得分: ' + score, canvas.width / 2, canvas.height / 2 + 10);

    // 最高分
    ctx.fillText('最高分: ' + highScore, canvas.width / 2, canvas.height / 2 + 50);
    ctx.strokeText('最高分: ' + highScore, canvas.width / 2, canvas.height / 2 + 50);

    // 重新开始提示
    ctx.font = '20px Arial';
    ctx.fillText('点击重新开始', canvas.width / 2, canvas.height / 2 + 100);
    ctx.strokeText('点击重新开始', canvas.width / 2, canvas.height / 2 + 100);
}

// 重置游戏
function resetGame() {
    score = 0;
    bird.y = 240;
    bird.velocity = 0;
    initPipes();
}

// 碰撞检测
function checkCollision(bird, pipe) {
    // 小鸟在管道的水平范围内
    const birdRight = bird.x + bird.width;
    const birdLeft = bird.x;
    const pipeRight = pipe.x + pipeConfig.width;
    const pipeLeft = pipe.x;

    const horizontalOverlap = birdRight > pipeLeft && birdLeft < pipeRight;

    // 小鸟碰到上管道或下管道
    const topPipeBottom = pipe.y;
    const bottomPipeTop = pipe.y + pipeConfig.gap;

    const hitTopPipe = bird.y < topPipeBottom;
    const hitBottomPipe = bird.y + bird.height > bottomPipeTop;

    return horizontalOverlap && (hitTopPipe || hitBottomPipe);
}

// 绘制小鸟
function drawBird() {
    ctx.fillStyle = '#ffcc00';
    ctx.fillRect(bird.x, bird.y, bird.width, bird.height);

    // 小鸟边框
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.strokeRect(bird.x, bird.y, bird.width, bird.height);
}

// 管道配置
const pipeConfig = {
    width: 52,
    gap: 120,
    speed: 2
};

// 管道数组
const pipes = [];

// 初始化管道
function initPipes() {
    pipes.length = 0;
    // 创建3组管道，间隔200像素，第一组管道在屏幕中间可见
    for (let i = 0; i < 3; i++) {
        pipes.push({
            x: 380 + i * 200,
            y: getRandomPipeY(),
            passed: false
        });
    }
}

// 随机化管道高度
function getRandomPipeY() {
    // 高度范围：50 到 250 之间
    return Math.floor(Math.random() * 201) + 50;
}

// 更新所有管道位置
function updatePipes() {
    pipes.forEach(pipe => {
        // 管道向左移动
        pipe.x -= pipeConfig.speed;

        // 当管道移出左侧屏幕后，重置到右侧
        if (pipe.x + pipeConfig.width < 0) {
            pipe.x = canvas.width + 200;
            pipe.y = getRandomPipeY();
            pipe.passed = false;
        }
    });
}

// 绘制所有管道
function drawPipes() {
    pipes.forEach(pipe => {
        // 上管道
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(pipe.x, 0, pipeConfig.width, pipe.y);
        ctx.strokeStyle = '#27ae60';
        ctx.lineWidth = 2;
        ctx.strokeRect(pipe.x, 0, pipeConfig.width, pipe.y);

        // 下管道
        const bottomPipeY = pipe.y + pipeConfig.gap;
        const bottomPipeHeight = canvas.height - bottomPipeY;
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(pipe.x, bottomPipeY, pipeConfig.width, bottomPipeHeight);
        ctx.strokeRect(pipe.x, bottomPipeY, pipeConfig.width, bottomPipeHeight);
    });
}

// 游戏主循环
function gameLoop() {
    // 清除 Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    switch (gameState) {
        case 'start':
            // 开始界面
            drawPipes();
            drawBird();
            drawScore();
            drawStartScreen();
            break;

        case 'playing':
            // 游戏进行中
            // 更新小鸟状态
            updateBird();

            // 更新所有管道位置
            updatePipes();

            // 更新得分
            updateScore();

            // 检测碰撞
            for (const pipe of pipes) {
                if (checkCollision(bird, pipe)) {
                    gameOver();
                    break;
                }
            }

            // 绘制
            drawPipes();
            drawBird();
            drawScore();
            break;

        case 'gameover':
            // 游戏结束
            drawPipes();
            drawBird();
            drawScore();
            drawGameOverScreen();
            break;
    }

    // 继续下一帧
    requestAnimationFrame(gameLoop);
}

// 初始化管道
initPipes();

// 启动游戏循环
gameLoop();

// 游戏操作
function handleInput() {
    switch (gameState) {
        case 'start':
            // 开始游戏
            gameState = 'playing';
            break;
        case 'playing':
            // 跳跃
            bird.velocity = -4;
            break;
        case 'gameover':
            // 重新开始
            resetGame();
            gameState = 'start';
            break;
    }
}

// 点击事件
canvas.addEventListener('click', function(e) {
    e.preventDefault();
    handleInput();
});

// 触摸事件（移动端）
canvas.addEventListener('touchstart', function(e) {
    e.preventDefault();
    handleInput();
}, { passive: false });
