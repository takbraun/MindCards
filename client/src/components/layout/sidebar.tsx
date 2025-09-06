import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Brain, Home, Search, Bookmark, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Topic {
  id: string;
  title: string;
  imageUrl?: string;
  color?: string;
}

export function Sidebar() {
  const { user } = useAuth();
  const [location] = useLocation();
  
  const { data: topics } = useQuery<Topic[]>({
    queryKey: ["/api/topics"],
    retry: false,
  });

  const recentTopics = topics?.slice(0, 3) || [];

  return (
    <div className="w-64 bg-sidebar flex flex-col border-r border-sidebar-border">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-sidebar-border">
        <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-purple-600 flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">KnowledgeBase</span>
        </Link>
      </div>
      
      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2">
        <Link href="/" data-testid="nav-home">
          <div className={`sidebar-item flex items-center space-x-3 p-3 rounded-md ${
            location === "/" ? "text-white bg-sidebar-accent" : "text-muted-foreground"
          }`}>
            <Home className="w-5 h-5" />
            <span className="font-medium">Home</span>
          </div>
        </Link>
        
        <div className="sidebar-item flex items-center space-x-3 p-3 rounded-md text-muted-foreground cursor-pointer" data-testid="nav-search">
          <Search className="w-5 h-5" />
          <span className="font-medium">Search</span>
        </div>
        
        <div className="sidebar-item flex items-center space-x-3 p-3 rounded-md text-muted-foreground cursor-pointer" data-testid="nav-saved">
          <Bookmark className="w-5 h-5" />
          <span className="font-medium">Saved Topics</span>
        </div>
        
        {/* Library Section */}
        <div className="pt-6">
          <div className="flex items-center justify-between px-3 pb-2">
            <span className="text-muted-foreground font-medium text-sm uppercase tracking-wide">
              Your Library
            </span>
            <Button 
              size="sm" 
              variant="ghost" 
              className="h-6 w-6 p-0 text-muted-foreground hover:text-white"
              data-testid="button-add-topic"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Topic List */}
          <div className="space-y-1">
            {recentTopics.map((topic) => (
              <Link key={topic.id} href={`/topic/${topic.id}`} data-testid={`nav-topic-${topic.id}`}>
                <div className="sidebar-item flex items-center space-x-3 p-2 rounded-md text-muted-foreground hover:text-white">
                  <div 
                    className="w-10 h-10 rounded flex items-center justify-center text-white text-xs font-medium"
                    style={{ backgroundColor: topic.color || "#1DB954" }}
                  >
                    {topic.imageUrl ? (
                      <img 
                        src={topic.imageUrl} 
                        alt={topic.title}
                        className="w-full h-full object-cover rounded"
                      />
                    ) : (
                      topic.title.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-sm font-medium truncate">
                      {topic.title}
                    </div>
                    <div className="text-muted-foreground text-xs">Topic</div>
                  </div>
                </div>
              </Link>
            ))}
            
            {recentTopics.length === 0 && (
              <div className="p-2 text-center">
                <p className="text-muted-foreground text-sm">No topics yet</p>
                <Button 
                  size="sm" 
                  variant="link" 
                  className="text-primary text-sm p-0 mt-1"
                  data-testid="button-create-topic"
                >
                  Create your first topic
                </Button>
              </div>
            )}
          </div>
        </div>
      </nav>
      
      {/* User Account */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-white hover:bg-opacity-10 cursor-pointer transition-colors" data-testid="user-menu">
          <Avatar className="w-8 h-8">
            <AvatarImage src={user?.profileImageUrl} alt={user?.firstName || "User"} />
            <AvatarFallback className="bg-primary text-primary-foreground text-sm">
              {user?.firstName?.charAt(0) || user?.email?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-medium">
              {user?.firstName ? `${user.firstName} ${user.lastName || ""}`.trim() : user?.email}
            </div>
            <div className="text-muted-foreground text-xs">Free Plan</div>
          </div>
          <button 
            onClick={() => window.location.href = "/api/logout"}
            className="text-muted-foreground hover:text-white text-xs"
            data-testid="button-logout"
          >
            <i className="fas fa-chevron-up"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
