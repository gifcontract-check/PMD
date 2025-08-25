'use client';

import { useState, useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { DollarSign, Loader2, Sparkles, TrendingUp } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { getRevenueEstimationAction } from '@/app/actions';
import type { RevenueEstimatorOutput } from '@/ai/flows/revenue-estimator';

export function RevenueSimulator() {
  const [isPending, startTransition] = useTransition();
  const [estimation, setEstimation] = useState<RevenueEstimatorOutput | null>(
    null
  );
  const [hours, setHours] = useState(10);
  const { toast } = useToast();

  const handleSubmit = () => {
    setEstimation(null);
    startTransition(async () => {
      const result = await getRevenueEstimationAction({ hours });
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Erreur',
          description: result.error,
        });
      } else if (result.data) {
        setEstimation(result.data);
      }
    });
  };

  return (
    <Card className="w-full glow-shadow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-primary" />
          <span>Simulateur de Revenus</span>
        </CardTitle>
        <CardDescription>
          Sélectionnez le nombre d'heures que vous pouvez consacrer par semaine
          et découvrez une estimation de vos revenus potentiels.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 pt-4">
        <div className="space-y-4">
          <div className="flex justify-between items-end">
             <label htmlFor="hours-slider" className="text-sm font-medium">Heures par semaine :</label>
             <span className="text-2xl font-bold text-primary">{hours}h</span>
          </div>
          <Slider
            id="hours-slider"
            min={1}
            max={40}
            step={1}
            value={[hours]}
            onValueChange={(value) => setHours(value[0])}
            disabled={isPending}
          />
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4">
        <Button onClick={handleSubmit} disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Calcul en cours...
            </>
          ) : (
            'Estimer mes revenus'
          )}
        </Button>
        {estimation && (
          <Card className="bg-primary/10 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center text-lg text-primary">
                <Sparkles className="mr-2 h-5 w-5" />
                Estimation
              </CardTitle>
              <CardDescription className="text-primary/80">
                Basé sur votre investissement en temps, voici une projection :
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-left">
               <div className="text-center">
                 <p className="text-4xl font-bold text-foreground">{estimation.potentialRevenue}</p>
                 <p className="text-sm text-muted-foreground">(Estimation mensuelle)</p>
               </div>
              <p className="text-foreground/80 text-center">{estimation.explanation}</p>
            </CardContent>
          </Card>
        )}
      </CardFooter>
    </Card>
  );
}
