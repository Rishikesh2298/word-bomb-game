import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

interface WordInputProps {
  onSubmit: (word: string) => void;
  disabled?: boolean;
  isCorrect?: boolean | null;
  className?: string;
}

const WordInput = ({ onSubmit, disabled = false, isCorrect, className }: WordInputProps) => {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus();
    }
  }, [disabled]);

  // Reset input when isCorrect changes to true
  useEffect(() => {
    if (isCorrect === true) {
      setValue("");
    }
  }, [isCorrect]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() && !disabled) {
      onSubmit(value.trim());
      setValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn("w-full max-w-md", className)}>
      <div className="relative">
        <Input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value.toLowerCase())}
          disabled={disabled}
          placeholder={disabled ? "Waiting..." : "Type a word..."}
          className={cn(
            "h-14 text-xl font-game text-center tracking-wide",
            "bg-card/80 backdrop-blur-sm border-2 rounded-xl",
            "placeholder:text-muted-foreground/50",
            "focus-visible:ring-0 focus-visible:ring-offset-0",
            "transition-all duration-200",
            isCorrect === true && "border-success box-glow-green",
            isCorrect === false && "border-destructive animate-shake",
            !isCorrect && "border-primary/50 focus:border-primary focus:box-glow-cyan"
          )}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
        />
        
        {/* Submit hint */}
        {!disabled && value.length > 0 && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-game">
            Press Enter ↵
          </span>
        )}
      </div>
    </form>
  );
};

export default WordInput;
