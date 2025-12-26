import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Globe, Award, Target, Heart, Eye } from "lucide-react";
import quranImage from "@/assets/generated_images/quran_book_on_stand.png";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">About Our Academy</h1>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Dedicated to spreading Quranic knowledge worldwide through quality online education.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4">
                  Online Quran Academy was founded with a simple yet powerful mission: to make 
                  authentic Quranic education accessible to Muslims around the world, regardless 
                  of their location or schedule.
                </p>
                <p className="text-muted-foreground mb-4">
                  Our team of certified scholars and teachers bring decades of combined experience 
                  in teaching the Quran to students of all ages. We combine traditional Islamic 
                  teaching methods with modern technology to create an effective and engaging 
                  learning experience.
                </p>
                <p className="text-muted-foreground">
                  Today, we serve thousands of students from over 15 countries, helping them 
                  connect with the Quran through personalized one-on-one instruction.
                </p>
              </div>
              <div>
                <img 
                  src={quranImage} 
                  alt="Holy Quran" 
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Mission, Vision & Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Target className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
                  <p className="text-muted-foreground">
                    To provide authentic, accessible, and personalized Quranic education to 
                    Muslims worldwide, helping them develop a strong connection with the Holy Quran.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Eye className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To become the world's leading online Quran learning platform, creating a 
                    global community of Quran learners and educators united by knowledge.
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Heart className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Our Values</h3>
                  <p className="text-muted-foreground">
                    Excellence in teaching, respect for tradition, commitment to student success, 
                    integrity in all dealings, and fostering a love for the Quran.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Why Our Teachers Excel</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                  <Award className="h-7 w-7" />
                </div>
                <h3 className="font-semibold mb-2">Certified & Qualified</h3>
                <p className="text-sm text-muted-foreground">
                  All teachers hold Ijazah certification and formal Islamic education credentials.
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                  <Users className="h-7 w-7" />
                </div>
                <h3 className="font-semibold mb-2">Experienced Educators</h3>
                <p className="text-sm text-muted-foreground">
                  Years of experience teaching students of all ages and backgrounds.
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                  <Globe className="h-7 w-7" />
                </div>
                <h3 className="font-semibold mb-2">Multilingual</h3>
                <p className="text-sm text-muted-foreground">
                  Fluent in Arabic, English, Urdu, and other languages for effective communication.
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                  <BookOpen className="h-7 w-7" />
                </div>
                <h3 className="font-semibold mb-2">Specialized Training</h3>
                <p className="text-sm text-muted-foreground">
                  Trained in online teaching methods and modern educational techniques.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <p className="text-4xl font-bold">5000+</p>
                <p className="text-primary-foreground/80">Students Taught</p>
              </div>
              <div>
                <p className="text-4xl font-bold">50+</p>
                <p className="text-primary-foreground/80">Expert Teachers</p>
              </div>
              <div>
                <p className="text-4xl font-bold">15+</p>
                <p className="text-primary-foreground/80">Countries Served</p>
              </div>
              <div>
                <p className="text-4xl font-bold">98%</p>
                <p className="text-primary-foreground/80">Satisfaction Rate</p>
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
