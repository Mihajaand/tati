import { useState } from "react";
import Heart from "lucide-react/dist/esm/icons/heart.js";
function FooterComponent(){
    
    return(
 <div>
     <footer className="relative py-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-950 to-purple-950"></div>
     
          <div className="relative z-10 px-6 mx-auto text-center max-w-[95%]">
            <div className="py-8 border backdrop-blur-xl bg-white/5 border-white/10 rounded-3xl">
              <p className="mb-2 font-light text-white/60">
                Créé avec beaucoup d'amour <Heart className="inline w-4 h-4 text-pink-400 fill-pink-400" /> 
              </p>
              <p className="text-sm font-light text-white/40">andriamalolintsoa@gmail.com</p>
              <p className="text-sm font-light text-white/40">+261 34 20 941 80</p>
              <p className="text-sm font-light text-white/40">@tatianaand</p>
              <p className="text-sm font-light text-white/40">copyright © 2025 — Tous droits réservés</p>
            </div>
          </div>
        </footer>
 </div>
    );
}
export default FooterComponent; 