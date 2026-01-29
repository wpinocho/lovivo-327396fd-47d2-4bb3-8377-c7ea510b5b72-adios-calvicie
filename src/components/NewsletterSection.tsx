import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { HeadlessNewsletter } from '@/components/headless/HeadlessNewsletter';
import { Mail } from 'lucide-react';

/**
 * EDITABLE UI COMPONENT - NewsletterSection
 * 
 * Componente UI completamente editable para suscripción a newsletter.
 * El agente IA puede modificar colores, textos, layout, etc.
 * 
 * Consume lógica de HeadlessNewsletter (solo muestra email input).
 */

export const NewsletterSection = () => {
  return (
    <HeadlessNewsletter>
      {(logic) => (
        <section className="bg-gradient-premium py-20 border-y border-primary/20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {logic.success ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <div className="bg-primary/20 rounded-full p-4">
                    <Mail className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-white">
                  ¡Bienvenido a FolliGen!
                </h3>
                <p className="text-white/80 text-lg">
                  Recibirás tips exclusivos de tratamiento capilar y ofertas especiales.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-3xl md:text-4xl font-bold text-white">
                    Únete a 50,000+ Personas
                  </h3>
                  <p className="text-xl text-white/80">
                    Recibe guías exclusivas, descuentos y las últimas investigaciones sobre salud capilar
                  </p>
                </div>
                
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    logic.handleSubscribe();
                  }}
                  className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                >
                  <Input 
                    type="email"
                    placeholder="tu@correo.com"
                    value={logic.email}
                    onChange={(e) => logic.setEmail(e.target.value)}
                    disabled={logic.isSubmitting}
                    className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 h-12 text-lg"
                    required
                  />
                  <Button 
                    type="submit"
                    disabled={logic.isSubmitting}
                    size="lg"
                    className="sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8"
                  >
                    {logic.isSubmitting ? 'Suscribiendo...' : 'Unirme Ahora'}
                  </Button>
                </form>
                
                {logic.error && (
                  <p className="text-sm text-destructive bg-destructive/10 px-4 py-2 rounded-lg">
                    {logic.error}
                  </p>
                )}
                
                <p className="text-white/60 text-sm">
                  🔒 Tu privacidad es importante. No compartimos tu información.
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </HeadlessNewsletter>
  );
};