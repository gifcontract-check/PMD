'use client';

import { useState } from 'react';
import { Sparkles, TrendingUp } from 'lucide-react';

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

interface Estimation {
  potentialRevenue: string;
  explanation: string;
}

const getPredefinedEstimation = (hours: number): Estimation => {
  if (hours >= 1 && hours <= 5) {
    return {
      potentialRevenue: '0€ - 50€',
      explanation:
        'Avec ce temps, vous posez les fondations. La régularité est la clé pour voir les premiers résultats.',
    };
  }
  if (hours > 5 && hours <= 10) {
    return {
      potentialRevenue: '50€ - 250€',
      explanation:
        'Un excellent début pour un revenu complémentaire. Continuez sur cette lancée !',
    };
  }
  if (hours > 10 && hours <= 20) {
    return {
      potentialRevenue: '250€ - 800€',
      explanation:
        "Votre investissement en temps peut générer un revenu d'appoint significatif.",
    };
  }
  if (hours > 20 && hours <= 30) {
    return {
      potentialRevenue: '800€ - 2000€',
      explanation:
        'À ce niveau, votre activité peut commencer à devenir une source de revenus principale.',
    };
  }
  if (hours > 30 && hours <= 40) {
    return {
      potentialRevenue: '2000€ - 4500€',
      explanation:
        "Vous avez le potentiel de développer une activité à temps plein. L'effort et la stratégie seront payants.",
    };
  }
  return {
    potentialRevenue: '',
    explanation: '',
  };
};

export function RevenueSimulator() {
  const [estimation, setEstimation] = useState<Estimation | null>(null);
  const [hours, setHours] = useState(10);
  const [showEstimation, setShowEstimation] = useState(false);

  const handleSubmit = () => {
    const newEstimation = getPredefinedEstimation(hours);
    setEstimation(newEstimation);
    setShowEstimation(true);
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
            onValueChange={(value) => {
              setHours(value[0]);
              setShowEstimation(false);
            }}
          />
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4">
        <Button onClick={handleSubmit}>
          Estimer mes revenus
        </Button>
        {showEstimation && estimation && (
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
