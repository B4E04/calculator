let display = document.getElementById('display');
let historyList = document.getElementById('history-list');
let history = JSON.parse(localStorage.getItem('calcHistory')) || [];

const themeToggle = document.getElementById('theme-toggle');
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// Set tema saat halaman dimuat
document.body.classList.toggle('dark-mode', isDarkMode);
themeToggle.textContent = isDarkMode ? '☀️' : '🌙';

function appendToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteChar() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);
        // Tambahkan ke histori
        history.push(`${expression} = ${result}`);
        localStorage.setItem('calcHistory', JSON.stringify(history));
        updateHistory();
        display.value = result;
    } catch (e) {
        display.value = 'Error';
    }
}

function updateHistory() {
    historyList.innerHTML = '';
    for (let i = history.length - 1; i >= 0; i--) {
        const li = document.createElement('li');
        li.textContent = history[i];
        historyList.appendChild(li);
    }
}

function clearHistory() {
    history = [];
    localStorage.removeItem('calcHistory');
    updateHistory();
}

// Toggle tema
themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    localStorage.setItem('darkMode', isDarkMode);
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// Muat histori saat halaman dimuat
updateHistory();