import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/1920/1080?grayscale&blur=2"
          alt="Stadium Atmosphere"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-uk-black/80 via-uk-black/70 to-uk-black"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mt-16">
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold text-white uppercase tracking-tighter mb-6 drop-shadow-lg">
          Veste a tua <span className="text-transparent bg-clip-text bg-gradient-to-r from-uk-gold to-yellow-600">Paixão</span>
        </h1>
        <p className="mt-4 text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto font-light">
          Design exclusivo e produção de bandeiras, estandartes e cachecóis para quem vive o jogo intensamente.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#quote"
            className="w-full sm:w-auto px-8 py-4 bg-uk-gold hover:bg-uk-goldhover text-uk-black font-bold text-lg uppercase tracking-wide rounded-sm transition-transform transform hover:-translate-y-1 shadow-[0_0_20px_rgba(251,191,36,0.3)]"
          >
            Pedir Orçamento Agora
          </a>
          <a
            href="#portfolio"
            className="w-full sm:w-auto px-8 py-4 border border-uk-gold text-uk-gold hover:bg-uk-gold hover:text-uk-black font-bold text-lg uppercase tracking-wide rounded-sm transition-colors"
          >
            Ver Trabalhos
          </a>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-uk-black to-transparent z-10"></div>
    </section>
  );
};

export default Hero;