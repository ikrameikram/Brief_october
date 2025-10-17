import React, { useState } from "react";

export default function Publier({ onClose, onSubmit }) {
  const [startupName, setStartupName] = useState("");
  const [sector, setSector] = useState("");
  const [description, setDescription] = useState("");
  const [logo, setLogo] = useState(null);
  const [contact, setContact] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ startupName, sector, description, logo, contact });
    setStartupName("");
    setSector("");
    setDescription("");
    setLogo(null);
    setContact("");
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✖
        </button>
        <h2 className="text-2xl font-bold mb-4">Publier votre startup</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          <label className="text-gray-700 font-medium">
            Nom de votre startup
          </label>
          <input
            type="text"
            placeholder="Ex : GreenTech"
            value={startupName}
            onChange={(e) => setStartupName(e.target.value)}
            className="border p-2 rounded"
            required
          />

          
          <label className="text-gray-700 font-medium">
            Secteur d'activité
          </label>
          <input
            type="text"
            placeholder="Ex : Technologie, Santé, Éducation..."
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="border p-2 rounded"
            required
          />

      
          <label className="text-gray-700 font-medium">Description </label>
         
          <textarea
            placeholder="Votre description ici..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 rounded"
            rows={3}
            required
          />

        
          <label className="text-gray-700 font-medium">Logo</label>
        
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setLogo(e.target.files[0])}
            className="border p-2 rounded"
          />

       
          <label className="text-gray-700 font-medium">Contact</label>
          <input
            type="text"
            placeholder="Ex : contact@startup.com ou +212600000000"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="border p-2 rounded"
            required
          />

          <button
            type="submit"
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
          >
            Publier
          </button>
        </form>
      </div>
    </div>
  );
}
