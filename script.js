// ==========================================
// JARVIS
// VOICE COMMANDS EXECUTE AUTOMATICALLY
// ==========================================


const jarvis =
  document.getElementById("jarvis");

const hiddenScreen =
  document.getElementById("hiddenScreen");

const orb =
  document.getElementById("orb");

const state =
  document.getElementById("state");

const response =
  document.getElementById("response");

const input =
  document.getElementById("commandInput");

const micButton =
  document.getElementById("micButton");

const sendButton =
  document.getElementById("sendButton");

const showButton =
  document.getElementById("showButton");


// ==========================================
// SPEAK
// ==========================================

function speak(text) {

  if (!("speechSynthesis" in window)) {
    return;
  }

  speechSynthesis.cancel();

  const voice =
    new SpeechSynthesisUtterance(text);

  voice.rate = 0.9;
  voice.pitch = 0.9;
  voice.volume = 1;

  voice.onstart = function () {
    state.textContent = "SPEAKING";
  };

  voice.onend = function () {
    state.textContent = "STANDBY";
  };

  speechSynthesis.speak(voice);
}


// ==========================================
// RESPONSE
// ==========================================

function reply(text) {
  response.textContent = text;
}


// ==========================================
// GOOGLE SEARCH
// ==========================================

function searchGoogle(query) {

  query = query.trim();

  if (!query) {

    reply("What would you like me to search?");

    speak(
      "What would you like me to search?"
    );

    return;
  }


  reply(
    "Searching Google for " + query
  );


  speak(
    "Searching Google for " + query
  );


  const url =
    "https://www.google.com/search?q=" +
    encodeURIComponent(query);


  setTimeout(function () {

    window.open(
      url,
      "_blank"
    );

  }, 500);
}


// ==========================================
// OPEN WEBSITE
// ==========================================

function openWebsite(site) {

  site = site.trim();

  if (!site) {

    reply(
      "Which website should I open?"
    );

    speak(
      "Which website should I open?"
    );

    return;
  }


  const name =
    site.toLowerCase();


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

  if (websites[name]) {

    reply(
      "Opening " + site
    );

    speak(
      "Opening " + site
    );


    setTimeout(function () {

      window.open(
        websites[name],
        "_blank"
      );

    }, 500);

    return;
  }


  // Direct URL

  if (
    name.includes(".") ||
    name.startsWith("http://") ||
    name.startsWith("https://")
  ) {

    let url = site;


    if (
      !url.startsWith("http://") &&
      !url.startsWith("https://")
    ) {

      url =
        "https://" + url;

    }


    reply(
      "Opening " + site
    );

    speak(
      "Opening " + site
    );


    setTimeout(function () {

      window.open(
        url,
        "_blank"
      );

    }, 500);

    return;
  }


  // Unknown website name

  reply(
    "Finding " + site
  );

  speak(
    "Finding " + site
  );


  const searchURL =
    "https://www.google.com/search?q=" +
    encodeURIComponent(
      site + " official website"
    );


  setTimeout(function () {

    window.open(
      searchURL,
      "_blank"
    );

  }, 500);
}


// ==========================================
// CALCULATOR
// ==========================================

function calculate(expression) {

  expression =
    expression.trim();


  if (
    !/^[0-9+\-*/().%\s]+$/.test(
      expression
    )
  ) {

    reply(
      "I can calculate basic mathematical expressions."
    );

    speak(
      "I can calculate basic mathematical expressions."
    );

    return;
  }


  try {

    const answer =
      Function(
        '"use strict"; return (' +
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

    reply(
      "I couldn't calculate that."
    );

    speak(
      "I couldn't calculate that."
    );

  }
}


// ==========================================
// HIDE
// ==========================================

function hideJarvis() {

  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
  }

  jarvis.style.display =
    "none";

  hiddenScreen.style.display =
    "flex";
}


// ==========================================
// SHOW
// ==========================================

function showJarvis() {

  hiddenScreen.style.display =
    "none";

  jarvis.style.display =
    "block";


  reply(
    "JARVIS systems restored."
  );

  speak(
    "JARVIS systems restored."
  );
}


// ==========================================
// GO BACK
// ==========================================

function goBack() {

  reply(
    "Going back."
  );

  speak(
    "Going back."
  );


  setTimeout(function () {

    history.back();

  }, 500);
}


// ==========================================
// COMMAND PROCESSOR
// ==========================================

