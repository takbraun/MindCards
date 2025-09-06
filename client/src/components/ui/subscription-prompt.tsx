import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Crown, X, Zap } from "lucide-react";

interface Usage {
  noteCount: number;
  aiSearchCount: number;
  subscriptionTier: string;
}

interface SubscriptionPromptProps {
  usage: Usage;
}

export function SubscriptionPrompt({ usage }: SubscriptionPromptProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed || usage.subscriptionTier !== "free") {
    return null;
  }

  const noteProgress = (usage.noteCount / 25) * 100;
  const searchProgress = (usage.aiSearchCount / 10) * 100;
  const showNoteLimit = usage.noteCount >= 20;
  const showSearchLimit = usage.aiSearchCount >= 8;

  if (!showNoteLimit && !showSearchLimit) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50" data-testid="subscription-prompt">
      <Card className="bg-card border-primary shadow-xl max-w-sm animate-in slide-in-from-bottom-2">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
              <Crown className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-white text-sm mb-1">Upgrade to Pro</h4>
              
              {showNoteLimit && (
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-muted-foreground">Notes used</span>
                    <span className="text-xs text-white">{usage.noteCount}/25</span>
                  </div>
                  <Progress 
                    value={noteProgress} 
                    className="h-1.5"
                    data-testid="progress-notes"
                  />
                </div>
              )}
              
              {showSearchLimit && (
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-muted-foreground">AI searches used</span>
                    <span className="text-xs text-white">{usage.aiSearchCount}/10</span>
                  </div>
                  <Progress 
                    value={searchProgress} 
                    className="h-1.5"
                    data-testid="progress-searches"
                  />
                </div>
              )}
              
              <p className="text-muted-foreground text-xs mb-3">
                {usage.noteCount >= 25 
                  ? "You've reached your note limit. " 
                  : usage.aiSearchCount >= 10 
                    ? "You've reached your AI search limit. "
                    : "You're approaching your free plan limits. "
                }
                Upgrade for unlimited access to all features.
              </p>
              
              <div className="flex space-x-2">
                <Link href="/subscribe" className="flex-1" data-testid="link-upgrade">
                  <Button 
                    size="sm" 
                    className="w-full bg-primary hover:bg-primary/80 text-primary-foreground text-xs"
                  >
                    <Zap className="w-3 h-3 mr-1" />
                    Upgrade Now
                  </Button>
                </Link>
                <Button 
                  size="sm" 
                  variant="ghost"
                  onClick={() => setIsDismissed(true)}
                  className="text-muted-foreground hover:text-white text-xs px-2"
                  data-testid="button-dismiss"
                >
                  Later
                </Button>
              </div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsDismissed(true)}
              className="h-4 w-4 p-0 text-muted-foreground hover:text-white flex-shrink-0"
              data-testid="button-close"
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
