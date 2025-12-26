import { Users, Globe, Video, Clock } from "lucide-react";

const features = [
  {
    count:"1",
    icon: <Users className="h-8 w-8" />,
    title: "Free Trial",
    description: "Certified Quran teachers with years of experience and Ijazah certification.",
  },
  {
    count:"2",
    icon: <Video className="h-8 w-8" />,
    title: "Learning Plan",
    description: "Personalized attention with private online sessions tailored to your pace.",
  },
  {
    count:"3",
    icon: <Globe className="h-8 w-8" />,
    title: "Live Classes",
    description: "Study from the comfort of your home with flexible scheduling options.",
  },
  {
    count:"4",
    icon: <Clock className="h-8 w-8" />,
    title: "Progress Review",
    description: "Choose class times that fit your schedule, available 24/7 globally.",
  }
];

export default function Step() {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Learning Path How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Are you seeking a trusted and effective way to learn the Quran online? One Professional Academy offers personalised online Quran classes for students across the UK. 
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-background rounded-lg p-6 text-center transition-shadow hover:shadow-md"
            >
              <h3 className="text-start text-lg font-semibold ">{feature.count}.</h3>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
