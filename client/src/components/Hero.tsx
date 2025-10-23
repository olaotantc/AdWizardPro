import { Upload, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import productImage from "@assets/generated_images/Bluetooth_speaker_product_photo_0575a408.png";
import mockupImage from "@assets/generated_images/Lifestyle_ad_mockup_example_a39148b1.png";

export default function Hero() {
  const handleUpload = () => {
    console.log("Upload clicked");
  };

  const handleExplore = () => {
    console.log("Explore templates clicked");
  };

  return (
    <section className="relative w-full bg-gradient-to-br from-background via-card to-background">
      <div className="mx-auto max-w-[1200px] px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Ad Creation</span>
            </div>
            
            <h1 className="text-[40px] leading-[48px] font-bold text-foreground">
              Transform Products into Professional Ads
            </h1>
            
            <p className="text-[18px] leading-[26px] font-medium text-muted-foreground">
              Upload your product photo and get AI-powered suggestions for models, poses, and scenes. Create stunning advertisements in minutes, not hours.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <Button 
                size="lg" 
                className="min-h-[44px] px-6 gap-2"
                onClick={handleUpload}
                data-testid="button-upload-hero"
              >
                <Upload className="w-4 h-4" />
                Upload Product
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="min-h-[44px] px-6"
                onClick={handleExplore}
                data-testid="button-explore-templates"
              >
                Explore Templates
              </Button>
            </div>
          </div>
          
          <div className="lg:col-span-7 relative">
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden bg-card border border-card-border p-4 hover-elevate transition-all duration-200">
                  <img 
                    src={productImage} 
                    alt="Product example" 
                    className="w-full h-auto rounded-md"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-background/90 backdrop-blur-sm rounded-md">
                    <span className="text-xs font-medium text-muted-foreground">Original</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4 pt-8">
                <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-4 hover-elevate transition-all duration-200">
                  <img 
                    src={mockupImage} 
                    alt="Generated ad mockup" 
                    className="w-full h-auto rounded-md"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-primary/90 backdrop-blur-sm rounded-md">
                    <span className="text-xs font-medium text-primary-foreground">AI Generated</span>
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
