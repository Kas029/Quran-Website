import PaymentForm from "../PaymentForm";

export default function PaymentFormExample() {
  return (
    <PaymentForm
      plan={{
        name: "Standard Plan",
        price: 45,
        period: "month",
      }}
    />
  );
}
