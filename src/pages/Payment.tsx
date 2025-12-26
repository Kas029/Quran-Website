import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PaymentForm from "@/components/PaymentForm";

export default function Payment() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Complete Your Enrollment</h1>
            <p className="text-muted-foreground">Secure payment powered by industry-standard encryption</p>
          </div>
          <PaymentForm />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
