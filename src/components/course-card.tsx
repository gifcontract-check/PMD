import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Course } from "@/lib/courses";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const isFree = course.price === 0;

  return (
    <Card className="flex h-full transform-gpu flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
      <CardHeader className="relative p-0">
        <Image
          src={course.imageUrl}
          alt={course.title}
          width={600}
          height={400}
          className="aspect-video w-full object-cover"
          data-ai-hint={course.imageHint}
        />
        {course.isNew && (
          <Badge className="absolute right-3 top-3">Nouveau</Badge>
        )}
      </CardHeader>
      <CardContent className="flex-1 p-6">
        <CardTitle className="mb-2 text-xl">{course.title}</CardTitle>
        <CardDescription>{course.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-6 pt-0">
        <p className="text-2xl font-bold text-primary">
          {isFree ? "Gratuit" : `${course.price}€`}
        </p>
        <Button asChild variant="ghost" className="group">
          <a href="#">
            {isFree ? (
              <>
                Télécharger <Download className="ml-2 h-4 w-4" />
              </>
            ) : (
              <>
                En savoir +
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
