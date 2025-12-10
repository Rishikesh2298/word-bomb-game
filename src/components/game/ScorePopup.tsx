import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ScorePopupProps {
  score: number;
  onComplete?: () => void;
}

const ScorePopup = ({ score, onComplete }: ScorePopupProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 600);
    
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
      <span className="font-display text-3xl font-bold text-success text-glow-green animate-score-pop">
        +{score}
      </span>
    </div>
  );
};

export default ScorePopup;
