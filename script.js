// ============================
// Text-to-Speech App
// ============================

// Speech synthesis instance
let speech = new SpeechSynthesisUtterance();

// DOM elements
const btn = document.getElementById('btn');
const txtArea = document.getElementById('txt');
const voiceSlc = document.getElementById('slc');

// Voices array
let voices = [];

/**
 * Load available voices into the <select> dropdown
 */
function loadVoices() {
  voices = window.speechSynthesis.getVoices();

  // Clear existing options
  voiceSlc.innerHTML = "";

  // Populate dropdown
  voices.forEach((voice, i) => {
    voiceSlc.options[i] = new Option(`${voice.name} (${voice.lang})`, i);
  });

  // Set default voice
  if (voices.length > 0) {
    speech.voice = voices[0];
  }
}

// Some browsers fire "voiceschanged" after async load
window.speechSynthesis.onvoiceschanged = loadVoices;

// Call once in case voices are already available
loadVoices();

/**
 * Handle button click → Speak the text
 */
btn.addEventListener('click', () => {
  // Set speech text
  speech.text = txtArea.value;

  // Use selected voice
  speech.voice = voices[voiceSlc.value];

  // Speak!
  window.speechSynthesis.speak(speech);
});

