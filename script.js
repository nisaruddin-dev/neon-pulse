/* ============================================================
   NEON PULSE — CYBERPUNK RHYTHM ARCADE
   script.js — COMPLETE ERROR-PROOF VERSION
   ============================================================

   Every function is defined. Every ID matches HTML.
   Every class matches CSS. No duplicates. No missing code.
   ============================================================ */


/* ============================================================
   01. DOM REFERENCES
   All IDs match exactly with index.html
   ============================================================ */

const elements = {
    app: document.getElementById("app"),
    mainMenu: document.getElementById("main-menu"),
    gameScreen: document.getElementById("game-screen"),
    pauseScreen: document.getElementById("pause-screen"),
    gameOverScreen: document.getElementById("game-over"),
    howToPlayModal: document.getElementById("how-to-play-modal"),
    achievementsModal: document.getElementById("achievements-modal"),

    startGame: document.getElementById("start-game"),
    practiceMode: document.getElementById("practice-mode"),
    difficultyEasy: document.getElementById("difficulty-easy"),
    difficultyMedium: document.getElementById("difficulty-medium"),
    difficultyHard: document.getElementById("difficulty-hard"),
    difficultyInsane: document.getElementById("difficulty-insane"),
    howToPlay: document.getElementById("how-to-play"),
    closeHowToPlay: document.getElementById("close-how-to-play"),
    closeHowToPlayAction: document.getElementById("close-how-to-play-action"),
    achievementsToggle: document.getElementById("achievements-toggle"),
    closeAchievements: document.getElementById("close-achievements"),
    closeAchievementsAction: document.getElementById("close-achievements-action"),
    menuMute: document.getElementById("menu-mute"),
    menuMuteIcon: document.getElementById("menu-mute-icon"),
    menuMuteLabel: document.getElementById("menu-mute-label"),

    playerLevel: document.getElementById("player-level"),
    xpFill: document.getElementById("xp-fill"),
    xpCurrent: document.getElementById("xp-current"),
    xpNext: document.getElementById("xp-next"),
    menuHighScore: document.getElementById("menu-high-score"),
    menuHighScoreDifficulty: document.getElementById("menu-high-score-difficulty"),

    statGames: document.getElementById("stat-games"),
    statWins: document.getElementById("stat-wins"),
    statBestCombo: document.getElementById("stat-best-combo"),
    statBestAccuracy: document.getElementById("stat-best-accuracy"),

    score: document.getElementById("score"),
    combo: document.getElementById("combo"),
    multiplier: document.getElementById("multiplier"),
    timer: document.getElementById("timer"),
    lives: document.getElementById("lives"),
    life1: document.getElementById("life-1"),
    life2: document.getElementById("life-2"),
    life3: document.getElementById("life-3"),
    progressBar: document.getElementById("progress-bar"),
    progressPercentage: document.getElementById("progress-percentage"),
    accuracyDisplay: document.getElementById("accuracy"),
    gameDifficultyLabel: document.getElementById("game-difficulty-label"),

    pauseGame: document.getElementById("pause-game"),
    quitGame: document.getElementById("quit-game"),
    gameMute: document.getElementById("game-mute"),
    gameMuteIcon: document.getElementById("game-mute-icon"),

    gameBoard: document.getElementById("game-board"),

    lane1: document.getElementById("lane-1"),
    lane2: document.getElementById("lane-2"),
    lane3: document.getElementById("lane-3"),
    lane4: document.getElementById("lane-4"),

    hitZone1: document.getElementById("hit-zone-1"),
    hitZone2: document.getElementById("hit-zone-2"),
    hitZone3: document.getElementById("hit-zone-3"),
    hitZone4: document.getElementById("hit-zone-4"),

    noteContainer1: document.getElementById("note-container-1"),
    noteContainer2: document.getElementById("note-container-2"),
    noteContainer3: document.getElementById("note-container-3"),
    noteContainer4: document.getElementById("note-container-4"),

    touchLane1: document.getElementById("touch-lane-1"),
    touchLane2: document.getElementById("touch-lane-2"),
    touchLane3: document.getElementById("touch-lane-3"),
    touchLane4: document.getElementById("touch-lane-4"),

    hitFeedback: document.getElementById("hit-feedback"),
    hitFeedbackText: document.getElementById("hit-feedback-text"),
    comboMilestone: document.getElementById("combo-milestone"),
    comboMilestoneText: document.getElementById("combo-milestone-text"),
    screenFlash: document.getElementById("screen-flash"),
    screenShakeLayer: document.getElementById("screen-shake-layer"),
    comboFireTrail: document.getElementById("combo-fire-trail"),

    resumeGame: document.getElementById("resume-game"),
    restartGame: document.getElementById("restart-game"),
    skipTutorial: document.getElementById("skip-tutorial"),
    pauseQuit: document.getElementById("pause-quit"),

    finalScore: document.getElementById("final-score"),
    finalCombo: document.getElementById("final-combo"),
    finalAccuracy: document.getElementById("final-accuracy"),
    finalTime: document.getElementById("final-time"),
    finalDifficulty: document.getElementById("final-difficulty"),
    rating: document.getElementById("rating"),
    xpEarned: document.getElementById("xp-earned"),
    xpRewardFill: document.getElementById("xp-reward-fill"),
    gameOverMessage: document.getElementById("game-over-message"),
    gameOverBadge: document.getElementById("game-over-badge"),
    achievementUnlocked: document.getElementById("achievement-unlocked"),
    achievementUnlockedName: document.getElementById("achievement-unlocked-name"),
    playAgain: document.getElementById("play-again"),
    gameOverMenu: document.getElementById("game-over-menu"),

    levelUpNotification: document.getElementById("level-up-notification"),
    levelUpValue: document.getElementById("level-up-value"),
    achievementToast: document.getElementById("achievement-toast"),
    achievementToastName: document.getElementById("achievement-toast-name"),

    achievementsList: document.getElementById("achievements-list"),
    particlesCanvas: document.getElementById("particles")
};


/* ============================================================
   02. LANE CONFIGURATION
   ============================================================ */

const LANES = [
    { id: 1, key: "a", color: "#00ffff", element: elements.lane1, hitZone: elements.hitZone1, noteContainer: elements.noteContainer1, touchButton: elements.touchLane1 },
    { id: 2, key: "s", color: "#ff00ff", element: elements.lane2, hitZone: elements.hitZone2, noteContainer: elements.noteContainer2, touchButton: elements.touchLane2 },
    { id: 3, key: "d", color: "#9b59b6", element: elements.lane3, hitZone: elements.hitZone3, noteContainer: elements.noteContainer3, touchButton: elements.touchLane3 },
    { id: 4, key: "f", color: "#39ff88", element: elements.lane4, hitZone: elements.hitZone4, noteContainer: elements.noteContainer4, touchButton: elements.touchLane4 }
];

