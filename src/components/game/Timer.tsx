import { cn } from "@/lib/utils";

interface TimerProps {
  seconds: number;
  maxSeconds?: number;
  className?: string;
}

const Timer = ({ seconds, maxSeconds = 10, className }: TimerProps) => {
  const percentage = (seconds / maxSeconds) * 100;
  const isLow = seconds <= 3;
  const isCritical = seconds <= 2;

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative w-20 h-20 md:w-24 md:h-24">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="6"
          />
          {/* Progress circle */}
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            fill="none"
            stroke={isCritical ? "hsl(var(--destructive))" : isLow ? "hsl(var(--accent))" : "hsl(var(--primary))"}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 2.827} 282.7`}
            className="transition-all duration-100"
            style={{
              filter: isCritical 
                ? "drop-shadow(0 0 8px hsl(var(--destructive)))" 
                : isLow 
                  ? "drop-shadow(0 0 8px hsl(var(--accent)))" 
                  : "drop-shadow(0 0 8px hsl(var(--primary)))"
            }}
          />
        </svg>
        
        {/* Timer text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={cn(
              "font-display text-3xl md:text-4xl font-bold",
              isCritical && "text-destructive text-glow-red animate-timer-pulse",
              isLow && !isCritical && "text-accent",
              !isLow && "text-primary text-glow-cyan"
            )}
          >
            {seconds}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Timer;
