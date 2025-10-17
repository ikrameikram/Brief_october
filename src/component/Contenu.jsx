import React from "react";
import startup1 from "../assets/startup1.png";
import startup2 from "../assets/startup2.png";
import startup3 from "../assets/startup3.png";
import startup4 from "../assets/startup4.png";
import startup5 from "../assets/startup5.png";
import month from "../assets/month.png";
import wstartup1 from "../assets/wstartup1.png";
import wstartup2 from "../assets/wstartup2.png";
import wstartup3 from "../assets/wstartup3.png";
import wstartup4 from "../assets/wstartup4.png";
import wstartup5 from "../assets/wstartup5.png";


const Contenu = () => {
  return (
    <div className="w-full p-6 space-y-12">
      
      <section className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-[#0596C6] to-[#FF543E] bg-clip-text text-transparent">
          Startups du mois
        </h2>
        <div className="flex gap-6 items-center">
          {/* Colonne 1 : Image */}
          <div className="flex-shrink-0">
            <img
              src={month}
              alt="StartupDuMois"
              className="h-60 w-80  rounded-lg"
            />
          </div>

          {/* Colonne 2 : Texte */}
          <div className="flex flex-col justify-center">
            <h3 className="text-xl font-bold mb-2">Un café culturel</h3>
            <p className="text-gray-600">
              Dans un coin discret mais vibrant du Haut Atlas, à Azilal, un
              jeune homme de 30 ans vient de réaliser ce que beaucoup n’osent
              même pas rêver : transformer une idée simple en un espace de
              rencontres, d’expression et de résistance à l’oubli culturel. Ce
              n’est ni une startup high-tech ni un café à la mode : c’est un
              café culturel, né de la volonté d’un diplômé local de recréer du
              lien social loin de l’addiction aux écrans et du brouhaha des
              cafés traditionnels.
            </p>
          </div>
        </div>
      </section>
      
      <section className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-[#0596C6] to-[#FF543E] bg-clip-text text-transparent">
          Secteurs tendances
        </h2>

        <div className="flex justify-between mt-4 gap-4">
          {/* Startup 1 */}
          <div className="flex flex-col items-center">
            <img
              src={startup1}
              alt="Startup 1"
              className="w-24 h-24 rounded-full object-cover"
            />
            <span className="mt-2 text-center text-gray-700">Santé</span>
          </div>

          {/* Startup 2 */}
          <div className="flex flex-col items-center">
            <img
              src={startup2}
              alt="Startup 2"
              className="w-24 h-24 rounded-full object-cover"
            />
            <span className="mt-2 text-center text-gray-700">Logistique</span>
          </div>

          {/* Startup 3 */}
          <div className="flex flex-col items-center">
            <img
              src={startup3}
              alt="Startup 3"
              className="w-24 h-24 rounded-full object-cover"
            />
            <span className="mt-2 text-center text-gray-700">Agriculture</span>
          </div>

          {/* Startup 4 */}
          <div className="flex flex-col items-center">
            <img
              src={startup4}
              alt="Startup 4"
              className="w-24 h-24 rounded-full object-cover"
            />
            <span className="mt-2 text-center text-gray-700">Technologie</span>
          </div>

          {/* Startup 5 */}
          <div className="flex flex-col items-center">
            <img
              src={startup5}
              alt="Startup 5"
              className="w-24 h-24 rounded-full object-cover"
            />
            <span className="mt-2 text-center text-gray-700">Transport</span>
          </div>
        </div>
      </section>

      
      <section className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-[#0596C6] to-[#FF543E] bg-clip-text text-transparent">
          Startups de la semaine
        </h2>

        <div className="flex justify-between mt-4 gap-4">
         
          <div className="flex flex-col items-center">
            <img
              src={wstartup1}
              alt="wstartup1"
              className="w-24 h-24"
            />
            <span className="mt-2 text-center text-gray-700">Aide social</span>
          </div>

      
         <div className="flex flex-col items-center">
            <img
              src={wstartup2}
              alt="Startup 2"
              className="w-24 h-24"
            />
            <span className="mt-2 text-center text-gray-700">Café culturel</span>
          </div>

     
             <div className="flex flex-col items-center">
            <img
              src={wstartup3}
              alt="Startup 3"
              className="w-24 h-24"
            />
            <span className="mt-2 text-center text-gray-700">Mondial 2030</span>
          </div>

        
             <div className="flex flex-col items-center">
            <img
              src={wstartup4}
              alt="Startup 4"
              className="w-24 h-24"
            />
            <span className="mt-2 text-center text-gray-700">Salarié à entreprendre</span>
          </div>

        
             <div className="flex flex-col items-center">
            <img
              src={wstartup5}
              alt="Startup 1"
              className="w-24 h-24"
            />
            <span className="mt-2 text-center text-gray-700">Entrepreneur en herbe</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contenu;
