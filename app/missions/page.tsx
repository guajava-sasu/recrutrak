// pages/recruteurs.tsx
"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

interface Mission {
  id: string;
  contact: string;
  client: string;
  email: string;
  description: string;
}

export default function Missions() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [formData, setFormData] = useState({
    contact: "",
    client: "",
    email: "",
    description: "",
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadMissions();
  }, []);

  const loadMissions = () => {
    axios
      .get<Mission[]>("http://localhost:5000/api/missions")
      .then((response) => {
        setMissions(response.data);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération des missions:", error);
      });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/missions", formData);
      setFormData({ contact: "", client: "", email: "", description: "" });
      setShowForm(false);
      loadMissions();
      alert("Mission créée avec succès!");
    } catch (error) {
      console.error("Erreur lors de la création de la mission:", error);
      alert("Erreur lors de la création de la mission");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100">
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Liste des missions
          </h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all"
          >
            {showForm ? "Annuler" : "+ Nouvelle Mission"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-xl rounded-lg px-8 pt-6 pb-8 mb-8 border border-green-100"
          >
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Créer une nouvelle mission
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="contact"
                >
                  Contact
                </label>
                <input
                  type="text"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                  className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="client"
                >
                  Client
                </label>
                <input
                  type="text"
                  id="client"
                  name="client"
                  value={formData.client}
                  onChange={handleInputChange}
                  className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                  required
                />
              </div>
              <div className="mb-4 md:col-span-2">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="description"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
                  required
                />
              </div>
            </div>
            <div className="flex items-center justify-end">
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                Créer Mission
              </button>
            </div>
          </form>
        )}

        <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-green-100">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
              <tr>
                <th className="py-4 px-6 text-left font-semibold">Contact</th>
                <th className="py-4 px-6 text-left font-semibold">Client</th>
                <th className="py-4 px-6 text-left font-semibold">Email</th>
                <th className="py-4 px-6 text-left font-semibold">
                  Description
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {missions.map((mission, index) => (
                <tr
                  key={mission.id}
                  className={index % 2 === 0 ? "bg-white" : "bg-green-50/30"}
                >
                  <td className="py-4 px-6 text-gray-800 font-medium">
                    {mission.contact}
                  </td>
                  <td className="py-4 px-6 text-gray-700">{mission.client}</td>
                  <td className="py-4 px-6 text-gray-600">{mission.email}</td>
                  <td className="py-4 px-6 text-gray-700">
                    {mission.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
