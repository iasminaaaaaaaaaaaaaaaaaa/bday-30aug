const enterButton = document.getElementById("enter");
const discoBall = document.getElementById("Disco");
const music = document.getElementById("music");
const frame = document.getElementById("frame");
const memorySlide = document.getElementById("memorySlide");
const slideImage = document.getElementById("slideImage");
const slideText = document.getElementById("slideText");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

const images = [
  "first.jpeg",
  "second.jpeg",
  "third.jpeg",
  "forth.jpeg",
  "fifth.jpeg",
  "sixth.jpeg",
  "seventh.jpeg"
];

const captions = [
  "the best girl",
  "you were the starting point of everything good",
  "always making me smile",
  "a heart like no other",
  "such a cute girl",
  "you make my day brighter with every text",
  " ring ding dong ring ding dong ring di gi ring di gi ring ding ding ring ding dong ring ding dong ring di gi ring di gi ring ding ding ring ding dong ring ding dong ring di gi ring di gi ring ding ding ring ding dong ring ding dong ring di gi ring di gi ring ding ding"
];

let memoryIndex = 0;
let revealIndex = 0;

function updateMemory() {
  if (!slideImage || !slideText) return;

  slideImage.src = images[memoryIndex];
  slideText.textContent = captions[memoryIndex];
}

function advanceMemory() {
  memoryIndex = (memoryIndex + 1) % images.length;
  updateMemory();

  if (memoryIndex === 0) {
    switchToPage2();
  }
}

const startExperience = async () => {
  document.body.classList.add("reveal-text");
  updateMemory();

  if (music) {
    try {
      music.volume = 1;
      music.currentTime = 0;
      await music.play();
    } catch (error) {
      console.log("Audio needs a user gesture to start:", error);
    }
  }

  if (enterButton) {
    enterButton.style.display = "none";
  }

  if (discoBall) {
    discoBall.classList.add("show");
  }
};

if (enterButton) {
  enterButton.addEventListener("click", startExperience);
}

if (discoBall) {
  discoBall.addEventListener("click", startExperience);
}

if (memorySlide) {
  memorySlide.addEventListener("click", advanceMemory);
}

if (slideImage) slideImage.addEventListener('click', advanceMemory);
if (slideText) slideText.addEventListener('click', advanceMemory);

if (frame) {
  const frames = [
    "second.jpeg",
    "frame2.png",
    "frame3.png"
  ];

  let frameIndex = 0;

  frame.addEventListener("click", () => {
    frameIndex = (frameIndex + 1) % frames.length;
    frame.src = frames[frameIndex];
  });
}

function fadeOutMusic() {
  return new Promise((resolve) => {
    if (!music) return resolve();

    let volume = music.volume || 1;

    const fade = setInterval(() => {
      volume = Math.max(0, volume - 0.05);
      music.volume = volume;

      if (volume <= 0) {
        clearInterval(fade);
        music.pause();
        music.currentTime = 0;
        resolve();
      }
    }, 200);
  });
}

async function switchToPage2() {
  await fadeOutMusic();

  if (page1) page1.style.display = "none";
  if (page2) page2.style.display = "block";

  if (document.body.classList.contains('page1-bg')) {
    document.body.classList.remove('page1-bg');
  }
  document.body.classList.add('page2-bg');

  const music2 = document.getElementById("music2");
  if (music2) {
    try {
      music2.volume = 0.8;
      music2.currentTime = 0;
      await music2.play();
    } catch (err) {
      console.log("music2 failed to play (needs user gesture):", err);
    }
  }

  // reveal images inside #page2 one-by-one on clicks
  if (page2) {
    const revealImgs = Array.from(page2.querySelectorAll('.fade-img'));
    revealIndex = 0;

    const revealHandler = (e) => {
      // if there are images left to reveal, show the next one
      if (revealIndex < revealImgs.length) {
        revealImgs[revealIndex].classList.add('show');
        revealIndex += 1;
        e.stopPropagation();
        return;
      }
      // all revealed -> remove handler
      page2.removeEventListener('click', revealHandler);
    };

    // attach to the page2 container so clicking anywhere reveals the next image
    page2.addEventListener('click', revealHandler);
  }
}


