import { cn } from "@/lib/utils";

interface LetterCircleProps {
  letters: string;
  isActive?: boolean;
  className?: string;
}

const LetterCircle = ({ letters, isActive = false, className }: LetterCircleProps) => {
  return (
    <div className={cn("relative", className)}>
      {/* Outer glow rings */}
      {isActive && (
        <>
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-pulse-ring" />
          <div className="absolute inset-0 rounded-full bg-primary/10 animate-pulse-ring [animation-delay:0.5s]" />
        </>
      )}
      
      {/* Main circle */}
      <div
        className={cn(
          "relative w-40 h-40 md:w-56 md:h-56 rounded-full flex items-center justify-center",
          "bg-gradient-to-br from-card to-background",
          "border-4 transition-all duration-300",
          isActive 
            ? "border-primary box-glow-active animate-pulse-glow" 
            : "border-muted box-glow-cyan"
        )}
      >
        {/* Inner gradient */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-primary/10 to-transparent" />
        
        {/* Letters */}
        <span
          className={cn(
            "font-display text-5xl md:text-7xl font-bold tracking-wider",
            "text-primary text-glow-cyan",
            isActive && "animate-float"
          )}
        >
          {letters}
        </span>
      </div>
    </div>
  );
};

export default LetterCircle;
