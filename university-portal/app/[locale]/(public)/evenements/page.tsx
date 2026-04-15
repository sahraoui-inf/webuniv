import Link from 'next/link';

export default function EvenementsPage() {
  const events = [
    { id: 1, title: 'Journée portes ouvertes', date: '2025-02-15', location: 'Campus Principal', description: 'Venez découvrir notre université...' },
    { id: 2, title: 'Colloque recherche', date: '2025-03-20', location: 'Amphithéâtre A', description: 'Présentation des derniers travaux de recherche...' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Événements Universitaires</h1>
        <div className="space-y-6">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-md p-6 flex gap-6 hover:shadow-lg transition">
              <div className="w-48 h-48 bg-primary-200 rounded-lg flex-shrink-0"></div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-800">{event.title}</h2>
                <p className="text-gray-600 mt-2">📅 {event.date} | 📍 {event.location}</p>
                <p className="text-gray-600 mt-4">{event.description}</p>
                <button className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700">S'inscrire</button>
              </div>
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
