import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import ThemeToggle from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center justify-end p-4 absolute top-0 right-0 z-50">
        <ThemeToggle />
      </div>
      <Navbar />
      <Hero />
      <FeatureGrid />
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
