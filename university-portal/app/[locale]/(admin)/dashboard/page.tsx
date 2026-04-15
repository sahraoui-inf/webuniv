import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    { title: 'Actualités', count: 24, icon: '📰', link: '/fr/admin/actualites' },
    { title: 'Événements', count: 12, icon: '📅', link: '/fr/admin/evenements' },
    { title: 'Formations', count: 18, icon: '🎓', link: '/fr/admin/formations' },
    { title: 'Messages', count: 56, icon: '✉️', link: '#' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <header className="bg-primary-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Panneau d'administration</h1>
            <div className="flex items-center gap-4">
              <span>Administrateur</span>
              <Link href="/fr" className="bg-white text-primary-700 px-4 py-2 rounded-lg hover:bg-primary-100">
                ← Site public
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-gray-800">Tableau de bord</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Link href={stat.link} key={stat.title} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4">{stat.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800">{stat.title}</h3>
              <p className="text-3xl font-bold text-primary-600 mt-2">{stat.count}</p>
            </Link>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Actions rapides</h3>
            <div className="space-y-3">
              <Link href="/fr/admin/actualites" className="block bg-primary-50 text-primary-700 px-4 py-3 rounded-lg hover:bg-primary-100">
                📝 Créer une nouvelle actualité
              </Link>
              <Link href="/fr/admin/evenements" className="block bg-primary-50 text-primary-700 px-4 py-3 rounded-lg hover:bg-primary-100">
                📅 Planifier un événement
              </Link>
              <Link href="/fr/admin/formations" className="block bg-primary-50 text-primary-700 px-4 py-3 rounded-lg hover:bg-primary-100">
                🎓 Ajouter une formation
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Dernières activités</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Nouvelle actualité publiée
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                Événement mis à jour
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                Formation ajoutée
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                Message reçu
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
