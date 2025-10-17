import React from "react";

const StartupList = ({ startups }) => {
  if (!startups || startups.length === 0) {
    return <p className="text-gray-500 mt-4">Aucune startup trouvée 😕</p>;
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
      {startups.map((startup) => (
        <div
          key={startup.id}
          className="bg-white shadow rounded-xl p-4 border hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-blue-600">{startup.name}</h2>
          <p className="text-gray-600 mt-1">
            {startup.city} • {startup.sector}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StartupList;
