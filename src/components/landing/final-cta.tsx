import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function FinalCta() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary">
      <div className="mx-auto max-w-3xl text-center px-4 md:px-6">
        <div className="space-y-6">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
            ¿Listo para llevar tu startup al siguiente nivel?
          </h2>
          <p className="text-lg text-muted-foreground">
            Hablemos de tus ideas y cómo puedo ayudarte a hacerlas realidad. La primera consulta es totalmente gratuita y sin compromiso.
          </p>
          <Button size="lg" asChild className="animate-pulse-slow">
            <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">
              Agendar mi consulta gratuita
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
