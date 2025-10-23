import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import type { MouseEvent } from "react";

interface SuggestionCardProps {
  image?: string;
  title: string;
  subtitle?: string;
  confidence?: number;
  badges?: string[];
  selected?: boolean;
  onClick?: () => void;
}

export default function SuggestionCard({
  image,
  title,
  subtitle,
  confidence,
  badges = [],
  selected = false,
  onClick,
}: SuggestionCardProps) {
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    onClick?.();
  };

  return (
    <Card
      className={`relative cursor-pointer transition-all duration-200 hover-elevate active-elevate-2 ${
        selected ? 'ring-2 ring-primary shadow-lg' : ''
      }`}
      onClick={handleClick}
      data-testid="card-suggestion"
    >
      {selected && (
        <div className="absolute -top-2 -right-2 z-10">
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
          </div>
        </div>
      )}
      
      <CardContent className="p-0">
        {image && (
          <div className="aspect-square relative overflow-hidden rounded-t-lg bg-muted">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className={`p-4 space-y-2 ${!image ? 'pt-4' : ''}`}>
          <div>
            <h4 className="text-[14px] font-semibold text-foreground">
              {title}
            </h4>
            {subtitle && (
              <p className="text-[12px] text-muted-foreground mt-1">
                {subtitle}
              </p>
            )}
          </div>
          
          {badges.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {badges.map((badge, index) => (
                <Badge key={index} variant="secondary" className="text-[10px] px-2 py-0">
                  {badge}
                </Badge>
              ))}
            </div>
          )}
          
          {confidence !== undefined && (
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${confidence}%` }}
                />
              </div>
              <span className="text-[12px] font-medium text-muted-foreground">
                {confidence}%
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
