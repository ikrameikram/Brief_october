import React, { useState } from "react";

export default function Connexion() {
  const [identifiant, setIdentifiant] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Identifiant:", identifiant, "Mot de passe:", password);
    alert(`Identifiant: ${identifiant}\nMot de passe: ${password}`);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className=" ">
        <h2 className="text-2xl font-bold mb-6 text-center">Connexion</h2>

        <div className="mb-4">
          <label className="block mb-1 font-bold text-gray-700">Email</label>
          <input
            type="text"
            value={identifiant}
            onChange={(e) => setIdentifiant(e.target.value)}
            className="w-full border border-black px-24 py-3 rounded-lg bg-[#FFF9F0] focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-bold text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-black px-24 py-3 rounded-lg bg-[#FFF9F0] focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div className="flex justify-between mt-6 space-x-4">
          <button
            type="submit"
            className="flex-1 bg-[#F97316] text-white py-2 rounded-lg font-semibold hover:bg-[#ea580c] transition"
          >
            Se connecter
          </button>

          <button
            type="button"
            className="flex-1 bg-[#F97316] text-white py-2 rounded-lg font-semibold hover:bg-[#ea580c] transition"
          >
            S'inscrire
          </button>
        </div>
        <div className="flex justify-end mt-4 mb-4">
          <a href="#" className="text-sm text-blue-500 hover:underline">
            Mot de passe oublié ?
          </a>
        </div>
      </form>
    </div>
  );
}
