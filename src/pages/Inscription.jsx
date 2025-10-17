import React, { useState } from "react";

export default function Inscription() {
  const [nomComplet, setNomComplet] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }
    // Logique d'inscription ici
    console.log({ nomComplet, email, role, password });
    alert(`Inscription réussie pour ${nomComplet} (${role})`);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Inscription</h2>

   
        <div className="mb-4">
          <label className="block mb-1">Nom complet</label>
          <input
            type="text"
            value={nomComplet}
            onChange={(e) => setNomComplet(e.target.value)}
            className="w-full border border-black px-3 py-2 rounded-lg bg-[#FFF9F0] focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

       
        <div className="mb-4">
          <label className="block mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-black px-3 py-2 rounded-lg bg-[#FFF9F0] focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

       
        <div className="mb-4">
          <label className="block mb-1">Type de compte</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border border-black px-3 py-2 rounded-lg bg-[#FFF9F0] focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          >
            <option value="">Sélectionnez votre rôle</option>
            <option value="utilisateur">Utilisateur</option>
            <option value="startup">Startup</option>
            <option value="investisseur">Investisseur</option>
          </select>
        </div>

       
        <div className="mb-4">
          <label className="block mb-1">Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-black px-3 py-2 rounded-lg bg-[#FFF9F0] focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

      
        <div className="mb-6">
          <label className="block mb-1">Confirmer mot de passe</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border border-black px-3 py-2 rounded-lg bg-[#FFF9F0] focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

     
        <div className="flex space-x-4">
          <button
            type="submit"
            className="w-1/2 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
          >
            S'inscrire
          </button>
          <button
            type="button"
            className="w-1/2 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-500 transition"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}
