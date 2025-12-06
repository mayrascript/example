import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Code, Bot, Wrench, Lightbulb } from 'lucide-react';

const services = [
  {
    icon: <Code className="h-8 w-8 text-accent" />,
    title: 'Desarrollo Web Estratégico',
    description: 'Creamos sitios y aplicaciones web que no solo lucen increíbles, sino que están diseñados para convertir visitantes en clientes.',
  },
  {
    icon: <Bot className="h-8 w-8 text-accent" />,
    title: 'Automatización de Procesos',
    description: 'Libera a tu equipo de tareas repetitivas. Automatizamos flujos de trabajo para que puedas enfocarte en lo que realmente importa.',
  },
  {
    icon: <Wrench className="h-8 w-8 text-accent" />,
    title: 'Soporte TI y Mantenimiento',
    description: 'Tu tranquilidad es nuestra prioridad. Ofrecemos soporte proactivo para que tu infraestructura tecnológica funcione sin interrupciones.',
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-accent" />,
    title: 'Consultoría Digital Integral',
    description: 'Te guiamos en el laberinto digital. Desde la estrategia hasta la implementación, para tomar las mejores decisiones tecnológicas.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">Nuestros Servicios</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Soluciones diseñadas para startups que buscan crecer de forma inteligente y sostenible.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col items-center text-center p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="p-0 mb-4 items-center">
                {service.icon}
                <CardTitle className="font-headline mt-4 text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardDescription>{service.description}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
