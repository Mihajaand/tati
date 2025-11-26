function AboutComponent(){
    return(
<section id="propos" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-purple-950"></div>
      
      <div className="relative z-10 max-w-5xl px-6 mx-auto">
        <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-[3rem] p-12 md:p-16 shadow-2xl">
          <h2 className="mb-8 text-5xl font-light text-white">Qui suis-je ?</h2>
          
          <div className="space-y-6 text-lg font-light leading-relaxed text-white/70">
            <p>
              Je suis développeuse front-end et Graphique Designer UX/UI passionnée par la création d'interfaces qui respirent la simplicité et l'élégance. 
              Mon approche mêle sensibilité artistique et rigueur technique.
            </p>
            <p>
              Chaque projet est une nouvelle histoire à raconter, une émotion à transmettre. 
              J'aime quand le design se fait oublier pour laisser place à l'expérience.
            </p>
            <p>
              Quand je ne code pas, vous me trouverez en train de dessiner, de photographier ou de chercher 
              l'inspiration dans les petits détails du quotidien.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 mt-12">
            <div className="px-6 py-3 border backdrop-blur-xl bg-white/10 rounded-2xl border-white/10">
              <span className="font-light text-white/90">React & Next.js</span>
            </div>
            <div className="px-6 py-3 border backdrop-blur-xl bg-white/10 rounded-2xl border-white/10">
              <span className="font-light text-white/90">UI/UX Design</span>
            </div>
            <div className="px-6 py-3 border backdrop-blur-xl bg-white/10 rounded-2xl border-white/10">
              <span className="font-light text-white/90">Animation</span>
            </div>
            <div className="px-6 py-3 border backdrop-blur-xl bg-white/10 rounded-2xl border-white/10">
              <span className="font-light text-white/90">TypeScript</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    );
}
export default AboutComponent;