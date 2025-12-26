import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { Link } from "wouter";

interface PricingCardProps {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  classesPerWeek: number;
}

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  popular = false,
  classesPerWeek,
}: PricingCardProps) {
  return (
    <Card className={`h-full flex flex-col ${popular ? "border-primary border-2 relative" : ""}`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="px-4">Most Popular</Badge>
        </div>
      )}
      <CardHeader className="text-center pb-4">
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
        <div className="mt-4">
          <span className="text-4xl font-bold">${price}</span>
          <span className="text-muted-foreground">/{period}</span>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          {classesPerWeek} classes per week
        </p>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Link href="/contact" className="w-full">
          <Button 
            variant={popular ? "default" : "outline"} 
            className="w-full"
            data-testid={`button-select-plan-${name.toLowerCase().replace(/\s/g, "-")}`}
          >
            Book Free Trial
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
