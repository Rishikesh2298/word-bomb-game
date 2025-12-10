import { cn } from "@/lib/utils";
import PlayerCard from "./PlayerCard";
import type { Player } from "@/lib/gameUtils";

interface PlayerRingProps {
  players: Player[];
  currentPlayerIndex: number;
  className?: string;
}

const PlayerRing = ({ players, currentPlayerIndex, className }: PlayerRingProps) => {
  const angleStep = 360 / Math.max(players.length, 1);
  const radius = players.length <= 4 ? 180 : 220;

  return (
    <div className={cn("relative", className)} style={{ width: radius * 2 + 120, height: radius * 2 + 120 }}>
      {players.map((player, index) => {
        const angle = (index * angleStep - 90) * (Math.PI / 180);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <div
            key={player.id}
            className="absolute transition-all duration-500"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <PlayerCard
              name={player.name}
              lives={player.lives}
              score={player.score}
              isActive={player.isActive}
              isEliminated={player.isEliminated}
              isHost={player.isHost}
              isCurrentPlayer={index === currentPlayerIndex && !player.isEliminated}
            />
          </div>
        );
      })}
    </div>
  );
};

export default PlayerRing;
