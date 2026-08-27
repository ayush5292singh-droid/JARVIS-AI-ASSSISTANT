const input = document.getElementById("commandInput");
const micButton = document.getElementById("micButton");
const sendButton = document.getElementById("sendButton");
const response = document.getElementById("response");
const state = document.getElementById("state");
const jarvis = document.getElementById("jarvis");
const hiddenScreen = document.getElementById("hiddenScreen");
const showButton = document.getElementById("showButton");
const orb = document.getElementById("orb");


// ================================
// SPEAK
// ================================

function speak(text) {

    if (!("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.rate = 0.9;
    speech.pitch = 0.9;

    speech.onstart = () => {
        state.textContent = "SPEAKING";
    };

    speech.onend = () => {
        state.textContent = "STANDBY";
    };

    speechSynthesis.speak(speech);
}


// ================================
// RESPONSE
// ================================

function reply(text) {
    response.textContent = text;
}


// ================================
// OPEN URL
// ================================

function openURL(url) {

    // Use the current browser tab.
    // This avoids popup blocking.

    window.location.href = url;
}


// ================================
// OPEN WEBSITE
// ================================

function openWebsite(site) {

    site = site.trim();

    if (!site) {
        reply("Tell me which website to open.");
        speak("Tell me which website to open.");
        return;
    }

    const lower = site.toLowerCase();

    const websites = {

        "google":
        "https://www.google.com",

        "youtube":
        "https://www.youtube.com",

        "chatgpt":
        "https://chatgpt.com",

        "github":
        "https://github.com",

        "instagram":
        "https://www.instagram.com",

        "facebook":
        "https://www.facebook.com",

        "wikipedia":
        "https://www.wikipedia.org",

        "gmail":
        "https://mail.google.com",

        "reddit":
        "https://www.reddit.com",

        "nasa":
        "https://www.nasa.gov",

        "pw":
        "https://www.pw.live",

        "physics wallah":
        "https://www.pw.live",

        "amazon":
        "https://www.amazon.in"
    };


    // Known website

    if (websites[lower]) {

        reply("Opening " + site);
        speak("Opening " + site);

        openURL(websites[lower]);

        return;
    }


    // Direct URL

    let url = site;

    if (
        !url.startsWith("http://") &&
        !url.startsWith("https://")
    ) {

        url = "https://" + url;
    }


    // If it looks like a URL

    if (
        site.includes(".") ||
        site.startsWith("http://") ||
        site.startsWith("https://")
    ) {

        reply("Opening " + site);
        speak("Opening " + site);

        openURL(url);

        return;
    }


    // Unknown website name:
    // Find it using Google

    reply("Finding " + site);
    speak("Finding " + site);

    const google =
        "https://www.google.com/search?q=" +
        encodeURIComponent(
            site + " official website"
        );

    openURL(google);
}


// ================================
// GOOGLE SEARCH
// ================================

function searchGoogle(query) {

    query = query.trim();

    if (!query) {

        reply("What should I search?");
        speak("What should I search?");

        return;
    }


    reply(
        "Searching for " + query
    );

    speak(
        "Searching for " + query
    );


    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(query);


    openURL(url);
}


// ================================
// CALCULATOR
// ================================

function calculate(expression) {

    expression =
        expression
        .replace(/times/gi, "*")
        .replace(/multiplied by/gi, "*")
        .replace(/plus/gi, "+")
        .replace(/minus/gi, "-")
        .replace(/divided by/gi, "/");

    if (
        !/^[0-9+\-*/().%\s]+$/.test(expression)
    ) {

        reply("I couldn't calculate that.");
        speak("I couldn't calculate that.");

        return;
    }


    try {

        const answer =
            Function(
                '"use strict";return (' +
                expression +
                ')'
            )();


        reply(
            expression +
            " equals " +
            answer
        );

        speak(
            expression +
            " equals " +
            answer
        );

    } catch {

        reply("I couldn't calculate that.");
        speak("I couldn't calculate that.");
    }
}


// ================================
// HIDE
// ================================

function hideJarvis() {

    speechSynthesis.cancel();

    jarvis.style.display = "none";

    hiddenScreen.style.display = "flex";
}


// ================================
// SHOW
// ================================

function showJarvis() {

    hiddenScreen.style.display = "none";

    jarvis.style.display = "block";

    reply("JARVIS systems restored.");

    speak("JARVIS systems restored.");
}


// ================================
// PROCESS COMMAND
// ================================

function processCommand(command) {

    let text = command.trim();

    if (!text) return;


    // Remove wake words

    text = text.replace(
        /^hey jarvis[\s,]*/i,
        ""
    );

    text = text.replace(
        /^jarvis[\s,]*/i,
        ""
    );


    const lower =
        text.toLowerCase();


    // ----------------------------
    // OPEN
    // ----------------------------

    if (
        lower.startsWith("open ")
    ) {

        openWebsite(
            text.substring(5)
        );

        return;
    }


    // ----------------------------
    // SEARCH GOOGLE
    // ----------------------------

    if (
        lower.startsWith(
            "search google "
        )
    ) {

        searchGoogle(
            text.substring(14)
        );

        return;
    }


    // ----------------------------
    // SEARCH
    // ----------------------------

    if (
        lower.startsWith("search ")
    ) {

        searchGoogle(
            text.substring(7)
        );

        return;
    }


    // ----------------------------
    // CALCULATE
    // ----------------------------

    if (
        lower.startsWith("calculate ")
    ) {

        calculate(
            text.substring(10)
        );

        return;
    }


    // ----------------------------
    // TIME
    // ----------------------------

    if (
        lower === "time" ||
        lower.includes("what time")
    ) {

        const time =
            new Date().toLocaleTimeString(
                [],
                {
                    hour: "2-digit",
                    minute: "2-digit"
                }
            );

        reply(
            "The time is " + time
        );

        speak(
            "The time is " + time
        );

        return;
    }


    // ----------------------------
    // DATE
    // ----------------------------

    if (
        lower === "date" ||
        lower.includes("today")
    ) {

        const date =
            new Date().toLocaleDateString(
                [],
                {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                }
            );

        reply(
            "Today is " + date
        );

        speak(
            "Today is " + date
        );

        return;
    }


    // ----------------------------
    // BACK
    // ----------------------------

    if (
        lower === "go back" ||
        lower === "back"
    ) {

        history.back();

        return;
    }


    // ----------------------------
    // DISAPPEAR
    // ----------------------------

    if (
        lower === "disappear" ||
        lower === "go away" ||
        lower === "hide yourself"
    ) {

        hideJarvis();

        return;
    }


    // ----------------------------
    // SHOW
    // ----------------------------

    if (
        lower === "show yourself" ||
        lower === "come back"
    ) {

        showJarvis();

        return;
    }


    // ----------------------------
    // STOP
    // ----------------------------

    if (
        lower === "stop" ||
        lower === "stop speaking"
    ) {

        speechSynthesis.cancel();

        state.textContent = "STANDBY";

        reply("Stopped.");

        return;
    }


    // ----------------------------
    // HELLO
    // ----------------------------

    if (
        lower === "hi" ||
        lower === "hello"
    ) {

        reply(
            "Hello. How can I help you?"
        );

        speak(
            "Hello. How can I help you?"
        );

        return;
    }


    // ----------------------------
    // ANY OTHER QUESTION
    // ----------------------------

    searchGoogle(text);
}


// ================================
// MANUAL COMMAND
// ================================

sendButton.addEventListener(
    "click",
    () => {

        const command =
            input.value.trim();

        if (!command) return;

        processCommand(command);

    }
);


// ================================
// ENTER
// ================================

input.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            const command =
                input.value.trim();

            if (!command) return;

            processCommand(command);
        }
    }
);


