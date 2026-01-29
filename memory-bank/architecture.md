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
5. **渲染分离**: 绘制逻辑（drawBird、drawPipe）与更新逻辑分离，便于维护和测试
6. **物理更新**: updateBird() 在每帧调用，与绘制逻辑解耦

## 游戏实体设计

### bird 对象
| 属性 | 类型 | 说明 |
|------|------|------|
| x | number | 小鸟水平位置 |
| y | number | 小鸟垂直位置 |
| width | number | 小鸟宽度（34px） |
| height | number | 小鸟高度（24px） |

### pipe 对象
| 属性 | 类型 | 说明 |
|------|------|------|
| x | number | 管道水平位置 |
| y | number | 顶部管道高度 |
| width | number | 管道宽度（52px） |
| gap | number | 上下管道间隙（120px） |

### 渲染顺序
1. `clearRect` - 清除画布
2. `updateBird()` - 更新小鸟物理状态
3. `drawPipe` - 绘制管道
4. `drawBird` - 绘制小鸟

### 物理系统设计

| 属性 | 类型 | 说明 |
|------|------|------|
| velocity | number | 垂直速度（正=下，负=上） |
| gravity | number | 重力加速度（0.25） |
| jumpStrength | number | 跳跃力度（-4.5） |

### 游戏状态机

| 状态 | 说明 |
|------|------|
| start | 游戏启动，等待首次点击 |
| playing | 活跃游戏，物理引擎运行 |
| gameover | 碰撞发生，显示结果 |

## 技术栈

- HTML5 Canvas
- CSS3 Flexbox
- ES6+ JavaScript
- localStorage (最高分持久化)
