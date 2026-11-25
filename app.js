// app.js - ADHD Five-Minute Reset Webapp
// Local-first, offline, no servers, JSON backup in localStorage

// Initial default task list
const DEFAULT_TASKS = [
  'Deep breathing × 5 minutes',
  'Quick stretch routine',
  'Tidy one small area',
  'Water break & hydrate',
  'Note one thing you\'re grateful for',
  'Look out the window and reset'
];

// Storage key
const STORAGE_KEY = 'adhd-five-minute-reset';

// Application state
let state = {
  tasks: [],
  timerRunning: false,
  timeRemaining: 300, // 5 minutes in seconds
  timerInterval: null
};

// Load state from localStorage, fall back to defaults
function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      state.tasks = parsed.tasks || [...DEFAULT_TASKS];
      state.timerRunning = parsed.timerRunning !== undefined ? parsed.timerRunning : false;
      state.timeRemaining = parsed.timeRemaining !== undefined ? Math.max(0, parsed.timeRemaining) : 300;
    } catch (e) {
      // Corrupted storage — reset cleanly
      state = { tasks: [...DEFAULT_TASKS], timerRunning: false, timeRemaining: 300, timerInterval: null };
    }
  } else {
    state = { tasks: [...DEFAULT_TASKS], timerRunning: false, timeRemaining: 300, timerInterval: null };
  }
  // If timer has expired, make sure it's not running
  if (state.timeRemaining <= 0) state.timerRunning = false;
}

// Persist state to localStorage as JSON
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      tasks: state.tasks,
      timerRunning: state.timerRunning,
      timeRemaining: state.timeRemaining
    }));
  } catch (e) {
    // localStorage full or blocked — silently continue; app still works in-memory
  }
}

// Render the task list into the DOM
function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';
  state.tasks.forEach((task, i) => {
    const li = document.createElement('li');
    li.textContent = task;
    li.dataset.index = i;
    li.style.cursor = 'pointer';
    li.style.transition = 'background 0.15s';
    li.addEventListener('click', () => selectTask(i));
    list.appendChild(li);
  });
}

// Select a task from the list (highlight/notify)
function selectTask(index) {
  if (index < 0 || index >= state.tasks.length) return;
  const chosen = state.tasks[index];
  // Gentle feedback: briefly change text color
  const el = document.querySelector(`[data-index="${index}"]`);
  if (el) {
    el.style.color = '#2b7a2b';
    setTimeout(() => { el.style.color = ''; }, 300);
  }
  console.log('Selected task:', chosen);
}

// Start the 5-minute timer
function startTimer() {
  if (state.timerRunning) return;
  state.timerRunning = true;
  state.timeRemaining = 300; // reset to 5:00
  saveState();
  updateControlButtons();

  const display = document.getElementById('timerDisplay');
  state.timerInterval = setInterval(() => {
    state.timeRemaining--;
    const mins = Math.floor(state.timeRemaining / 60);
    const secs = state.timeRemaining % 60;
    display.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

    // Gentle end-of-timer feedback — subtle color shift
    if (state.timeRemaining <= 0) {
      clearInterval(state.timerInterval);
      state.timerRunning = false;
      state.timeRemaining = 300;
      saveState();
      updateControlButtons();
      // Flash green for a moment to signal completion
      display.style.color = '#2b7a2b';
      setTimeout(() => { display.style.color = ''; }, 800);
    }
    saveState();
  }, 1000);
}

// Stop the timer and reset to 5:00
function stopTimer() {
  clearInterval(state.timerInterval);
  state.timerRunning = false;
  state.timeRemaining = 300;
  const display = document.getElementById('timerDisplay');
  display.textContent = '5:00';
  display.style.color = '';
  saveState();
  updateControlButtons();
}

// Update start/stop button states
function updateControlButtons() {
  const startBtn = document.getElementById('startBtn');
  const stopBtn = document.getElementById('stopBtn');

  if (state.timerRunning) {
    startBtn.disabled = true;
    stopBtn.disabled = false;
  } else {
    startBtn.disabled = false;
    stopBtn.disabled = true;
  }
}

// Initialize the app when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderTasks();
  document.getElementById('timerDisplay').textContent = state.timeRemaining === 300 && !state.timerRunning ? '5:00' : `${Math.floor(state.timeRemaining / 60)}:${state.timeRemaining % 60 < 10 ? '0' : ''}${state.timeRemaining % 60}`;
  updateControlButtons();

  // Start button
  document.getElementById('startBtn').addEventListener('click', startTimer);

  // Stop button
  document.getElementById('stopBtn').addEventListener('click', stopTimer);

  // Add custom task
  document.getElementById('addTaskBtn').addEventListener('click', () => {
    const task = prompt('Enter a new 5-minute task:');
    if (task && task.trim()) {
      state.tasks.push(task.trim());
      saveState();
      renderTasks();
    }
  });
});