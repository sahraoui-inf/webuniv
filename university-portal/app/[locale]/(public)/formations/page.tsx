import Link from 'next/link';

export default function FormationsPage() {
  const formations = [
    { id: 1, title: 'Licence Informatique', level: 'Licence', duration: '3 ans', description: 'Formation complète en informatique...' },
    { id: 2, title: 'Master Data Science', level: 'Master', duration: '2 ans', description: 'Spécialisation en science des données...' },
    { id: 3, title: 'Doctorat IA', level: 'Doctorat', duration: '3 ans', description: 'Recherche en intelligence artificielle...' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Nos Formations</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {formations.map((f) => (
            <div key={f.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-800">{f.title}</h2>
              <p className="text-gray-600 mt-2">{f.description}</p>
              <div className="mt-4 flex justify-between text-sm text-gray-500">
                <span>📚 {f.level}</span>
                <span>⏱️ {f.duration}</span>
              </div>
              <button className="mt-4 w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700">En savoir plus</button>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/fr" className="text-primary-600 hover:text-primary-800">← Retour à l'accueil</Link>
        </div>
      </div>
    </div>
  );
}
