import { useState, useCallback, useEffect, useRef } from "react";
import {
  GameState,
  Player,
  createInitialGameState,
  generateLetterSequence,
  containsLettersInOrder,
  isValidWord,
  calculateScore,
} from "@/lib/gameUtils";
import { toast } from "sonner";

interface UseGameStateReturn {
  gameState: GameState;
  isCorrect: boolean | null;
  lastScore: number | null;
  submitWord: (word: string) => void;
  startGame: () => void;
  restartGame: () => void;
  setPlayerName: (name: string) => void;
}

export const useGameState = (initialMode: 'single' | 'multiplayer' = 'single'): UseGameStateReturn => {
  const [gameState, setGameState] = useState<GameState>(() => 
    createInitialGameState(initialMode, 'Player')
  );
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [lastScore, setLastScore] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const getNextActivePlayerIndex = useCallback((currentIndex: number, players: Player[]): number => {
    let nextIndex = (currentIndex + 1) % players.length;
    let attempts = 0;
    
    while (players[nextIndex].isEliminated && attempts < players.length) {
      nextIndex = (nextIndex + 1) % players.length;
      attempts++;
    }
    
    return nextIndex;
  }, []);

  const checkGameEnd = useCallback((players: Player[]): boolean => {
    const activePlayers = players.filter(p => !p.isEliminated);
    return activePlayers.length <= (gameState.mode === 'single' ? 0 : 1);
  }, [gameState.mode]);

  const advanceTurn = useCallback(() => {
    setGameState(prev => {
      const nextIndex = getNextActivePlayerIndex(prev.currentPlayerIndex, prev.players);
      const newRound = nextIndex <= prev.currentPlayerIndex ? prev.round + 1 : prev.round;
      
      if (checkGameEnd(prev.players) || newRound > prev.maxRounds) {
        clearTimer();
        return { ...prev, status: 'ended' };
      }

      return {
        ...prev,
        currentPlayerIndex: nextIndex,
        currentLetters: generateLetterSequence(),
        timeRemaining: 10,
        round: newRound,
      };
    });
  }, [getNextActivePlayerIndex, checkGameEnd, clearTimer]);

  const handleTimeout = useCallback(() => {
    setGameState(prev => {
      const currentPlayer = prev.players[prev.currentPlayerIndex];
      const newLives = currentPlayer.lives - 1;
      
      const updatedPlayers = prev.players.map((p, i) => 
        i === prev.currentPlayerIndex 
          ? { ...p, lives: newLives, isEliminated: newLives <= 0 }
          : p
      );

      if (newLives <= 0) {
        toast.error(`${currentPlayer.name} is eliminated!`);
      } else {
        toast.warning(`Time's up! ${currentPlayer.name} lost a life.`);
      }

      return { ...prev, players: updatedPlayers };
    });

    setTimeout(advanceTurn, 500);
  }, [advanceTurn]);

  // Timer effect
  useEffect(() => {
    if (gameState.status !== 'playing') {
      clearTimer();
      return;
    }

    timerRef.current = setInterval(() => {
      setGameState(prev => {
        if (prev.timeRemaining <= 1) {
          clearTimer();
          setTimeout(handleTimeout, 100);
          return { ...prev, timeRemaining: 0 };
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return clearTimer;
  }, [gameState.status, gameState.currentPlayerIndex, gameState.round, clearTimer, handleTimeout]);

  const submitWord = useCallback((word: string) => {
    if (gameState.status !== 'playing') return;

    const lowerWord = word.toLowerCase();
    
    // Check if word was already used
    if (gameState.usedWords.has(lowerWord)) {
      setIsCorrect(false);
      toast.error("Word already used!");
      setTimeout(() => setIsCorrect(null), 300);
      return;
    }

    // Check if word contains letters in order
    if (!containsLettersInOrder(lowerWord, gameState.currentLetters)) {
      setIsCorrect(false);
      toast.error(`Must contain "${gameState.currentLetters}" in order!`);
      setTimeout(() => setIsCorrect(null), 300);
      return;
    }

    // Check if it's a valid English word
    if (!isValidWord(lowerWord)) {
      setIsCorrect(false);
      toast.error("Not a valid word!");
      setTimeout(() => setIsCorrect(null), 300);
      return;
    }

    // Correct word!
    const score = calculateScore(gameState.timeRemaining);
    setIsCorrect(true);
    setLastScore(score);

    setGameState(prev => {
      const updatedPlayers = prev.players.map((p, i) =>
        i === prev.currentPlayerIndex
          ? { ...p, score: p.score + score }
          : p
      );

      return {
        ...prev,
        players: updatedPlayers,
        usedWords: new Set([...prev.usedWords, lowerWord]),
      };
    });

    toast.success(`+${score} points!`);

    setTimeout(() => {
      setIsCorrect(null);
      setLastScore(null);
      advanceTurn();
    }, 500);
  }, [gameState, advanceTurn]);

  const startGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      status: 'playing',
      timeRemaining: 10,
      currentLetters: generateLetterSequence(),
    }));
  }, []);

  const restartGame = useCallback(() => {
    setGameState(prev => ({
      ...createInitialGameState(prev.mode, prev.players[0]?.name || 'Player'),
      status: 'lobby',
    }));
    setIsCorrect(null);
    setLastScore(null);
  }, []);

  const setPlayerName = useCallback((name: string) => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.map((p, i) => 
        i === 0 ? { ...p, name } : p
      ),
    }));
  }, []);

  return {
    gameState,
    isCorrect,
    lastScore,
    submitWord,
    startGame,
    restartGame,
    setPlayerName,
  };
};