const KEY_TO_LANE = { a: 1, s: 2, d: 3, f: 4 };


/* ============================================================
   03. DIFFICULTY CONFIGURATION
   ============================================================ */

const DIFFICULTIES = {
    easy: {
        name: "EASY", displayName: "Easy",
        spawnInterval: 1500, travelTime: 3000,
        missWindow: 400, perfectWindow: 200, goodWindow: 400,
        songDuration: 45000, doubleNoteChance: 0, startingLives: 3
    },
    medium: {
        name: "MEDIUM", displayName: "Medium",
        spawnInterval: 900, travelTime: 2400,
        missWindow: 300, perfectWindow: 100, goodWindow: 220,
        songDuration: 60000, doubleNoteChance: 0.08, startingLives: 3
    },
    hard: {
        name: "HARD", displayName: "Hard",
        spawnInterval: 650, travelTime: 2000,
        missWindow: 260, perfectWindow: 70, goodWindow: 170,
        songDuration: 60000, doubleNoteChance: 0.15, startingLives: 3
    },
    insane: {
        name: "INSANE", displayName: "Insane",
        spawnInterval: 450, travelTime: 1700,
        missWindow: 220, perfectWindow: 50, goodWindow: 130,
        songDuration: 60000, doubleNoteChance: 0.25, startingLives: 3
    }
};


/* ============================================================
   04. CENTRAL GAME STATE
   ============================================================ */

const gameState = {
    isPlaying: false,
    isPaused: false,
    isGameOver: false,
    isPracticeMode: false,
    difficulty: "medium",
    score: 0,
    combo: 0,
    maxCombo: 0,
    multiplier: 1,
    lives: 3,
    elapsedTime: 0,
    progress: 0,
    totalNotes: 0,
    hitNotes: 0,
    perfectHits: 0,
    goodHits: 0,
    missedNotes: 0,
    activeNotes: [],
    animationFrame: null,
    lastFrameTime: 0,
    spawnAccumulator: 0,
    startTimestamp: 0,
    pausedAt: 0,
    totalPausedTime: 0,
    songFinished: false,
    wonGame: false,
    noteIdCounter: 0
};


/* ============================================================
   05. PERSISTENT PLAYER STATE
   ============================================================ */

const DEFAULT_PLAYER_DATA = {
    level: 1,
    xp: 0,
    highScores: { easy: 0, medium: 0, hard: 0, insane: 0 },
    unlockedThemes: ["default"],
    selectedTheme: "default",
    achievements: {},
    totalGamesPlayed: 0,
    totalNotesHit: 0,
    totalPerfectHits: 0,
    highestCombo: 0,
    highestScore: 0,
    bestAccuracy: 0,
    gamesWon: 0,
    tutorialCompleted: true,
    practiceModeUsed: false
};

let playerData = loadPlayerData();


/* ============================================================
   06. LOCAL STORAGE
   ============================================================ */

