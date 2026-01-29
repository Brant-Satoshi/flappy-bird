# Flappy Bird H5 技术栈推荐

## 1. 概述 (Overview)

针对您的《Flappy Bird H5》游戏，我们推荐一个最简化且极其健壮的技术栈：**HTML5 + CSS3 + 原生 JavaScript (ES6+)**。这个组合是构建轻量级网页游戏的基础，完全能够满足您的需求，并且无需任何外部框架或库。

## 2. 核心技术 (Core Technologies)

*   **HTML5 (`index.html`)**:
    *   **用途**: 作为游戏的骨架。
    *   **核心元素**: 
        *   `<canvas>` 元素：用于绘制所有游戏图形（小鸟、管道、背景等）。
        *   `<meta>` 标签：用于设置视口（viewport），确保在移动设备上正常显示。

*   **CSS3 (`style.css`)**:
    *   **用途**: 
        *   美化页面元素，例如游戏标题、按钮等。
        *   将 `<canvas>` 元素居中并设置其基本样式。
        *   隐藏滚动条，提供沉浸式体验。
    *   **关键属性**: `display: flex`, `justify-content: center`, `align-items: center` 用于布局。

*   **原生 JavaScript (ES6+) (`game.js`)**:
    *   **用途**: 实现全部游戏逻辑。
    *   **核心 API**:
        *   **Canvas 2D API**: 使用 `getContext('2d')` 获取绘图上下文，执行所有渲染操作，例如 `drawImage()`, `fillRect()` 等。
        *   **`requestAnimationFrame`**: 创建高效、平滑的游戏循环，替代 `setInterval`。
        *   **事件监听 (`addEventListener`)**: 监听用户的输入，例如 `click` 或 `keydown` 来控制小鸟跳跃。
    *   **游戏逻辑实现**:
        *   **物理引擎**: 用简单的变量模拟重力（例如，每帧增加垂直速度）和跳跃（例如，给垂直速度一个负值）。
        *   **碰撞检测**: 通过矩形边界框（Bounding Box）算法判断小鸟是否与管道或地面接触。
        *   **游戏状态管理**: 使用一个简单的状态机（例如，一个变量 `gameState`）来管理“开始”、“游戏中”和“游戏结束”等不同阶段。

## 3. 推荐理由 (Reasoning)

*   **极简主义**: 这是构建网页游戏最直接的方式，没有任何不必要的抽象层。代码直观，易于理解和调试。
*   **性能卓越**: 对于 Flappy Bird 这样简单的 2D 游戏，原生 Canvas API 的性能绰绰有余，甚至比某些重型游戏引擎更快。
*   **零依赖**: 无需下载或引入任何第三方库，项目轻量，加载速度快。
*   **学习价值高**: 直接使用原生 API 能让您更深入地理解游戏引擎的底层工作原理。
*   **健壮且可控**: 您对代码有100%的控制权，可以轻松地进行定制和优化，而不会受到框架的限制。

## 4. 项目结构建议 (Suggested Project Structure)

为了保持代码的整洁，建议您采用以下简单的文件结构：

```
/flappy-bird-h5/
|-- index.html          # HTML 主文件
|-- style.css           # CSS 样式文件
|-- game.js             # 游戏主逻辑
|-- /assets/            # 存放所有媒体资源
|   |-- images/         # 存放图片 (小鸟, 管道, 背景等)
|   |   |-- bird.png
|   |   |-- pipe.png
|   |   `-- background.png
|   `-- audio/          # 存放音效
|       |-- flap.wav
|       |-- score.wav
|       `-- hit.wav
```

这个技术栈足以让您开发出一款完整、流畅且易于维护的《Flappy Bird H5》游戏。祝您开发顺利！
