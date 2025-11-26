import AboutComponent from "../Components/AboutComponent";
import ContactComponent from "../Components/ContactComponent";
import FooterComponent from "../Components/FooterComponent";
import HeroComponent from "../Components/HeroComponent";
import NavbarComponent from "../Components/NavbarComponent";
import ProjectComponent from "../Components/ProjectComponent";
import Home from "./Home";

function AppWrapper(){
    return(
      <div className="font-sans antialiased">
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
      <NavbarComponent />
            <HeroComponent />
      <ProjectComponent />
      <AboutComponent />
      <ContactComponent />
      <FooterComponent />
    </div>
    )
}
export default AppWrapper;