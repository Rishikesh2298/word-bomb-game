import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, Users, Zap } from "lucide-react";
import LetterCircle from "@/components/game/LetterCircle";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="relative inline-block mb-6">
          <LetterCircle letters="RA" isActive />
        </div>
        
        <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
          WORD<span className="text-primary text-glow-cyan">BLAST</span>
        </h1>
        
        <p className="font-game text-lg md:text-xl text-muted-foreground max-w-md mx-auto">
          Type words containing the letters in order.
          <br />
          Race against time. Outlast your opponents.
        </p>
      </div>

      {/* Game Mode Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <Button
          onClick={() => navigate("/game?mode=single")}
          size="xl"
          className="flex-1 group"
        >
          <User className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
          Single Player
        </Button>
        
        <Button
          onClick={() => navigate("/game?mode=multiplayer")}
          variant="neon"
          size="xl"
          className="flex-1 group"
        >
          <Users className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" />
          Multiplayer
        </Button>
      </div>

      {/* How to Play */}
      <div className="mt-16 max-w-2xl">
        <h2 className="font-display text-xl text-center text-foreground mb-6">
          How to Play
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-card/60 backdrop-blur-sm border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="font-display text-primary text-glow-cyan">RA</span>
            </div>
            <h3 className="font-game font-semibold text-foreground mb-2">See the Letters</h3>
            <p className="text-sm text-muted-foreground">
              A 2-3 letter sequence appears in the center circle
            </p>
          </div>
          
          <div className="bg-card/60 backdrop-blur-sm border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-game font-semibold text-foreground mb-2">Type Fast</h3>
            <p className="text-sm text-muted-foreground">
              Enter a word containing those letters in order within 10 seconds
            </p>
          </div>
          
          <div className="bg-card/60 backdrop-blur-sm border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-success/20 flex items-center justify-center">
              <span className="font-display text-success text-glow-green">+90</span>
            </div>
            <h3 className="font-game font-semibold text-foreground mb-2">Score Points</h3>
            <p className="text-sm text-muted-foreground">
              Faster answers = more points. Lose a life if time runs out!
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 text-center text-sm text-muted-foreground font-game">
        <p>Example: Letters <span className="text-primary">RA</span> → Valid words: 
          <span className="text-success"> crash</span>, 
          <span className="text-success"> orange</span>, 
          <span className="text-success"> brave</span>
        </p>
      </div>
    </div>
  );
};

export default Index;
