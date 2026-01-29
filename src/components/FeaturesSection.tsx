import { Zap, Shield, Microscope, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Acción Rápida',
    description: 'Los péptidos biomimáticos actúan directamente en los folículos desde el primer día.'
  },
  {
    icon: Microscope,
    title: 'Ciencia Avanzada',
    description: 'Tecnología de clascoterona de nueva generación, respaldada por estudios clínicos.'
  },
  {
    icon: TrendingUp,
    title: '+500% Efectividad',
    description: 'Hasta 5 veces más efectivo que tratamientos tradicionales con minoxidil.'
  },
  {
    icon: Shield,
    title: '100% Seguro',
    description: 'Sin efectos secundarios. Fórmula dermatológicamente probada y certificada.'
  }
];

export const FeaturesSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            ¿Por Qué FolliGen?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            La primera solución respaldada por ciencia real que revoluciona el tratamiento capilar
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group relative bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-7 w-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-gold opacity-0 group-hover:opacity-5 transition-opacity" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};