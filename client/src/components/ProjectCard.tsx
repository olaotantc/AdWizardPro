import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MoreVertical, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  id: string;
  title: string;
  thumbnail?: string;
  status: 'draft' | 'processing' | 'completed';
  updatedAt: string;
  platforms?: string[];
  onClick?: () => void;
}

export default function ProjectCard({
  id,
  title,
  thumbnail,
  status,
  updatedAt,
  platforms = [],
  onClick,
}: ProjectCardProps) {
  const statusColors = {
    draft: 'secondary',
    processing: 'default',
    completed: 'default',
  } as const;

  const statusLabels = {
    draft: 'Draft',
    processing: 'Processing',
    completed: 'Completed',
  };

  return (
    <Card 
      className="hover-elevate transition-all duration-200 cursor-pointer group"
      onClick={onClick}
      data-testid={`card-project-${id}`}
    >
      <CardContent className="p-0">
        <div className="aspect-video relative overflow-hidden rounded-t-lg bg-muted">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              No preview
            </div>
          )}
          <div className="absolute top-2 right-2">
            <Button
              size="icon"
              variant="secondary"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => {
                e.stopPropagation();
                console.log('Menu clicked:', id);
              }}
              data-testid={`button-menu-${id}`}
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[15px] font-semibold text-foreground line-clamp-1">
              {title}
            </h3>
            <Badge variant={statusColors[status]} className="text-[10px] shrink-0">
              {statusLabels[status]}
            </Badge>
          </div>
          
          {platforms.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {platforms.map((platform, index) => (
                <Badge key={index} variant="outline" className="text-[10px] px-2 py-0">
                  {platform}
                </Badge>
              ))}
            </div>
          )}
          
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{updatedAt}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
