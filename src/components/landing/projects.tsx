import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projects = [
  {
    id: 'project1',
    title: "E-commerce 'RocketFresh'",
    description: 'Rediseño de la plataforma, resultando en un aumento del 35% en la conversión y una reducción del 50% en el tiempo de carga.',
  },
  {
    id: 'project2',
    title: "SaaS 'Connecta'",
    description: 'Implementación de un sistema de automatización de marketing que ahorró 20 horas semanales al equipo de ventas.',
  },
  {
    id: 'project3',
    title: "Fintech 'PayFlow'",
    description: 'Desarrollo de una PWA (Progressive Web App) que mejoró la retención de usuarios móviles en un 40%.',
  },
];

export default function Projects() {
  const projectImages = PlaceHolderImages.filter(p => p.id.startsWith('project'));

  return (
    <section id="projects" className="py-16 md:py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">Resultados que Hablan</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ejemplos de cómo la tecnología adecuada puede transformar un negocio.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const image = projectImages.find(img => img.id === project.id);
            return (
              <Card key={project.title} className="overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                {image && (
                  <div className="aspect-video bg-muted">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{project.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