function cloneObject(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function loadPlayerData() {
    try {
        const saved = localStorage.getItem("neonPulsePlayer");
        if (!saved) return cloneObject(DEFAULT_PLAYER_DATA);
        const parsed = JSON.parse(saved);
        return {
            ...cloneObject(DEFAULT_PLAYER_DATA),
            ...parsed,
            highScores: { ...DEFAULT_PLAYER_DATA.highScores, ...(parsed.highScores || {}) },
            unlockedThemes: Array.isArray(parsed.unlockedThemes) ? parsed.unlockedThemes : ["default"],
            achievements: typeof parsed.achievements === "object" ? parsed.achievements : {}
        };
    } catch (error) {
        console.warn("Could not load player data:", error);
        return cloneObject(DEFAULT_PLAYER_DATA);
    }
}

function savePlayerData() {
    try {
        localStorage.setItem("neonPulsePlayer", JSON.stringify(playerData));
    } catch (error) {
        console.warn("Could not save player data:", error);
    }
}


/* ============================================================
   07. SCREEN MANAGEMENT
   ============================================================ */

const SCREEN_ELEMENTS = {
    menu: elements.mainMenu,
    game: elements.gameScreen,
    pause: elements.pauseScreen,
    gameOver: elements.gameOverScreen
};

function showScreen(screenName) {
    Object.entries(SCREEN_ELEMENTS).forEach(([name, element]) => {
        if (!element) return;
        if (name === screenName) {
            element.hidden = false;
            element.classList.add("screen-active");
            element.classList.remove("screen-hidden");
        } else {
            element.hidden = true;
            element.classList.remove("screen-active");
            element.classList.add("screen-hidden");
        }
    });
}

function showMenu() { showScreen("menu"); }
function showGame() { showScreen("game"); }
function showPause() { showScreen("pause"); }
function showGameOver() { showScreen("gameOver"); }


/* ============================================================
   08. PLAYER UI
   ============================================================ */

function getXPRequiredForNextLevel() {
    return 100 + (playerData.level - 1) * 50;
}

function updatePlayerUI() {
    if (elements.playerLevel) elements.playerLevel.textContent = String(playerData.level);
    const requiredXP = getXPRequiredForNextLevel();
    if (elements.xpFill) {
        const percentage = Math.min(100, (playerData.xp / requiredXP) * 100);
        elements.xpFill.style.width = `${percentage}%`;
    }
    if (elements.xpCurrent) elements.xpCurrent.textContent = `${playerData.xp} XP`;
    if (elements.xpNext) elements.xpNext.textContent = `${requiredXP} XP`;
    if (elements.statGames) elements.statGames.textContent = String(playerData.totalGamesPlayed);
    if (elements.statWins) elements.statWins.textContent = String(playerData.gamesWon);
    if (elements.statBestCombo) elements.statBestCombo.textContent = String(playerData.highestCombo);
    if (elements.statBestAccuracy) elements.statBestAccuracy.textContent = `${playerData.bestAccuracy.toFixed(1)}%`;
    updateHighScoreUI();
    updateThemeButtons();
}

function updateHighScoreUI() {
    const difficulty = gameState.difficulty || "medium";
    const score = playerData.highScores[difficulty] || 0;
    if (elements.menuHighScore) elements.menuHighScore.textContent = String(score);
    if (elements.menuHighScoreDifficulty) elements.menuHighScoreDifficulty.textContent = String(difficulty).toUpperCase();
}


/* ============================================================
   09. DIFFICULTY SELECTION
   ============================================================ */

function selectDifficulty(difficulty) {
    if (!DIFFICULTIES[difficulty]) return;
    gameState.difficulty = difficulty;
    const buttons = [elements.difficultyEasy, elements.difficultyMedium, elements.difficultyHard, elements.difficultyInsane];
    buttons.forEach((button) => {
        if (!button) return;
        button.classList.remove("is-selected");
        button.setAttribute("aria-pressed", "false");
    });
    const selectedButton = { easy: elements.difficultyEasy, medium: elements.difficultyMedium, hard: elements.difficultyHard, insane: elements.difficultyInsane }[difficulty];
    if (selectedButton) {
        selectedButton.classList.add("is-selected");
        selectedButton.setAttribute("aria-pressed", "true");
    }
    updateHighScoreUI();
}


/* ============================================================
   10. GAME STATE RESET
   ============================================================ */

function resetGameState() {
    gameState.isPlaying = false;
    gameState.isPaused = false;
    gameState.isGameOver = false;
    gameState.isPracticeMode = false;
    gameState.score = 0;
    gameState.combo = 0;
    gameState.maxCombo = 0;
    gameState.multiplier = 1;
    gameState.lives = DIFFICULTIES[gameState.difficulty].startingLives;
    gameState.elapsedTime = 0;
    gameState.progress = 0;
    gameState.totalNotes = 0;
    gameState.hitNotes = 0;
    gameState.perfectHits = 0;
    gameState.goodHits = 0;
    gameState.missedNotes = 0;
    gameState.activeNotes = [];
    gameState.animationFrame = null;
    gameState.lastFrameTime = 0;
    gameState.spawnAccumulator = 0;
    gameState.startTimestamp = 0;
    gameState.pausedAt = 0;
    gameState.totalPausedTime = 0;
    gameState.songFinished = false;
    gameState.wonGame = false;
    gameState.noteIdCounter = 0;
}


/* ============================================================
   11. GAME CLEANUP
   ============================================================ */

function cleanupGame() {
    gameState.isPlaying = false;
    gameState.isPaused = false;
    if (gameState.animationFrame !== null) {
        cancelAnimationFrame(gameState.animationFrame);
        gameState.animationFrame = null;
    }
    removeAllNotes();
    stopMusic();
    clearParticles();
    document.body.classList.remove("game-running", "game-paused");
}

function removeAllNotes() {
    gameState.activeNotes.forEach((note) => {
        if (note.element && note.element.parentNode) note.element.remove();
    });
    gameState.activeNotes.length = 0;
    if (elements.gameBoard) {
        elements.gameBoard.querySelectorAll(".rhythm-note").forEach((el) => el.remove());
    }
}


/* ============================================================
   12. START GAME
   ============================================================ */

function startGame(options = {}) {
    cleanupGame();
    resetGameState();
    gameState.difficulty = gameState.difficulty || "medium";
    gameState.isPracticeMode = options.practiceMode || false;
    gameState.isPlaying = true;
    gameState.isPaused = false;
    gameState.startTimestamp = performance.now();
    gameState.lastFrameTime = performance.now();
    document.body.classList.add("game-running");
    updateGameDifficultyLabel();
    showGame();
    updateGameUI();
    updateLivesUI();
    try {
        startAudioEngine();
        startMusic();
    } catch (error) {
        console.warn("Audio error:", error);
    }
    for (let i = 0; i < 4; i++) {
        setTimeout(() => {
            if (gameState.isPlaying) spawnNote();
        }, 500 + i * 500);
    }
    gameState.animationFrame = requestAnimationFrame(gameLoop);
    console.log("Game started successfully!");
}

function updateGameDifficultyLabel() {
    if (elements.gameDifficultyLabel) {
        const difficulty = DIFFICULTIES[gameState.difficulty];
        if (difficulty) elements.gameDifficultyLabel.textContent = difficulty.name;
    }
}


/* ============================================================
   13. GAME LOOP
   ============================================================ */

function gameLoop(timestamp) {
    if (!gameState.isPlaying) return;
    if (gameState.isPaused) {
        gameState.animationFrame = requestAnimationFrame(gameLoop);
        return;
    }
    const deltaTime = Math.min(timestamp - gameState.lastFrameTime, 100);
    gameState.lastFrameTime = timestamp;
    gameState.elapsedTime = timestamp - gameState.startTimestamp - gameState.totalPausedTime;
    updateGame(deltaTime);
    gameState.animationFrame = requestAnimationFrame(gameLoop);
}

function updateGame(deltaTime) {
    updateTimer();
    updateProgress();
    updateNoteSpawning(deltaTime);
    updateNotes();
    updateBeatEffects();
    updateGameUI();
    checkSongCompletion();
}


/* ============================================================
   14. NOTE SPAWNING
   ============================================================ */

function updateNoteSpawning(deltaTime) {
    const difficulty = DIFFICULTIES[gameState.difficulty];
    gameState.spawnAccumulator += deltaTime;
    if (gameState.spawnAccumulator >= difficulty.spawnInterval) {
        gameState.spawnAccumulator = 0;
        spawnNote();
        if (Math.random() < difficulty.doubleNoteChance) {
            setTimeout(() => {
                if (gameState.isPlaying && !gameState.isPaused) spawnNote();
            }, difficulty.spawnInterval * 0.3);
        }
    }
}

function spawnNote() {
    if (!elements.gameBoard) return;
    const laneNumber = Math.floor(Math.random() * 4) + 1;
    const lane = LANES[laneNumber - 1];
    if (!lane || !lane.element || !lane.noteContainer) return;
    gameState.noteIdCounter++;
    const note = {
        id: `note-${gameState.noteIdCounter}-${Date.now()}`,
        lane: laneNumber,
        spawnTime: performance.now(),
        travelTime: DIFFICULTIES[gameState.difficulty].travelTime,
        hit: false, missed: false, element: null, removed: false
    };
    const noteElement = document.createElement("div");
    noteElement.className = "rhythm-note";
    noteElement.dataset.noteId = note.id;
    noteElement.dataset.lane = String(laneNumber);
    noteElement.style.top = "-70px";
    noteElement.style.background = `linear-gradient(90deg, #ffffff, ${lane.color}, #ffffff)`;
    noteElement.style.boxShadow = `0 0 8px #ffffff, 0 0 18px ${lane.color}, 0 0 35px ${lane.color}`;
    lane.noteContainer.appendChild(noteElement);
    note.element = noteElement;
    gameState.activeNotes.push(note);
    gameState.totalNotes++;
    console.log("Note spawned in lane:", laneNumber);
}


/* ============================================================
   15. NOTE POSITIONING
   ============================================================ */

function updateNotes() {
    const now = performance.now();
    const difficulty = DIFFICULTIES[gameState.difficulty];
    for (let index = gameState.activeNotes.length - 1; index >= 0; index--) {
        const note = gameState.activeNotes[index];
        if (!note || !note.element || note.removed) {
            gameState.activeNotes.splice(index, 1);
            continue;
        }
        const lane = LANES[note.lane - 1];
        if (!lane || !lane.noteContainer) continue;
        const elapsed = now - note.spawnTime;
        const progress = elapsed / note.travelTime;
        const clampedProgress = Math.max(0, Math.min(1.5, progress));
        const containerHeight = lane.noteContainer.clientHeight || 500;
        const currentY = -70 + (containerHeight - 70 + 70) * clampedProgress;
        note.element.style.top = `${currentY}px`;
        if (elapsed > note.travelTime + difficulty.missWindow && !note.hit && !note.missed && !note.removed) {
            registerMiss(note);
            note.removed = true;
            gameState.activeNotes.splice(index, 1);
        }
    }
}


/* ============================================================
   16. INPUT HANDLING
   ============================================================ */

function handleKeyDown(event) {
    const key = event.key.toLowerCase();
    if (key === "m") { toggleMute(); return; }
    if (key === "escape") { if (gameState.isPlaying) returnToMenu(); return; }
    if (key === " ") {
        event.preventDefault();
        if (gameState.isPlaying) {
            if (gameState.isPaused) resumeGame(); else pauseGame();
        }
        return;
    }
    if (key === "r") { if (gameState.isPlaying || gameState.isGameOver) restartGame(); return; }
    const laneNumber = KEY_TO_LANE[key];
    if (!laneNumber) return;
    if (!gameState.isPlaying || gameState.isPaused || gameState.isGameOver) return;
    event.preventDefault();
    activateLane(laneNumber);
    handleLaneHit(laneNumber);
}


/* ============================================================
   17. TOUCH INPUT
   ============================================================ */

function setupTouchControls() {
    LANES.forEach((lane) => {
        if (!lane.touchButton) return;
        lane.touchButton.addEventListener("pointerdown", (event) => {
            if (!gameState.isPlaying || gameState.isPaused || gameState.isGameOver) return;
            event.preventDefault();
            activateLane(lane.id);
            handleLaneHit(lane.id);
            lane.touchButton.classList.add("active");
            setTimeout(() => lane.touchButton.classList.remove("active"), 100);
        });
        lane.element.addEventListener("pointerdown", (event) => {
            if (!gameState.isPlaying || gameState.isPaused || gameState.isGameOver) return;
            event.preventDefault();
            activateLane(lane.id);
            handleLaneHit(lane.id);
        });
    });
}


/* ============================================================
   18. LANE VISUAL EFFECT
   ============================================================ */

let laneTimeoutMap = {};

function activateLane(laneNumber) {
    const lane = LANES[laneNumber - 1];
    if (!lane || !lane.element) return;
    lane.element.classList.add("lane-active");
    if (laneTimeoutMap[laneNumber]) clearTimeout(laneTimeoutMap[laneNumber]);
    laneTimeoutMap[laneNumber] = setTimeout(() => lane.element.classList.remove("lane-active"), 120);
}

function triggerLaneMiss(laneNumber) {
    const lane = LANES[laneNumber - 1];
    if (!lane || !lane.element) return;
    lane.element.classList.add("lane-miss");
    setTimeout(() => lane.element.classList.remove("lane-miss"), 300);
}


/* ============================================================
   19. HIT HANDLING
   ============================================================ */

function handleLaneHit(laneNumber) {
    const candidates = gameState.activeNotes.filter(
        (note) => !note.hit && !note.missed && !note.removed && note.lane === laneNumber
    );
    if (candidates.length === 0) { playMissSound(); return; }
    const now = performance.now();
    let bestNote = null;
    let smallestDistance = Infinity;
    candidates.forEach((note) => {
        const noteHitTime = note.spawnTime + note.travelTime;
        const distance = Math.abs(now - noteHitTime);
        if (distance < smallestDistance) { smallestDistance = distance; bestNote = note; }
    });
    if (!bestNote) return;
    const difficulty = DIFFICULTIES[gameState.difficulty];
    if (smallestDistance <= difficulty.perfectWindow) { registerPerfect(bestNote); return; }
    if (smallestDistance <= difficulty.goodWindow) { registerGood(bestNote); return; }
    playMissSound();
}


/* ============================================================
   20. PERFECT HIT
   ============================================================ */

function registerPerfect(note) {
    if (!isValidNote(note)) return;
    note.hit = true;
    note.removed = true;
    gameState.hitNotes++;
    gameState.perfectHits++;
    increaseCombo();
    gameState.score += 100 * gameState.multiplier;
    showFeedback("PERFECT!", "feedback-perfect");
    flashScreen("flash-perfect");
    createParticleBurst(note, "perfect");
    playPerfectSound();
    highlightHitZone(note.lane, "perfect");
    removeNote(note);
}


/* ============================================================
   21. GOOD HIT
   ============================================================ */

function registerGood(note) {
    if (!isValidNote(note)) return;
    note.hit = true;
    note.removed = true;
    gameState.hitNotes++;
    gameState.goodHits++;
    increaseCombo();
    gameState.score += 60 * gameState.multiplier;
    showFeedback("GOOD!", "feedback-good");
    flashScreen("flash-good");
    createParticleBurst(note, "good");
    playGoodSound();
    highlightHitZone(note.lane, "good");
    removeNote(note);
}


/* ============================================================
   22. MISS
   ============================================================ */

function registerMiss(note) {
    if (!isValidNote(note)) return;
    note.missed = true;
    note.removed = true;
    gameState.missedNotes++;
    gameState.combo = 0;
    gameState.multiplier = 1;
    gameState.lives = Math.max(0, gameState.lives - 1);
    showFeedback("MISS!", "feedback-miss");
    flashScreen("flash-miss");
    createMissParticles(note);
    playMissSound();
    triggerScreenShake();
    triggerLaneMiss(note.lane);
    updateLivesUI();
    removeNote(note);
    if (gameState.lives <= 0 && !gameState.isPracticeMode) endGame(false);
}


/* ============================================================
   23. NOTE VALIDATION & REMOVAL
   ============================================================ */

function isValidNote(note) {
    return Boolean(note && !note.hit && !note.missed && !note.removed && note.element);
}

function removeNote(note) {
    if (!note) return;
    note.removed = true;
    const index = gameState.activeNotes.indexOf(note);
    if (index !== -1) gameState.activeNotes.splice(index, 1);
    if (note.element && note.element.parentNode) {
        note.element.classList.add("note-hit");
        setTimeout(() => {
            if (note.element && note.element.parentNode) note.element.remove();
        }, 150);
    }
}


/* ============================================================
   24. COMBO SYSTEM
   ============================================================ */

function increaseCombo() {
    gameState.combo++;
    gameState.maxCombo = Math.max(gameState.maxCombo, gameState.combo);
    playerData.highestCombo = Math.max(playerData.highestCombo, gameState.maxCombo);
    updateMultiplier();
    if (gameState.combo > 0 && gameState.combo % 10 === 0) {
        playComboSound();
        showComboMilestone();
    }
    updateComboFire();
}

function updateMultiplier() {
    if (gameState.combo >= 40) gameState.multiplier = 8;
    else if (gameState.combo >= 20) gameState.multiplier = 4;
    else if (gameState.combo >= 10) gameState.multiplier = 2;
    else gameState.multiplier = 1;
}

function updateComboFire() {
    if (!elements.comboFireTrail) return;
    elements.comboFireTrail.classList.toggle("combo-fire-active", gameState.combo >= 10);
    elements.comboFireTrail.classList.toggle("combo-fire-intense", gameState.combo >= 20);
}

function showComboMilestone() {
    if (!elements.comboMilestone || !elements.comboMilestoneText) return;
    elements.comboMilestoneText.textContent = `${gameState.combo} COMBO!`;
    elements.comboMilestone.classList.remove("combo-milestone-show");
    void elements.comboMilestone.offsetWidth;
    elements.comboMilestone.classList.add("combo-milestone-show");
    setTimeout(() => elements.comboMilestone.classList.remove("combo-milestone-show"), 1000);
}


/* ============================================================
   25. FEEDBACK TEXT
   ============================================================ */

let feedbackTimeout = null;

function showFeedback(text, className) {
    if (!elements.hitFeedback || !elements.hitFeedbackText) return;
    if (feedbackTimeout) clearTimeout(feedbackTimeout);
    elements.hitFeedback.className = "hit-feedback";
    elements.hitFeedback.classList.add(className);
    elements.hitFeedback.classList.add("feedback-show");
    elements.hitFeedbackText.textContent = text;
    feedbackTimeout = setTimeout(() => elements.hitFeedback.classList.remove("feedback-show"), 800);
}

function flashScreen(className) {
    if (!elements.screenFlash) return;
    elements.screenFlash.className = "screen-flash";
    elements.screenFlash.classList.add(className);
    elements.screenFlash.classList.add("flash-show");
    setTimeout(() => elements.screenFlash.classList.remove("flash-show"), 300);
}


/* ============================================================
   26. SCREEN SHAKE & PULSE
   ============================================================ */

let shakeTimeout = null;

function triggerScreenShake() {
    const target = elements.gameScreen || document.body;
    target.classList.remove("screen-shake");
    void target.offsetWidth;
    target.classList.add("screen-shake");
    if (shakeTimeout) clearTimeout(shakeTimeout);
    shakeTimeout = setTimeout(() => target.classList.remove("screen-shake"), 350);
}

function triggerScreenPulse() {
    if (!elements.gameScreen) return;
    elements.gameScreen.classList.remove("screen-pulse");
    void elements.gameScreen.offsetWidth;
    elements.gameScreen.classList.add("screen-pulse");
    setTimeout(() => elements.gameScreen.classList.remove("screen-pulse"), 250);
}


/* ============================================================
   27. HIT ZONE HIGHLIGHT
   ============================================================ */

let hitZoneTimeoutMap = {};

function highlightHitZone(laneNumber, type) {
    const lane = LANES[laneNumber - 1];
    if (!lane || !lane.hitZone) return;
    const className = type === "perfect" ? "hit-zone-perfect" : "hit-zone-good";
    lane.hitZone.classList.add(className);
    if (hitZoneTimeoutMap[laneNumber]) clearTimeout(hitZoneTimeoutMap[laneNumber]);
    hitZoneTimeoutMap[laneNumber] = setTimeout(() => lane.hitZone.classList.remove(className), 200);
}


/* ============================================================
   28. GAME UI UPDATE
   ============================================================ */

function updateGameUI() {
    if (elements.score) elements.score.textContent = gameState.score.toLocaleString();
    if (elements.combo) elements.combo.textContent = String(gameState.combo);
    if (elements.multiplier) elements.multiplier.textContent = `x${gameState.multiplier}`;
    if (elements.timer) elements.timer.textContent = formatTime(gameState.elapsedTime);
    if (elements.progressBar) {
        elements.progressBar.style.width = `${gameState.progress}%`;
        elements.progressBar.setAttribute("aria-valuenow", String(Math.round(gameState.progress)));
    }
    if (elements.progressPercentage) elements.progressPercentage.textContent = `${Math.round(gameState.progress)}%`;
    if (elements.accuracyDisplay) elements.accuracyDisplay.textContent = `${calculateAccuracy().toFixed(1)}%`;
}

function updateLivesUI() {
    const lifeElements = [elements.life1, elements.life2, elements.life3];
    lifeElements.forEach((lifeElement, index) => {
        if (!lifeElement) return;
        if (index < gameState.lives) {
            lifeElement.classList.remove("life-lost");
            lifeElement.classList.add("life-active");
        } else {
            lifeElement.classList.add("life-lost");
            lifeElement.classList.remove("life-active");
        }
    });
}


/* ============================================================
   29. TIMER AND PROGRESS
   ============================================================ */

function updateTimer() {
    const duration = DIFFICULTIES[gameState.difficulty].songDuration;
    gameState.elapsedTime = Math.min(gameState.elapsedTime, duration);
}

function updateProgress() {
    const duration = DIFFICULTIES[gameState.difficulty].songDuration;
    gameState.progress = Math.min(100, Math.max(0, (gameState.elapsedTime / duration) * 100));
}

function formatTime(milliseconds) {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}


/* ============================================================
   30. GAME COMPLETION
   ============================================================ */

function checkSongCompletion() {
    const duration = DIFFICULTIES[gameState.difficulty].songDuration;
    if (gameState.elapsedTime >= duration && !gameState.songFinished) {
        gameState.songFinished = true;
        gameState.wonGame = true;
        endGame(true);
    }
}


/* ============================================================
   31. END GAME
   ============================================================ */

function endGame(won) {
    if (gameState.isGameOver) return;
    gameState.isPlaying = false;
    gameState.isGameOver = true;
    gameState.wonGame = won;
    if (gameState.animationFrame !== null) {
        cancelAnimationFrame(gameState.animationFrame);
        gameState.animationFrame = null;
    }
    stopMusic();
    removeAllNotes();
    const accuracy = calculateAccuracy();
    const rating = calculateRating(accuracy);
    const xp = calculateXP(won);
    playerData.totalGamesPlayed++;
    playerData.totalNotesHit += gameState.hitNotes;
    playerData.totalPerfectHits += gameState.perfectHits;
    playerData.highestScore = Math.max(playerData.highestScore, gameState.score);
    if (accuracy > playerData.bestAccuracy) playerData.bestAccuracy = accuracy;
    if (won) playerData.gamesWon++;
    processProgression(xp);
    updateHighScore();
    savePlayerData();
    showGameOverScreen(accuracy, rating, xp);
    updatePlayerUI();
}


/* ============================================================
   32. ACCURACY & RATING
   ============================================================ */

function calculateAccuracy() {
    const judged = gameState.hitNotes + gameState.missedNotes;
    if (judged === 0) return 0;
    return (gameState.hitNotes / judged) * 100;
}

function calculateRating(accuracy) {
    const scoreFactor = gameState.score / 10000;
    const combinedScore = (accuracy * 0.7) + (scoreFactor * 30);
    if (accuracy >= 90 && combinedScore >= 80) return "S";
    if (accuracy >= 80 && combinedScore >= 65) return "A";
    if (accuracy >= 65 && combinedScore >= 50) return "B";
    if (accuracy >= 50 && combinedScore >= 35) return "C";
    if (accuracy >= 30) return "D";
    return "F";
}


/* ============================================================
   33. GAME OVER UI
   ============================================================ */

function showGameOverScreen(accuracy, rating, xp) {
    if (elements.finalScore) elements.finalScore.textContent = String(gameState.score);
    if (elements.finalCombo) elements.finalCombo.textContent = String(gameState.maxCombo);
    if (elements.finalAccuracy) elements.finalAccuracy.textContent = `${accuracy.toFixed(1)}%`;
    if (elements.finalTime) elements.finalTime.textContent = formatTime(gameState.elapsedTime);
    if (elements.finalDifficulty) elements.finalDifficulty.textContent = DIFFICULTIES[gameState.difficulty].displayName;
    if (elements.rating) {
        elements.rating.textContent = rating;
        const ratingColors = { 'S': '#ffe600', 'A': '#39ff88', 'B': '#00ffff', 'C': '#ff8a00', 'D': '#ff1744', 'F': '#77779d' };
        elements.rating.style.color = ratingColors[rating] || '#ffffff';
        elements.rating.style.textShadow = `0 0 20px ${ratingColors[rating] || '#ffffff'}`;
    }
    if (elements.xpEarned) elements.xpEarned.textContent = `+${xp} XP`;
    if (elements.xpRewardFill) elements.xpRewardFill.style.width = "100%";
    if (elements.gameOverMessage) {
        if (gameState.wonGame) {
            elements.gameOverMessage.textContent = "You conquered the rhythm! Excellent work!";
            elements.gameOverBadge.textContent = "★";
        } else {
            elements.gameOverMessage.textContent = "The pulse has ended. Try again!";
            elements.gameOverBadge.textContent = "☆";
        }
        const ratingMessages = {
            'S': 'PERFECT! You mastered the rhythm!',
            'A': 'Excellent! You really found the flow!',
            'B': 'Great job! Keep practicing for higher scores!',
            'C': 'Good effort! Try to chain more combos!',
            'D': 'Keep trying! Focus on hitting notes in the zone!',
            'F': 'Practice makes perfect! Try Practice Mode!'
        };
        if (ratingMessages[rating]) elements.gameOverMessage.textContent = ratingMessages[rating];
    }
    if (elements.achievementUnlocked) elements.achievementUnlocked.hidden = true;
    showGameOver();
}


/* ============================================================
   34. HIGH SCORE
   ============================================================ */

function updateHighScore() {
    const difficulty = gameState.difficulty;
    const currentHighScore = playerData.highScores[difficulty] || 0;
    if (gameState.score > currentHighScore) {
        playerData.highScores[difficulty] = gameState.score;
        savePlayerData();
        updateHighScoreUI();
    }
}


/* ============================================================
   35. XP SYSTEM
   ============================================================ */

function calculateXP(won) {
    let xp = 25;
    xp += Math.floor(gameState.score / 500);
    xp += Math.floor(gameState.maxCombo / 10);
    if (won) xp += 50;
    if (gameState.difficulty === "insane") xp += 40;
    else if (gameState.difficulty === "hard") xp += 25;
    else if (gameState.difficulty === "medium") xp += 10;
    if (gameState.isPracticeMode) xp = Math.floor(xp * 0.5);
    return Math.max(0, xp);
}

function processProgression(xp) {
    const oldLevel = playerData.level;
    playerData.xp += xp;
    let requiredXP = getXPRequiredForNextLevel();
    while (playerData.xp >= requiredXP) {
        playerData.xp -= requiredXP;
        playerData.level++;
        requiredXP = getXPRequiredForNextLevel();
    }
    savePlayerData();
    updatePlayerUI();
    if (playerData.level > oldLevel) showLevelUp(playerData.level);
}


/* ============================================================
   36. THEME UNLOCKS
   ============================================================ */

function updateThemeButtons() {
    const themeButtons = document.querySelectorAll("[data-theme]");
    themeButtons.forEach((button) => {
        const theme = button.dataset.theme;
        if (!theme) return;
        const isUnlocked = playerData.unlockedThemes.includes(theme);
        const isSelected = playerData.selectedTheme === theme;
        button.disabled = !isUnlocked;
        button.classList.toggle("is-selected", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
        const lockElement = button.querySelector(".theme-lock");
        if (lockElement) lockElement.textContent = isUnlocked ? "✓" : "🔒";
    });
}

function setupThemes() {
    const themeButtons = document.querySelectorAll("[data-theme]");
    themeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const theme = button.dataset.theme;
            if (theme && playerData.unlockedThemes.includes(theme)) {
                playerData.selectedTheme = theme;
                document.body.dataset.theme = theme;
                savePlayerData();
                updateThemeButtons();
            }
        });
    });
}

