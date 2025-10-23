import { Download, Instagram, Facebook, FileImage } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SiFacebook, SiInstagram } from "react-icons/si";

const exportPresets = [
  { id: 'ig-square', name: 'Instagram Post', icon: SiInstagram, aspect: '1:1', size: '1080x1080' },
  { id: 'ig-story', name: 'Instagram Story', icon: SiInstagram, aspect: '9:16', size: '1080x1920' },
  { id: 'fb-feed', name: 'Facebook Feed', icon: SiFacebook, aspect: '1.91:1', size: '1200x628' },
  { id: 'fb-story', name: 'Facebook Story', icon: SiFacebook, aspect: '9:16', size: '1080x1920' },
];

interface ExportPanelProps {
  projectId: string;
}

export default function ExportPanel({ projectId }: ExportPanelProps) {
  const handleExport = (presetId: string) => {
    console.log('Exporting:', presetId, 'for project:', projectId);
  };

  return (
    <Card data-testid="export-panel">
      <CardHeader>
        <CardTitle className="text-[16px] flex items-center gap-2">
          <Download className="w-5 h-5" />
          Export Options
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3">
          {exportPresets.map((preset) => {
            const Icon = preset.icon;
            return (
              <div
                key={preset.id}
                className="flex items-center justify-between p-3 rounded-lg border border-border hover-elevate transition-all"
                data-testid={`preset-${preset.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center">
                    <Icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-foreground">
                      {preset.name}
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      {preset.size} • {preset.aspect}
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleExport(preset.id)}
                  data-testid={`button-export-${preset.id}`}
                >
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            );
          })}
        </div>
        
        <div className="pt-4 border-t border-border">
          <Button 
            className="w-full gap-2" 
            onClick={() => handleExport('all')}
            data-testid="button-export-all"
          >
            <FileImage className="w-4 h-4" />
            Export All Formats
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
