import { useState, useEffect } from "react";
import { Menu, X, Heart } from "lucide-react/dist/esm/icons/index.js";
import tatipic from "../assets/pictures/tatiiii.jpeg";
function NavbarComponent(){

    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

    return(
<nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}>
      <div className="max-w-6xl px-6 mx-auto">
        <div className={`backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 shadow-2xl transition-all duration-500 ${scrolled ? 'shadow-purple-500/20' : ''}`}>
          <div className="flex items-center justify-between px-8 py-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-pink-400/80 to-purple-500/80 backdrop-blur-sm">
                <img src={tatipic} alt="Tatiana" className="absolute object-cover w-10 h-10 rounded-full" />
              </div>
              <span className="text-lg font-medium tracking-wide text-white">Andriamaolintsoa Tatiana</span>
            </div>
            
            <div className="items-center hidden gap-8 md:flex">
              {['Accueil', 'Projets', 'À propos', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase().replace('à ', '')}`}
                  className="relative text-sm font-light tracking-wider transition-all duration-300 text-white/90 hover:text-white group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-400 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>

            <button onClick={() => setIsOpen(!isOpen)} className="text-white md:hidden">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="mt-4 overflow-hidden border shadow-2xl md:hidden backdrop-blur-xl bg-white/10 rounded-3xl border-white/20">
            {['Accueil', 'Projets', 'À propos', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace('à ', '')}`}
                className="block px-8 py-4 transition-all duration-300 text-white/90 hover:bg-white/10"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
    );
}
export default NavbarComponent;