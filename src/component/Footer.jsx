import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#0596C6] text-white py-8 mt-8">
      <div className="w-full pl-6 pr-2 grid grid-cols-1 md:grid-cols-4 gap-8">
      
        <div>
          <ul className=" pl-6 pr-2  text-sm space-y-2">
            <li> À propos </li>
            <li> Mentions légales</li>
            <li> Politique de confidentialité.</li>
          </ul>
        </div>

        <div>
          <ul className="text-sm space-y-2">
            <li> Email: digital.hub.maroc@exemple.ma </li>
            <li> Numéro de téléphone: +2125347289</li>
            <li> 180 appartement 15, anfa, Casablanca</li>
          </ul>
        </div>

       
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
          <input
            type="email"
            placeholder="Entrez votre adresse email"
            className="flex-grow px-4 py-2 bg-white rounded text-black focus:outline-none focus:ring-2 focus:ring-black"
          />
          <a
            to="#"
            className="text-black text-2xl hover:text-gray-700 transition"
            aria-label="S'inscrire à la newsletter"
          >
            <FaEnvelope />
          </a>
        </div>

        
        <div className="max-w-6xl mx-auto pl-6 pr-2 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex space-x-4">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF className="text-2xl hover:text-gray-300" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram className="text-2xl hover:text-gray-300" />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="text-2xl hover:text-gray-300" />
            </a>
            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <FaTwitter className="text-2xl hover:text-gray-300" />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-sm mt-8">
        &copy; {new Date().getFullYear()} Maroc Digital Hub. Tous droits
        réservés.
      </div>
    </footer>
  );
}

export default Footer;
