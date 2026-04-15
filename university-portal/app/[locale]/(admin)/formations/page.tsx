import Link from 'next/link';

export default function AdminFormationsPage() {
  const formations = [
    { id: 1, title: 'Licence Informatique', level: 'Licence', published: true },
    { id: 2, title: 'Master Data Science', level: 'Master', published: true },
    { id: 3, title: 'Doctorat IA', level: 'Doctorat', published: false },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-primary-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Gestion des Formations</h1>
            <Link href="/fr/admin/dashboard" className="bg-white text-primary-700 px-4 py-2 rounded-lg hover:bg-primary-100">
              ← Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Toutes les Formations</h2>
          <button className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 font-semibold">
            + Nouvelle formation
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Titre</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Niveau</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Statut</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {formations.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-800">{item.title}</td>
                  <td className="px-6 py-4 text-gray-600">{item.level}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${item.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {item.published ? 'Publié' : 'Brouillon'}
                    </span>
                  </td>
                  <td className="px-6 py-4 space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">Modifier</button>
                    <button className="text-red-600 hover:text-red-800">Supprimer</button>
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
