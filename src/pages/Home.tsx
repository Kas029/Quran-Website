import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import HeroSection from "@/components/HeroSection";
import CoursesSection from "@/components/CoursesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsSection from "@/components/TestimonialsSection";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import quranImage from "@/assets/generated_images/quran_book_on_stand.png";
import Step from "@/components/step";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <Step/>
        <CoursesSection />
        <WhyChooseUs />
        <TestimonialsSection />
        
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">Start Your Quranic Journey Today</h2>
                <p className="text-primary-foreground/90 mb-6 text-lg">
                  Join thousands of students worldwide who are learning Quran with our expert teachers. 
                  Book your free trial class and experience the difference.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact">
                    <Button size="lg" variant="secondary" className="gap-2" data-testid="button-cta-trial">
                      Book Free Trial
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/courses">
                    <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-cta-courses">
                      Explore Courses
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <img 
                  src={quranImage} 
                  alt="Holy Quran" 
                  className="rounded-lg shadow-2xl max-w-md mx-auto"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
