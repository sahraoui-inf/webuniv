'use client';

import { useTranslations } from 'next-intl';

interface NewsCardProps {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  imageUrl?: string;
}

export default function NewsCard({ id, title, excerpt, date, imageUrl }: NewsCardProps) {
  const t = useTranslations();
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="h-48 bg-primary-200 flex items-center justify-center">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        ) : (
          <span className="text-6xl">📰</span>
        )}
      </div>
      <div className="p-6">
        <span className="text-sm text-gray-500">{date}</span>
        <h3 className="text-xl font-semibold mt-2 mb-3 text-gray-800">{title}</h3>
        <p className="text-gray-600 mb-4">{excerpt}</p>
        <a href={`/actualites/${id}`} className="text-primary-600 hover:text-primary-800 font-medium">
          {t('common.readMore')} →
        </a>
      </div>
    </div>
  );
}
