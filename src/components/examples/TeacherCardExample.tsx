import TeacherCard from "../TeacherCard";
import teacherPhoto from "@/assets/generated_images/male_quran_teacher_portrait.png";

export default function TeacherCardExample() {
  return (
    <div className="max-w-sm">
      <TeacherCard
        name="Ustadh Ahmed Hassan"
        photo={teacherPhoto}
        specialization={["Hifz", "Tajweed", "Quran Reading"]}
        experience="15+ years"
        rating={4.9}
        students={450}
        bio="Hafiz-e-Quran with Ijazah in multiple Qira'at. Specialized in Hifz program with proven track record of successful completions."
      />
    </div>
  );
}
