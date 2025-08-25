import { Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const testimonials = [
  {
    name: "Clara L.",
    role: "Entrepreneuse",
    testimonial: "Les formations sont incroyablement pratiques. J'ai pu appliquer les conseils dès le premier jour et voir des résultats concrets pour ma boutique en ligne.",
    rating: 5,
  },
  {
    name: "Julien M.",
    role: "Freelance",
    testimonial: "Grâce au cours sur la productivité, j'ai totalement réorganisé ma façon de travailler. Je suis plus efficace et moins stressé. Un vrai changement !",
    rating: 5,
  },
  {
    name: "Aïssata K.",
    role: "Créatrice de contenu",
    testimonial: "Le cours sur le contenu viral est une mine d'or. Simple, direct et plein d'astuces que je n'avais vues nulle part ailleurs. Ma communauté a doublé en un mois.",
    rating: 4,
  },
  {
    name: "Marc D.",
    role: "Débutant",
    testimonial: "Je partais de zéro et le cours d'initiation était parfait. Bien expliqué, sans jargon compliqué. Je me sens beaucoup plus confiant pour continuer.",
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
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{testimonial.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                  <div className="flex gap-1">{renderStars(testimonial.rating)}</div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">"{testimonial.testimonial}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
