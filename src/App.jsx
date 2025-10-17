import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Acceuil from "./pages/Acceuil";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import Startup from "./pages/Startup";
import Evenements from "./pages/Evenements";
import Dashboard from "./pages/Dashboard";
import Discussions from "./pages/Discussions";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Acceuil />} />
        <Route path="/startup" element={<Startup />} />
        <Route path="/evenements" element={<Evenements />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/discussions" element={<Discussions />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
      </Routes>
    </Router>
  );
}

export default App;