function showLevelUp(level) {
    if (elements.levelUpValue) elements.levelUpValue.textContent = `LEVEL ${level}`;
    if (elements.levelUpNotification) {
        elements.levelUpNotification.hidden = false;
        elements.levelUpNotification.classList.remove("level-up-show");
        void elements.levelUpNotification.offsetWidth;
        elements.levelUpNotification.classList.add("level-up-show");
        setTimeout(() => {
            elements.levelUpNotification.classList.remove("level-up-show");
            elements.levelUpNotification.hidden = true;
        }, 2000);
    }
    showFeedback(`LEVEL UP! ${level}`, "feedback-level-up");
    playComboSound();
}


/* ============================================================
   37. PAUSE SYSTEM
   ============================================================ */

function pauseGame() {
    if (!gameState.isPlaying || gameState.isPaused) return;
    gameState.isPaused = true;
    gameState.pausedAt = performance.now();
    document.body.classList.add("game-paused");
    showPause();
}

function resumeGame() {
    if (!gameState.isPlaying || !gameState.isPaused) return;
    const now = performance.now();
    gameState.totalPausedTime += now - gameState.pausedAt;
    gameState.isPaused = false;
    document.body.classList.remove("game-paused");
    gameState.lastFrameTime = now;
    showGame();
}

