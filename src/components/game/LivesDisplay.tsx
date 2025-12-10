import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface LivesDisplayProps {
  lives: number;
  maxLives?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const LivesDisplay = ({ lives, maxLives = 5, size = "md", className }: LivesDisplayProps) => {
  const sizeClasses = {
    sm: "w-3 h-3",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  return (
    <div className={cn("flex gap-0.5", className)}>
      {Array.from({ length: maxLives }).map((_, i) => (
        <Heart
          key={i}
          className={cn(
            sizeClasses[size],
            "transition-all duration-300",
            i < lives
              ? "fill-heart text-heart drop-shadow-[0_0_6px_hsl(var(--heart-color))]"
              : "text-muted-foreground/30"
          )}
        />
      ))}
    </div>
  );
};

export default LivesDisplay;
