import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Bot, Send, Loader2, Lightbulb, Search, X } from "lucide-react";

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
  relatedTopics?: string[];
  timestamp: Date;
}

interface AIResponse {
  response: string;
  suggestions: string[];
  relatedTopics: string[];
}

interface Usage {
  aiSearchCount: number;
  subscriptionTier: string;
}

export function AIAssistant({ isOpen, onClose }: AIAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check usage limits
  const { data: usage } = useQuery<Usage>({
    queryKey: ["/api/user/usage"],
    enabled: isOpen,
    retry: false,
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // AI search mutation
  const aiSearchMutation = useMutation({
    mutationFn: async (query: string) => {
      const response = await apiRequest("POST", "/api/ai/search", { query });
      return response.json() as Promise<AIResponse>;
    },
    onSuccess: (data, query) => {
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        type: 'user',
        content: query,
        timestamp: new Date(),
      };

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        type: 'assistant',
        content: data.response,
        suggestions: data.suggestions,
        relatedTopics: data.relatedTopics,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, userMessage, assistantMessage]);
      setInputValue("");
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }

      if (error.message.includes("AI search limit reached")) {
        toast({
          title: "Upgrade Required",
          description: "You've reached the free tier AI search limit. Upgrade to Pro for unlimited searches.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || aiSearchMutation.isPending) return;

    // Check usage limits for free tier
    if (usage?.subscriptionTier === "free" && usage.aiSearchCount >= 10) {
      toast({
        title: "Upgrade Required",
        description: "You've reached the free tier limit of 10 AI searches per month. Upgrade to Pro for unlimited searches.",
        variant: "destructive",
      });
      return;
    }

    aiSearchMutation.mutate(inputValue.trim());
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const clearChat = () => {
    setMessages([]);
  };

  const welcomeMessage = "Hi! I'm your AI assistant. I can help you search through your knowledge base, answer questions about your content, and provide insights based on what you've learned. What would you like to know?";

  const isFreeTier = usage?.subscriptionTier === "free";
  const searchesLeft = isFreeTier ? Math.max(0, 10 - (usage?.aiSearchCount || 0)) : null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border max-w-2xl h-[80vh] flex flex-col" data-testid="dialog-ai-assistant">
        <DialogHeader className="border-b border-border pb-4">
          <DialogTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-secondary-foreground" />
            </div>
            <span className="text-white">AI Assistant</span>
            {isFreeTier && (
              <Badge variant="outline" className="ml-auto text-xs">
                {searchesLeft} searches left
              </Badge>
            )}
          </DialogTitle>
          {messages.length > 0 && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearChat}
              className="absolute right-12 top-4 text-muted-foreground hover:text-white"
              data-testid="button-clear-chat"
            >
              Clear Chat
            </Button>
          )}
        </DialogHeader>

        {/* Chat Messages */}
        <ScrollArea className="flex-1 p-4" data-testid="chat-messages">
          <div className="space-y-4">
            {/* Welcome Message */}
            {messages.length === 0 && (
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-secondary-foreground" />
                </div>
                <div className="flex-1">
                  <div className="bg-muted rounded-lg p-3 mb-2">
                    <p className="text-white">{welcomeMessage}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "What topics do I have the most notes about?",
                      "Help me find connections between my topics",
                      "Summarize my recent learning progress",
                      "What should I learn next based on my notes?"
                    ].map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-xs border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                        data-testid={`suggestion-${index}`}
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Chat Messages */}
            {messages.map((message) => (
              <div key={message.id} className={`flex space-x-3 ${message.type === 'user' ? 'justify-end' : ''}`}>
                {message.type === 'assistant' && (
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-secondary-foreground" />
                  </div>
                )}
                
                <div className={`flex-1 max-w-[80%] ${message.type === 'user' ? 'order-first' : ''}`}>
                  <div className={`rounded-lg p-3 mb-2 ${
                    message.type === 'user' 
                      ? 'bg-primary text-primary-foreground ml-auto max-w-fit' 
                      : 'bg-muted'
                  }`}>
                    <p className={message.type === 'user' ? 'text-primary-foreground' : 'text-white'}>
                      {message.content}
                    </p>
                  </div>
                  
                  {/* Suggestions */}
                  {message.type === 'assistant' && message.suggestions && message.suggestions.length > 0 && (
                    <div className="mb-2">
                      <div className="flex items-center space-x-1 mb-2">
                        <Lightbulb className="w-3 h-3 text-primary" />
                        <span className="text-xs text-muted-foreground font-medium">Suggestions</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {message.suggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground"
                            data-testid={`message-suggestion-${index}`}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Related Topics */}
                  {message.type === 'assistant' && message.relatedTopics && message.relatedTopics.length > 0 && (
                    <div>
                      <div className="flex items-center space-x-1 mb-2">
                        <Search className="w-3 h-3 text-accent" />
                        <span className="text-xs text-muted-foreground font-medium">Related Topics</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {message.relatedTopics.map((topic, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs border-accent/20 text-accent"
                          >
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                {message.type === 'user' && (
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground text-sm font-medium">U</span>
                  </div>
                )}
              </div>
            ))}

            {/* Loading indicator */}
            {aiSearchMutation.isPending && (
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-secondary-foreground" />
                </div>
                <div className="flex-1">
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                      <span className="text-muted-foreground">Thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="border-t border-border pt-4">
          <div className="flex space-x-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                isFreeTier && searchesLeft === 0
                  ? "Upgrade to Pro for unlimited AI searches"
                  : "Ask me anything about your knowledge..."
              }
              disabled={aiSearchMutation.isPending || (isFreeTier && searchesLeft === 0)}
              className="flex-1 bg-input border-border text-white placeholder-muted-foreground"
              data-testid="input-ai-query"
            />
            <Button
              type="submit"
              disabled={!inputValue.trim() || aiSearchMutation.isPending || (isFreeTier && searchesLeft === 0)}
              className="bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              data-testid="button-send-message"
            >
              {aiSearchMutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>
          
          {isFreeTier && (
            <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
              <span>
                {searchesLeft === 0 
                  ? "Search limit reached" 
                  : `${searchesLeft} AI searches remaining this month`
                }
              </span>
              {searchesLeft === 0 && (
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => window.location.href = "/subscribe"}
                  className="text-primary text-xs p-0"
                  data-testid="button-upgrade-ai"
                >
                  Upgrade to Pro
                </Button>
              )}
            </div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
