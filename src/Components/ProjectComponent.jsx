import { ExternalLink, Star } from "lucide-react";


function ProjectComponent(){
    const projects = [
    {
      title: "BubleDuck",
      desc: "Une boutique en ligne épurée qui met en valeur les produits",
      tags: ["Flask", "Perl", "PostgreSQL"],
      gradient: "from-pink-500/20 to-purple-500/20"
    },
    {
      title: "pointerpointer.com",
      desc: "Interface apaisante pour des moments de calme quotidien",
      tags: ["React Native", "Audio API"],
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "test.com",
      desc: "Visualisation de données claire et intuitive",
      tags: ["React", "D3.js", "Firebase"],
      gradient: "from-pink-400/20 to-purple-600/20"
    }
  ];
  
    return(
<section id="projets" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950 via-pink-950 to-purple-900"></div>
      
      <div className="relative z-10 px-6 mx-auto max-w-7xl">
        <div className="mb-20 text-center">
          <h2 className="mb-4 text-5xl font-light text-white md:text-6xl">Projets récents</h2>
          <p className="text-lg font-light text-white/60">Quelques créations dont je suis fière</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <div key={idx} className="group">
              <div className="p-8 transition-all duration-500 border backdrop-blur-xl bg-white/10 border-white/10 rounded-3xl hover:bg-white/15 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2">
                <div className={`w-full h-48 bg-gradient-to-br ${project.gradient} rounded-2xl mb-6 backdrop-blur-sm flex items-center justify-center border border-white/10 transition-all duration-500 group-hover:scale-105`}>
                  <Star className="w-16 h-16 text-white/40" strokeWidth={1.5} />
                </div>
                
                <h3 className="mb-3 text-2xl font-medium text-white">{project.title}</h3>
                <p className="mb-6 font-light leading-relaxed text-white/60">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-4 py-1.5 backdrop-blur-xl bg-white/10 rounded-full text-xs text-white/80 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <a href="#" className="inline-flex items-center gap-2 text-pink-300 transition-colors duration-300 hover:text-pink-200">
                  <span className="font-light">Voir le projet</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    );
}
export default ProjectComponent;    