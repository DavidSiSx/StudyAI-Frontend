import { Sidebar } from '@/shared/components/layout/Sidebar';
import { Header } from '@/shared/components/layout/Header';
import { Grainient } from '@/shared/components/ui/grainient';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Fondo Animado Premium */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Grainient
          color1="#e8f3ec"
          color2="#a1d7b1"
          color3="#478e58"
          timeSpeed={0.08} /* Muy lento para que no distraiga al leer */
          blendSoftness={0.2}
          contrast={1.1}
        />
        {/* Un degradado oscuro extra encima si estamos en dark mode para no encandilar */}
        <div className="absolute inset-0 bg-background/50 dark:bg-background/90 mix-blend-multiply dark:mix-blend-normal" />
      </div>

      {/* Navegación Flotante (Sidebar y Header) */}
      <Sidebar />
      <Header />

      {/* Contenido Principal */}
      <main className="relative z-10 h-full w-full overflow-y-auto pl-20 pr-4 pt-24 pb-8 md:pl-28 md:pr-8 md:pt-24">
        {children}
      </main>
    </div>
  );
}
