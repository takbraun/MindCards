import { useState } from "react";
import { Search, Bot, Plus, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SearchModal } from "@/components/ui/search-modal";
import { AIAssistant } from "@/components/ui/ai-assistant";

export function TopBar() {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);

  return (
    <>
      <header className="bg-background border-b border-border p-4">
        <div className="flex items-center justify-between">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-sm" data-testid="breadcrumb">
            <a href="#" className="text-muted-foreground hover:text-white">Home</a>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <span className="text-white">All Topics</span>
          </nav>
          
          {/* Search and Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="relative">
              <Input 
                type="text" 
                placeholder="Search topics, notes, or ask AI..." 
                className="w-80 px-4 py-2 pl-10 bg-input border border-border rounded-full text-white placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                onFocus={() => setIsSearchModalOpen(true)}
                data-testid="input-search"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            </div>
            
            {/* AI Assistant Button */}
            <Button 
              onClick={() => setIsAIAssistantOpen(true)}
              className="px-4 py-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-full font-medium transition-colors"
              data-testid="button-ai-assistant"
            >
              <Bot className="w-4 h-4 mr-2" />
              AI Assistant
            </Button>
            
            {/* Create New Button */}
            <Button 
              className="px-4 py-2 bg-primary hover:bg-primary/80 text-primary-foreground rounded-full font-medium transition-colors"
              data-testid="button-create"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create
            </Button>
          </div>
        </div>
      </header>

      {/* Modals */}
      <SearchModal 
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
      />
      
      <AIAssistant 
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
      />
    </>
  );
}
