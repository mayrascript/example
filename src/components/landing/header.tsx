import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

const navLinks = [
  { href: '#services', label: 'Servicios' },
  { href: '#why-me', label: 'Por qué yo' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#process', label: 'Proceso' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="font-headline text-xl font-bold text-primary">
          Mayra Rodriguez
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} className="text-foreground/80 transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
          <Button asChild>
            <a href="#contact">Agenda una consulta</a>
          </Button>
        </nav>
        
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex h-full flex-col p-6">
                <Link href="/" className="font-headline text-xl font-bold text-primary mb-6">
                  Mayra Rodriguez
                </Link>
                <div className="flex flex-col gap-4">
                  {navLinks.map(link => (
                    <a key={link.href} href={link.href} className="text-lg text-foreground/80 transition-colors hover:text-foreground">
                      {link.label}
                    </a>
                  ))}
                </div>
                <Button asChild size="lg" className="mt-auto">
                  <a href="#contact">Agenda una consulta</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
