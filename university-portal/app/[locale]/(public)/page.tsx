import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-primary-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <nav className="flex justify-between items-center">
            <div className="text-2xl font-bold">University Portal</div>
            <ul className="flex space-x-6 rtl:space-x-reverse">
              <li><Link href="#" className="hover:text-primary-300">Accueil</Link></li>
              <li><Link href="/fr/actualites" className="hover:text-primary-300">Actualités</Link></li>
              <li><Link href="/fr/evenements" className="hover:text-primary-300">Événements</Link></li>
              <li><Link href="/fr/formations" className="hover:text-primary-300">Formations</Link></li>
              <li><Link href="/fr/a-propos" className="hover:text-primary-300">À propos</Link></li>
              <li><Link href="/fr/contact" className="hover:text-primary-300">Contact</Link></li>
            </ul>
            <div className="flex space-x-2 rtl:space-x-reverse">
              <Link href="/fr" className="px-2 py-1 hover:bg-primary-800 rounded">FR</Link>
              <Link href="/en" className="px-2 py-1 hover:bg-primary-800 rounded">EN</Link>
              <Link href="/ar" className="px-2 py-1 hover:bg-primary-800 rounded">AR</Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Bienvenue à l'Université</h1>
          <p className="text-xl mb-8">Excellence académique et innovation</p>
          <Link href="/fr/formations" className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-100 transition">
            Découvrir nos formations
          </Link>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Dernières Actualités</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-primary-200"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">Nouvelle actualité {i}</h3>
                  <p className="text-gray-600 mb-4">Description de l'actualitée universitaire...</p>
                  <Link href="/fr/actualites" className="text-primary-600 hover:text-primary-800 font-medium">
                    Lire plus →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/fr/actualites" className="text-primary-600 hover:text-primary-800 font-medium">
              Voir toutes les actualités →
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Événements à venir</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="flex bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="w-48 h-48 bg-primary-300 flex-shrink-0"></div>
                <div className="p-6 flex flex-col justify-center">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">Événement {i}</h3>
                  <p className="text-gray-600 mb-2">📅 15 Janvier 2025</p>
                  <p className="text-gray-600 mb-4">📍 Campus Principal</p>
                  <Link href="/fr/evenements" className="text-primary-600 hover:text-primary-800 font-medium">
                    En savoir plus →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/fr/evenements" className="text-primary-600 hover:text-primary-800 font-medium">
              Voir tous les événements →
            </Link>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Nos Formations</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Licence', desc: 'Formations de premier cycle' },
              { title: 'Master', desc: 'Formations de deuxième cycle' },
              { title: 'Doctorat', desc: 'Programmes de recherche' }
            ].map((course, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-primary-600 text-2xl">🎓</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.desc}</p>
                <Link href="/fr/formations" className="text-primary-600 hover:text-primary-800 font-medium">
                  Découvrir →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">University Portal</h3>
              <p className="text-gray-400">Excellence académique et innovation depuis 1950</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liens rapides</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/fr/actualites" className="hover:text-white">Actualités</Link></li>
                <li><Link href="/fr/evenements" className="hover:text-white">Événements</Link></li>
                <li><Link href="/fr/formations" className="hover:text-white">Formations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📧 contact@university.com</li>
                <li>📞 +33 1 23 45 67 89</li>
                <li>📍 Paris, France</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Administration</h4>
              <Link href="/fr/admin/dashboard" className="text-primary-400 hover:text-primary-300">
                Accéder au panneau admin →
              </Link>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 University Portal. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
