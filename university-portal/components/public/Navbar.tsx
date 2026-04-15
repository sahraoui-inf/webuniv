'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';

export default function Navbar() {
  const t = useTranslations();
  const params = useParams();
  const locale = params?.locale as string || 'fr';

  return (
    <header className="bg-primary-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex justify-between items-center flex-wrap gap-4">
          <Link href={`/${locale}`} className="text-2xl font-bold hover:text-primary-300 transition">
            🎓 University Portal
          </Link>
          
          <ul className="flex space-x-6 rtl:space-x-reverse flex-wrap items-center">
            <li>
              <Link href={`/${locale}`} className="hover:text-primary-300 transition">
                {t('common.home')}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/actualites`} className="hover:text-primary-300 transition">
                {t('common.news')}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/evenements`} className="hover:text-primary-300 transition">
                {t('common.events')}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/formations`} className="hover:text-primary-300 transition">
                {t('common.courses')}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/a-propos`} className="hover:text-primary-300 transition">
                {t('common.about')}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`} className="hover:text-primary-300 transition">
                {t('common.contact')}
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-4">
            <LanguageSwitcher currentLocale={locale} />
            <Link 
              href={`/${locale}/admin/dashboard`} 
              className="bg-white text-primary-700 px-4 py-2 rounded-lg hover:bg-primary-100 transition font-medium"
            >
              {t('common.admin')}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const locales = [
    { code: 'fr', name: 'FR', label: 'Français' },
    { code: 'en', name: 'EN', label: 'English' },
    { code: 'ar', name: 'AR', label: 'العربية' },
  ];

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 bg-primary-800 hover:bg-primary-700 px-3 py-2 rounded-lg transition">
        <span className="font-semibold">{currentLocale.toUpperCase()}</span>
        <span>▼</span>
      </button>
      <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl overflow-hidden hidden group-hover:block z-50">
        {locales.map((loc) => (
          <Link
            key={loc.code}
            href={`/${loc.code}`}
            className={`block px-4 py-2 hover:bg-gray-100 transition ${
              loc.code === currentLocale ? 'bg-primary-50 text-primary-700' : ''
            }`}
          >
            <span className="font-semibold">{loc.name}</span> - {loc.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
