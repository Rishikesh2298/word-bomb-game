import { cn } from "@/lib/utils";
import LivesDisplay from "./LivesDisplay";
import { Crown, User } from "lucide-react";

interface PlayerCardProps {
  name: string;
  lives: number;
  score: number;
  isActive?: boolean;
  isEliminated?: boolean;
  isHost?: boolean;
  isCurrentPlayer?: boolean;
  className?: string;
}

const PlayerCard = ({
  name,
  lives,
  score,
  isActive = true,
  isEliminated = false,
  isHost = false,
  isCurrentPlayer = false,
  className,
}: PlayerCardProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300",
        "bg-card/80 backdrop-blur-sm border",
        isCurrentPlayer && !isEliminated && "border-primary box-glow-cyan scale-105",
        !isCurrentPlayer && !isEliminated && "border-border",
        isEliminated && "opacity-50 grayscale border-muted",
        className
      )}
    >
      {/* Host crown */}
      {isHost && (
        <Crown className="absolute -top-2 -right-2 w-4 h-4 text-accent fill-accent" />
      )}
      
      {/* Avatar */}
      <div
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center",
          "bg-gradient-to-br",
          isCurrentPlayer && !isEliminated 
            ? "from-primary to-primary/50" 
            : isEliminated 
              ? "from-muted to-muted/50"
              : "from-secondary to-secondary/50"
        )}
      >
        <User className="w-6 h-6 text-foreground" />
      </div>
      
      {/* Name */}
      <span
        className={cn(
          "font-game text-sm font-semibold truncate max-w-[80px]",
          isCurrentPlayer && !isEliminated && "text-primary text-glow-cyan",
          isEliminated && "line-through"
        )}
      >
        {name}
      </span>
      
      {/* Lives */}
      <LivesDisplay lives={lives} size="sm" />
      
      {/* Score */}
      <span className="font-display text-sm text-muted-foreground">
        {score}
      </span>
      
      {/* Eliminated badge */}
      {isEliminated && (
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 px-2 py-0.5 bg-destructive text-destructive-foreground text-xs font-bold rounded-full">
          OUT
        </span>
      )}
    </div>
  );
};

export default PlayerCard;
