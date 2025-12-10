import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, MessageCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export interface ChatMessage {
  id: string;
  playerName: string;
  message: string;
  timestamp: Date;
}

interface ChatBoxProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  className?: string;
}

const ChatBox = ({ messages, onSendMessage, className }: ChatBoxProps) => {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput("");
    }
  };

  return (
    <div className={cn("flex flex-col bg-card/80 backdrop-blur-sm rounded-xl border border-border", className)}>
      {/* Header */}
      <div className="flex items-center gap-2 p-3 border-b border-border">
        <MessageCircle className="w-4 h-4 text-primary" />
        <h3 className="font-display text-sm text-foreground">Chat</h3>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-3" ref={scrollRef}>
        <div className="space-y-2">
          {messages.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">
              No messages yet
            </p>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className="text-sm">
                <span className="font-semibold text-primary">{msg.playerName}: </span>
                <span className="text-foreground">{msg.message}</span>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-2 border-t border-border">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="h-8 text-sm"
          />
          <Button type="submit" size="icon" className="h-8 w-8 shrink-0">
            <Send className="w-3 h-3" />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChatBox;
