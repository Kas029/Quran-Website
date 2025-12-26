import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

// todo: remove mock functionality
const testimonials = [
  {
    id: 1,
    name: "Ahmed Hassan",
    location: "United Kingdom",
    rating: 5,
    text: "My son has made incredible progress in just 6 months. The teachers are patient and skilled. Highly recommend for any family wanting to teach their children Quran.",
    avatar: "",
  },
  {
    id: 2,
    name: "Fatima Ali",
    location: "United States",
    rating: 5,
    text: "As a busy professional, the flexible scheduling has been a blessing. I can take classes after work, and my teacher adjusts to my learning pace perfectly.",
    avatar: "",
  },
  {
    id: 3,
    name: "Omar Sheikh",
    location: "Canada",
    rating: 5,
    text: "The Tajweed course transformed my recitation. My teacher corrected years of mistakes with patience and expertise. Worth every penny!",
    avatar: "",
  },
  {
    id: 4,
    name: "Aisha Rahman",
    location: "Australia",
    rating: 5,
    text: "My daughter loves her Quran classes! The interactive approach keeps her engaged, and she looks forward to every session. Alhamdulillah!",
    avatar: "",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Students Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from our students and their families about their learning experience.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <Card className="bg-muted">
                    <CardContent className="pt-8 pb-6">
                      <Quote className="h-10 w-10 text-primary/30 mb-4" />
                      <p className="text-lg mb-6 italic">{testimonial.text}</p>
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={testimonial.avatar} />
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {testimonial.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                        </div>
                        <div className="ml-auto flex gap-0.5">
                          {Array.from({ length: testimonial.rating }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            <Button variant="outline" size="icon" onClick={prevSlide} data-testid="button-testimonial-prev">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                  onClick={() => setCurrentIndex(index)}
                  data-testid={`button-testimonial-dot-${index}`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={nextSlide} data-testid="button-testimonial-next">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
