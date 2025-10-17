import React, { useState } from "react";
import startup from "../assets/startup.png";

const Navbar = ({ onPublishClick }) => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = [
    "Artisanat",
    "Technologie",
    "Restauration",
    "santé",
    "logistique",
    "agriculture",
    "services",
  ];

  return (
    <div className="w-full h-96 flex">
      {/* Bloc gauche */}
      <div className="w-1/2 flex flex-col justify-center p-6">
        <h1 className="text-black text-xl font-bold text-left mb-2">
          Lancez, connectez, grandissez
        </h1>
        <h2 className="text-black text-xl font-bold text-left mb-4">
          <span className="text-red-400">L'écosystème</span> startup marocain
          vous attend
        </h2>
        <p className="text-gray-400 text-left mb-4">
          Dynamisons ensemble l'écosystème numérique marocain. Découvrez les
          startups innovantes, connectez-vous avec des investisseurs
          visionnaires et participez à la révolution digitale.
        </p>

         <div className="flex items-center gap-4 mt-2">
          <input
            type="text"
            placeholder="Rechercher une startup..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded p-2 flex-1"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded p-2 w-48"
          >
            <option value="">Toutes les catégories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

      
        <button
          onClick={onPublishClick}
          className="bg-orange-500 text-white px-6 py-2 mt-4 rounded-full hover:bg-orange-600"
        >
          Publier ma startup
        </button>
      </div>

      {/* Bloc droite */}
      <div className="w-1/2 flex items-center justify-center">
        <img src={startup} alt="Startup" className="h-80 w-auto" />
      </div>
    </div>
  );
};

export default Navbar;
