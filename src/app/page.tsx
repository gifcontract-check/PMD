import Image from "next/image";
import {
  ArrowRight,
  BrainCircuit,
  Award,
  TrendingUp,
  Users,
  Mail,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CourseCard } from "@/components/course-card";
import { courses } from "@/lib/courses";
import AiAdvisor from "@/components/ai-advisor";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <section
          id="hero"
          className="relative w-full overflow-hidden bg-background"
        >
          <div className="container px-4 md:px-6">
            <div className="relative z-10 grid gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4 py-24 sm:py-32">
                <div className="space-y-2">
                  <h1 className="font-headline text-4xl font-extrabold tracking-tighter text-foreground sm:text-5xl md:text-6xl xl:text-7xl">
                    Révélez votre Potentiel Digital
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Formations en ligne pour maîtriser le business en ligne, le
                    marketing digital et la productivité. Transformez vos
                    ambitions en succès.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="group">
                    <a href="#courses">
                      Découvrir les formations
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href="#ai-advisor">
                      Conseiller IA
                      <BrainCircuit className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </div>
              <div className="relative hidden items-center justify-center lg:flex">
                <Image
                  src="https://placehold.co/600x600.png"
                  alt="Hero Illustration"
                  width={600}
                  height={600}
                  className="relative rounded-xl shadow-2xl glow-shadow"
                  data-ai-hint="futuristic abstract"
                />
              </div>
            </div>
          </div>
          <div className="absolute inset-0 z-0 h-full w-full bg-[radial-gradient(circle_at_50%_50%,_rgba(190,41,236,0.1),_transparent_40%),radial-gradient(circle_at_80%_20%,_rgba(125,249,255,0.1),_transparent_40%),radial-gradient(circle_at_20%_80%,_rgba(125,249,255,0.1),_transparent_40%)]"></div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  Pourquoi nous choisir ?
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  Accélérez votre Réussite
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Nous vous donnons les outils, stratégies et le soutien
                  nécessaires pour prospérer dans l'écosystème digital.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none">
              <Card className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Expertise Pointue</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Bénéficiez de formations conçues par des experts du secteur,
                    basées sur des stratégies éprouvées.
                  </p>
                </CardContent>
              </Card>
              <Card className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/10">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Résultats Concrets</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Nos programmes sont orientés vers l'action pour vous aider à
                    atteindre des résultats mesurables rapidement.
                  </p>
                </CardContent>
              </Card>
              <Card className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-primary/20 hover:shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/10">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Communauté Active</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Rejoignez un réseau d'entrepreneurs et de créateurs pour
                    échanger, collaborer et grandir ensemble.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="courses" className="w-full border-y bg-card py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  Nos Formations
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Choisissez le programme qui correspond à vos objectifs et
                  commencez votre transformation dès aujourd'hui.
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </section>

        <section id="ai-advisor" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Trouvez la formation parfaite pour vous
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Notre conseiller IA analyse vos besoins pour vous recommander le
                meilleur parcours.
              </p>
            </div>
            <div className="mx-auto w-full max-w-2xl">
              <AiAdvisor />
            </div>
          </div>
        </section>

        <section id="newsletter" className="w-full border-t bg-card py-12 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Rejoignez notre Newsletter
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Recevez des conseils exclusifs, des stratégies et des offres
                spéciales directement dans votre boîte mail.
              </p>
            </div>
            <div className="mx-auto w-full max-w-sm space-y-2">
              <form className="flex space-x-2">
                <Input
                  type="email"
                  placeholder="Entrez votre email"
                  className="max-w-lg flex-1"
                />
                <Button type="submit">
                  <Mail className="mr-2 h-4 w-4" /> S'abonner
                </Button>
              </form>
              <p className="text-xs text-muted-foreground">
                Inscrivez-vous pour rester à la pointe.
                <a href="#" className="underline underline-offset-2 ml-1">
                  Politique de confidentialité
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
