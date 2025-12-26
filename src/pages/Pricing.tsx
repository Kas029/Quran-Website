import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PricingCard from "@/components/PricingCard";
import { Badge } from "@/components/ui/badge";

// todo: remove mock functionality
const plans = [
  {
    name: "Basic",
    price: 30,
    period: "month",
    description: "Perfect for getting started",
    classesPerWeek: 2,
    features: [
      "2 classes per week",
      "30-minute sessions",
      "Dedicated teacher",
      "Flexible scheduling",
      "Progress tracking",
      "Free trial class",
    ],
  },
  {
    name: "Standard",
    price: 45,
    period: "month",
    description: "Most popular choice",
    classesPerWeek: 3,
    popular: true,
    features: [
      "3 classes per week",
      "30-minute sessions",
      "Dedicated teacher",
      "Flexible scheduling",
      "Progress tracking",
      "Free trial class",
      "Revision sessions",
      "Learning materials",
    ],
  },
  {
    name: "Premium",
    price: 75,
    period: "month",
    description: "For serious learners",
    classesPerWeek: 5,
    features: [
      "5 classes per week",
      "30-minute sessions",
      "Dedicated teacher",
      "Flexible scheduling",
      "Progress tracking",
      "Free trial class",
      "Revision sessions",
      "Learning materials",
      "Priority support",
      "Certificate on completion",
    ],
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">Affordable Pricing</Badge>
              <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Choose the plan that fits your learning goals. All plans include a free trial class.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {plans.map((plan) => (
                <PricingCard key={plan.name} {...plan} />
              ))}
            </div>

            <div className="mt-16 text-center">
              <h3 className="text-xl font-semibold mb-4">Need a custom plan?</h3>
              <p className="text-muted-foreground mb-4">
                We offer customized packages for families, schools, and organizations.
              </p>
              <p className="text-muted-foreground">
                Contact us at <a href="mailto:info@quranacademy.com" className="text-primary hover:underline">info@quranacademy.com</a>
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-8">What's Included in All Plans</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <p className="font-semibold">1-on-1 Classes</p>
                <p className="text-sm text-muted-foreground">Personal attention</p>
              </div>
              <div className="text-center">
                <p className="font-semibold">Qualified Teachers</p>
                <p className="text-sm text-muted-foreground">Certified instructors</p>
              </div>
              <div className="text-center">
                <p className="font-semibold">Flexible Schedule</p>
                <p className="text-sm text-muted-foreground">Learn at your pace</p>
              </div>
              <div className="text-center">
                <p className="font-semibold">Free Trial</p>
                <p className="text-sm text-muted-foreground">Try before you commit</p>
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
