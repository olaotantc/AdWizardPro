import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import ThemeToggle from "@/components/ThemeToggle";
import mockupImage from "@assets/generated_images/Lifestyle_ad_mockup_example_a39148b1.png";
import { useState } from "react";

//todo: remove mock functionality
const mockProjects = [
  {
    id: '1',
    title: 'Bluetooth Speaker Campaign',
    thumbnail: mockupImage,
    status: 'completed' as const,
    updatedAt: '2 hours ago',
    platforms: ['Instagram', 'Facebook'],
  },
  {
    id: '2',
    title: 'Summer Product Launch',
    thumbnail: mockupImage,
    status: 'processing' as const,
    updatedAt: '1 day ago',
    platforms: ['Instagram', 'Stories'],
  },
  {
    id: '3',
    title: 'Holiday Special Promotion',
    thumbnail: mockupImage,
    status: 'draft' as const,
    updatedAt: '3 days ago',
    platforms: ['Facebook'],
  },
  {
    id: '4',
    title: 'Product Photography Set',
    thumbnail: mockupImage,
    status: 'completed' as const,
    updatedAt: '1 week ago',
    platforms: ['Instagram', 'Facebook', 'Stories'],
  },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleNewProject = () => {
    console.log('Creating new project');
  };

  const handleProjectClick = (id: string) => {
    console.log('Opening project:', id);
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
            data-testid="button-new-project"
          >
            <Plus className="w-4 h-4" />
            New Project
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProjects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              onClick={() => handleProjectClick(project.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
