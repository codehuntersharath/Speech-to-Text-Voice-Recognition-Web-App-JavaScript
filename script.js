const recordBtn = document.getElementById("record-btn");
const transcriptDiv = document.getElementById("transcript");
const copyBtn = document.getElementById("copy-btn");
const saveBtn = document.getElementById("save-btn");
const clearBtn = document.getElementById("clear-btn");
let recognition;
let isRecording = false;

// Initialize SpeechRecognition
if ("webkitSpeechRecognition" in window) {
  recognition = new webkitSpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-US";
} else {
  alert("Speech recognition not supported in this browser. Try Chrome.");
}

// Function to handle real-time transcription
recognition.onresult = (event) => {
  let transcript = "";
  for (let i = event.resultIndex; i < event.results.length; i++) {
    transcript += event.results[i][0].transcript;
  }
  transcriptDiv.innerHTML = transcript;
};

// Toggle Recording
recordBtn.addEventListener("click", () => {
  if (isRecording) {
    recognition.stop();
    recordBtn.textContent = "Start Recording";
    recordBtn.classList.remove("recording");
  } else {
    recognition.start();
    recordBtn.textContent = "Stop Recording";
    recordBtn.classList.add("recording");
  }
  isRecording = !isRecording;
});

// Copy Transcript
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(transcriptDiv.innerText);
  alert("Text copied to clipboard!");
});

// Save Transcript
saveBtn.addEventListener("click", () => {
  const blob = new Blob([transcriptDiv.innerText], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "transcript.txt";
  link.click();
});

// Clear Transcript
clearBtn.addEventListener("click", () => {
  transcriptDiv.innerHTML = "";
});
