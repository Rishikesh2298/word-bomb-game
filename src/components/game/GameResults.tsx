import { Button } from "@/components/ui/button";
import { Trophy, RotateCcw, Home } from "lucide-react";
import type { Player } from "@/lib/gameUtils";
import { cn } from "@/lib/utils";

interface GameResultsProps {
  players: Player[];
  mode: 'single' | 'multiplayer';
  onRestart: () => void;
  onHome: () => void;
}

const GameResults = ({ players, mode, onRestart, onHome }: GameResultsProps) => {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/20 mb-4">
            <Trophy className="w-10 h-10 text-accent" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            {mode === 'single' ? 'Game Over!' : 'Game Complete!'}
          </h1>
          {mode === 'multiplayer' && (
            <p className="font-game text-xl text-primary text-glow-cyan">
              {winner.name} wins!
            </p>
          )}
        </div>

        {/* Results */}
        <div className="space-y-3 mb-8">
          {sortedPlayers.map((player, index) => (
            <div
              key={player.id}
              className={cn(
                "flex items-center justify-between p-4 rounded-xl",
                "transition-all duration-200",
                index === 0 ? "bg-accent/20 border border-accent/50" : "bg-muted/50"
              )}
            >
              <div className="flex items-center gap-4">
                <span
                  className={cn(
                    "w-8 h-8 flex items-center justify-center rounded-full font-bold",
                    index === 0 && "bg-accent text-accent-foreground",
                    index === 1 && "bg-muted-foreground/30 text-foreground",
                    index === 2 && "bg-neon-orange/30 text-neon-orange",
                    index > 2 && "bg-muted text-muted-foreground"
                  )}
                >
                  {index + 1}
                </span>
                <span className="font-game text-lg font-semibold">{player.name}</span>
              </div>
              <span className="font-display text-2xl text-primary text-glow-cyan">
                {player.score}
              </span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            className="flex-1 h-12 font-game text-lg"
            onClick={onHome}
          >
            <Home className="w-5 h-5 mr-2" />
            Home
          </Button>
          <Button
            className="flex-1 h-12 font-game text-lg bg-primary hover:bg-primary/90"
            onClick={onRestart}
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Play Again
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GameResults;
