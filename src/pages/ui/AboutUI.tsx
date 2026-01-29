import { EcommerceTemplate } from '@/templates/EcommerceTemplate'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { Award, Users, TrendingUp, Shield, ArrowRight } from 'lucide-react'

/**
 * EDITABLE UI - AboutUI
 * Página "Sobre Nosotros" premium
 */

export const AboutUI = () => {
  const values = [
    {
      icon: Award,
      title: 'Excelencia Científica',
      description: 'Respaldados por estudios clínicos y tecnología de vanguardia en regeneración capilar.'
    },
    {
      icon: Users,
      title: 'Resultados Reales',
      description: 'Más de 50,000 clientes satisfechos han recuperado su confianza con FolliGen.'
    },
    {
      icon: TrendingUp,
      title: 'Innovación Constante',
      description: 'Invertimos el 30% de nuestros ingresos en investigación y desarrollo.'
    },
    {
      icon: Shield,
      title: 'Garantía Total',
      description: 'Garantía de devolución de dinero de 90 días. Sin riesgos, solo resultados.'
    }
  ]

  const milestones = [
    { year: '2019', title: 'Fundación', description: 'Inicio de investigación en péptidos biomimáticos' },
    { year: '2021', title: 'Primer Producto', description: 'Lanzamiento de FolliGen Pro Serum' },
    { year: '2023', title: '50K Clientes', description: 'Alcanzamos 50,000 transformaciones exitosas' },
    { year: '2025', title: 'Líder Global', description: 'Expansión a 45 países con tecnología patentada' }
  ]

  return (
    <EcommerceTemplate showCart={true}>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/about-lab.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-primary">Transformando vidas desde 2019</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-white to-primary bg-clip-text text-transparent">
            Ciencia. Resultados. Confianza.
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            En FolliGen, combinamos investigación de vanguardia con ingredientes revolucionarios 
            para crear soluciones que realmente funcionan.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Nuestra Misión
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Revolucionar el tratamiento de la calvicie mediante ciencia innovadora y 
                tecnología de péptidos biomimáticos. No creemos en promesas vacías, creemos 
                en resultados respaldados por estudios clínicos.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Cada producto FolliGen está diseñado con un propósito: activar la regeneración 
                natural del cabello a nivel celular, ofreciendo resultados hasta 500% superiores 
                a los tratamientos convencionales.
              </p>
              <Link to="/#products">
                <Button size="lg" className="group">
                  Ver Productos
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/0 rounded-3xl blur-2xl"></div>
              <img 
                src="/about-team.jpg" 
                alt="Equipo FolliGen" 
                className="relative rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Los principios que guían cada decisión que tomamos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Nuestra Historia
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Un viaje de innovación y transformación
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent hidden md:block"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-center`}>
                    <div className="inline-block p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg">
                      <div className="text-sm font-bold text-primary mb-2">{milestone.year}</div>
                      <h3 className="text-2xl font-bold mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/50">
                      <div className="w-8 h-8 rounded-full bg-background"></div>
                    </div>
                  </div>
                  
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para tu transformación?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Únete a más de 50,000 personas que ya recuperaron su confianza con FolliGen
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#products">
              <Button size="lg" className="w-full sm:w-auto">
                Comprar Ahora
              </Button>
            </Link>
            <Link to="/#how-it-works">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Ver la Ciencia
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </EcommerceTemplate>
  )
}