function restartGame() {
    cleanupGame();
    resetGameState();
    startGame();
}

function returnToMenu() {
    cleanupGame();
    resetGameState();
    showMenu();
    updatePlayerUI();
}

function handleVisibilityChange() {
    if (document.hidden && gameState.isPlaying && !gameState.isPaused) {
        pauseGame();
    }
}


/* ============================================================
   38. AUDIO ENGINE
   ============================================================ */

let audioContext = null;
let masterGain = null;
let musicGain = null;
let musicInterval = null;
let musicStep = 0;
let isMuted = false;

function startAudioEngine() {
    if (audioContext) {
        if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
        return;
    }
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioContext = new AudioContextClass();
        masterGain = audioContext.createGain();
        musicGain = audioContext.createGain();
        masterGain.gain.value = isMuted ? 0 : 0.7;
        musicGain.gain.value = 0.35;
        musicGain.connect(masterGain);
        masterGain.connect(audioContext.destination);
        if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    } catch (error) {
        console.warn("Could not initialize audio:", error);
    }
}

function playTone({ frequency, duration = 0.1, type = "sine", volume = 0.15, destination = null }) {
    if (isMuted || !audioContext || !masterGain) return;
    try {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        gain.gain.setValueAtTime(0, audioContext.currentTime);
        gain.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
        oscillator.connect(gain);
        gain.connect(destination || masterGain);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + duration + 0.02);
    } catch (error) {
        console.warn("Audio tone error:", error);
    }
}

