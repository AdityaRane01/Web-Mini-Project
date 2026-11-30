let passages = [
  "Six slippery snails slid slowly southward across the shiny silver sidewalk while seven swift sparrows watched silently from the shaky wooden fence above.",
  "Peter Piper picked a peck of pickled peppers, yet nobody could quickly explain how many crisp green peppers Peter actually packed into his purple basket.",
  "How much wood would a woodchuck chuck if a weary woodchuck could cheerfully chuck weathered willow wood through the windy autumn afternoon?",
  "Betty Botter bought a bit of bitter butter, then quickly realized that blending better butter into her baking batter would make the biscuits taste far sweeter.",
  "A quirky wizard quietly mixed exotic quartz, fizzing liquids, and frozen blackberries inside a bronze cauldron while jotting dizzying equations on wrinkled parchment.",
  "She sells shimmering seashells by the stormy seashore, carefully sorting spirals, speckled scallops, and smooth stones before the sudden evening tide rolls in.",
  "Twelve clumsy clockmakers clumsily calibrated clicking copper clocks, constantly checking whether crisp quarter-hour chimes matched the quiet courtyard bell.",
  "While brisk breezes blew between towering bamboo branches, twenty-four curious travelers scribbled complex directions, checked their compasses, and crossed the creaky bridge."
];

let passage = "";
let time = 60;
let timer = null;

// 1. Pick a random passage and reset the screen
function restart() {
  clearInterval(timer);
  timer = null;
  time = 60;

  let randomIndex = Math.floor(Math.random() * passages.length);
  passage = passages[randomIndex];

  document.getElementById("sentence").innerText = passage;
  document.getElementById("input").value = "";
  document.getElementById("input").readOnly = false;
  document.getElementById("time").innerText = 60;
  document.getElementById("wpm").innerText = 0;
  document.getElementById("accuracy").innerText = 0;
  document.getElementById("message").innerText = "Start typing!";
}

// 2. Start the timer (runs countDown every 1 second)
function start() {
  if (timer == null) {
    timer = setInterval(countDown, 1000);
  }
}

// 3. Subtract 1 second each time
function countDown() {
  time = time - 1;
  document.getElementById("time").innerText = time;

  if (time == 0) {
    clearInterval(timer);
    document.getElementById("input").readOnly = true;
    document.getElementById("message").innerText = "Time Over!";
  }
}

// 4. Color letters green/red and calculate WPM & Accuracy
function check() {
  start();

  let typed = document.getElementById("input").value;
  let result = "";
  let correct = 0;

  for (let i = 0; i < passage.length; i++) {
    if (i >= typed.length) {
      result += passage[i];
    } else if (typed[i] == passage[i]) {
      result += "<span class='green'>" + passage[i] + "</span>";
      correct++;
    } else {
      result += "<span class='red'>" + passage[i] + "</span>";
    }
  }

  document.getElementById("sentence").innerHTML = result;

  if (typed.length > 0) {
    let accuracy = Math.round((correct / typed.length) * 100);
    document.getElementById("accuracy").innerText = accuracy;
  }

  if (time < 60) {
    let words = correct / 5;
    let minutes = (60 - time) / 60;
    let wpm = Math.round(words / minutes);
    document.getElementById("wpm").innerText = wpm;
  }

  if (typed.length >= passage.length) {
    clearInterval(timer);
    document.getElementById("input").readOnly = true;
    document.getElementById("message").innerText = "Completed!";
  }
}

restart();