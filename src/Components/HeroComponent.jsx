import tatipic from "../assets/pictures/tatiiii.jpeg";


function HeroComponent(){
    return(
 <section id="accueil" className="relative flex items-center justify-center min-h-screen pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-purple-950"></div>
      
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bg-pink-500 rounded-full top-20 left-20 w-72 h-72 mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute bg-purple-500 rounded-full top-40 right-20 w-72 h-72 mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bg-pink-400 rounded-full bottom-20 left-40 w-72 h-72 mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-4xl px-6 text-center">
        <div className="inline-block mb-8">
          <div className="flex items-center justify-center mx-auto border rounded-full shadow-2xl w-36 h-36 backdrop-blur-xl bg-white/10 border-white/20">
            <div className="flex items-center justify-center rounded-full w-28 h-28 bg-gradient-to-br from-pink-400/50 to-purple-500/50">
              <img src={tatipic} alt="Tatiana" className="absolute object-cover rounded-full w-28 h-28" />
              
            </div>
          </div>
        </div>
        
        <h1 className="mb-6 text-6xl font-light tracking-tight text-white md:text-8xl">
          Bonjour, <br />
          <span className="font-medium text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text">
            je suis Tatiana
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto mb-12 text-xl font-light leading-relaxed md:text-2xl text-white/70">
          une développeuse et Designer UX/UI très tallentuese et dynamiques, actuellement en Master 2 à l'ENI je recherche un emploi
          ou un stage d'embauche pour enrichir mon experience professionnelle ainsi de découvrir des nouvelles choses.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#projets" className="px-10 py-4 text-white transition-all duration-300 border rounded-full shadow-lg backdrop-blur-xl bg-white/20 hover:bg-white/30 border-white/20 hover:shadow-pink-500/20 hover:scale-105">
            Découvrir mon travail
          </a>
          <a href="#contact" className="px-10 py-4 text-white transition-all duration-300 rounded-full shadow-lg bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-purple-700 hover:shadow-purple-500/50 hover:scale-105">
            Télécharger mon CV
          </a>
        </div>
      </div>
    </section>
    );
}
export default HeroComponent;