const quotes = [
  { text: "The wound is the place where the light enters you.", author: "Rumi" },
  { text: "Do the one thing you think you cannot do. Fail at it. Try again.", author: "Oprah Winfrey" },
  { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
  { text: "The only way out is through.", author: "Robert Frost" },
  { text: "Small daily improvements are the key to staggering long-term results.", author: "James Clear" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "A year from now you may wish you had started today.", author: "Karen Lamb" },
  { text: "Courage is not the absence of fear, but the triumph over it.", author: "Nelson Mandela" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" }
];

const card = document.getElementById("card");
const quoteText = document.getElementById("quoteText");
const generateBtn = document.getElementById("generateBtn");

let lastIndex = -1;

function pickIndex() {
  if (quotes.length === 1) return 0;
  let i;
  do {
    i = Math.floor(Math.random() * quotes.length);
  } while (i === lastIndex);
  return i;
}

function generateQuote() {
  const index = pickIndex();
  lastIndex = index;
  const { text } = quotes[index];

  card.classList.remove("is-flipping");
  // force reflow so the animation can retrigger
  void card.offsetWidth;
  card.classList.add("is-flipping");

  window.setTimeout(() => {
    quoteText.textContent = text;
  }, 180);
}

generateBtn.addEventListener("click", generateQuote);