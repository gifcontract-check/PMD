'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getRecommendationAction } from '@/app/actions';
import type { CourseAdvisorOutput } from '@/ai/flows/course-advisor';

const formSchema = z.object({
  goals: z.string().min(10, {
    message: 'Veuillez décrire vos objectifs avec au moins 10 caractères.',
  }),
  experience: z
    .string({
      required_error: "Veuillez sélectionner votre niveau d'expérience.",
    })
    .min(1, { message: "Veuillez sélectionner votre niveau d'expérience." }),
});

type FormData = z.infer<typeof formSchema>;

export default function AiAdvisor() {
  const [isPending, startTransition] = useTransition();
  const [recommendation, setRecommendation] =
    useState<CourseAdvisorOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      goals: '',
      experience: '',
    },
  });

  const onSubmit = (values: FormData) => {
    setRecommendation(null);
    startTransition(async () => {
      const result = await getRecommendationAction(values);
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Erreur',
          description: result.error,
        });
      } else if (result.data) {
        setRecommendation(result.data);
      }
    });
  };

  return (
    <Card className="w-full glow-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <span>Conseiller IA Personnalisé</span>
        </CardTitle>
        <CardDescription>
          Décrivez vos objectifs et votre niveau pour recevoir une
          recommandation de formation sur-mesure.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="goals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quels sont vos objectifs ?</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Ex: Lancer une boutique en ligne, devenir freelance, améliorer ma productivité..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="experience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quel est votre niveau d'expérience ?</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez votre niveau" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Débutant">Débutant</SelectItem>
                      <SelectItem value="Intermédiaire">
                        Intermédiaire
                      </SelectItem>
                      <SelectItem value="Avancé">Avancé</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-4">
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyse en cours...
                </>
              ) : (
                'Obtenir ma recommandation'
              )}
            </Button>
            {recommendation && (
              <Card className="bg-primary/10 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg text-primary">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Recommandation
                  </CardTitle>
                  <CardDescription className="text-primary/80">
                    Voici la formation que nous pensons la plus adaptée pour
                    vous :
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-left">
                  <h3 className="text-xl font-bold text-foreground">
                    {recommendation.courseRecommendation}
                  </h3>
                  <p className="text-foreground/80">{recommendation.reason}</p>
                </CardContent>
              </Card>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
