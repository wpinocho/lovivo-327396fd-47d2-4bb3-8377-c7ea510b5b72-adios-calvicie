/**
 * EDITABLE UI COMPONENT - MobileMenu
 * Menú móvil profesional con animaciones
 */

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ScrollLink } from './ScrollLink'
import { Button } from './ui/button'
import { Menu, X } from 'lucide-react'
import { useCollections } from '@/hooks/useCollections'

export const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { hasCollections, loading: loadingCollections } = useCollections()

  const closeMenu = () => setIsOpen(false)

  return (
    <div className="md:hidden">
      {/* Burger Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menu"
        className="hover:bg-primary/10"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={closeMenu}
          />
          
          <div className="fixed top-[73px] left-0 right-0 bottom-0 bg-background z-50 overflow-y-auto border-t border-border/50">
            <nav className="p-6 space-y-1">
              <Link 
                to="/" 
                onClick={closeMenu}
                className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                Inicio
              </Link>
              
              {!loadingCollections && hasCollections && (
                <ScrollLink 
                  to="/#collections" 
                  onClick={closeMenu}
                  className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted/50 rounded-lg transition-all"
                >
                  Sistemas
                </ScrollLink>
              )}
              
              <ScrollLink 
                to="/#products" 
                onClick={closeMenu}
                className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                Productos
              </ScrollLink>
              
              <ScrollLink 
                to="/#how-it-works" 
                onClick={closeMenu}
                className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                Ciencia
              </ScrollLink>
              
              <Link 
                to="/nosotros" 
                onClick={closeMenu}
                className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                Nosotros
              </Link>
              
              <Link 
                to="/blog" 
                onClick={closeMenu}
                className="block px-4 py-3 text-lg font-medium text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                Blog
              </Link>
            </nav>
          </div>
        </>
      )}
    </div>
  )
}