function processCommand(command) {

  let text =
    command.trim();


  if (!text) {
    return;
  }


  // Remove Hey Jarvis / Jarvis

  text =
    text.replace(
      /^hey jarvis[\s,]*/i,
      ""
    );


  text =
    text.replace(
      /^jarvis[\s,]*/i,
      ""
    );


  const lower =
    text.toLowerCase();


  // HELLO

  if (
    lower === "hello" ||
    lower === "hi"
  ) {

    const answer =
      "Hello. How can I help you?";

    reply(answer);
    speak(answer);

    return;
  }


  // OPEN

  if (
    lower.startsWith("open ")
  ) {

    openWebsite(
      text.substring(5)
    );

    return;
  }


  // SEARCH GOOGLE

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


  // SEARCH

  if (
    lower.startsWith("search ")
  ) {

    searchGoogle(
      text.substring(7)
    );

    return;
  }


  // CALCULATE

  if (
    lower.startsWith(
      "calculate "
    )
  ) {

    calculate(
      text.substring(10)
    );

    return;
  }


  // TIME

  if (
    lower.includes("what time") ||
    lower === "time"
  ) {

    const time =
      new Date().toLocaleTimeString(
        [],
        {
          hour: "2-digit",
          minute: "2-digit"
        }
      );


    const answer =
      "The current time is " +
      time;


    reply(answer);
    speak(answer);

    return;
  }


  // DATE

  if (
    lower.includes("date") ||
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


    const answer =
      "Today is " +
      date;


    reply(answer);
    speak(answer);

    return;
  }


  // BACK

  if (
    lower === "go back" ||
    lower === "back"
  ) {

    goBack();

    return;
  }


  // DISAPPEAR

  if (
    lower === "disappear" ||
    lower === "go away" ||
    lower === "hide yourself"
  ) {

    hideJarvis();

    return;
  }


  // SHOW

  if (
    lower === "show yourself" ||
    lower === "come back"
  ) {

    showJarvis();

    return;
  }


  // STOP

  if (
    lower === "stop" ||
    lower === "stop speaking"
  ) {

    speechSynthesis.cancel();

    state.textContent =
      "STANDBY";

    reply(
      "Stopped."
    );

    return;
  }


  // HELP

  if (
    lower === "help" ||
    lower === "what can you do"
  ) {

    const answer =
      "I can search the web, open websites, calculate numbers, tell you the time and date, and respond to voice commands.";

    reply(answer);
    speak(answer);

    return;
  }


  // UNKNOWN QUESTION
  // Search it on Google

  searchGoogle(text);
}


// ==========================================
// MANUAL SEND
// ==========================================

sendButton.addEventListener(
  "click",
  function () {

    const command =
      input.value.trim();


    if (!command) {
      return;
    }


    processCommand(command);

    input.value = "";

  }
);


// ==========================================
// ENTER
// ==========================================

input.addEventListener(
  "keydown",
  function (event) {

    if (
      event.key === "Enter"
    ) {

      sendButton.click();

    }

  }
);


// ==========================================
// VOICE RECOGNITION
// ==========================================

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;


let recognition = null;

let listening = false;


if (SpeechRecognition) {

  recognition =
    new SpeechRecognition();


  recognition.lang =
    "en-IN";


  recognition.continuous =
    false;


  recognition.interimResults =
    false;


  recognition.onstart =
    function () {

      listening = true;

      jarvis.classList.add(
        "listening"
      );

      state.textContent =
        "LISTENING";

      reply(
        "I'm listening..."
      );
    };


  recognition.onresult =
    function (event) {

      const spokenText =
        event.results[0][0]
          .transcript;


      // ⭐ WRITE VOICE INTO BOX

      input.value =
        spokenText;


      // ⭐ AUTOMATICALLY EXECUTE

      setTimeout(function () {

        processCommand(
          spokenText
        );

        input.value = "";

      }, 250);

    };


  recognition.onerror =
    function (event) {

      console.log(
        "Voice error:",
        event.error
      );


      reply(
        "I couldn't hear you. Try again."
      );

    };


  recognition.onend =
    function () {

      listening = false;

      jarvis.classList.remove(
        "listening"
      );

      state.textContent =
        "STANDBY";

    };

}


// ==========================================
// START LISTENING
// ==========================================

function startListening() {

  if (!recognition) {

    reply(
      "Voice recognition is not supported in this browser."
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


// ==========================================
// MICROPHONE
// ==========================================

micButton.addEventListener(
  "click",
  startListening
);


// ==========================================
// TAP JARVIS CORE TO LISTEN
// ==========================================

orb.addEventListener(
  "click",
  startListening
);


// ==========================================
// SHOW BUTTON
// ==========================================

showButton.addEventListener(
  "click",
  showJarvis
);


// ==========================================
// STARTUP
// ==========================================

reply(
  "Systems ready."
);
