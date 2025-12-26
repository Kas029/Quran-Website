import CourseCard from "../CourseCard";
import { BookOpen } from "lucide-react";

export default function CourseCardExample() {
  return (
    <div className="max-w-sm">
      <CourseCard
        title="Noorani Qaida"
        titleArabic="نورانی قاعدہ"
        description="Perfect for beginners learning Arabic alphabet and basic Quranic reading rules. Start your journey here."
        level="Beginner"
        duration="3-6 months"
        students={1200}
        group="One-on-One"
        icon={<BookOpen className="h-6 w-6" />}
        featured={true}
      />
    </div>
  );
}
