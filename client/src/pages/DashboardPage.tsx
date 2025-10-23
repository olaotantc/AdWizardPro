import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import ThemeToggle from "@/components/ThemeToggle";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Project } from "@shared/schema";
import { useLocation } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [, setLocation] = useLocation();

  const { data: projects, isLoading, error } = useQuery<Project[]>({
    queryKey: ['/api/projects'],
  });

  const createProjectMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('POST', '/api/projects', {
        title: 'Untitled Project',
        status: 'draft',
        platforms: [],
      });
      return await res.json();
    },
    onSuccess: (data: Project) => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects'] });
      setLocation(`/editor/${data.id}`);
    },
  });

  const handleNewProject = () => {
    createProjectMutation.mutate();
  };

  const handleProjectClick = (id: string) => {
    setLocation(`/editor/${id}`);
  };

  const filteredProjects = projects?.filter(project =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const formatDate = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours} hour${hours !== 1 ? 's' : ''} ago`;
    if (days < 7) return `${days} day${days !== 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center justify-end p-4 absolute top-0 right-0 z-50">
        <ThemeToggle />
      </div>
      <Navbar />
      
      <div className="mx-auto max-w-[1200px] px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[28px] leading-[36px] font-bold text-foreground mb-2">
              Your Projects
            </h1>
            <p className="text-[15px] text-muted-foreground">
              Manage and create stunning product advertisements
            </p>
          </div>
          
          <Button 
            size="lg" 
            className="gap-2"
            onClick={handleNewProject}
            disabled={createProjectMutation.isPending}
            data-testid="button-new-project"
          >
            <Plus className="w-4 h-4" />
            {createProjectMutation.isPending ? 'Creating...' : 'New Project'}
          </Button>
        </div>
        
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search projects..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-projects"
            />
          </div>
        </div>
        
        {error ? (
          <div className="text-center py-16">
            <p className="text-destructive mb-4">
              Failed to load projects. Please try again.
            </p>
            <Button onClick={() => window.location.reload()}>
              Reload
            </Button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-4">
              {searchQuery ? 'No projects found matching your search' : 'No projects yet'}
            </p>
            {!searchQuery && (
              <Button onClick={handleNewProject} data-testid="button-create-first">
                Create your first project
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                thumbnail={project.productImageUrl ?? undefined}
                status={project.status as 'draft' | 'processing' | 'completed'}
                updatedAt={formatDate(project.updatedAt)}
                platforms={project.platforms || []}
                onClick={() => handleProjectClick(project.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
