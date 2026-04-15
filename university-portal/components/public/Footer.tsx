'use client';

import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations();
  
  return (
    <footer className="bg-gray-800 text-white py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">🎓 University Portal</h3>
            <p className="text-gray-400">
              Excellence académique et innovation depuis 1950
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">{t('common.news')}</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Actualités récentes</a></li>
              <li><a href="#" className="hover:text-white transition">Communiqués</a></li>
              <li><a href="#" className="hover:text-white transition">Presse</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">{t('common.contact')}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📧 contact@university.com</li>
              <li>📞 +33 1 23 45 67 89</li>
              <li>📍 Paris, France</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">{t('common.admin')}</h4>
            <a href="/admin/dashboard" className="text-primary-400 hover:text-primary-300 transition">
              {t('common.dashboard')} →
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} University Portal. {t('footer.rights')}.</p>
        </div>
      </div>
    </footer>
  );
}
