import { useState } from "react";
import { Save, ArrowLeft, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import UploadZone from "@/components/UploadZone";
import CanvasWorkspace from "@/components/CanvasWorkspace";
import SuggestionCard from "@/components/SuggestionCard";
import ExportPanel from "@/components/ExportPanel";
import ThemeToggle from "@/components/ThemeToggle";
import modelImage from "@assets/generated_images/Model_selection_grid_72996d0e.png";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

//todo: remove mock functionality
const mockSuggestions = {
  models: [
    { id: '1', title: 'Professional Model', subtitle: 'Age 25-30', confidence: 95, badges: ['Female', 'Casual'] },
    { id: '2', title: 'Business Professional', subtitle: 'Age 30-35', confidence: 88, badges: ['Male', 'Formal'] },
    { id: '3', title: 'Lifestyle Model', subtitle: 'Age 20-25', confidence: 92, badges: ['Female', 'Active'] },
  ],
  poses: [
    { id: '1', title: 'Standing Natural', subtitle: 'Relaxed', confidence: 90, badges: ['Natural'] },
    { id: '2', title: 'Action Shot', subtitle: 'Dynamic', confidence: 85, badges: ['Energetic'] },
    { id: '3', title: 'Sitting Casual', subtitle: 'Comfortable', confidence: 87, badges: ['Relaxed'] },
  ],
  scenes: [
    { id: '1', title: 'Modern Studio', subtitle: 'White background', confidence: 94, badges: ['Clean', 'Bright'] },
    { id: '2', title: 'Urban Outdoor', subtitle: 'City backdrop', confidence: 89, badges: ['Modern'] },
    { id: '3', title: 'Home Interior', subtitle: 'Cozy setting', confidence: 91, badges: ['Warm'] },
  ],
};

export default function EditorPage() {
  const [selectedModel, setSelectedModel] = useState<string | null>('1');
  const [selectedPose, setSelectedPose] = useState<string | null>(null);
  const [selectedScene, setSelectedScene] = useState<string | null>(null);

  const handleSave = () => {
    console.log('Project saved');
  };

  const handleShare = () => {
    console.log('Share project');
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <div className="flex items-center justify-end p-2 absolute top-0 right-0 z-50">
        <ThemeToggle />
      </div>
      
      <header className="flex items-center justify-between px-6 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button size="icon" variant="ghost" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-[16px] font-semibold text-foreground">
              Product Ad Creator
            </h1>
            <p className="text-[12px] text-muted-foreground">
              Unsaved changes
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2"
            onClick={handleShare}
            data-testid="button-share"
          >
            <Share2 className="w-4 h-4" />
            Share
          </Button>
          <Button 
            size="sm" 
            className="gap-2"
            onClick={handleSave}
            data-testid="button-save"
          >
            <Save className="w-4 h-4" />
            Save
          </Button>
        </div>
      </header>
      
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-[280px] border-r border-border bg-card overflow-y-auto">
          <div className="p-4 space-y-4">
            <div>
              <h3 className="text-[14px] font-semibold text-foreground mb-3">
                Upload Product
              </h3>
              <UploadZone />
            </div>
          </div>
        </aside>
        
        <main className="flex-1 overflow-hidden">
          <CanvasWorkspace />
        </main>
        
        <aside className="w-[320px] border-l border-border bg-card overflow-y-auto">
          <div className="p-4 space-y-4">
            <Tabs defaultValue="suggestions">
              <TabsList className="w-full">
                <TabsTrigger value="suggestions" className="flex-1" data-testid="tab-suggestions">
                  Suggestions
                </TabsTrigger>
                <TabsTrigger value="export" className="flex-1" data-testid="tab-export">
                  Export
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="suggestions" className="space-y-4 mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-[14px]">Models</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockSuggestions.models.map((model) => (
                      <SuggestionCard
                        key={model.id}
                        image={modelImage}
                        title={model.title}
                        subtitle={model.subtitle}
                        confidence={model.confidence}
                        badges={model.badges}
                        selected={selectedModel === model.id}
                        onClick={() => setSelectedModel(model.id)}
                      />
                    ))}
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-[14px]">Poses</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockSuggestions.poses.map((pose) => (
                      <SuggestionCard
                        key={pose.id}
                        image={modelImage}
                        title={pose.title}
                        subtitle={pose.subtitle}
                        confidence={pose.confidence}
                        badges={pose.badges}
                        selected={selectedPose === pose.id}
                        onClick={() => setSelectedPose(pose.id)}
                      />
                    ))}
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-[14px]">Scenes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockSuggestions.scenes.map((scene) => (
                      <SuggestionCard
                        key={scene.id}
                        image={modelImage}
                        title={scene.title}
                        subtitle={scene.subtitle}
                        confidence={scene.confidence}
                        badges={scene.badges}
                        selected={selectedScene === scene.id}
                        onClick={() => setSelectedScene(scene.id)}
                      />
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="export" className="mt-4">
                <ExportPanel />
              </TabsContent>
            </Tabs>
          </div>
        </aside>
      </div>
    </div>
  );
}
