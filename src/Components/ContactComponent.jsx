import { Mail, Github, Linkedin } from "lucide-react/dist/esm/icons/index.js";  
function ContactComponent(){
    return(
 <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950 via-pink-950 to-purple-950"></div>
      
      <div className="relative z-10 max-w-4xl px-6 mx-auto text-center">
        <h2 className="mb-8 text-5xl font-light text-white md:text-6xl">Travaillons ensemble</h2>
        <p className="max-w-2xl mx-auto mb-16 text-xl font-light leading-relaxed text-white/60">
          Un projet en tête ? Une idée à concrétiser ? une offre de stage ? un poste en CDI ? Je serais ravie d'en discuter autour d'un café (virtuel ou réel). 😉
        </p>

        <div className="flex justify-center gap-6 mb-12">
          <a href="mailto:andriamaolintsoa@gmail.com" className="flex items-center justify-center w-16 h-16 transition-all duration-300 border backdrop-blur-xl bg-white/10 hover:bg-white/20 rounded-2xl border-white/10 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/20">
            <Mail className="w-6 h-6 text-white" strokeWidth={1.5} />
          </a>
          <a href="#" className="flex items-center justify-center w-16 h-16 transition-all duration-300 border backdrop-blur-xl bg-white/10 hover:bg-white/20 rounded-2xl border-white/10 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/20">
            <Github className="w-6 h-6 text-white" strokeWidth={1.5} />
          </a>
          <a href="#" className="flex items-center justify-center w-16 h-16 transition-all duration-300 border backdrop-blur-xl bg-white/10 hover:bg-white/20 rounded-2xl border-white/10 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/20">
            <Linkedin className="w-6 h-6 text-white" strokeWidth={1.5} />
          </a>
        </div>

        <a href="mailto:hello@example.com" className="inline-block px-12 py-5 text-lg text-white transition-all duration-300 rounded-full shadow-lg bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-purple-700 hover:shadow-purple-500/50 hover:scale-105">
          Envoyer un message
        </a>
      </div>
    </section>
    );
}
export default ContactComponent;