import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { getTranslations } from '@/lib/i18n';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

export default function HistoryPage({ locale }: { locale: Locale }) {
  const t = getTranslations(locale);
  const prefix = locale === 'en' ? '/en' : '';

  return (
    <>
      <Header locale={locale} />
      <main className="pb-20 md:pb-0">
        {/* Page Header */}
        <section className="pt-[120px] pb-8 px-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--color-bg)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.15),transparent)]" />
          <div className="relative flex flex-col items-center">
            <span className="text-5xl md:text-6xl mb-4">{'\uD83D\uDCDC'}</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-[var(--color-text)]">
              {locale === 'ko' ? 'CWM 상세 연혁' : 'CWM Detailed History'}
            </h1>
            <p className="text-lg text-[var(--color-text-secondary)]">
              {locale === 'ko'
                ? '1989년부터 현재까지 전 세계에서 복음을 전하고 있습니다'
                : 'Spreading the Gospel worldwide since 1989'}
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="mx-6 my-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card p-4 text-center">
              <span className="text-2xl mb-2 block">{'\uD83D\uDCC5'}</span>
              <p className="text-2xl font-bold text-[var(--color-primary)]">600+</p>
              <p className="text-sm text-[var(--color-text-muted)]">{locale === 'ko' ? '전도훈련 세미나' : 'Training Seminars'}</p>
            </div>
            <div className="glass-card p-4 text-center">
              <span className="text-2xl mb-2 block">{'\u23F1\uFE0F'}</span>
              <p className="text-2xl font-bold text-[var(--color-primary)]">35+</p>
              <p className="text-sm text-[var(--color-text-muted)]">{locale === 'ko' ? '사역 연수' : 'Years of Ministry'}</p>
            </div>
            <div className="glass-card p-4 text-center">
              <span className="text-2xl mb-2 block">{'\uD83C\uDF0D'}</span>
              <p className="text-2xl font-bold text-[var(--color-primary)]">2</p>
              <p className="text-sm text-[var(--color-text-muted)]">{locale === 'ko' ? '사역 국가' : 'Countries'}</p>
            </div>
            <div className="glass-card p-4 text-center">
              <span className="text-2xl mb-2 block">{'\uD83D\uDCC4'}</span>
              <p className="text-2xl font-bold text-[var(--color-primary)]">4000{locale === 'ko' ? '만+' : '0K+'}</p>
              <p className="text-sm text-[var(--color-text-muted)]">{locale === 'ko' ? '전도지 배포' : 'Tracts Distributed'}</p>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="mx-6 my-6 space-y-8">
          {t.history.timeline.map((item, i) => (
            <div key={i} className="glass-card p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-4 text-[var(--color-primary)]">{item.year}</h2>
              <div className="flex items-start gap-4 p-4 glass-card glass-card-hover">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center text-white text-lg flex-shrink-0">
                  {'\u2728'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[var(--color-text)]">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Back to About */}
        <div className="mx-6 my-8">
          <Link
            href={`${prefix}/about`}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] text-sm font-medium rounded-full hover:bg-[var(--color-bg-card-hover)] hover:text-[var(--color-text)] transition-all"
          >
            &larr; {t.history.backToAbout}
          </Link>
        </div>
      </main>
      <BottomNav locale={locale} />
    </>
  );
}
