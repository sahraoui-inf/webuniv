import Link from 'next/link';

export default function ActualitesPage() {
  const news = [
    { id: 1, title: 'Nouvelle bibliothèque universitaire', date: '2025-01-10', excerpt: 'La nouvelle bibliothèque ouvre ses portes avec plus de 50 000 ouvrages...' },
    { id: 2, title: 'Conférence sur l\'IA', date: '2025-01-08', excerpt: 'Une conférence internationale sur l\'intelligence artificielle se tiendra...' },
    { id: 3, title: 'Partenariat international', date: '2025-01-05', excerpt: 'Signature d\'un accord de partenariat avec des universités prestigieuses...' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Actualités Universitaires</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
              <div className="h-48 bg-primary-200"></div>
              <div className="p-6">
                <span className="text-sm text-gray-500">{item.date}</span>
                <h2 className="text-xl font-semibold mt-2 mb-3 text-gray-800">{item.title}</h2>
                <p className="text-gray-600 mb-4">{item.excerpt}</p>
                <Link href="#" className="text-primary-600 hover:text-primary-800 font-medium">Lire plus →</Link>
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
