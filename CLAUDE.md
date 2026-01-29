# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Flappy Bird H5 - a classic Flappy Bird clone built as a mobile web game using pure HTML5, CSS3, and JavaScript (ES6+). No external frameworks or libraries.

## Tech Stack

- **HTML5**: Canvas element for game rendering, viewport meta tag for mobile responsiveness
- **CSS3**: Flexbox for centering, hidden scrollbars for immersive experience
- **JavaScript (ES6+)**: Canvas 2D API for rendering, `requestAnimationFrame` for game loop, event listeners for input

## Architecture

**Game Loop Pattern**: Uses `requestAnimationFrame` for smooth, efficient rendering (not `setInterval`).

**State Machine**: Single `gameState` variable manages three states:
- `"start"` - Game launched, waiting for first player input
- `"playing"` - Active gameplay
- `"gameover"` - Collision occurred, showing results

**Physics System**:
- Gravity: vertical velocity increases each frame
- Jump: click gives instantaneous upward force (negative vertical velocity)

**Collision Detection**: Rectangle bounding-box algorithm for bird vs. pipes/ground.

## File Structure

```
/flappy-bird-h5/
|-- index.html    # Canvas + viewport meta
|-- style.css     # Layout + UI styling
|-- game.js       # All game logic
|-- /assets/
|   |-- images/   # bird.png, pipe.png, background.png
|   `-- audio/    # flap.wav, score.wav, hit.wav
```

## Development Commands

This is a static HTML/CSS/JS project with no build step required. Open `index.html` directly in a browser to test.

For development with live reload, use a local server:
```bash
npx serve .
# or
python3 -m http.server 8000
```

## Key Implementation Details

- Use Canvas 2D API: `getContext('2d')`, `drawImage()`, `fillRect()`
- Bird constantly moves right and falls due to gravity
- Pipes spawn from right, move left
- Score +1 when passing through pipe gap
- Collision with pipe or ground = game over
- Responsive design for mobile devices
