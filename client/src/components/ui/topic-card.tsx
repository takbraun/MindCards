import { Link } from "wouter";
import { Play } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Topic {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

interface TopicCardProps {
  topic: Topic;
  variant?: "default" | "compact";
  "data-testid"?: string;
}

export function TopicCard({ topic, variant = "default", "data-testid": testId }: TopicCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return `${Math.floor(diffInDays / 30)} months ago`;
  };

  const getPlaceholderImage = (title: string) => {
    // Generate a consistent color based on title
    const hash = title.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    const colors = [
      'bg-gradient-to-br from-blue-500 to-purple-600',
      'bg-gradient-to-br from-green-500 to-teal-600',
      'bg-gradient-to-br from-orange-500 to-red-600',
      'bg-gradient-to-br from-purple-500 to-pink-600',
      'bg-gradient-to-br from-indigo-500 to-blue-600',
      'bg-gradient-to-br from-yellow-500 to-orange-600',
    ];
    
    return colors[Math.abs(hash) % colors.length];
  };

  if (variant === "compact") {
    return (
      <Link href={`/topic/${topic.id}`} data-testid={testId}>
        <div className="spotify-card p-4 rounded-lg cursor-pointer group">
          <div className={`w-full aspect-square rounded-md mb-3 group-hover:shadow-lg transition-shadow flex items-center justify-center ${!topic.imageUrl ? getPlaceholderImage(topic.title) : ''}`}>
            {topic.imageUrl ? (
              <img 
                src={topic.imageUrl} 
                alt={`${topic.title} topic`}
                className="w-full h-full object-cover rounded-md"
              />
            ) : (
              <span className="text-white text-2xl font-bold">
                {topic.title.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <h3 className="font-semibold text-white text-sm mb-1 truncate">
            {topic.title}
          </h3>
          <p className="text-muted-foreground text-xs">
            Updated {formatDate(topic.updatedAt)}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/topic/${topic.id}`} data-testid={testId}>
      <div className="spotify-card p-4 rounded-lg cursor-pointer group relative">
        <div className={`w-full aspect-square rounded-md mb-3 group-hover:shadow-lg transition-shadow flex items-center justify-center ${!topic.imageUrl ? getPlaceholderImage(topic.title) : ''}`}>
          {topic.imageUrl ? (
            <img 
              src={topic.imageUrl} 
              alt={`${topic.title} topic`}
              className="w-full h-full object-cover rounded-md"
            />
          ) : (
            <span className="text-white text-2xl font-bold">
              {topic.title.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        
        <h3 className="font-semibold text-white text-sm mb-1 truncate">
          {topic.title}
        </h3>
        
        {topic.description && (
          <p className="text-muted-foreground text-xs mb-2 line-clamp-2">
            {topic.description}
          </p>
        )}
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Topic</span>
          <span>{formatDate(topic.updatedAt)}</span>
        </div>
        
        {/* Play button overlay */}
        <div className="play-button-overlay">
          <div className="play-button">
            <Play className="w-5 h-5 text-primary-foreground ml-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}
