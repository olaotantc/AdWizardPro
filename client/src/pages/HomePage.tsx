import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center justify-end p-4 absolute top-0 right-0 z-50">
        <ThemeToggle />
      </div>
      <Navbar />
      <Hero />
      <FeatureGrid />
      
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground text-center space-y-6 p-12 rounded-xl shadow-xl">
          <h2 className="text-[40px] leading-[48px] font-bold">Ready to Transform Your Ads?</h2>
          <p className="text-[18px] leading-[26px] opacity-90">
            Join thousands of creators already using Ad Wizard Pro
          </p>
          <Link href="/editor">
            <Button 
              size="lg" 
              className="bg-background text-primary hover:bg-background/90 min-h-[56px] px-8 text-[16px] gap-2"
              data-testid="button-get-started"
            >
              Get Started Free 
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
      
      <footer className="w-full border-t border-border py-8 mt-16">
        <div className="mx-auto max-w-[1200px] px-8">
          <p className="text-center text-[14px] text-muted-foreground">
            © 2024 Ad Wizard Pro. Transform products into professional ads with AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
