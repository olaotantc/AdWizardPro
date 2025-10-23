import { Upload, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import productImage from "@assets/generated_images/Bluetooth_speaker_product_photo_0575a408.png";
import mockupImage from "@assets/generated_images/Lifestyle_ad_mockup_example_a39148b1.png";

export default function Hero() {
  const handleExplore = () => {
    console.log("View examples clicked");
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            AI-Powered Ad Creation
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-foreground">
            Create Stunning Product Ads in Minutes
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Upload your product image and let AI suggest models, poses, and scenes. 
            Export professional ads ready for Instagram, Facebook, and more.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="text-lg min-h-[56px] px-8 gap-2" data-testid="button-start-creating">
                <Upload className="w-5 h-5" />
                Start Creating
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg min-h-[56px] px-8"
              onClick={handleExplore}
              data-testid="button-view-examples"
            >
              View Examples
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-xl shadow-xl">
            <div className="aspect-[4/3] bg-background rounded-lg overflow-hidden border border-border relative">
              <img 
                src={mockupImage} 
                alt="AI generated professional ad" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur-sm rounded-lg p-4 border border-border">
                <p className="text-sm font-medium text-foreground">AI-Generated Professional Ad</p>
                <p className="text-xs text-muted-foreground mt-1">Transform your products in seconds</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
