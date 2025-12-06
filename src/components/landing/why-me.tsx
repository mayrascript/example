import { CheckCircle2 } from 'lucide-react';

const advantages = [
  { text: 'Enfoque en Startups: Entiendo tus desafíos de agilidad, presupuesto y la necesidad de resultados rápidos.' },
  { text: 'Soluciones Personalizadas: No ofrezco paquetes genéricos. Cada solución se diseña para tus objetivos.' },
  { text: 'Comunicación Clara y Directa: Hablo tu idioma. Olvídate de tecnicismos, nos enfocamos en el valor.' },
  { text: 'Adaptabilidad y Escalabilidad: Construyo soluciones que crecen contigo, preparadas para el futuro de tu empresa.' },
  { text: 'Compromiso con tus Resultados: Tu éxito es mi éxito. Me involucro como una extensión de tu equipo.' },
];

export default function WhyMe() {
  return (
    <section id="why-me" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">¿Por qué trabajar conmigo?</h2>
            <p className="text-lg text-muted-foreground">
              Mi experiencia y enfoque se centran en un solo objetivo: el éxito de tu startup.
            </p>
          </div>
          <div className="space-y-6">
            {advantages.map((advantage, index) => (
              <div key={index} className="flex items-start gap-4">
                <CheckCircle2 className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                <p className="text-foreground/90">{advantage.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
