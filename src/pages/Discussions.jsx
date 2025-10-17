import React, { useState } from "react";

export default function Discussions() {
  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");

  const handleAddQuestion = (e) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    setQuestions([...questions, newQuestion]);
    setNewQuestion("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 pt-24">
      <h1 className="text-3xl font-bold text-center text-orange-600 mb-6">
        Discussions
      </h1>

      <form
        onSubmit={handleAddQuestion}
        className="flex gap-2 mb-6 justify-center"
      >
        <input
          type="text"
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          placeholder="Posez votre question..."
          className="flex-1 p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button
          type="submit"
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
        >
          Ajouter
        </button>
      </form>

      <div className="space-y-2 max-w-2xl mx-auto">
        {questions.length > 0 ? (
          questions.map((q, index) => (
            <div key={index} className="bg-white p-3 rounded shadow">
              {q}
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">
            Aucune question pour l'instant.
          </p>
        )}
      </div>
    </div>
  );
}
