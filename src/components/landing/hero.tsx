import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      <div className="relative z-10 h-full">
        <div className="mx-auto flex h-full max-w-7xl items-center px-4 md:px-6">
            <div className="max-w-2xl space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl lg:text-6xl">
                Transforma tu Startup con Tecnología a la Medida
            </h1>
            <p className="text-lg text-foreground/80 md:text-xl">
                Soluciones que impulsan tu crecimiento, desde el desarrollo web hasta la automatización inteligente.
            </p>
            <Button size="lg" asChild className="animate-pulse-slow">
                <a href="#contact">Agenda una consulta gratis</a>
            </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
