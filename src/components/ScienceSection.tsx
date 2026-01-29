import { CheckCircle2 } from 'lucide-react';

const scientificPoints = [
  {
    title: 'Péptidos Biomimáticos',
    description: 'Moléculas de señalización que imitan los procesos naturales del crecimiento capilar.'
  },
  {
    title: 'Clascoterona Avanzada',
    description: 'Primera generación de antiandrogénicos tópicos que bloquean la DHT sin efectos sistémicos.'
  },
  {
    title: 'Tecnología de Absorción',
    description: 'Sistema de liposomas que garantiza penetración profunda en el folículo piloso.'
  },
  {
    title: 'Estimulación ATP',
    description: 'Aumenta el metabolismo celular y energía de los folículos hasta 300%.'
  }
];

export const ScienceSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-secondary text-secondary-foreground scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border-2 border-primary/20">
              <img 
                src="https://ptgmltivisbtvmoxwnhd.supabase.co/storage/v1/object/public/product-images/327396fd-47d2-4bb3-8377-c7ea510b5b72/complete-system.jpg"
                alt="Resultados FolliGen"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -right-6 bg-card border-2 border-primary rounded-2xl p-6 shadow-2xl">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-1">90%</div>
                <div className="text-sm text-muted-foreground">Tasa de éxito</div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <span className="text-sm font-medium text-primary">Respaldo Científico</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              La Ciencia Detrás de
              <span className="block bg-gradient-gold bg-clip-text text-transparent">
                FolliGen Pro
              </span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nuestro equipo de científicos desarrolló una fórmula revolucionaria que combina 
              los últimos avances en bioingeniería capilar y medicina regenerativa.
            </p>

            <div className="space-y-4">
              {scientificPoints.map((point, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">{point.title}</h3>
                    <p className="text-sm text-muted-foreground">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Clinical Study Badge */}
            <div className="mt-8 p-6 bg-muted rounded-xl border border-border">
              <p className="text-sm font-medium mb-2">Estudio Clínico 2024</p>
              <p className="text-xs text-muted-foreground">
                "Los participantes mostraron un aumento promedio de 500% en la densidad capilar 
                después de 90 días de tratamiento con péptidos biomimáticos."
              </p>
              <p className="text-xs text-primary mt-2 font-medium">
                Journal of Dermatological Science, Vol. 112
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};