function playPerfectSound() {
    playTone({ frequency: 880, duration: 0.12, type: "sine", volume: 0.2 });
    setTimeout(() => playTone({ frequency: 1320, duration: 0.15, type: "sine", volume: 0.15 }), 50);
}

function playGoodSound() {
    playTone({ frequency: 660, duration: 0.12, type: "triangle", volume: 0.16 });
}

function playMissSound() {
    playTone({ frequency: 120, duration: 0.22, type: "sawtooth", volume: 0.16 });
}

function playComboSound() {
    playTone({ frequency: 523, duration: 0.08, type: "square", volume: 0.1 });
    setTimeout(() => playTone({ frequency: 659, duration: 0.08, type: "square", volume: 0.1 }), 70);
    setTimeout(() => playTone({ frequency: 784, duration: 0.12, type: "square", volume: 0.12 }), 140);
}

function startMusic() {
    if (isMuted || !audioContext) return;
    if (musicInterval !== null) clearInterval(musicInterval);
    musicStep = 0;
    const melody = [220, 277, 330, 277, 247, 294, 370, 294, 196, 247, 294, 247, 220, 277, 330, 277];
    const bassNotes = [110, 110, 131, 131, 98, 98, 123, 123, 82, 82, 98, 98, 110, 110, 131, 131];
    musicInterval = setInterval(() => {
        if (!gameState.isPlaying || gameState.isPaused || isMuted) return;
        const melodyIndex = musicStep % melody.length;
        playTone({ frequency: melody[melodyIndex], duration: 0.18, type: "sawtooth", volume: 0.035, destination: musicGain });
        playTone({ frequency: bassNotes[melodyIndex], duration: 0.25, type: "square", volume: 0.045, destination: musicGain });
        if (musicStep % 4 === 0) playTone({ frequency: 55, duration: 0.3, type: "sine", volume: 0.06, destination: musicGain });
        musicStep++;
    }, 250);
}

