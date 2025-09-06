import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/topbar";
import { TopicCard } from "@/components/ui/topic-card";
import { SubscriptionPrompt } from "@/components/ui/subscription-prompt";
import { Plus, TrendingUp, Lightbulb, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Topic {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

interface Usage {
  noteCount: number;
  aiSearchCount: number;
  subscriptionTier: string;
}

export default function Home() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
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
  }, [isAuthenticated, isLoading, toast]);

  const { data: topics, isLoading: topicsLoading } = useQuery({
    queryKey: ["/api/topics"],
    retry: false,
  });

  const { data: usage } = useQuery<Usage>({
    queryKey: ["/api/user/usage"],
    retry: false,
  });

  const isNewUser = !topicsLoading && (!topics || topics.length === 0);
  const isFreeTier = usage?.subscriptionTier === "free";
  const showUpgradePrompt = isFreeTier && usage && (
    usage.noteCount >= 20 || usage.aiSearchCount >= 8
  );

  if (isLoading || topicsLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        
        <main className="flex-1 overflow-y-auto p-6">
          {/* Welcome Section for New Users */}
          {isNewUser && (
            <div className="mb-8" data-testid="onboarding-section">
              <h1 className="text-4xl font-bold mb-2">Welcome to your Knowledge Base</h1>
              <p className="text-muted-foreground text-lg mb-6">
                Organize your learning like never before. Create topics, add subtopics, and let AI help you discover connections.
              </p>
              
              {/* Onboarding Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="onboarding-card p-6 rounded-lg">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                    <Plus className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Create Your First Topic</h3>
                  <p className="text-muted-foreground text-sm">Start organizing your knowledge into visual topic cards</p>
                </div>
                
                <div className="onboarding-card p-6 rounded-lg">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4">
                    <Lightbulb className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Let AI Help</h3>
                  <p className="text-muted-foreground text-sm">Our AI automatically categorizes and suggests connections</p>
                </div>
                
                <div className="onboarding-card p-6 rounded-lg">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-4">
                    <TrendingUp className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Discover Insights</h3>
                  <p className="text-muted-foreground text-sm">Search through your knowledge and find hidden patterns</p>
                </div>
              </div>
            </div>
          )}

          {/* Recent Activity */}
          {!isNewUser && (
            <section className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Recently Updated</h2>
                <a href="#" className="text-muted-foreground hover:text-white text-sm font-medium">
                  View All
                </a>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {topics?.slice(0, 6).map((topic: Topic) => (
                  <TopicCard 
                    key={topic.id} 
                    topic={topic} 
                    variant="compact"
                    data-testid={`recent-topic-${topic.id}`}
                  />
                ))}
              </div>
            </section>
          )}
          
          {/* All Topics */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {isNewUser ? "Get Started" : "Your Topics"}
              </h2>
              <div className="flex items-center space-x-4">
                {!isNewUser && (
                  <>
                    <select className="bg-input border border-border rounded-md px-3 py-1 text-sm text-white">
                      <option>Recently Updated</option>
                      <option>Alphabetical</option>
                      <option>Most Notes</option>
                    </select>
                    <div className="flex border border-border rounded-md">
                      <Button 
                        size="sm" 
                        className="px-3 py-1 bg-primary text-primary-foreground rounded-l-md rounded-r-none"
                        data-testid="button-grid-view"
                      >
                        <i className="fas fa-th"></i>
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="px-3 py-1 bg-input text-muted-foreground hover:text-white rounded-r-md rounded-l-none"
                        data-testid="button-list-view"
                      >
                        <i className="fas fa-list"></i>
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
            
            {/* Topic Grid */}
            {isNewUser ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Plus className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Create Your First Topic</h3>
                <p className="text-muted-foreground text-center mb-6 max-w-md">
                  Topics are like Spotify playlists for your knowledge. Start by creating a topic for something you're learning about.
                </p>
                <Button 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  data-testid="button-create-first-topic"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Topic
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {topics?.map((topic: Topic) => (
                  <TopicCard 
                    key={topic.id} 
                    topic={topic}
                    data-testid={`topic-card-${topic.id}`}
                  />
                ))}
              </div>
            )}
          </section>
          
          {/* AI Suggestions */}
          {!isNewUser && (
            <section className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">AI Suggestions</h2>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-muted-foreground hover:text-white"
                  data-testid="button-refresh-suggestions"
                >
                  <RefreshCw className="w-4 h-4 mr-1" />
                  RefreshCw
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card className="spotify-card border border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="w-6 h-6 text-secondary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white mb-2">Connect Related Topics</h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          Based on your notes, you might want to explore connections between your topics.
                        </p>
                        <Button 
                          variant="link" 
                          className="text-primary hover:text-primary/80 text-sm font-medium p-0"
                          data-testid="button-connect-topics"
                        >
                          Create Connection
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="spotify-card border border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-6 h-6 text-accent-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white mb-2">Explore New Areas</h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          Your learning patterns suggest exploring these related fields of knowledge.
                        </p>
                        <Button 
                          variant="link" 
                          className="text-primary hover:text-primary/80 text-sm font-medium p-0"
                          data-testid="button-explore-areas"
                        >
                          Explore
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          )}
        </main>
      </div>
      
      {/* Subscription Prompt */}
      {showUpgradePrompt && <SubscriptionPrompt usage={usage} />}
    </div>
  );
}
