import { Sparkles, Image, Zap, Download, Shield, Palette } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Suggestions",
    description: "Get intelligent model, pose, and scene recommendations based on your product",
  },
  {
    icon: Image,
    title: "Smart Compositing",
    description: "Automatic background removal and lighting harmonization for professional results",
  },
  {
    icon: Zap,
    title: "Real-Time Preview",
    description: "Interactive canvas with instant visual feedback and layer controls",
  },
  {
    icon: Download,
    title: "Multi-Platform Export",
    description: "Export optimized ads for Instagram, Facebook, Stories, and more",
  },
  {
    icon: Shield,
    title: "Licensing Management",
    description: "Built-in model release capture and asset licensing tracking",
  },
  {
    icon: Palette,
    title: "Creative Assets",
    description: "Access to Freepik, Placeit, and premium model libraries",
  },
];

export default function FeatureGrid() {
  return (
    <section className="w-full bg-card py-16">
      <div className="mx-auto max-w-[1200px] px-8">
        <div className="text-center mb-12">
          <h2 className="text-[28px] leading-[36px] font-bold text-foreground mb-4">
            Everything You Need to Create Stunning Ads
          </h2>
          <p className="text-[15px] leading-[22px] text-muted-foreground max-w-2xl mx-auto">
            Professional-grade tools designed for eCommerce sellers, influencers, and marketing agencies
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="hover-elevate transition-all duration-200"
                data-testid={`card-feature-${index}`}
              >
                <CardContent className="p-6 space-y-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-[14px] leading-[20px] text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