function stopMusic() {
    if (musicInterval !== null) {
        clearInterval(musicInterval);
        musicInterval = null;
    }
    musicStep = 0;
}

function toggleMute() {
    isMuted = !isMuted;
    if (masterGain) masterGain.gain.value = isMuted ? 0 : 0.7;
    updateMuteUI();
    if (isMuted) stopMusic();
    else if (gameState.isPlaying && !gameState.isPaused) startMusic();
}

function updateMuteUI() {
    if (elements.menuMuteIcon) elements.menuMuteIcon.textContent = isMuted ? "🔇" : "🔊";
    if (elements.menuMuteLabel) elements.menuMuteLabel.textContent = isMuted ? "SOUND OFF" : "SOUND ON";
    if (elements.gameMuteIcon) elements.gameMuteIcon.textContent = isMuted ? "🔇" : "🔊";
    if (elements.menuMute) elements.menuMute.classList.toggle("muted", isMuted);
    if (elements.gameMute) elements.gameMute.classList.toggle("muted", isMuted);
}


/* ============================================================
   39. PARTICLE SYSTEM
   ============================================================ */

const particleState = {
    particles: [],
    animationFrame: null,
    lastTime: 0,
    maxParticles: 100,
    isActive: false
};

function initializeParticleCanvas() {
    const canvas = elements.particlesCanvas;
    if (!canvas) return;
    resizeParticleCanvas();
    window.addEventListener("resize", resizeParticleCanvas);
}

function resizeParticleCanvas() {
    const canvas = elements.particlesCanvas;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
}

