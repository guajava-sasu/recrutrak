import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100">


      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 mb-6">
            Suivez vos opportunités professionnelles
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            RecruTrak vous aide à gérer et suivre tous vos contacts avec les recruteurs,
            les missions proposées, et l'avancement de chaque processus de recrutement.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-blue-500 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Gérer les Recruteurs</h3>
            <p className="text-gray-600 mb-4">
              Gardez une trace de tous les recruteurs qui vous ont contacté avec leurs informations et entreprises.
            </p>
            <Link
              href="/recruteurs"
              className="inline-block px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
            >
              Voir les recruteurs
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Suivre les Missions</h3>
            <p className="text-gray-600 mb-4">
              Documentez chaque mission proposée avec les détails du client, la description et les contacts associés.
            </p>
            <Link
              href="/missions"
              className="inline-block px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
            >
              Voir les missions
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-teal-500 hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Tracker l'Avancement</h3>
            <p className="text-gray-600 mb-4">
              Suivez à quelle étape du processus vous êtes pour chaque opportunité : contact initial, entretien, offre, etc.
            </p>
            <div className="inline-block px-6 py-3 bg-teal-500 text-white font-medium rounded-lg">
              Bientôt disponible
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl shadow-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Prêt à organiser votre recherche d'emploi ?</h3>
          <p className="text-xl mb-8 opacity-90">
            Commencez dès maintenant à suivre vos recruteurs et missions en quelques clics.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/recruteurs"
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Ajouter un recruteur
            </Link>
            <Link
              href="/missions"
              className="px-8 py-4 bg-blue-800 text-white font-bold rounded-lg hover:bg-blue-900 transition-colors shadow-lg"
            >
              Créer une mission
            </Link>
          </div>
        </div>
      </main>

    </div>

  );
}
