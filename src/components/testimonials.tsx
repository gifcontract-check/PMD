import { Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "C. L.",
    testimonial: "Les formations sont très pratiques. J'ai pu appliquer les conseils et voir des résultats pour ma boutique.",
    rating: 5,
  },
  {
    name: "J. M.",
    testimonial: "Grâce au cours sur la productivité, j'ai mieux organisé ma façon de travailler. Je suis plus efficace.",
    rating: 4,
  },
  {
    name: "A. K.",
    testimonial: "Le cours sur le contenu est une mine d'or. Simple, direct et plein d'astuces. Ma communauté a bien grandi.",
    rating: 5,
  },
  {
    name: "M. D.",
    testimonial: "Je partais de zéro et le cours d'initiation était parfait. Bien expliqué, sans jargon. Je me sens plus confiant.",
    rating: 5,
  },
  {
    name: "S. B.",
    testimonial: "Contenu de qualité et vraiment orienté action. J'ai apprécié la clarté des explications.",
    rating: 4,
  },
  {
    name: "N. P.",
    testimonial: "Une approche pragmatique qui m'a aidé à structurer mon projet. Les exemples sont très parlants.",
    rating: 5,
  },
];

const renderStars = (rating: number) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? "text-primary fill-primary" : "text-muted-foreground"
        }`}
      />
    );
  }
  return stars;
};

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Ce que nos membres en disent
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Découvrez comment nos formations ont transformé leur parcours digital.
            </p>
          </div>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="mx-auto mt-12 w-full max-w-4xl"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-4">
                  <Card className="h-full transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-lg">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">{testimonial.name}</CardTitle>
                        <div className="flex gap-1">{renderStars(testimonial.rating)}</div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">"{testimonial.testimonial}"</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2" />
          <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2" />
        </Carousel>
      </div>
    </section>
  );
}
