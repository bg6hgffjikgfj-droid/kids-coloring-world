import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Language } from '../types/app';

export const HILLTOPADS_DIRECT_LINK_URL = 'https://motionless-bus.com/etyDCx';
export const BONUS_ANIMAL_UNLOCK_URL = 'https://motionless-bus.com/idwgEu';

interface SponsoredDiscoverCardProps {
  lang: Language;
  enabled: boolean;
  variant?: 'compact' | 'banner';
  messageAr?: string;
  messageEn?: string;
  className?: string;
}

export const SponsoredDiscoverCard: React.FC<SponsoredDiscoverCardProps> = ({
  lang,
  enabled,
  variant = 'banner',
  messageAr,
  messageEn,
  className = '',
}) => {
  if (!enabled) return null;

  const buttonLabel = lang === 'ar' ? 'اكتشف المزيد' : 'Discover More';
  const disclosure =
    lang === 'ar'
      ? 'لأولياء الأمور · رابط خارجي إعلاني'
      : 'For parents · Sponsored external link';
  const subtitle =
    lang === 'ar'
      ? messageAr ?? 'أحسنت على هذا الإنجاز! يمكنك استكشاف محتوى إضافي بإشراف ولي الأمر.'
      : messageEn ?? 'Great achievement! Explore extra content with a parent.';

  if (variant === 'compact') {
    return (
      <div
        className={`pt-3 mt-1 border-t border-slate-200 flex flex-col items-center gap-2 text-center ${className}`}
      >
        <p className="text-[11px] font-bold text-slate-500">{disclosure}</p>
        <a
          href={HILLTOPADS_DIRECT_LINK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 px-5 py-2.5 text-xs sm:text-sm font-extrabold transition-colors min-h-[44px] whitespace-nowrap"
        >
          <span>{buttonLabel}</span>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl bg-slate-100/90 border border-slate-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${className}`}
    >
      <div className="space-y-0.5 text-center sm:text-start">
        <p className="text-[11px] font-extrabold text-slate-500">{disclosure}</p>
        <p className="text-sm font-bold text-slate-700">{subtitle}</p>
      </div>
      <a
        href={HILLTOPADS_DIRECT_LINK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 text-sm font-extrabold transition-colors min-h-[44px] whitespace-nowrap shrink-0"
      >
        <span>{buttonLabel}</span>
        <ExternalLink className="w-4 h-4 shrink-0" />
      </a>
    </div>
  );
};
