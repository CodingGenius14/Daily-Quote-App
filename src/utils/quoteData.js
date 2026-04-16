// Daily quotes database
const quotes = [
  {
    id: 1,
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    id: 2,
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs",
  },
  {
    id: 3,
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
  },
  {
    id: 4,
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    id: 5,
    text: "It is during our darkest moments that we must focus to see the light.",
    author: "Aristotle",
  },
  {
    id: 6,
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins",
  },
  {
    id: 7,
    text: "Success is not final, failure is not fatal.",
    author: "Winston Churchill",
  },
  {
    id: 8,
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    id: 9,
    text: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
  },
  {
    id: 10,
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
  },
  {
    id: 11,
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
  {
    id: 12,
    text: "The only limit to our realization of tomorrow is our doubts of today.",
    author: "Franklin D. Roosevelt",
  },
  {
    id: 13,
    text: "Act as if what you do makes a difference. It does.",
    author: "William James",
  },
  {
    id: 14,
    text: "Your time is limited, don't waste it living someone else's life.",
    author: "Steve Jobs",
  },
  {
    id: 15,
    text: "Stay hungry. Stay foolish.",
    author: "Steve Jobs",
  },
];

// Get the daily quote based on current date
// This ensures the same quote is shown all day
export function getDailyQuote() {
  const now = new Date();
  const dayOfYear = Math.floor(
    (now - new Date(now.getFullYear(), 0, 0)) / 86400000,
  );
  const index = dayOfYear % quotes.length;
  return quotes[index];
}

// Get all quotes
export function getAllQuotes() {
  return quotes;
}

// Get quote by ID
export function getQuoteById(id) {
  return quotes.find((q) => q.id === id);
}
