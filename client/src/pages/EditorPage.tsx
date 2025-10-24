import { useState, useEffect } from "react";
import { Save, ArrowLeft, Share2, Sparkles, Lightbulb, CheckCircle2, Circle, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

import femaleModel1 from "@assets/stock_images/professional_female__47b645a1.jpg";
import femaleModel2 from "@assets/stock_images/professional_female__038d6bde.jpg";
import femaleModel3 from "@assets/stock_images/professional_female__08517873.jpg";
import maleModel1 from "@assets/stock_images/professional_male_mo_f93669b9.jpg";
import maleModel2 from "@assets/stock_images/professional_male_mo_8b2d8cd1.jpg";
import maleModel3 from "@assets/stock_images/professional_male_mo_ff9bdf97.jpg";
import studio1 from "@assets/stock_images/modern_minimalist_st_c5d89618.jpg";
import studio2 from "@assets/stock_images/modern_minimalist_st_489c00b6.jpg";
import studio3 from "@assets/stock_images/modern_minimalist_st_deeac321.jpg";
import urban1 from "@assets/stock_images/urban_outdoor_citysc_19cb69b8.jpg";
import urban2 from "@assets/stock_images/urban_outdoor_citysc_c97df02a.jpg";
import urban3 from "@assets/stock_images/urban_outdoor_citysc_1e786a39.jpg";
import { Link, useRoute } from "wouter";
import UploadZone from "@/components/UploadZone";
import CanvasWorkspace from "@/components/CanvasWorkspace";
import SuggestionCard from "@/components/SuggestionCard";
import ExportPanel from "@/components/ExportPanel";
import ThemeToggle from "@/components/ThemeToggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Project, Suggestion } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";

export default function EditorPage() {
  const [, params] = useRoute("/editor/:id");
  const projectId = params?.id;
  const { toast } = useToast();
  
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [selectedPose, setSelectedPose] = useState<string | null>(null);
  const [selectedScene, setSelectedScene] = useState<string | null>(null);
  const [projectTitle, setProjectTitle] = useState('');

  const { data: project, isLoading: projectLoading, error: projectError } = useQuery<Project>({
    queryKey: ['/api/projects', projectId],
    enabled: !!projectId,
  });

  const { data: suggestions, isLoading: suggestionsLoading, error: suggestionsError } = useQuery<Suggestion[]>({
    queryKey: ['/api/projects', projectId, 'suggestions'],
    enabled: !!projectId,
  });

  const updateProjectMutation = useMutation({
    mutationFn: async (updates: Partial<Project>) => {
      const res = await apiRequest('PATCH', `/api/projects/${projectId}`, updates);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects', projectId] });
      toast({ title: 'Project saved successfully' });
    },
  });

  const generateSuggestionsMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('POST', `/api/projects/${projectId}/generate-suggestions`, {});
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects', projectId, 'suggestions'] });
      toast({ 
        title: 'AI suggestions generated!',
        description: 'Smart suggestions for your product are ready.'
      });
    },
    onError: () => {
      toast({
        title: 'Failed to generate suggestions',
        description: 'Please make sure you have uploaded a product image.',
        variant: 'destructive'
      });
    }
  });

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) throw new Error('Upload failed');
      return await res.json();
    },
    onSuccess: async (data) => {
      await updateProjectMutation.mutateAsync({ 
        productImageUrl: data.url 
      });
      toast({ title: 'Image uploaded successfully' });
    },
    onError: () => {
      toast({
        title: 'Upload failed',
        description: 'Please check the file format and try again.',
        variant: 'destructive',
      });
    },
  });

  useEffect(() => {
    if (project) {
      setProjectTitle(project.title);
    }
  }, [project]);

  const handleSave = () => {
    const trimmedTitle = projectTitle.trim();
    
    if (!trimmedTitle) {
      toast({
        title: 'Project name required',
        description: 'Please give your project a name before saving.',
        variant: 'destructive',
      });
      return;
    }
    
    if (trimmedTitle === 'Untitled Project') {
      toast({
        title: 'Please rename your project',
        description: 'Give your project a meaningful name before saving.',
        variant: 'destructive',
      });
      return;
    }
    
    if (projectTitle !== project?.title) {
      updateProjectMutation.mutate({ title: projectTitle });
    } else {
      toast({
        title: 'No changes to save',
        description: 'The project title has not been modified.',
      });
    }
  };

  const handleGenerateSuggestions = () => {
    generateSuggestionsMutation.mutate();
  };

  const handleFileUpload = (file: File) => {
    uploadMutation.mutate(file);
  };

  const getPreviewImage = (suggestion: Suggestion, index: number): string | undefined => {
    const title = suggestion.title.toLowerCase();
    
    if (suggestion.type === 'models') {
      if (title.includes('female') || title.includes('woman')) {
        const images = [femaleModel1, femaleModel2, femaleModel3];
        return images[index % images.length];
      } else if (title.includes('male') || title.includes('man')) {
        const images = [maleModel1, maleModel2, maleModel3];
        return images[index % images.length];
      }
      const allModels = [femaleModel1, maleModel1, femaleModel2, maleModel2, femaleModel3, maleModel3];
      return allModels[index % allModels.length];
    }
    
    if (suggestion.type === 'poses') {
      const allModels = [femaleModel1, maleModel1, femaleModel2, maleModel2, femaleModel3, maleModel3];
      return allModels[index % allModels.length];
    }
    
    if (suggestion.type === 'scenes') {
      if (title.includes('studio') || title.includes('minimalist') || title.includes('white')) {
        const images = [studio1, studio2, studio3];
        return images[index % images.length];
      } else if (title.includes('urban') || title.includes('city') || title.includes('outdoor')) {
        const images = [urban1, urban2, urban3];
        return images[index % images.length];
      }
      const allScenes = [studio1, studio2, studio3, urban1, urban2, urban3];
      return allScenes[index % allScenes.length];
    }
    
    return undefined;
  };

  const modelSuggestions = (suggestions?.filter(s => s.type === 'models') || []).map((s, i) => ({
    ...s,
    imageUrl: getPreviewImage(s, i)
  }));
  const poseSuggestions = (suggestions?.filter(s => s.type === 'poses') || []).map((s, i) => ({
    ...s,
    imageUrl: getPreviewImage(s, i)
  }));
  const sceneSuggestions = (suggestions?.filter(s => s.type === 'scenes') || []).map((s, i) => ({
    ...s,
    imageUrl: getPreviewImage(s, i)
  }));

  if (projectLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Skeleton className="h-8 w-48 mx-auto" />
          <Skeleton className="h-4 w-32 mx-auto" />
        </div>
      </div>
    );
  }

  if (projectError) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Failed to load project</h1>
          <p className="text-muted-foreground">There was an error loading this project.</p>
          <Link href="/dashboard">
            <Button>Return to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project not found</h1>
          <Link href="/dashboard">
            <Button>Return to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="flex items-center justify-between px-6 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button size="icon" variant="ghost" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Input
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              className="h-8 text-[16px] font-semibold border-none focus-visible:ring-1"
              data-testid="input-project-title"
            />
            <p className="text-[12px] text-muted-foreground whitespace-nowrap">
              {updateProjectMutation.isPending ? 'Saving...' : project.status}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2"
            onClick={handleGenerateSuggestions}
            disabled={!project.productImageUrl || generateSuggestionsMutation.isPending}
            data-testid="button-generate-suggestions"
          >
            <Sparkles className="w-4 h-4" />
            {generateSuggestionsMutation.isPending ? 'Generating...' : 'AI Suggestions'}
          </Button>
          <Button 
            size="sm" 
            className="gap-2"
            onClick={handleSave}
            disabled={updateProjectMutation.isPending}
            data-testid="button-save"
          >
            <Save className="w-4 h-4" />
            Save
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                size="sm" 
                variant="default"
                className="gap-2"
                disabled={!project.productImageUrl || modelSuggestions.length === 0}
                data-testid="button-export-open"
              >
                <Download className="w-4 h-4" />
                Export
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Export Your Ad</DialogTitle>
                <DialogDescription>
                  Choose a platform format to download your advertisement
                </DialogDescription>
              </DialogHeader>
              <ExportPanel projectId={projectId || ''} />
            </DialogContent>
          </Dialog>
          <ThemeToggle />
        </div>
      </header>
      
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-[280px] border-r border-border bg-card overflow-y-auto">
          <div className="p-4 space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-[14px]">Workflow Steps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-start gap-2">
                  {projectTitle && projectTitle !== 'Untitled Project' ? (
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-[13px] font-medium text-foreground">Name your project</p>
                    <p className="text-[11px] text-muted-foreground">Give it a meaningful title</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  {project.productImageUrl ? (
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-[13px] font-medium text-foreground">Upload product image</p>
                    <p className="text-[11px] text-muted-foreground">Drop your product photo below</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  {modelSuggestions.length > 0 ? (
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-[13px] font-medium text-foreground">Generate AI suggestions</p>
                    <p className="text-[11px] text-muted-foreground">Click the AI Suggestions button</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  {selectedModel || selectedPose || selectedScene ? (
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-[13px] font-medium text-foreground">Select suggestions</p>
                    <p className="text-[11px] text-muted-foreground">Choose models, poses, scenes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <Circle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-[13px] font-medium text-foreground">Export your ad</p>
                    <p className="text-[11px] text-muted-foreground">Download for social platforms</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div>
              <h3 className="text-[14px] font-semibold text-foreground mb-3">
                Upload Product
              </h3>
              <UploadZone 
                onFileSelect={handleFileUpload}
                currentImage={project.productImageUrl || undefined}
                isUploading={uploadMutation.isPending}
              />
            </div>
          </div>
        </aside>
        
        <main className="flex-1 overflow-hidden">
          <CanvasWorkspace 
            productImage={project.productImageUrl || undefined}
            selectedModelImage={modelSuggestions.find(m => m.id === selectedModel)?.imageUrl}
            selectedPoseImage={poseSuggestions.find(p => p.id === selectedPose)?.imageUrl}
            selectedSceneImage={sceneSuggestions.find(s => s.id === selectedScene)?.imageUrl}
            hasSelections={!!(selectedModel || selectedPose || selectedScene)}
          />
        </main>
        
        <aside className="w-[320px] border-l border-border bg-card overflow-y-auto">
          <div className="p-4 space-y-4">
            <div className="space-y-4">
                {!project.productImageUrl ? (
                  <Card>
                    <CardContent className="p-6 text-center">
                      <p className="text-sm text-muted-foreground">
                        Upload a product image to get AI suggestions
                      </p>
                    </CardContent>
                  </Card>
                ) : suggestionsError ? (
                  <Card>
                    <CardContent className="p-6 text-center space-y-3">
                      <p className="text-sm text-destructive font-medium">
                        Failed to load suggestions
                      </p>
                      <p className="text-sm text-muted-foreground">
                        There was an error loading AI suggestions for this project.
                      </p>
                      <Button 
                        size="sm" 
                        onClick={handleGenerateSuggestions}
                        disabled={generateSuggestionsMutation.isPending}
                      >
                        Retry
                      </Button>
                    </CardContent>
                  </Card>
                ) : suggestionsLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <Card key={i}>
                        <CardHeader>
                          <Skeleton className="h-4 w-20" />
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Skeleton className="h-20 w-full" />
                          <Skeleton className="h-20 w-full" />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : modelSuggestions.length === 0 ? (
                  <Card>
                    <CardContent className="p-6 text-center space-y-3">
                      <p className="text-sm text-muted-foreground">
                        No suggestions yet
                      </p>
                      <Button 
                        size="sm" 
                        onClick={handleGenerateSuggestions}
                        disabled={generateSuggestionsMutation.isPending}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate AI Suggestions
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <>
                    <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="w-4 h-4 text-primary" />
                        <p className="text-[12px] text-primary font-medium">
                          Click on suggestions below to select them for your ad
                        </p>
                      </div>
                    </div>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-[14px]">Models</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {modelSuggestions.map((model) => (
                          <SuggestionCard
                            key={model.id}
                            image={model.imageUrl}
                            title={model.title}
                            subtitle={model.subtitle || ''}
                            confidence={parseInt(model.confidence || '0')}
                            badges={model.badges || []}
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
                        {poseSuggestions.map((pose) => (
                          <SuggestionCard
                            key={pose.id}
                            image={pose.imageUrl}
                            title={pose.title}
                            subtitle={pose.subtitle || ''}
                            confidence={parseInt(pose.confidence || '0')}
                            badges={pose.badges || []}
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
                        {sceneSuggestions.map((scene) => (
                          <SuggestionCard
                            key={scene.id}
                            image={scene.imageUrl}
                            title={scene.title}
                            subtitle={scene.subtitle || ''}
                            confidence={parseInt(scene.confidence || '0')}
                            badges={scene.badges || []}
                            selected={selectedScene === scene.id}
                            onClick={() => setSelectedScene(scene.id)}
                          />
                        ))}
                      </CardContent>
                    </Card>
                  </>
                )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
