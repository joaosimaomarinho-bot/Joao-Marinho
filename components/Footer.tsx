import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-uk-black border-t border-uk-gray pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-4">
              ULTRAS <span className="text-uk-gold">KINGDOM</span>
            </h3>
            <p className="text-gray-500 text-sm">
              A tua loja de referência para material de apoio. Veste as cores, vive a paixão.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Navegação</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-uk-gold transition-colors">Início</a></li>
              <li><a href="#portfolio" className="hover:text-uk-gold transition-colors">Portfólio</a></li>
              <li><a href="#about" className="hover:text-uk-gold transition-colors">Sobre Nós</a></li>
              <li><a href="#quote" className="hover:text-uk-gold transition-colors">Pedir Orçamento</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-4">Contacto</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Instagram: @ultraskingdom.shop</li>
              <li>Email: geral@ultraskingdom.shop</li>
              <li className="pt-2 text-xs text-gray-600">
                Nota: Este site é uma demonstração tecnológica.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-uk-gray pt-8 text-center">
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} Ultras Kingdom Shop. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;