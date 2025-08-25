'use client';

import Link from 'next/link';
import { Rocket, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import React from 'react';

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#courses', label: 'Formations' },
    { href: '#testimonials', label: 'Avis' },
    { href: '#features', label: 'À propos' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b bg-background/80 backdrop-blur-sm'
          : 'bg-background'
      }`}
    >
      <div className="container flex h-16 items-center px-4 md:px-6">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <Rocket className="h-6 w-6 text-primary" />
          <span className="hidden font-bold sm:inline-block">
            Paul Marketing Digital
          </span>
        </Link>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
           <Link
              href="#simulator"
              className="transition-colors hover:text-primary"
            >
              Simulateur
            </Link>
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <Button asChild>
            <Link href="#courses">Découvrir nos formations</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 p-4">
                <Link href="/" className="mr-6 flex items-center gap-2">
                  <Rocket className="h-6 w-6 text-primary" />
                  <span className="font-bold">Paul Marketing Digital</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        className="text-lg font-medium transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                   <SheetClose asChild>
                      <Link
                        href="#simulator"
                        className="text-lg font-medium transition-colors hover:text-primary"
                      >
                        Simulateur de revenus
                      </Link>
                    </SheetClose>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
