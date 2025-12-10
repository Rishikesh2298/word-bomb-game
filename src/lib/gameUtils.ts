import words from 'an-array-of-english-words';

// Create a Set for O(1) lookup performance
const ENGLISH_WORDS = new Set(words);

// Common letter sequences that appear in English words
const LETTER_SEQUENCES_2 = [
  "th", "he", "in", "er", "an", "re", "on", "at", "en", "nd",
  "ti", "es", "or", "te", "of", "ed", "is", "it", "al", "ar",
  "st", "to", "nt", "ng", "se", "ha", "as", "ou", "io", "le",
  "ve", "co", "me", "de", "hi", "ri", "ro", "ic", "ne", "ea",
  "ra", "ce", "li", "ch", "ll", "be", "ma", "si", "om", "ur",
  "ca", "el", "ta", "la", "ns", "ge", "pe", "fo", "so", "un",
  "ec", "pr", "no", "wi", "tr", "ho", "ac", "we", "mo", "do",
  "wa", "pa", "lo", "us", "fi", "po", "mi", "sp", "fe", "go",
  "bo", "di", "nc", "wo", "sh", "sc", "br", "pl", "cl", "fr"
];

const LETTER_SEQUENCES_3 = [
  "the", "and", "ing", "ion", "tio", "ent", "ati", "for", "her", "ter",
  "hat", "tha", "ere", "ate", "his", "con", "res", "ver", "all", "ons",
  "nce", "men", "ith", "ted", "ers", "pro", "ess", "sta", "eve", "rea",
  "tin", "nte", "per", "est", "rom", "ect", "com", "ove", "ine", "ear",
  "pre", "str", "our", "out", "tra", "whi", "hou", "ore", "ome", "ure"
];

export const generateLetterSequence = (): string => {
  const useThreeLetters = Math.random() < 0.3;
  const sequences = useThreeLetters ? LETTER_SEQUENCES_3 : LETTER_SEQUENCES_2;
  return sequences[Math.floor(Math.random() * sequences.length)].toUpperCase();
};

// Check if the word contains letters in the correct order (not necessarily consecutive)
export const containsLettersInOrder = (word: string, letters: string): boolean => {
  const lowerWord = word.toLowerCase();
  const lowerLetters = letters.toLowerCase();
  
  let letterIndex = 0;
  for (let i = 0; i < lowerWord.length && letterIndex < lowerLetters.length; i++) {
    if (lowerWord[i] === lowerLetters[letterIndex]) {
      letterIndex++;
    }
  }
  
  return letterIndex === lowerLetters.length;
};

// Validate word against the comprehensive English dictionary (275,000+ words)
export const isValidWord = (word: string): boolean => {
  if (word.length < 3) return false;
  return ENGLISH_WORDS.has(word.toLowerCase());
};

export const calculateScore = (remainingSeconds: number): number => {
  const baseScore = 10;
  const bonus = remainingSeconds * 9;
  return baseScore + bonus;
};

export interface Player {
  id: string;
  name: string;
  lives: number;
  score: number;
  isActive: boolean;
  isEliminated: boolean;
  isHost?: boolean;
}

export interface GameState {
  mode: 'single' | 'multiplayer';
  status: 'lobby' | 'playing' | 'ended';
  currentLetters: string;
  currentPlayerIndex: number;
  players: Player[];
  round: number;
  maxRounds: number;
  timeRemaining: number;
  usedWords: Set<string>;
}

export const createInitialGameState = (mode: 'single' | 'multiplayer', playerName: string): GameState => ({
  mode,
  status: 'lobby',
  currentLetters: generateLetterSequence(),
  currentPlayerIndex: 0,
  players: [{
    id: crypto.randomUUID(),
    name: playerName,
    lives: 5,
    score: 0,
    isActive: true,
    isEliminated: false,
    isHost: true,
  }],
  round: 1,
  maxRounds: 20,
  timeRemaining: 10,
  usedWords: new Set(),
});
