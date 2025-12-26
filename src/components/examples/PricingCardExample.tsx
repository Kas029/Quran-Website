import PricingCard from "../PricingCard";

export default function PricingCardExample() {
  return (
    <div className="max-w-sm">
      <PricingCard
        name="Standard"
        price={45}
        period="month"
        description="Most popular choice"
        classesPerWeek={3}
        popular={true}
        features={[
          "3 classes per week",
          "30-minute sessions",
          "Dedicated teacher",
          "Flexible scheduling",
          "Progress tracking",
          "Free trial class",
        ]}
      />
    </div>
  );
}
