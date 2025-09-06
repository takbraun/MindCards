import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, History, Bot, X } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResult {
  topics: Array<{
    id: string;
    title: string;
    description?: string;
  }>;
  notes: Array<{
    id: string;
    title: string;
    content: string;
  }>;
}

interface RecentSearch {
  id: string;
  query: string;
  createdAt: string;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const { data: recentSearches } = useQuery<RecentSearch[]>({
    queryKey: ["/api/search/recent"],
    enabled: isOpen,
    retry: false,
  });

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      if (response.ok) {
        const results = await response.json();
        setSearchResults(results);
      }
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setSearchResults(null);
    }
  }, [isOpen]);

  const handleRecentSearchClick = (searchQuery: string) => {
    setQuery(searchQuery);
  };

  const aiSuggestions = [
    "Tell me about advanced React patterns",
    "Explain machine learning algorithms",
    "What are the latest web development trends?",
    "How to improve my productivity workflow?",
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="search-modal max-w-2xl mx-4 p-0 border-border bg-card">
        <div className="p-6">
          <div className="relative mb-6">
            <Input 
              type="text" 
              placeholder="Search your knowledge base or ask AI..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 bg-input border border-border rounded-lg text-white placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-lg"
              autoFocus
              data-testid="input-search-modal"
            />
            <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            
            {query && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                data-testid="button-clear-search"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
          
          {/* Search Results */}
          <div className="space-y-4">
            {isSearching && (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full" />
              </div>
            )}

            {searchResults && !isSearching && (
              <div className="space-y-6">
                {/* Topics Results */}
                {searchResults.topics.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
                      Topics ({searchResults.topics.length})
                    </h3>
                    <div className="space-y-2">
                      {searchResults.topics.map((topic) => (
                        <div 
                          key={topic.id}
                          className="flex items-center space-x-3 p-3 hover:bg-muted rounded-lg cursor-pointer"
                          onClick={() => {
                            window.location.href = `/topic/${topic.id}`;
                            onClose();
                          }}
                          data-testid={`search-result-topic-${topic.id}`}
                        >
                          <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
                            <span className="text-primary-foreground text-sm font-semibold">
                              {topic.title.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="text-white font-medium">{topic.title}</div>
                            {topic.description && (
                              <div className="text-muted-foreground text-sm truncate">
                                {topic.description}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Notes Results */}
                {searchResults.notes.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
                      Notes ({searchResults.notes.length})
                    </h3>
                    <div className="space-y-2">
                      {searchResults.notes.map((note) => (
                        <div 
                          key={note.id}
                          className="flex items-start space-x-3 p-3 hover:bg-muted rounded-lg cursor-pointer"
                          data-testid={`search-result-note-${note.id}`}
                        >
                          <div className="w-10 h-10 bg-secondary rounded flex items-center justify-center mt-0.5">
                            <span className="text-secondary-foreground text-sm font-semibold">
                              {note.title.charAt(0)}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-white font-medium">{note.title}</div>
                            <div className="text-muted-foreground text-sm line-clamp-2">
                              {note.content.replace(/<[^>]*>/g, '').substring(0, 100)}...
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.topics.length === 0 && searchResults.notes.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No results found for "{query}"</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Try using different keywords or ask the AI assistant
                    </p>
                  </div>
                )}
              </div>
            )}

            {!query && !searchResults && (
              <>
                {/* Recent Searches */}
                {recentSearches && recentSearches.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                        Recent Searches
                      </h3>
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="text-muted-foreground hover:text-white text-xs p-0"
                        data-testid="button-clear-recent"
                      >
                        Clear
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      {recentSearches.slice(0, 5).map((search) => (
                        <div 
                          key={search.id}
                          className="flex items-center space-x-3 p-3 hover:bg-muted rounded-lg cursor-pointer"
                          onClick={() => handleRecentSearchClick(search.query)}
                          data-testid={`recent-search-${search.id}`}
                        >
                          <History className="w-4 h-4 text-muted-foreground" />
                          <span className="text-white">{search.query}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* AI Suggestions */}
                <div className="border-t border-border pt-4">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
                    AI Suggestions
                  </h3>
                  <div className="space-y-2">
                    {aiSuggestions.map((suggestion, index) => (
                      <div 
                        key={index}
                        className="p-3 border border-secondary rounded-lg hover:bg-secondary/10 cursor-pointer"
                        onClick={() => setQuery(suggestion)}
                        data-testid={`ai-suggestion-${index}`}
                      >
                        <div className="flex items-start space-x-3">
                          <Bot className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-white text-sm">"{suggestion}"</p>
                            <p className="text-muted-foreground text-xs mt-1">
                              AI can help explain concepts from your notes
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
