// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import WhatsAppButton from "@/components/WhatsAppButton";
// import CourseCard from "@/components/CourseCard";
// import { BookOpen, BookText, Star, Mic, Lightbulb } from "lucide-react";

// // todo: remove mock functionality
// const courses = [
//   {
//     title: "Noorani Qaida",
//     titleArabic: "نورانی قاعدہ",
//     description: "Perfect for beginners learning Arabic alphabet and basic Quranic reading rules. This foundational course teaches the basics of Arabic letters, their forms, and how they connect. Students will learn proper pronunciation and basic reading skills step by step.",
//     level: "Beginner",
//     duration: "3-6 months",
//     students: 1200,
//     icon: <BookOpen className="h-6 w-6" />,
//     featured: true,
//   },
//   {
//     title: "Quran Reading",
//     titleArabic: "قرآن ناظرہ",
//     description: "Learn to read the Holy Quran fluently with proper pronunciation. This course focuses on developing reading fluency and confidence. Students practice reading from the Quran with teacher guidance and feedback.",
//     level: "All Levels",
//     duration: "6-12 months",
//     students: 2500,
//     icon: <BookText className="h-6 w-6" />,
//     featured: true,
//   },
//   {
//     title: "Hifz Program",
//     titleArabic: "حفظ قرآن",
//     description: "Memorize the Holy Quran with expert guidance using proven memorization techniques. Our structured program helps students memorize the Quran systematically with regular revision and assessment.",
//     level: "Intermediate",
//     duration: "2-4 years",
//     students: 800,
//     icon: <Star className="h-6 w-6" />,
//   },
//   {
//     title: "Tajweed",
//     titleArabic: "تجوید",
//     description: "Master the rules of Quranic recitation with proper articulation and beautification. Learn the science of Tajweed including Makharij (articulation points), Sifaat (characteristics), and rules of recitation.",
//     level: "Intermediate",
//     duration: "6-12 months",
//     students: 1500,
//     icon: <Mic className="h-6 w-6" />,
//   },
//   {
//     title: "Tafseer",
//     titleArabic: "تفسیر",
//     description: "Deep dive into the meanings and interpretations of Quranic verses. Study the context, reasons for revelation, and scholarly explanations to gain a deeper understanding of Allah's words.",
//     level: "Advanced",
//     duration: "Ongoing",
//     students: 600,
//     icon: <Lightbulb className="h-6 w-6" />,
//   },
// ];

// export default function Courses() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />
//       <main className="flex-1">
//         <section className="py-16 bg-muted">
//           <div className="container mx-auto px-4">
//             <div className="text-center mb-12">
//               <h1 className="text-4xl font-bold mb-4">Our Courses</h1>
//               <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
//                 Comprehensive Quranic education programs designed for students of all ages and levels.
//                 Choose your path and begin your journey with the Quran today.
//               </p>
//             </div>
//           </div>
//         </section>

//         <section className="py-16">
//           <div className="container mx-auto px-4">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {courses.map((course) => (
//                 <CourseCard key={course.title} {...course} />
//               ))}
//             </div>
//           </div>
//         </section>
//       </main>
//       <Footer />
//       <WhatsAppButton />
//     </div>
//   );
// }

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CourseCard from "@/components/CourseCard";
import courses from "@/data/course";

export default function Courses() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Our Courses</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Explore all our Quran and Islamic learning programs designed for every age and level.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course) => (
                <CourseCard key={course.title} {...course} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