// ================================
// VOICE
// ================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


let recognition = null;

let listening = false;


if (SpeechRecognition) {

    recognition =
        new SpeechRecognition();


    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.onstart = () => {

        listening = true;

        jarvis.classList.add(
            "listening"
        );

        state.textContent =
            "LISTENING";

        reply(
            "Listening..."
        );
    };


    recognition.onresult = event => {

        const spoken =
            event.results[0][0]
            .transcript
            .trim();


        // Put speech into input

        input.value = spoken;


        // ⭐ DIRECTLY EXECUTE

        processCommand(spoken);
    };


    recognition.onerror = event => {

        console.log(
            "Speech error:",
            event.error
        );

        reply(
            "I couldn't hear that. Try again."
        );
    };


    recognition.onend = () => {

        listening = false;

        jarvis.classList.remove(
            "listening"
        );

        state.textContent =
            "STANDBY";
    };

}


// ================================
// START LISTENING
// ================================

function startListening() {

    if (!recognition) {

        reply(
            "Voice recognition is not supported here."
        );

        return;
    }


    if (listening) {

        recognition.stop();

        return;
    }


    try {

        recognition.start();

    } catch (error) {

        console.log(error);

    }
}


// ================================
// MIC
// ================================

micButton.addEventListener(
    "click",
    startListening
);


// ================================
// ORB
// ================================

orb.addEventListener(
    "click",
    startListening
);


// ================================
// SHOW
// ================================

showButton.addEventListener(
    "click",
    showJarvis
);
