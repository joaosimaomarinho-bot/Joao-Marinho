import React from 'react';
import { PortfolioItem } from '../types';

const portfolioData: PortfolioItem[] = [
  { id: 1, title: "Bandeira Claque Sul", category: "Bandeiras", imageUrl: "https://picsum.photos/600/400?random=1" },
  { id: 2, title: "Cachecol Ultras 2024", category: "Cachecóis", imageUrl: "https://picsum.photos/600/400?random=2" },
  { id: 3, title: "Estandarte 2 Varas", category: "Estandartes", imageUrl: "https://picsum.photos/600/400?random=3" },
  { id: 4, title: "Bandeirão 20m", category: "Bandeiras", imageUrl: "https://picsum.photos/600/400?random=4" },
  { id: 5, title: "Merch Grupo 1904", category: "Outros", imageUrl: "https://picsum.photos/600/400?random=5" },
  { id: 6, title: "Design Personalizado", category: "Bandeiras", imageUrl: "https://picsum.photos/600/400?random=6" },
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-uk-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white uppercase tracking-wide mb-4">
            O Nosso <span className="text-uk-gold">Território</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explora alguns dos nossos trabalhos mais recentes. Do design à produção, garantimos qualidade máxima para a tua bancada.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-sm bg-uk-dark border border-uk-gray hover:border-uk-gold transition-colors duration-300">
              <div className="aspect-w-16 aspect-h-9 h-64 w-full overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transform group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-uk-gold text-xs font-bold uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h3 className="text-white font-display text-xl font-bold">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
           <a href="https://www.instagram.com/ultraskingdom.shop/" target="_blank" rel="noreferrer" className="inline-flex items-center text-gray-400 hover:text-uk-gold transition-colors">
             <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.315 2zm-3.196 8.45a1.28 1.28 0 00-1.28 1.28 1.28 1.28 0 001.28 1.28 1.28 1.28 0 001.28-1.28 1.28 1.28 0 00-1.28-1.28zm6.008-3.24a1.28 1.28 0 00-1.28 1.28 1.28 1.28 0 001.28 1.28 1.28 1.28 0 001.28-1.28 1.28 1.28 0 00-1.28-1.28zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" clipRule="evenodd" />
              </svg>
              Ver mais no Instagram
           </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;