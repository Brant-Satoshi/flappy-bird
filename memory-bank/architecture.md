# 架构文档：Flappy Bird H5

## 项目概述

Flappy Bird H5 是一款使用纯 HTML5、CSS3 和原生 JavaScript (ES6+) 构建的经典 Flappy Bird 克隆游戏。

## 文件结构

```
/flappy-bird-h5/
|-- index.html          # HTML 主文件
|-- style.css           # CSS 样式文件
|-- game.js             # 游戏主逻辑
|-- /assets/
|   |-- /images/        # 图片资源（小鸟、管道、背景等）
|   `-- /audio/         # 音效资源（跳跃、得分、碰撞等）
|-- /memory-bank/       # 项目文档
```

## 文件说明

### index.html
**作用**: 游戏页面的 HTML 骨架。

**核心元素**:
- `<canvas>`: 用于渲染所有游戏图形
- viewport meta 标签: 确保移动设备上正确显示
- 链接 style.css 和 game.js

### style.css
**作用**: 页面布局和视觉样式。

**主要职责**:
- Flexbox 布局使 Canvas 居中
- 隐藏滚动条提供沉浸式体验
- 响应式适配不同屏幕尺寸
- 游戏标题和 UI 元素的样式

### game.js
**作用**: 包含所有游戏逻辑的核心文件。

**主要模块**:
- **Canvas 初始化**: 获取 2D 渲染上下文
- **游戏循环**: 使用 `requestAnimationFrame` 实现平滑渲染
- **游戏实体**: bird（鸟）、pipes（管道数组）
- **物理系统**: gravity（重力）、velocity（速度）、jump（跳跃）
- **碰撞检测**: 矩形边界框算法检测鸟与管道/地面的碰撞
- **状态管理**: gameState 变量管理 "start"、"playing"、"gameover" 三种状态
- **得分系统**: 实时计分和最高分持久化存储 (localStorage)
- **输入处理**: click 和 touchstart 事件监听

### assets/images/
**作用**: 存放游戏所需的图片资源。

**资源文件**:
- `bird.png`: 小鸟的精灵图
- `pipe.png`: 管道图像
- `background.png`: 游戏背景图

### assets/audio/
**作用**: 存放游戏音效资源。

**资源文件**:
- `flap.wav`: 小鸟跳跃音效
- `score.wav`: 得分音效
- `hit.wav`: 碰撞音效

## 架构决策

1. **游戏循环模式**: 使用 `requestAnimationFrame` 而非 `setInterval`，确保动画流畅且在后台暂停
2. **状态机**: 单一 `gameState` 变量管理游戏流程，代码简洁易懂
3. **零依赖**: 纯原生实现，无任何外部框架，性能轻量
4. **Canvas 2D API**: 使用标准 Canvas API 进行所有渲染操作

## 技术栈

- HTML5 Canvas
- CSS3 Flexbox
- ES6+ JavaScript
- localStorage (最高分持久化)
