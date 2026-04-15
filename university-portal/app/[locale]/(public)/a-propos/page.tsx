import Link from 'next/link';

export default function AProposPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">À propos de notre Université</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            Notre université s'engage à fournir une éducation de qualité et à promouvoir la recherche et l'innovation. 
            Fondée en 1950, nous avons formé des milliers d'étudiants qui ont contribué au développement de la société.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">🎯 Notre Mission</h2>
            <p className="text-gray-600">Offrir un enseignement d'excellence et préparer les étudiants aux défis du monde professionnel.</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">👁️ Notre Vision</h2>
            <p className="text-gray-600">Être reconnue comme une université de référence dans le domaine de l'enseignement supérieur.</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">💡 Nos Valeurs</h2>
            <p className="text-gray-600">Excellence, innovation, intégrité, diversité et engagement social.</p>
          </div>
        </div>

        <div className="text-center">
          <Link href="/fr" className="text-primary-600 hover:text-primary-800">← Retour à l'accueil</Link>
        </div>
      </div>
    </div>
  );
}
