import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-on-surface text-surface py-16 px-margin-mobile md:px-margin-desktop border-t border-outline-variant">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="max-w-xs">
          <span className="text-primary-fixed font-bold text-title-lg mb-6 block">StudyAI</span>
          <p className="text-surface-variant font-body-md">
            Herramientas de estudio potenciadas por inteligencia artificial, diseñadas para
            estudiantes que buscan aprender de forma más eficiente.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
          <div>
            <h5 className="text-[var(--color-brand-white)] font-bold mb-6">Producto</h5>
            <ul className="space-y-4 text-surface-variant">
              <li>
                <Link href="#" className="hover:text-primary-fixed transition-colors">
                  Funciones
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-fixed transition-colors">
                  API
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-[var(--color-brand-white)] font-bold mb-6">Compañía</h5>
            <ul className="space-y-4 text-surface-variant">
              <li>
                <Link href="#" className="hover:text-primary-fixed transition-colors">
                  Sobre nosotros
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-fixed transition-colors">
                  Carreras
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-fixed transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-[var(--color-brand-white)] font-bold mb-6">Legal</h5>
            <ul className="space-y-4 text-surface-variant">
              <li>
                <Link href="#" className="hover:text-primary-fixed transition-colors">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-fixed transition-colors">
                  Términos
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-fixed transition-colors">
                  Seguridad
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-container-max mx-auto mt-16 pt-8 border-t border-surface-variant/20 flex flex-col md:flex-row justify-between gap-6 text-surface-variant text-label-sm">
        <p>© {new Date().getFullYear()} StudyAI. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-[var(--color-brand-white)] transition-colors">
            Twitter
          </Link>
          <Link href="#" className="hover:text-[var(--color-brand-white)] transition-colors">
            LinkedIn
          </Link>
          <Link href="#" className="hover:text-[var(--color-brand-white)] transition-colors">
            Instagram
          </Link>
        </div>
      </div>
    </footer>
  )
}
