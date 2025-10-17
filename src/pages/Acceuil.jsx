import React, { useState } from "react";
import Footer from "../component/Footer";
import Navbar from "../component/Navbar";
import Contenu from "../component/Contenu";
import Publier from "../component/Publier";

function Acceuil() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  
  const handlePublish = (startupData) => {
    console.log("Startup publiée :", startupData);
 
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="mt-24"> 
     
        <Navbar onPublishClick={() => setIsModalOpen(true)} />
        <Contenu />

      
        {isModalOpen && (
          <Publier
            onClose={() => setIsModalOpen(false)}
            onSubmit={handlePublish}
          />
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Acceuil;
