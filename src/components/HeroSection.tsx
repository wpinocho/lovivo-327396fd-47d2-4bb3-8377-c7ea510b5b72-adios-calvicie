import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScrollLink } from '@/components/ScrollLink';

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-premium">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="/hero.jpg" 
          alt="FolliGen Hero" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Respaldado por ciencia - +500% más efectivo</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Regenera Tu Cabello</span>
            <br />
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Con Tecnología Real
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/80 mb-8 leading-relaxed">
            Péptidos biomimáticos de última generación + Clascoterona. 
            El primer tratamiento que realmente funciona.
          </p>

          {/* Benefits List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
            {[
              'Resultados en 60-90 días',
              'Clinicamente probado',
              'Sin efectos secundarios',
              'Garantía de devolución'
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-white/90">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <ScrollLink to="/#products">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-secondary font-bold text-lg px-8 py-6 rounded-xl group"
              >
                Ver Productos
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </ScrollLink>
            <ScrollLink to="/#how-it-works">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white/30 text-white hover:bg-white/10 font-semibold text-lg px-8 py-6 rounded-xl backdrop-blur-sm"
              >
                Cómo Funciona
              </Button>
            </ScrollLink>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap items-center gap-8 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-primary text-2xl font-bold">4.9</span>
              <div className="flex">★★★★★</div>
              <span>(2,847 reseñas)</span>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div>Envío gratis en pedidos +$100</div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};