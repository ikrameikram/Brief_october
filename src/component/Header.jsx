import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
  const logoStyle = { height: "60px", width: "120px" };

  return (
    <header className="fixed top-0 left-0 w-full bg-[#0596C6] flex justify-between items-center p-2 z-50 shadow-md">
      <div className="flex items-center">
        <img src={logo} alt="Logo Maroc Digital Hub" style={logoStyle} />
      </div>

      <div className="flex items-center space-x-4">
        <Link
          to="/"
          className="text-white text-lg font-semibold hover:underline"
        >
          Accueil
        </Link>
        <Link
          to="/evenements"
          className="text-white text-lg font-semibold hover:underline"
        >
          Événements
        </Link>
        <Link
          to="/startup"
          className="text-white text-lg font-semibold hover:underline"
        >
          Startups
        </Link>
        <Link
          to="/dashboard"
          className="text-white text-lg font-semibold hover:underline"
        >
          Dashboard
        </Link>
        <Link
          to="/discussions"
          className="text-white text-lg font-semibold hover:underline"
        >
          Discussions
        </Link>
      </div>

      <div className="flex items-center space-x-2 mr-4">
        <Link
          to="/connexion"
          className="bg-[#FFF9F0] text-[#000] px-4 py-1 rounded-full font-semibold hover:bg-[#f0e8df] transition"
        >
          Connexion
        </Link>
        <Link
          to="/inscription"
          className="bg-[#FFF9F0] text-[#000] px-4 py-1 rounded-full font-semibold hover:bg-[#f0e8df] transition"
        >
          Souscription
        </Link>
      </div>
    </header>
  );
}
