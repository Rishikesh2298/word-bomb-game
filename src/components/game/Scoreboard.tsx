import { cn } from "@/lib/utils";
import { Trophy } from "lucide-react";
import type { Player } from "@/lib/gameUtils";

interface ScoreboardProps {
  players: Player[];
  className?: string;
}

const Scoreboard = ({ players, className }: ScoreboardProps) => {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className={cn("bg-card/80 backdrop-blur-sm rounded-xl border border-border p-4", className)}>
      <div className="flex items-center gap-2 mb-3">
        <Trophy className="w-5 h-5 text-accent" />
        <h3 className="font-display text-lg text-foreground">Scoreboard</h3>
      </div>
      
      <div className="space-y-2">
        {sortedPlayers.map((player, index) => (
          <div
            key={player.id}
            className={cn(
              "flex items-center justify-between py-2 px-3 rounded-lg",
              "transition-all duration-200",
              index === 0 && !player.isEliminated && "bg-accent/20",
              player.isEliminated && "opacity-50"
            )}
          >
            <div className="flex items-center gap-2">
              <span className={cn(
                "w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold",
                index === 0 ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
              )}>
                {index + 1}
              </span>
              <span className={cn(
                "font-game font-semibold",
                player.isEliminated && "line-through text-muted-foreground"
              )}>
                {player.name}
              </span>
            </div>
            <span className="font-display text-primary text-glow-cyan">
              {player.score}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Scoreboard;
