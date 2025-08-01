let micBtn = document.querySelector("#btn");
let visualizer = document.querySelector("#voice");

let qaData = [];

// Load data.json
fetch("data.json")
    .then(res => res.json())
    .then(data => {
        qaData = data;
    });

function speakOut(text) {
    if ('speechSynthesis' in window) {
        let speech = new SpeechSynthesisUtterance(text);
        speech.rate = 1;
        speech.pitch = 1;
        speech.volume = 1;
        speech.lang = "hi-IN";
        window.speechSynthesis.speak(speech);
    } else {
        alert("Speech Synthesis not supported in this browser.");
    }
}

function greetUser() {
    let currentTime = new Date();
    let hour = currentTime.getHours();
    if (hour >= 0 && hour < 12) {
        speakOut("Good morning sir");
    } else if (hour >= 12 && hour < 16) {
        speakOut("Good afternoon sir");
    } else {
        speakOut("Good evening sir");
    }
}

window.addEventListener('load', () => {
    greetUser();

});

let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let listener = new SpeechRecognition();
listener.continuous = false;
listener.interimResults = false;

listener.onresult = function(event) {
    let index = event.resultIndex;
    let transcript = event.results[index][0].transcript;
    processCommand(transcript.toLowerCase());
    
    // Stop mic after one command (to show button back)
    listener.stop();
};

listener.onend = function () {
    micBtn.style.display = "none"; // Button hamesha hide rahe
    visualizer.style.display = "block"; // GIF always visible
    listener.start(); // Auto restart mic
};

micBtn.addEventListener("click", () => {
    micBtn.style.display = "none";
    visualizer.style.display = "block";
    listener.start();
});

function processCommand(query) {
    const match = qaData.find(qa => query.includes(qa.question.toLowerCase()));
    if (match) {
        speakOut(match.answer);
        return;
    }

    if (query.includes("hello") || query.includes("hey")) {
        speakOut("Hello sir, what can I help you with?");
    }
    else if (query.includes("open youtube")) {
        speakOut("Opening YouTube...");
        window.open("https://www.youtube.com");
    }
    else if (query.includes("open google")) {
        speakOut("Opening Google...");
        window.open("https://www.google.com");
    }
    else if (query.includes("open facebook")) {
        speakOut("Opening Facebook...");
        window.open("https://www.facebook.com");
    }
    else if (query.includes("open instagram")) {
        speakOut("Opening Instagram...");
        window.open("https://www.instagram.com");
    }
    else if (query.includes("open calculator")) {
        speakOut("Opening calculator...");
        window.open("https://www.google.com/search?q=calculator");
    }
    else if (query.includes("open notepad")) {
        speakOut("Opening online notepad...");
        window.open("https://anotepad.com/");
    }
    else if (query.includes("open translator")) {
        speakOut("Opening Google Translate...");
        window.open("https://translate.google.com/");
    }
    else if (query.includes("open gmail")) {
        speakOut("Opening Gmail...");
        window.open("https://mail.google.com/");
    }
    else if (query.includes("open maps")) {
        speakOut("Opening Google Maps...");
        window.open("https://www.google.com/maps");
    }
    else if (query.includes("open weather")) {
        speakOut("Opening Weather Report...");
        window.open("https://www.google.com/search?q=weather");
    }
    else if (query.includes("open news")) {
        speakOut("Opening News...");
        window.open("https://news.google.com/");
    }
    else if (query.includes("open files")) {
        speakOut("Trying to open files...");
        window.location.href = "file:///home/shahid/Documents/";
    }
    else {
        let cleanedQuery = query.replace("noa", "").replace("noah", "");
        speakOut("This is what I found on the internet regarding " + cleanedQuery);
        window.open(`https://www.google.com/search?q=${encodeURIComponent(cleanedQuery)}`);
    }
}
