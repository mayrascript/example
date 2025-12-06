const steps = [
  {
    step: '01',
    title: 'Consulta y Descubrimiento',
    description: 'Nos reunimos para entender tus necesidades, objetivos y desafíos. Es una charla sin costo para conocernos.',
  },
  {
    step: '02',
    title: 'Análisis y Propuesta',
    description: 'Analizo a fondo tu situación y te presento una propuesta detallada con un plan de acción claro y transparente.',
  },
  {
    step: '03',
    title: 'Desarrollo e Implementación',
    description: 'Manos a la obra. Construimos e integramos la solución, manteniéndote informado en cada paso del camino.',
  },
  {
    step: '04',
    title: 'Lanzamiento y Soporte',
    description: 'Lanzamos el proyecto y te acompaño para asegurar que todo funcione a la perfección. Ofrezco soporte continuo.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">Nuestro Proceso de Trabajo</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Un camino claro y colaborativo hacia tus objetivos.
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.step} className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent text-accent-foreground font-bold font-headline text-2xl mb-4">
                {step.step}
              </div>
              <h3 className="font-headline text-xl font-bold text-primary mb-2">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
