# ⚡ NEON PULSE — Cyberpunk Rhythm Arcade

![Neon Pulse Banner](https://img.shields.io/badge/NEON%20PULSE-Cyberpunk%20Rhythm%20Arcade-ff00ff?style=for-the-badge&logo=github)

> **Sync. Strike. Survive.**
> A fully-featured cyberpunk rhythm arcade game built with **vanilla HTML, CSS, and JavaScript**.

---

## 🎮 GAMEPLAY

Neon Pulse is a four-lane rhythm game inspired by Guitar Hero and Dance Dance Revolution. Notes fall down four neon lanes, and you must hit them at the perfect moment using your keyboard or touch controls.

**Core Mechanics:**
- 🎯 **Hit notes** as they reach the glowing hit zone
- 🔥 **Chain combos** to increase your score multiplier
- 💎 **Perfect hits** earn maximum points
- ❤️ **3 lives** — missing notes costs a life
- 🏆 **S, A, B, C, D ratings** based on performance

---

## 🕹️ CONTROLS

| Key | Action |
|-----|--------|
| `A` | Hit Lane 1 |
| `S` | Hit Lane 2 |
| `D` | Hit Lane 3 |
| `F` | Hit Lane 4 |
| `SPACE` | Pause / Resume |
| `M` | Toggle Mute |
| `R` | Restart Game |
| `ESC` | Return to Menu |

**Touch Controls:** On mobile devices, tap the on-screen buttons below the game board.

---

## 🎚️ DIFFICULTY LEVELS

| Level | Spawn Rate | Travel Time | Description |
|-------|------------|-------------|-------------|
| 🟢 **EASY** | 1000ms | 2200ms | Smooth Entry |
| 🟡 **MEDIUM** | 720ms | 1900ms | Pulse Runner |
| 🟠 **HARD** | 500ms | 1650ms | Neon Overdrive |
| 🔴 **INSANE** | 350ms | 1400ms | Synth Apocalypse |

---

## ✨ FEATURES

### 🎵 Audio
- **Web Audio API** synthesized synthwave soundtrack
- Procedurally generated sounds for hits, misses, and combos
- Mute/unmute toggle

### 🎨 Visuals
- Neon cyberpunk aesthetic with animated backgrounds
- Glowing hit zones and lanes
- Particle explosions on perfect hits
- Screen flash effects for feedback
- Screen shake on misses
- Animated combo fire trail

### 📈 Progression System
- **XP** earned per game based on score, combo, and difficulty
- **Level up** to unlock new neon themes
- **Themes:** Default, Cyan (Level 2), Magenta (Level 3), Gold (Level 5)
- **High scores** tracked per difficulty

### 🏆 Achievements
- **First Pulse** — Complete your first game
- **Combo Novice** — Reach a 20 combo
- **Combo Master** — Reach a 50 combo
- **Perfect Shooter** — Hit 100 perfect notes total
- **Score Hunter** — Score 10,000 points in one game
- **Neon Veteran** — Reach player level 5
- **Synth Survivor** — Complete a game on Insane difficulty
- **Perfect Rating** — Earn an S rating

### 💾 Local Storage
- Player level and XP saved
- High scores saved per difficulty
- Unlocked themes saved
- Achievement progress saved

---

## 🛠️ TECHNICAL DETAILS

### Built With
- **HTML5** — Semantic structure and accessibility
- **CSS3** — Custom properties, animations, responsive design
- **Vanilla JavaScript** — No frameworks, no libraries

### Architecture

neon-pulse/
├── index.html # Structure
├── style.css # Styling and animations
└── script.js # Game logic and interactions


### Key Technical Features
- `requestAnimationFrame` game loop for smooth 60fps
- Canvas-based particle system
- Web Audio API for synthesized sounds
- LocalStorage for persistent player data
- Full accessibility support (ARIA labels, keyboard navigation)
- Responsive design (desktop, tablet, mobile)
- Safari fallbacks for `color-mix()`
- Reduced motion support
- High contrast support

---

## 🚀 HOW TO PLAY

1. **Clone the repository**
   ```bash
   git clone https://github.com/nisaruddin-dev/neon-pulse.git

2. **Open index.html in your browser**

Double-click the file, OR

Use a local server:

bash
# Python
python -m http.server

# Node.js
npx serve

3. **Select a difficulty**

Choose from Easy, Medium, Hard, or Insane

4. **Press START GAME**

Hit the notes as they reach the glowing zone!

📸 SCREENSHOTS
(Add screenshots here if you have them)

📝 LICENSE
This project is open source and available under the MIT License.
.

👨‍💻 AUTHOR
Nisaruddin
GitHub: @nisaruddin-dev
Built with 💜 and lots of ☕

🙏 ACKNOWLEDGMENTS
Inspired by classic rhythm games

Built as a learning project to master vanilla JavaScript
Special thanks to the GitHub Student Developer Pack

📊 STATS
⭐ Stars: 0
🍴 Forks: 0
🐛 Issues: 0
📅 Last Updated: 2026
Made with ⚡ by Nisaruddin

