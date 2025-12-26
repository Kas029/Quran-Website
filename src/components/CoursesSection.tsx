// import { Link } from "wouter";
// import { Button } from "@/components/ui/button";
// import CourseCard from "./CourseCard";
// import { BookOpen, BookText, Star, Mic, Lightbulb, ArrowRight,Smile,UserCheck, HandHeart } from "lucide-react";

// // todo: remove mock functionality
// const courses = [
//   {
//     title: "Noorani Qaida",
//     titleArabic: "نورانی قاعدہ",
//     description: "Perfect for students starting from zero. Learn Arabic letters, pronunciation, and basic reading foundations step by step.",
//     level: "Beginner",
//     duration: "3-6 months",
//     students: 1200,
//     group:"Kids & Adults",
//     icon: <BookOpen className="h-6 w-6" />,
//     featured: true,
//   },
//   {
//     title: "Quran Reading",
//     titleArabic: "قرآن ناظرہ",
//     description: "Designed for students who have completed Qaida and want to read the Quran fluently with confidence.",
//     level: "Beginner to Intermediate",
//     duration: "6-12 months",
//     students: 2500,
//     group:"Kids & Adults",
//     icon: <BookText className="h-6 w-6" />,
//     featured: true,
//   },
//   {
//     title: "Hifz Program",
//     titleArabic: "حفظ قرآن",
//     description: "Memorise complete Quran or selected Surahs with proper technique, revision, and guidance.",
//     level: "Intermediate to Advanced",
//     duration: "2-4 years",
//     students: 800,
//     group:"Kids & Adults",
//     icon: <Star className="h-6 w-6" />,
//   },
//   {
//     title: "Tajweed",
//     titleArabic: "تجوید",
//     description: "Focus on correct pronunciation, Tajweed rules, and improving the beauty of Quran recitation.",
//     level: "Intermediate to Advanced",
//     duration: "6-12 months",
//     students: 1500,
//     group:"Kids & Adults",
//     icon: <Mic className="h-6 w-6" />,
//   },
//   {
//     title: "Tafseer",
//     titleArabic: "تفسیر",
//     description: "Understand the meaning of the Quran with clear translation and authentic Tafseer.",
//     level: "Intermediate to Advanced",
//     duration: "Ongoing",
//     students: 600,
//     group:"Teens & Adults",
//     icon: <Lightbulb className="h-6 w-6" />,
//   },
//   {
//   title: "Islamic Studies & Basic Concepts",
//   titleArabic: "الدراسات الإسلامية",
//   description:"Covers Aqeedah, basic Fiqh, Seerah, Sunnah, Islamic manners, and daily life guidance.",
//   level: "Beginner to Intermediate",
//   duration: "Ongoing",
//   students: 450,
//   group: "Kids & Adults",
//   icon: <BookOpen className="h-6 w-6" />,
// },

// {
//   title: "Quran Courses for Kids",
//   titleArabic: "دورات القرآن للأطفال",
//   description:
//     "Fun, interactive Quran learning designed especially for children, with patience and care.",
//   level: "Beginner to Advanced",
//   duration: "Ongoing",
//   students: 520,
//   group: "Children",
//   icon: <Smile className="h-6 w-6" />,
// },

// {
//   title: "Quran Courses for Females",
//   titleArabic: "دورات القرآن للنساء",
//   description:
//     "Learn in a comfortable environment with qualified female teachers and flexible timings.",
//   level: "All Levels",
//   duration: "Ongoing",
//   students: 380,
//   group: "Teens & Adults",
//   icon: <UserCheck className="h-6 w-6" />,
// },

// {
//   title: "Daily Duas & Supplications",
//   titleArabic: "الأدعية اليومية",
//   description:
//     "Learn essential daily Duas, meanings, and proper pronunciation for everyday life.",
//   level: "Beginner",
//   duration: "Short Course",
//   students: 610,
//   group: "Kids & Adults",
//   icon: <HandHeart className="h-6 w-6" />,
// },
// ];

// export default function CoursesSection() {
//   return (
//     <section className="py-16 bg-background">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold mb-4">Our Courses</h2>
//           <p className="text-muted-foreground max-w-2xl mx-auto">
//             Comprehensive Quranic education programs designed for students of all ages and levels. 
//             Choose your path and begin your journey today.
//           </p>
//         </div>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {courses.map((course) => (
//             <CourseCard key={course.title} {...course} />
//           ))}
//         </div>

//         <div className="text-center mt-10">
//           <Link href="/courses">
//             <Button size="lg" variant="outline" className="gap-2" data-testid="button-view-all-courses">
//               View All Courses
//               <ArrowRight className="h-4 w-4" />
//             </Button>
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import CourseCard from "./CourseCard";
import { ArrowRight } from "lucide-react";
import courses  from "@/data/course";

export default function CoursesSection() {
  const homeCourses = courses.slice(0, 6); 

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Courses</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive Quranic education programs designed for students of all ages and levels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {homeCourses.map((course) => (
            <CourseCard key={course.title} {...course} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/courses">
            <Button size="lg" variant="outline" className="gap-2">
              View All Courses
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
