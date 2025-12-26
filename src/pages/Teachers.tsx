import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import TeacherCard from "@/components/TeacherCard";
import teacher1 from "@/assets/generated_images/male_quran_teacher_portrait.png";
import teacher2 from "@/assets/generated_images/female_quran_teacher_portrait.png";
import teacher3 from "@/assets/generated_images/senior_male_scholar_portrait.png";
import teacher4 from "@/assets/generated_images/young_female_teacher_portrait.png";

// todo: remove mock functionality
const teachers = [
  {
    name: "Ustadh Ahmed Hassan",
    photo: teacher1,
    specialization: ["Hifz", "Tajweed", "Quran Reading"],
    experience: "15+ years",
    rating: 4.9,
    students: 450,
    bio: "Hafiz-e-Quran with Ijazah in multiple Qira'at. Specialized in Hifz program with proven track record of successful completions.",
  },
  {
    name: "Ustadha Fatima Ali",
    photo: teacher2,
    specialization: ["Tajweed", "Noorani Qaida", "Children"],
    experience: "10+ years",
    rating: 4.8,
    students: 380,
    bio: "Expert in teaching children and beginners. Patient and engaging teaching style that makes learning enjoyable.",
  },
  {
    name: "Sheikh Omar Abdullah",
    photo: teacher3,
    specialization: ["Tafseer", "Arabic", "Islamic Studies"],
    experience: "25+ years",
    rating: 5.0,
    students: 520,
    bio: "Senior scholar with extensive knowledge in Tafseer and Islamic sciences. Graduate of Al-Azhar University.",
  },
  {
    name: "Ustadha Aisha Rahman",
    photo: teacher4,
    specialization: ["Quran Reading", "Tajweed", "Sisters Only"],
    experience: "8+ years",
    rating: 4.9,
    students: 290,
    bio: "Dedicated teacher for female students. Creates a comfortable learning environment with a focus on proper recitation.",
  },
  {
    name: "Ustadh Yusuf Khan",
    photo: teacher1,
    specialization: ["Hifz", "Quran Reading"],
    experience: "12+ years",
    rating: 4.7,
    students: 340,
    bio: "Memorized Quran at age 12. Passionate about helping students achieve their Hifz goals with structured methodology.",
  },
  {
    name: "Ustadha Maryam Begum",
    photo: teacher2,
    specialization: ["Noorani Qaida", "Basic Arabic", "Children"],
    experience: "6+ years",
    rating: 4.8,
    students: 210,
    bio: "Specializes in teaching young children and complete beginners. Uses interactive methods to make learning fun.",
  },
];

export default function Teachers() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Our Teachers</h1>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Meet our qualified and experienced Quran teachers who are dedicated to 
                helping you on your journey with the Holy Quran.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teachers.map((teacher) => (
                <TeacherCard key={teacher.name} {...teacher} />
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
