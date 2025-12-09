import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-uk-dark border-y border-uk-gray/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white uppercase mb-6">
              Sobre a <span className="text-uk-gold">Ultras Kingdom</span>
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed text-lg">
              <p>
                A <strong>Ultras Kingdom Shop</strong> nasceu da bancada para a bancada. Sabemos o que significa o amor pelo clube e a importância de representar as cores com orgulho.
              </p>
              <p>
                Não somos apenas uma loja de merchandising; somos um estúdio de design dedicado à cultura Ultras. Trabalhamos diretamente com claques, núcleos e adeptos individuais para criar material único.
              </p>
              <p>
                Focamo-nos na personalização total. Desde bandeiras gigantes pintadas à mão ou impressas, a cachecóis de alta definição e estandartes que marcam presença em qualquer estádio.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-uk-black p-4 border-l-4 border-uk-gold">
                    <h4 className="text-white font-bold uppercase text-sm">Design Próprio</h4>
                    <p className="text-gray-400 text-xs mt-1">Criamos a arte visual para ti.</p>
                </div>
                <div className="bg-uk-black p-4 border-l-4 border-uk-gold">
                    <h4 className="text-white font-bold uppercase text-sm">Alta Qualidade</h4>
                    <p className="text-gray-400 text-xs mt-1">Tecidos resistentes e cores vivas.</p>
                </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="absolute -inset-4 border-2 border-uk-gold/20 translate-x-4 translate-y-4 z-0"></div>
            <img
              src="https://picsum.photos/600/700?grayscale" 
              alt="Produção de bandeira"
              className="relative z-10 w-full h-auto rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;