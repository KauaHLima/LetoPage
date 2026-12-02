import { contactContent } from '../data/contact';
import { siteConfig } from '../data/site';
import Container from './Container';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="rodape"
      className="border-t border-slate-200/80 bg-white py-12 text-leto-body"
    >
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <a
              href="#inicio"
              className="font-heading text-lg font-extrabold tracking-tight text-leto-navy"
            >
              {contactContent.footerBrand}
            </a>
            <p className="mt-1 text-xs text-slate-500">{siteConfig.tagline}</p>
          </div>

          <nav aria-label="Links do rodapé" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-leto-body transition-colors hover:text-leto-blue sm:text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              className="text-xs font-medium text-leto-body transition-colors hover:text-leto-blue sm:text-sm"
            >
              Contato
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-500">
          © {currentYear} {contactContent.footerBrand}. Todos os direitos reservados.
        </div>
      </Container>
    </footer>
  );
}
