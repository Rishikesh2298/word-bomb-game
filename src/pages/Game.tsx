import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useGameState } from "@/hooks/useGameState";
import LetterCircle from "@/components/game/LetterCircle";
import WordInput from "@/components/game/WordInput";
import Timer from "@/components/game/Timer";
import Scoreboard from "@/components/game/Scoreboard";
import LivesDisplay from "@/components/game/LivesDisplay";
import ScorePopup from "@/components/game/ScorePopup";
import GameResults from "@/components/game/GameResults";
import PlayerRing from "@/components/game/PlayerRing";
import ChatBox, { ChatMessage } from "@/components/game/ChatBox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Play, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const Game = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mode = (searchParams.get("mode") as 'single' | 'multiplayer') || 'single';
  
  const {
    gameState,
    isCorrect,
    lastScore,
    submitWord,
    startGame,
    restartGame,
    setPlayerName,
  } = useGameState(mode);

  const [playerNameInput, setPlayerNameInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const isMyTurn = gameState.mode === 'single' || gameState.currentPlayerIndex === 0;

  useEffect(() => {
    if (playerNameInput) {
      setPlayerName(playerNameInput);
    }
  }, [playerNameInput, setPlayerName]);

  const handleSendMessage = (message: string) => {
    const newMessage: ChatMessage = {
      id: crypto.randomUUID(),
      playerName: gameState.players[0].name,
      message,
      timestamp: new Date(),
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  // Game Over Screen
  if (gameState.status === 'ended') {
    return (
      <GameResults
        players={gameState.players}
        mode={gameState.mode}
        onRestart={restartGame}
        onHome={() => navigate("/")}
      />
    );
  }

  // Lobby Screen
  if (gameState.status === 'lobby') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-game">Back to menu</span>
          </button>

          <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
                {mode === 'single' ? (
                  <Play className="w-8 h-8 text-primary" />
                ) : (
                  <Users className="w-8 h-8 text-primary" />
                )}
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                {mode === 'single' ? 'Single Player' : 'Multiplayer'}
              </h1>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block font-game text-sm text-muted-foreground mb-2">
                  Your Name
                </label>
                <Input
                  value={playerNameInput}
                  onChange={(e) => setPlayerNameInput(e.target.value)}
                  placeholder="Enter your name..."
                  className="h-12 text-lg"
                  maxLength={12}
                />
              </div>

              {mode === 'multiplayer' && (
                <div className="p-4 bg-muted/50 rounded-xl">
                  <p className="text-sm text-muted-foreground text-center">
                    Multiplayer requires Lovable Cloud for real-time sync.
                    <br />
                    For now, try Single Player mode!
                  </p>
                </div>
              )}

              <Button
                onClick={startGame}
                disabled={!playerNameInput.trim()}
                size="xl"
                className="w-full"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Game
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Playing Screen
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Main Game Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 relative">
        {/* Top Bar */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="font-display text-sm text-muted-foreground">
              Round {gameState.round}/{gameState.maxRounds}
            </div>
          </div>
          
          <Timer seconds={gameState.timeRemaining} />
        </div>

        {/* Game Content */}
        <div className="flex flex-col items-center gap-8 mt-20">
          {/* Player Info (Single Player) */}
          {mode === 'single' && (
            <div className="flex flex-col items-center gap-2">
              <span className="font-game text-lg text-foreground">
                {currentPlayer.name}
              </span>
              <LivesDisplay lives={currentPlayer.lives} size="lg" />
              <span className="font-display text-2xl text-primary text-glow-cyan">
                {currentPlayer.score}
              </span>
            </div>
          )}

          {/* Player Ring (Multiplayer) */}
          {mode === 'multiplayer' && gameState.players.length > 1 && (
            <div className="relative">
              <PlayerRing
                players={gameState.players}
                currentPlayerIndex={gameState.currentPlayerIndex}
              />
              {/* Center Letter Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <LetterCircle
                  letters={gameState.currentLetters}
                  isActive={gameState.status === 'playing'}
                />
              </div>
            </div>
          )}

          {/* Letter Circle (Single Player / Small Multiplayer) */}
          {(mode === 'single' || gameState.players.length === 1) && (
            <div className="relative">
              <LetterCircle
                letters={gameState.currentLetters}
                isActive={gameState.status === 'playing'}
              />
              {lastScore && <ScorePopup score={lastScore} />}
            </div>
          )}

          {/* Word Input */}
          <div className="w-full max-w-md px-4">
            <WordInput
              onSubmit={submitWord}
              disabled={!isMyTurn || gameState.status !== 'playing'}
              isCorrect={isCorrect}
            />
            
            {!isMyTurn && (
              <p className="text-center text-sm text-muted-foreground mt-2 font-game">
                Waiting for {currentPlayer.name}'s turn...
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className={cn(
        "w-full lg:w-80 p-4 flex flex-col gap-4",
        "lg:border-l lg:border-border"
      )}>
        <Scoreboard players={gameState.players} />
        
        {mode === 'multiplayer' && (
          <ChatBox
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            className="flex-1 min-h-[200px]"
          />
        )}
      </div>
    </div>
  );
};

export default Game;
