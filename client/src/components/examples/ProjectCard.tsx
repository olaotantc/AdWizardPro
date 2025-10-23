import ProjectCard from '../ProjectCard';
import mockupImage from '@assets/generated_images/Lifestyle_ad_mockup_example_a39148b1.png';

export default function ProjectCardExample() {
  return (
    <div className="p-8 grid grid-cols-3 gap-4 max-w-5xl">
      <ProjectCard
        id="1"
        title="Bluetooth Speaker Campaign"
        thumbnail={mockupImage}
        status="completed"
        updatedAt="2 hours ago"
        platforms={["Instagram", "Facebook"]}
        onClick={() => console.log('Project clicked')}
      />
      <ProjectCard
        id="2"
        title="Summer Product Launch"
        thumbnail={mockupImage}
        status="processing"
        updatedAt="1 day ago"
        platforms={["Instagram"]}
        onClick={() => console.log('Project clicked')}
      />
      <ProjectCard
        id="3"
        title="Holiday Special"
        thumbnail={mockupImage}
        status="draft"
        updatedAt="3 days ago"
        onClick={() => console.log('Project clicked')}
      />
    </div>
  );
}
