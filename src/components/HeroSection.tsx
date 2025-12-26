import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Play, BookOpen } from "lucide-react";
import heroBackground from "@/assets/generated_images/islamic_hero_background_pattern.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      
      <div className="container relative mx-auto px-10 py-20">
        <div className="mt-[-30px] mb-4 flex flex-col items-center text-white justify-between">
          <p className="mb-2 text-lg font-medium text-primary-foreground/90">
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </p>
          <h1 className="mb-2 text-md leading-tight italic"> “The best of you are those who learn the Quran and teach it.”
          </h1>
           <p className="mb-4 text-md font-medium text-white">Sahih Bukhari</p>
           </div>
        <div className="max-w-2xl text-white">
  
          <h1 className="mb-6 text-2xl font-bold leading-tight md:text-3xl lg:text-4xl">
          Learn the Quran with Proper Tajweed and Guidance
          </h1>
          <p className="mb-8 text-lg text-white/90 md:text-xl">
           Online Quran classes for children and adults, taught by qualified male and female teachers.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact">
              <Button size="lg" className="gap-2" data-testid="button-hero-trial">
                <BookOpen className="h-5 w-5" />
                Start Free Trial
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="gap-2 bg-white/10 backdrop-blur border-white/30 text-white hover:bg-white/20" data-testid="button-hero-courses">
                <Play className="h-5 w-5" />
                Register
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 flex flex-wrap gap-8">
            <div className="text-center">
              <p className="text-xl md:text-3xl font-bold">5000+</p>
              <p className="text-sm text-white/80">Happy Students</p>
            </div>
            <div className="text-center">
              <p className="text-xl md:text-3xl font-bold">50+</p>
              <p className="text-sm text-white/80">Expert Teachers</p>
            </div>
            <div className="text-center">
              <p className="text-xl md:text-3xl font-bold">15+</p>
              <p className="text-sm text-white/80">Countries</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
