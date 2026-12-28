'use client';

import {
  ArrowRight,
  Copy,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Plus,
  Trash2,
  UserCheck,
  UserSquare2,
} from 'lucide-react';
import type { DocumentRecord, DocumentType, MasterProfile } from '@/types/documents';

interface HomeDashboardProps {
  docs: DocumentRecord[];
  profile: MasterProfile | null;
  onOpenModule: (mod: DocumentType | 'spreadsheet') => void;
  onCreateNew: (type: DocumentType, mode: 'from-profile' | 'blank') => void;
  onOpenDoc: (doc: DocumentRecord) => void;
  onDuplicateDoc: (doc: DocumentRecord) => void;
  onDeleteDoc: (id: string) => void;
}

const TYPE_META: Record<
  DocumentType,
  { label: string; badgeCls: string; desc: string }
> = {
  obyektivka: {
    label: 'Obyektivka',
    badgeCls: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    desc: 'O‘zbekiston standarti: 3×4 rasm, biografiya, mehnat faoliyati va yaqin qarindoshlar jadvali.',
  },
  cv: {
    label: 'Rezyume / CV',
    badgeCls: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
    desc: '3 ta shablon (Zamonaviy, Klassik, Minimal ATS), ko‘nikmalar va AI matn sayqallash.',
  },
  ariza: {
    label: 'Ariza',
    badgeCls: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
    desc: 'Ishga kirish, ishdan bo‘shash, ta’til, moddiy yordam va erkin matnli rasmiy arizalar.',
  },
};

export function HomeDashboard({
  docs,
  profile,
  onOpenModule,
  onCreateNew,
  onOpenDoc,
  onDuplicateDoc,
  onDeleteDoc,
}: HomeDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-blue-200/80 bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 p-6 text-white shadow-sm sm:p-8 dark:border-blue-900">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-blue-100">
              Ro‘yxatdan o‘tmasdan • Qurilmada xavfsiz saqlash • Lotin ↔ Kirill
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              oson-hujjat — hujjatlaringiz bir joyda
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-blue-100">
              Obyektivka, Rezyume/CV va rasmiy arizalarni daqiqalar ichida tayyorlang hamda
              vektorli PDF, tahrirlanadigan Word (.docx) va Excel/CSV formatida yuklab oling.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:w-auto">
            <div className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="text-2xl font-bold">{docs.length}</div>
              <div className="text-xs text-blue-100">Saqlangan qoralama</div>
            </div>
            <div className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="text-sm font-bold">
                {profile?.person.fullName ? 'Saqlangan' : 'Bo‘sh'}
              </div>
              <div className="mt-1 text-xs text-blue-100">
                {profile?.person.fullName
                  ? profile.person.fullName.split(' ')[0]
                  : 'Asosiy profil'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Main Module Cards */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Hujjatlar va vositalar
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {/* Obyektivka */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                <UserSquare2 className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                Obyektivka
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {TYPE_META.obyektivka.desc}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpenModule('obyektivka')}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Ochish <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onCreateNew('obyektivka', 'blank')}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                title="Yangi bo‘sh obyektivka"
              >
                <Plus className="h-3.5 w-3.5" /> Bo‘sh
              </button>
            </div>
          </div>

          {/* Rezyume / CV */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                Rezyume / CV
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {TYPE_META.cv.desc}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpenModule('cv')}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Ochish <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onCreateNew('cv', profile ? 'from-profile' : 'blank')}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {profile ? <UserCheck className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                {profile ? 'Profildan' : 'Yangi'}
              </button>
            </div>
          </div>

          {/* Ariza */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                Rasmiy Ariza
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {TYPE_META.ariza.desc}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpenModule('ariza')}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800"
              >
                Ochish <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onCreateNew('ariza', 'blank')}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Plus className="h-3.5 w-3.5" /> Bo‘sh
              </button>
            </div>
          </div>

          {/* CSV / Excel */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                CSV / Excel markazi
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Ko‘p varaqali .xlsx, Windows Excel uchun UTF-8 BOM .csv, qoralamalar reyestri va JSON zaxira.
              </p>
            </div>
            <div className="mt-4">
              <button
                type="button"
                onClick={() => onOpenModule('spreadsheet')}
                className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Jadvallarni ochish <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Saved Drafts List */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4 text-blue-700 dark:text-blue-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Mening hujjatlarim ({docs.length})
            </h2>
          </div>
          <span className="text-xs text-slate-400">Qurilmada saqlangan (localStorage)</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {docs.map((doc) => {
            const meta = TYPE_META[doc.type];
            return (
              <div
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <button
                  type="button"
                  onClick={() => onOpenDoc(doc)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left hover:opacity-85"
                >
                  <span
                    className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${meta.badgeCls}`}
                  >
                    {meta.label}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {doc.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Alifbo: {doc.targetScript === 'cyrl' ? 'Kirill' : 'Lotin'} • Yangilangan:{' '}
                      {doc.updatedAt.slice(0, 10)}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenDoc(doc)}
                    className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
                  >
                    Tahrirlash
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicateDoc(doc)}
                    title="Nusxa olish"
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  {docs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteDoc(doc.id)}
                      title="O‘chirish"
                      className="rounded-lg border border-red-200 p-1.5 text-red-500 hover:bg-red-50 dark:border-red-900/70"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
