import { ReactNode } from 'react'
import { PageTemplate } from './PageTemplate'
import { BrandLogoLeft } from '@/components/BrandLogoLeft'
import { SocialLinks } from '@/components/SocialLinks'
import { FloatingCart } from '@/components/FloatingCart'
import { ProfileMenu } from '@/components/ProfileMenu'
import { MobileMenu } from '@/components/MobileMenu'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'lucide-react'
import { useCartUISafe } from '@/components/CartProvider'
import { useCart } from '@/contexts/CartContext'
import { useCollections } from '@/hooks/useCollections'
import { Input } from '@/components/ui/input'
import { ScrollLink } from '@/components/ScrollLink'

/**
 * EDITABLE TEMPLATE - EcommerceTemplate
 * 
 * Template específico para páginas de ecommerce con header, footer y cart.
 * El agente IA puede modificar completamente el diseño, colores, layout.
 */

interface EcommerceTemplateProps {
  children: ReactNode
  pageTitle?: string
  showCart?: boolean
  className?: string
  headerClassName?: string
  footerClassName?: string
  layout?: 'default' | 'full-width' | 'centered'
}

export const EcommerceTemplate = ({
  children,
  pageTitle,
  showCart = true,
  className,
  headerClassName,
  footerClassName,
  layout = 'default'
}: EcommerceTemplateProps) => {
  const cartUI = useCartUISafe()
  const openCart = cartUI?.openCart ?? (() => {})
  const { getTotalItems } = useCart()
  const totalItems = getTotalItems()
  const { hasCollections, loading: loadingCollections } = useCollections()

  const header = (
    <div className={`sticky top-0 z-50 py-4 bg-background/95 backdrop-blur-md border-b border-border/50 ${headerClassName}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <BrandLogoLeft />
          </div>

          {/* Navigation - Premium Design */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link 
              to="/" 
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted/50 rounded-lg transition-all duration-200"
            >
              Inicio
            </Link>
            
            {!loadingCollections && hasCollections && (
              <ScrollLink 
                to="/#collections" 
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted/50 rounded-lg transition-all duration-200"
              >
                Sistemas
              </ScrollLink>
            )}
            
            <ScrollLink 
              to="/#products" 
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted/50 rounded-lg transition-all duration-200"
            >
              Productos
            </ScrollLink>
            
            <ScrollLink 
              to="/#how-it-works" 
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted/50 rounded-lg transition-all duration-200"
            >
              Ciencia
            </ScrollLink>
            
            <Link 
              to="/nosotros" 
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted/50 rounded-lg transition-all duration-200"
            >
              Nosotros
            </Link>
            
            <Link 
              to="/blog" 
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted/50 rounded-lg transition-all duration-200"
            >
              Blog
            </Link>
          </nav>

          {/* Profile & Cart & Mobile Menu */}
          <div className="flex items-center space-x-2">
            <ProfileMenu />
            
            {showCart && (
              <Button
                variant="ghost"
                size="icon"
                onClick={openCart}
                className="relative hover:bg-primary/10 transition-all duration-200"
                aria-label="Ver carrito"
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Button>
            )}

            <MobileMenu />
          </div>
        </div>

        {/* Page Title */}
        {pageTitle && (
          <div className="mt-6">
            <h1 className="text-3xl font-bold text-foreground">
              {pageTitle}
            </h1>
          </div>
        )}
      </div>
    </div>
  )

  const footer = (
    <div className={`bg-secondary text-secondary-foreground py-16 ${footerClassName}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <BrandLogoLeft />
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-md">
              FolliGen - La revolución científica en tratamiento capilar. 
              Respaldado por estudios clínicos, confiado por miles.
            </p>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Comprar</h3>
            <div className="space-y-2">
              <Link 
                to="/#products" 
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Productos
              </Link>
              <Link 
                to="/#collections" 
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Sistemas
              </Link>
              <Link 
                to="/nosotros" 
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Nosotros
              </Link>
              <Link 
                to="/blog" 
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Blog
              </Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Soporte</h3>
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">
                Garantía de 90 días
              </p>
              <p className="text-muted-foreground text-sm">
                Envío gratis en +$100
              </p>
              <p className="text-muted-foreground text-sm">
                Soporte 24/7
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              &copy; 2025 FolliGen. Todos los derechos reservados.
            </p>
            <p className="text-xs text-muted-foreground">
              Resultados pueden variar. Consulta con tu dermatólogo.
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <PageTemplate 
        header={header}
        footer={footer}
        className={className}
        layout={layout}
      >
        {children}
      </PageTemplate>
      
      {showCart && <FloatingCart />}
    </>
  )
}