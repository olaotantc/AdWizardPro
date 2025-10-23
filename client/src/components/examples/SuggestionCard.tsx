import SuggestionCard from '../SuggestionCard';
import modelImage from '@assets/generated_images/Model_selection_grid_72996d0e.png';

export default function SuggestionCardExample() {
  return (
    <div className="p-8 grid grid-cols-3 gap-4 max-w-4xl">
      <SuggestionCard
        image={modelImage}
        title="Professional Model"
        subtitle="Age 25-30"
        confidence={95}
        badges={["Female", "Casual"]}
        selected={true}
        onClick={() => console.log('Selected')}
      />
      <SuggestionCard
        image={modelImage}
        title="Lifestyle Pose"
        subtitle="Standing"
        confidence={87}
        badges={["Natural"]}
        onClick={() => console.log('Clicked')}
      />
      <SuggestionCard
        image={modelImage}
        title="Modern Studio"
        subtitle="White background"
        confidence={92}
        badges={["Clean", "Bright"]}
        onClick={() => console.log('Clicked')}
      />
    </div>
  );
}
