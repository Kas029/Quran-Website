import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, BookOpen } from "lucide-react";
import { Link } from "wouter";

interface TeacherCardProps {
  name: string;
  photo: string;
  specialization: string[];
  experience: string;
  rating: number;
  students: number;
  bio: string;
}

export default function TeacherCard({
  name,
  photo,
  specialization,
  experience,
  rating,
  students,
  bio,
}: TeacherCardProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardContent className="pt-6 flex-1">
        <div className="flex flex-col items-center text-center mb-4">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src={photo} alt={name} />
            <AvatarFallback className="text-2xl bg-primary/10 text-primary">
              {name.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm text-muted-foreground">{experience} experience</p>
          <div className="flex items-center gap-1 mt-2">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">({students} students)</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1 justify-center mb-4">
          {specialization.map((spec) => (
            <Badge key={spec} variant="secondary" className="text-xs">
              {spec}
            </Badge>
          ))}
        </div>
        <p className="text-sm text-muted-foreground text-center">{bio}</p>
      </CardContent>
      <CardFooter>
        <Link href="/contact" className="w-full">
          <Button variant="outline" className="w-full gap-2" data-testid={`button-book-teacher-${name.toLowerCase().replace(/\s/g, "-")}`}>
            <BookOpen className="h-4 w-4" />
            Book a Trial
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