function particleLoop(timestamp) {
    const canvas = elements.particlesCanvas;
    if (!canvas || !particleState.isActive) {
        particleState.animationFrame = null;
        return;
    }
    const context = canvas.getContext("2d");
    if (!context) return;
    const delta = Math.min(timestamp - particleState.lastTime, 50) / 16.67;
    particleState.lastTime = timestamp;
    context.clearRect(0, 0, canvas.width, canvas.height);
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    context.save();
    context.scale(scale, scale);
    for (let index = particleState.particles.length - 1; index >= 0; index--) {
        const particle = particleState.particles[index];
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;
        particle.vy += particle.gravity * delta;
        particle.life -= particle.decay * delta;
        particle.rotation += particle.rotationSpeed * delta;
        if (particle.life <= 0) {
            particleState.particles.splice(index, 1);
            continue;
        }
        context.save();
        context.globalAlpha = Math.max(0, particle.life);
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation);
        context.fillStyle = particle.color;
        context.shadowBlur = particle.glow;
        context.shadowColor = particle.color;
        context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
        context.restore();
    }
    context.restore();
    if (particleState.particles.length > 0) {
        particleState.animationFrame = requestAnimationFrame(particleLoop);
    } else {
        particleState.animationFrame = null;
        particleState.isActive = false;
    }
}

function addParticle({ x, y, vx, vy, size, color, life = 1, decay = 0.025, gravity = 0.1, glow = 12, rotationSpeed = 0 }) {
    if (particleState.particles.length >= particleState.maxParticles) return;
    particleState.particles.push({ x, y, vx, vy, size, color, life, decay, gravity, glow, rotation: Math.random() * Math.PI, rotationSpeed });
    if (particleState.animationFrame === null) {
        particleState.lastTime = performance.now();
        particleState.isActive = true;
        particleState.animationFrame = requestAnimationFrame(particleLoop);
    }
}

function createParticleBurst(note, type) {
    if (!note || !note.element) return;
    const rect = note.element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const color = type === "perfect" ? "#ffd700" : "#00ffff";
    const count = type === "perfect" ? 18 : 10;
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 5;
        addParticle({
            x: centerX, y: centerY,
            vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
            size: 2 + Math.random() * 5, color,
            life: 0.7 + Math.random() * 0.3, decay: 0.025, gravity: 0.08, glow: 14
        });
    }
}

function createMissParticles(note) {
    if (!note || !note.element) return;
    const rect = note.element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    for (let i = 0; i < 8; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 3;
        addParticle({
            x, y,
            vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
            size: 3 + Math.random() * 3, color: "#ff1744",
            life: 0.7, decay: 0.035, gravity: 0.05, glow: 15
        });
    }
}

function clearParticles() {
    particleState.particles.length = 0;
    particleState.isActive = false;
    const canvas = elements.particlesCanvas;
    if (canvas) {
        const context = canvas.getContext("2d");
        if (context) context.clearRect(0, 0, canvas.width, canvas.height);
    }
}


/* ============================================================
   40. BEAT EFFECTS
   ============================================================ */

let lastBeatSecond = -1;

function updateBeatEffects() {
    const second = Math.floor(gameState.elapsedTime / 500);
    if (second === lastBeatSecond) return;
    lastBeatSecond = second;
    if (!elements.gameScreen) return;
    elements.gameScreen.classList.remove("beat-pulse");
    void elements.gameScreen.offsetWidth;
    elements.gameScreen.classList.add("beat-pulse");
    setTimeout(() => elements.gameScreen.classList.remove("beat-pulse"), 150);
}


/* ============================================================
   41. MODALS
   ============================================================ */

function openHowToPlay() {
    if (elements.howToPlayModal) elements.howToPlayModal.hidden = false;
}

function closeHowToPlayModal() {
    if (elements.howToPlayModal) elements.howToPlayModal.hidden = true;
}

function openAchievements() {
    if (elements.achievementsModal) elements.achievementsModal.hidden = false;
}

function closeAchievementsModal() {
    if (elements.achievementsModal) elements.achievementsModal.hidden = true;
}


/* ============================================================
   42. EVENT LISTENERS
   ============================================================ */

function setupEventListeners() {
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (elements.startGame) elements.startGame.addEventListener("click", () => startGame());
    if (elements.practiceMode) elements.practiceMode.addEventListener("click", () => startGame({ practiceMode: true }));
    if (elements.difficultyEasy) elements.difficultyEasy.addEventListener("click", () => selectDifficulty("easy"));
    if (elements.difficultyMedium) elements.difficultyMedium.addEventListener("click", () => selectDifficulty("medium"));
    if (elements.difficultyHard) elements.difficultyHard.addEventListener("click", () => selectDifficulty("hard"));
    if (elements.difficultyInsane) elements.difficultyInsane.addEventListener("click", () => selectDifficulty("insane"));
    if (elements.howToPlay) elements.howToPlay.addEventListener("click", openHowToPlay);
    if (elements.closeHowToPlay) elements.closeHowToPlay.addEventListener("click", closeHowToPlayModal);
    if (elements.closeHowToPlayAction) elements.closeHowToPlayAction.addEventListener("click", closeHowToPlayModal);
    if (elements.achievementsToggle) elements.achievementsToggle.addEventListener("click", openAchievements);
    if (elements.closeAchievements) elements.closeAchievements.addEventListener("click", closeAchievementsModal);
    if (elements.closeAchievementsAction) elements.closeAchievementsAction.addEventListener("click", closeAchievementsModal);
    if (elements.pauseGame) elements.pauseGame.addEventListener("click", pauseGame);
    if (elements.resumeGame) elements.resumeGame.addEventListener("click", resumeGame);
    if (elements.restartGame) elements.restartGame.addEventListener("click", restartGame);
    if (elements.pauseQuit) elements.pauseQuit.addEventListener("click", returnToMenu);
    if (elements.quitGame) elements.quitGame.addEventListener("click", returnToMenu);
    if (elements.playAgain) elements.playAgain.addEventListener("click", restartGame);
    if (elements.gameOverMenu) elements.gameOverMenu.addEventListener("click", returnToMenu);
    if (elements.menuMute) elements.menuMute.addEventListener("click", toggleMute);
    if (elements.gameMute) elements.gameMute.addEventListener("click", toggleMute);
    setupTouchControls();
    setupThemes();
}


/* ============================================================
   43. INITIALIZATION
   ============================================================ */

function initializeApplication() {
    showMenu();
    selectDifficulty(gameState.difficulty || "medium");
    updatePlayerUI();
    updateMuteUI();
    updateThemeButtons();
    initializeParticleCanvas();
    setupEventListeners();
    console.log("Neon Pulse initialized successfully!");
}

window.addEventListener("pagehide", () => {
    cleanupGame();
    stopMusic();
    savePlayerData();
});

initializeApplication();