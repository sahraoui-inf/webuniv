'use client';

import { useTranslations } from 'next-intl';

interface EventCardProps {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
}

export default function EventCard({ id, title, date, location, description }: EventCardProps) {
  const t = useTranslations();
  
  return (
    <div className="flex bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="w-48 h-48 bg-primary-300 flex-shrink-0 flex items-center justify-center">
        <span className="text-6xl">📅</span>
      </div>
      <div className="p-6 flex flex-col justify-center">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
        <p className="text-gray-600 mb-2">📅 {date}</p>
        <p className="text-gray-600 mb-4">📍 {location}</p>
        <p className="text-gray-600 mb-4">{description}</p>
        <a href={`/evenements/${id}`} className="text-primary-600 hover:text-primary-800 font-medium">
          {t('common.learnMore')} →
        </a>
      </div>
    </div>
  );
}
