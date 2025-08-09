let timeLeft = 15 * 60;
let timerStarted = false;
let interval;

const countdownEl = document.getElementById("countdown");
const waterEl = document.getElementById("waterFill");
const startBtn = document.getElementById("startButton");
const timerBox = document.getElementById("timerBox");

function speakReminder(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    let voices = speechSynthesis.getVoices();

    if (!voices.length) {
      speechSynthesis.onvoiceschanged = () => {
        voices = speechSynthesis.getVoices();
        setVoice();
        speechSynthesis.speak(utterance);
      };
    } else {
      setVoice();
      speechSynthesis.speak(utterance);
    }

    function setVoice() {
      const femaleVoices = voices.filter(voice =>
        voice.name.toLowerCase().includes('female') ||
        voice.name.toLowerCase().includes('zira') ||
        voice.name.toLowerCase().includes('susan') ||
        voice.name.toLowerCase().includes('karen') ||
        voice.name.toLowerCase().includes('victoria')
      );
      if (femaleVoices.length > 0) {
        utterance.voice = maleVoices[0];
      } else if (voices.length > 0) {
        utterance.voice = voices[0];
      }
      utterance.pitch = 1.2;
      utterance.rate = 1;
    }
  }
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateTimer() {
  timeLeft--;

  countdownEl.textContent = formatTime(timeLeft);

  const percentage = 100 - (timeLeft / (15 * 60)) * 100;
  waterEl.style.height = `${percentage}%`;

  if (timeLeft <= 0) {
    clearInterval(interval);
    alert("🚰 Time to drink water!");
    speakReminder("It's time to drink water!");
    timeLeft = 15 * 60;
    countdownEl.textContent = formatTime(timeLeft);
    waterEl.style.height = "0%";
    interval = setInterval(updateTimer, 1000);
  }
}

startBtn.addEventListener("click", () => {
  if (!timerStarted) {
    timerStarted = true;
    speakReminder("Drink water and stay hydrated!");
    startBtn.style.display = "none";
    timerBox.style.display = "block";
    countdownEl.textContent = formatTime(timeLeft);
    interval = setInterval(updateTimer, 1000);
  }
});
