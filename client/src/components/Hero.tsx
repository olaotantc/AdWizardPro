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
            <Link href="/editor">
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
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-xl shadow-xl backdrop-blur">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden bg-card border border-card-border p-3 hover-elevate transition-all duration-200">
                  <img 
                    src={productImage} 
                    alt="Product example" 
                    className="w-full h-auto rounded-md"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-background/90 backdrop-blur-sm rounded-md">
                    <span className="text-xs font-medium text-muted-foreground">Before</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4 pt-6">
                <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-primary/10 to-primary/20 border border-primary/30 p-3 hover-elevate transition-all duration-200">
                  <img 
                    src={mockupImage} 
                    alt="AI generated ad mockup" 
                    className="w-full h-auto rounded-md"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-primary/90 backdrop-blur-sm rounded-md">
                    <span className="text-xs font-medium text-primary-foreground">After</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
