import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

// todo: remove mock functionality
const faqs = [
  {
    question: "How do online Quran classes work?",
    answer: "Our classes are conducted via video conferencing platforms like Zoom or Skype. You'll have one-on-one sessions with your dedicated teacher at your scheduled time. All you need is a device with internet connection, a camera, and a microphone.",
  },
  {
    question: "What age groups do you teach?",
    answer: "We teach students of all ages, from children as young as 4 years old to adults. Our teachers are trained to adapt their teaching methods according to the student's age and learning style.",
  },
  {
    question: "How long is each class session?",
    answer: "Each class session is typically 30 minutes long. This duration is optimal for maintaining focus and retention, especially for younger students. Advanced students may opt for longer sessions.",
  },
  {
    question: "Can I choose my preferred class timings?",
    answer: "Yes! We offer flexible scheduling to accommodate students from different time zones. You can choose class times that work best for your schedule, and our teachers are available 24/7.",
  },
  {
    question: "What if I need to reschedule a class?",
    answer: "We understand that schedules can change. You can reschedule a class with at least 24 hours notice. Simply contact our support team or your teacher directly to arrange a new time.",
  },
  {
    question: "Do you offer classes for both males and females?",
    answer: "Yes, we have both male and female teachers available. You can request a teacher of your preferred gender when registering, and we'll do our best to accommodate your preference.",
  },
  {
    question: "What is the Hifz (memorization) program duration?",
    answer: "The duration of our Hifz program varies based on the student's dedication, time commitment, and learning pace. Typically, it takes 2-4 years to complete the memorization of the entire Quran with regular practice.",
  },
  {
    question: "Do you provide certificates upon completion?",
    answer: "Yes, we provide certificates for each course completed. For the Hifz program, students receive a special Ijazah certificate upon successful completion and evaluation.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept various payment methods including credit/debit cards, PayPal, and bank transfers. Monthly subscriptions are automatically renewed unless cancelled.",
  },
  {
    question: "Is there a free trial available?",
    answer: "Yes! We offer a free trial class so you can experience our teaching methodology and meet your potential teacher before making any commitment. Book your free trial through our website.",
  },
];

export default function FAQSection() {
  return (
    <div className="max-w-3xl mx-auto">
      <Accordion type="single" collapsible className="space-y-2">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="bg-card border rounded-lg px-4">
            <AccordionTrigger className="text-left hover:no-underline" data-testid={`accordion-faq-${index}`}>
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
