import React, { useMemo, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { UI_TEXT } from '../data/catalog';
import { Language } from '../types/app';

interface ParentalGateModalProps {
  lang: Language;
  mode?: 'share' | 'adult';
  onConfirm: () => void;
  onCancel: () => void;
}

export const ParentalGateModal: React.FC<ParentalGateModalProps> = ({
  lang,
  mode = 'share',
  onConfirm,
  onCancel,
}) => {
  const t = UI_TEXT[lang];
  const challenge = useMemo(() => {
    if (mode === 'adult') {
      const a = Math.floor(Math.random() * 5) + 5; // 5..9
      const b = Math.floor(Math.random() * 5) + 4; // 4..8
      const c = Math.floor(Math.random() * 6) + 2; // 2..7
      return {
        label: `${a} × ${b} + ${c} = ?`,
        answer: a * b + c,
      };
    }
    const a = Math.floor(Math.random() * 6) + 4;
    const b = Math.floor(Math.random() * 5) + 3;
    return {
      label: `${a} + ${b} = ?`,
      answer: a + b,
    };
  }, [mode]);

  const [input, setInput] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(input.trim(), 10) === challenge.answer) {
      setError(false);
      onConfirm();
    } else {
      setError(true);
    }
  };

  const title =
    mode === 'adult'
      ? lang === 'ar'
        ? 'بوابة أولياء الأمور'
        : 'Parents Only Gate'
      : t.parentGateTitle;

  const desc =
    mode === 'adult'
      ? lang === 'ar'
        ? 'للدخول إلى منطقة أولياء الأمور، يرجى حل المسألة التالية:'
        : 'To enter the Parent Zone, please solve this check:'
      : t.parentGateDesc;

  const confirmLabel =
    mode === 'adult'
      ? lang === 'ar'
        ? 'دخول'
        : 'Enter'
      : t.parentGateConfirm;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sky-700">
            <ShieldCheck className="w-6 h-6" />
            <h3 className="text-base font-extrabold text-slate-900">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label={t.parentGateCancel}
            className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slate-600">{desc}</p>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 py-4 text-center">
          <span className="font-en text-2xl font-extrabold text-slate-900 tabular-nums">
            {challenge.label}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="number"
            inputMode="numeric"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError(false);
            }}
            autoFocus
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-lg font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          {error && (
            <p className="text-xs font-bold text-rose-600 text-center">
              {t.parentGateWrong}
            </p>
          )}

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 py-3 text-sm font-extrabold text-slate-700 cursor-pointer min-h-[44px]"
            >
              {t.parentGateCancel}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-sky-600 hover:bg-sky-700 py-3 text-sm font-extrabold text-white cursor-pointer min-h-[44px]"
            >
              {confirmLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
