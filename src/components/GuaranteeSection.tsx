import { Shield, Truck, RotateCcw, Award } from 'lucide-react';

const guarantees = [
  {
    icon: Shield,
    title: 'Garantía 90 Días',
    description: 'Si no ves resultados, devolvemos el 100% de tu dinero. Sin preguntas.'
  },
  {
    icon: Truck,
    title: 'Envío Gratis',
    description: 'En pedidos superiores a $100. Entrega en 3-5 días hábiles.'
  },
  {
    icon: RotateCcw,
    title: 'Devoluciones Fáciles',
    description: 'Proceso simple de devolución en 30 días. Totalmente gratis.'
  },
  {
    icon: Award,
    title: 'Certificado FDA',
    description: 'Fórmula aprobada y dermatológicamente probada. 100% seguro.'
  }
];

export const GuaranteeSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Compra con Total
            <span className="block bg-gradient-gold bg-clip-text text-transparent">
              Confianza
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tu satisfacción es nuestra prioridad. Por eso respaldamos cada producto.
          </p>
        </div>

        {/* Guarantees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {guarantees.map((guarantee, index) => {
            const Icon = guarantee.icon;
            return (
              <div 
                key={index}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">
                  {guarantee.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {guarantee.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-premium rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para Transformar Tu Cabello?
          </h3>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Únete a más de 50,000 personas que ya recuperaron su confianza con FolliGen
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#products" className="inline-block">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-10 py-4 rounded-xl transition-all hover:scale-105">
                Comenzar Ahora
              </button>
            </a>
            <a href="#how-it-works" className="inline-block">
              <button className="bg-white/10 hover:bg-white/20 text-white font-semibold text-lg px-10 py-4 rounded-xl border-2 border-white/30 backdrop-blur-sm transition-all">
                Ver Más Info
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};