import { Link } from "wouter";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, ArrowRight, User2Icon } from "lucide-react";

interface CourseCardProps {
  title: string;
  titleArabic?: string;
  description: string;
  level: string;
  duration: string;
  students: number;
  group: string;
  icon: React.ReactNode;
  featured?: boolean;
}

export default function CourseCard({
  title,
  titleArabic,
  description,
  level,
  duration,
  students,
  group,
  icon,
  featured = false,
}: CourseCardProps) {
  return (
    <Card className={`h-full flex flex-col transition-shadow hover:shadow-lg ${featured ? "border-primary" : ""}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
          {featured && <Badge variant="default">Popular</Badge>}
        </div>
        <div className="space-y-1 pt-2">
          <span className="text-xl font-semibold">{title} &nbsp;</span>
          {titleArabic && (
            <span className="font-arabic text-lg text-muted-foreground">({titleArabic})</span>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground text-sm mb-4">{description}</p>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span>{level}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{students}+ students</span>
          </div>
          <div className="flex items-center gap-1">
            <User2Icon className="h-4 w-4" />
            <span>{group}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link href="/contact" className="w-full">
          <Button variant="outline" className="w-full gap-2 hover:bg-primary transition-all duration-300 ease-in-out hover:text-white" data-testid={`button-course-${title.toLowerCase().replace(/\s/g, "-")}`}>
            Book Now
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
