import React, { useState, useEffect } from "react";

import healthnow from "../assets/startups/healthnow.png";
import agrismart from "../assets/startups/agrismart.png";
import eduplus from "../assets/startups/eduplus.png";
import greentech from "../assets/startups/greentech.png";
import fintrack from "../assets/startups/fintrack.png";


const imageMap = {
  "healthnow.jpg": healthnow,
  "agrismart.jpg": agrismart,
  "eduplus.jpg": eduplus,
  "greentech.jpg": greentech,
  "fintrack.jpg": fintrack,
};

export default function Startup() {
  const [startups, setStartups] = useState([]);
  const [categorie, setCategorie] = useState("");
  const [ville, setVille] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/db.json") 
      .then((res) => res.json())
      .then((data) => setStartups(data.startups))
      .catch((err) => console.error(err));
  }, []);

  const filteredStartups = startups.filter((s) => {
    const matchCategorie = categorie ? s.categorie === categorie : true;
    const matchVille = ville ? s.ville === ville : true;
    const matchSearch = s.nom.toLowerCase().includes(search.toLowerCase());
    return matchCategorie && matchVille && matchSearch;
  });

  return (
    <div className="min-h-screen mt-20 bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6 text-center text-orange-600">
          Catalogue des Startups
        </h1>

        
        <div className="flex flex-wrap gap-4 mb-8">
          <input
            type="text"
            placeholder="Rechercher une startup..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 flex-1 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="">Toutes les catégories</option>
            <option value="Énergie">Énergie</option>
            <option value="Éducation">Éducation</option>
            <option value="Santé">Santé</option>
            <option value="Agriculture">Agriculture</option>
            <option value="Finance">Finance</option>
          </select>

          <select
            value={ville}
            onChange={(e) => setVille(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="">Toutes les villes</option>
            <option value="Casablanca">Casablanca</option>
            <option value="Rabat">Rabat</option>
            <option value="Marrakech">Marrakech</option>
            <option value="Tanger">Tanger</option>
          </select>
        </div>

        
        {filteredStartups.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStartups.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition flex flex-col items-center"
              >
           
                <img
                  src={imageMap[s.image]} 
                  alt={s.nom}
                  className="h-40 w-full object-cover"
                />

             
                <h2 className="text-xl font-bold text-gray-800 mt-4">
                  {s.nom}
                </h2>

                
                <div className="flex justify-around w-full p-4 mt-auto border-t border-gray-200 text-gray-600">
                  <div className="flex flex-col items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mb-1 text-orange-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 12l4.243-4.243M6.343 7.343L10.586 12l-4.243 4.243"
                      />
                    </svg>
                    <span>{s.ville}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mb-1 text-orange-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 7h18M3 12h18M3 17h18"
                      />
                    </svg>
                    <span>{s.categorie}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-8">
            Aucune startup trouvée pour ces critères.
          </p>
        )}
      </div>
    </div>
  );
}