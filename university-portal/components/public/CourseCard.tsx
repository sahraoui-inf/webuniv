'use client';

import { useTranslations } from 'next-intl';

interface CourseCardProps {
  id: number;
  title: string;
  description: string;
  level: string;
  duration: string;
}

export default function CourseCard({ id, title, description, level, duration }: CourseCardProps) {
  const t = useTranslations();
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition text-center">
      <div className="w-16 h-16 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
        <span className="text-primary-600 text-2xl">🎓</span>
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex justify-center gap-4 text-sm text-gray-500 mb-4">
        <span>📚 {level}</span>
        <span>⏱️ {duration}</span>
      </div>
      <a href={`/formations/${id}`} className="text-primary-600 hover:text-primary-800 font-medium">
        {t('common.learnMore')} →
      </a>
    </div>
  );
}
