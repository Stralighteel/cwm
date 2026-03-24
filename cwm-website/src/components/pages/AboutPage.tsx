import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { getTranslations } from '@/lib/i18n';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

export default function AboutPage({ locale }: { locale: Locale }) {
  const t = getTranslations(locale);
  const prefix = locale === 'en' ? '/en' : '';

  return (
    <>
      <Header locale={locale} />
      <main className="pb-20 md:pb-0">
        {/* Page Header */}
        <section className="pt-[120px] pb-12 px-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--color-bg)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.3),transparent)]" />
          <div className="relative flex flex-col items-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-[var(--color-text)]">{t.about.title}</h1>
            <p className="text-lg text-[var(--color-text-secondary)]">{t.about.subtitle}</p>
          </div>
        </section>

        {/* What is CWM */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83D\uDCA1'}</span>{t.about.whatIsCwm}
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
            {locale === 'ko'
              ? 'CWM(Christ Witness Mission)은 1989년 로스앤젤레스 실로암교회에서 설립된 초교파 전도훈련 선교기관입니다. "전도는 내 삶의 목적이요 존재이유다"라는 비전 아래, 복음으로 아버지의 사랑을 전하는 사역을 감당하고 있습니다.'
              : t.about.whatIsCwmDesc}
          </p>
          <div className="space-y-4">
            <div className="glass-card p-4">
              <h3 className="font-semibold mb-2 text-[var(--color-text)]">{'\uD83D\uDCDA'} {locale === 'ko' ? '전도훈련' : 'Evangelism Training'}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {locale === 'ko'
                  ? '지도자/평신도 대상 전도훈련 세미나를 600회 이상 진행하였습니다.'
                  : 'Over 600 evangelism training seminars for leaders and laypeople.'}
              </p>
            </div>
            <div className="glass-card p-4">
              <h3 className="font-semibold mb-2 text-[var(--color-text)]">{'\uD83D\uDCC4'} {locale === 'ko' ? '전도지 제작' : 'Tract Production'}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {locale === 'ko'
                  ? '30여개 언어로 전도지를 번역/보급하고 있으며, 4000만부 이상을 제작하였습니다.'
                  : 'Tracts translated and distributed in 30+ languages, over 40 million copies produced.'}
              </p>
            </div>
            <div className="glass-card p-4">
              <h3 className="font-semibold mb-2 text-[var(--color-text)]">{'\uD83D\uDC65'} {locale === 'ko' ? '바울전도단 설립' : 'Paul Evangelism Team'}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {locale === 'ko'
                  ? '각 지역/교회에 전도단을 조직하여 지속적인 전도 사역을 지원합니다.'
                  : 'Organizing evangelism teams in communities and churches for sustained ministry support.'}
              </p>
            </div>
          </div>
        </section>

        {/* History */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-6 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83D\uDCC5'}</span>{locale === 'ko' ? '연혁' : 'History'}
          </h2>
          <div className="space-y-6">
            {[
              {
                year: '1989',
                title: locale === 'ko' ? 'CWM 설립' : 'CWM Founded',
                desc: locale === 'ko' ? '로스앤젤레스 실로암교회에서 조복섭 목사님이 설립' : 'Founded by Pastor Boksup Cho at Siloam Church, Los Angeles',
              },
              {
                year: locale === 'ko' ? '1989~1999' : '1989-1999',
                title: locale === 'ko' ? '초기 사역' : 'Early Ministry',
                desc: locale === 'ko' ? '미국 내 교회 중심 전도훈련 세미나 진행' : 'Church-based evangelism training seminars in the US',
              },
              {
                year: locale === 'ko' ? '2000~현재' : '2000-Present',
                title: locale === 'ko' ? '글로벌 확장' : 'Global Expansion',
                desc: locale === 'ko' ? '600회 이상 세미나, 30여개 언어 전도지 번역, 글로벌 지부 설립' : '600+ seminars, tracts in 30+ languages, global branches',
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] rounded-full" />
                  <div className="flex-1 w-px bg-[var(--color-border)]" />
                </div>
                <div className="pb-6">
                  <span className="text-sm font-semibold text-[var(--color-primary-light)]">{item.year}</span>
                  <h3 className="font-semibold mt-1 text-[var(--color-text)]">{item.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link
            href={`${prefix}/about/history`}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] text-sm font-medium rounded-full hover:bg-[var(--color-bg-card-hover)] hover:text-[var(--color-text)] transition-all"
          >
            {t.about.historyLink} &rarr;
          </Link>
        </section>

        {/* US HQ */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-6 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83C\uDDFA\uD83C\uDDF8'}</span>{t.about.usHqTitle}
          </h2>
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-4 p-4 glass-card glass-card-hover">
              <div className="w-[67px] h-[67px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-full flex items-center justify-center text-white text-xl font-bold">
                {locale === 'ko' ? '조' : 'C'}
              </div>
              <div>
                <p className="text-xs text-[var(--color-primary-light)] font-semibold">{locale === 'ko' ? '대표' : 'Representative'}</p>
                <p className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '조복섭 목사' : 'Pastor Boksup Cho'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 glass-card glass-card-hover">
              <div className="w-[67px] h-[67px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-full flex items-center justify-center text-white text-xl font-bold">
                {locale === 'ko' ? '이' : 'L'}
              </div>
              <div>
                <p className="text-xs text-[var(--color-primary-light)] font-semibold">{locale === 'ko' ? '총무' : 'Secretary'}</p>
                <p className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '이승억 안수집사' : 'Deacon Seung-eok Lee'}</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-semibold mb-3 text-[var(--color-text)]">{locale === 'ko' ? '강사진' : 'Instructors'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {t.about.usHqInstructorList.map((instructor, i) => {
                const name = instructor.split(' (')[0];
                const location = instructor.match(/\(([^)]+)\)/)?.[1] || '';
                const initial = locale === 'ko' ? name.charAt(0) : name.split(' ').pop()?.charAt(0) || '';
                return (
                  <div key={i} className="flex items-center gap-3 py-2 px-3 glass-card">
                    <div className="w-[67px] h-[67px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-full flex items-center justify-center text-white text-xl font-bold">
                      {initial}
                    </div>
                    <span className="font-medium text-sm text-[var(--color-text)] flex-1">{name}</span>
                    <span className="text-xs text-[var(--color-text-muted)]">{location}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Korea HQ */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-6 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83C\uDDF0\uD83C\uDDF7'}</span>{t.about.krHqTitle}
          </h2>
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-4 p-4 glass-card glass-card-hover">
              <div className="w-[67px] h-[67px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-full flex items-center justify-center text-white text-xl font-bold">
                {locale === 'ko' ? '이' : 'L'}
              </div>
              <div>
                <p className="text-xs text-[var(--color-primary-light)] font-semibold">{locale === 'ko' ? '대표' : 'Representative'}</p>
                <p className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '이종복 목사' : 'Pastor Jongbok Lee'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 glass-card glass-card-hover">
              <div className="w-[67px] h-[67px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-full flex items-center justify-center text-white text-xl font-bold">
                {locale === 'ko' ? '곽' : 'K'}
              </div>
              <div>
                <p className="text-xs text-[var(--color-primary-light)] font-semibold">{locale === 'ko' ? '본부장' : 'Director'}</p>
                <p className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '곽해신 목사' : 'Pastor Haeshin Kwak'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 glass-card glass-card-hover">
              <div className="w-[67px] h-[67px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-full flex items-center justify-center text-white text-xl font-bold">
                {locale === 'ko' ? '김' : 'K'}
              </div>
              <div>
                <p className="text-xs text-[var(--color-primary-light)] font-semibold">{locale === 'ko' ? '충청지부장' : 'Chungcheong Branch'}</p>
                <p className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '김운배 목사' : 'Pastor Unbae Kim'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 glass-card glass-card-hover">
              <div className="w-[67px] h-[67px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-full flex items-center justify-center text-white text-xl font-bold">
                {locale === 'ko' ? '이' : 'L'}
              </div>
              <div>
                <p className="text-xs text-[var(--color-primary-light)] font-semibold">{locale === 'ko' ? '총무' : 'Secretary'}</p>
                <p className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '이점렬 목사, 안치옥 장로' : 'Pastor Jeomryeol Lee, Elder Chiok Ahn'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 glass-card glass-card-hover">
              <div className="w-[67px] h-[67px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-full flex items-center justify-center text-white text-xl font-bold">
                {locale === 'ko' ? '이' : 'L'}
              </div>
              <div>
                <p className="text-xs text-[var(--color-primary-light)] font-semibold">{locale === 'ko' ? '중보기도' : 'Intercession'}</p>
                <p className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '이상로 목사' : 'Pastor Sangro Lee'}</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-4">
            <h3 className="font-semibold mb-3 text-[var(--color-text)]">{locale === 'ko' ? '강사진' : 'Instructors'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {(locale === 'ko'
                ? [
                    { name: '곽해신 사모', location: '서울' },
                    { name: '박찬민 목사', location: '남양주' },
                    { name: '이은경 사모', location: '천안' },
                    { name: '외 4명', location: '' },
                  ]
                : [
                    { name: 'Mrs. Haeshin Kwak', location: 'Seoul' },
                    { name: 'Pastor Chanmin Park', location: 'Namyangju' },
                    { name: 'Mrs. Eunkyung Lee', location: 'Cheonan' },
                    { name: 'and 4 more', location: '' },
                  ]
              ).map((instructor, i) => (
                <div key={i} className="flex items-center gap-3 py-2 px-3 glass-card">
                  <div className="w-[67px] h-[67px] bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {instructor.name.charAt(0)}
                  </div>
                  <span className="font-medium text-sm text-[var(--color-text)] flex-1">{instructor.name}</span>
                  {instructor.location && (
                    <span className="text-xs text-[var(--color-text-muted)]">{instructor.location}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="mx-6 my-6 glass-card p-6 text-center">
          <h3 className="font-bold mb-2 text-[var(--color-text)]">{locale === 'ko' ? '문의하기' : 'Contact Us'}</h3>
          <p className="text-sm text-[var(--color-text-muted)] mb-3">
            {locale === 'ko' ? 'CWM에 대해 더 알고 싶으시다면 연락주세요.' : 'Contact us to learn more about CWM.'}
          </p>
          <a href={`mailto:${t.about.contactEmail}`} className="text-[var(--color-primary-light)] font-medium hover:underline">
            {t.about.contactEmail}
          </a>
        </section>
      </main>
      <BottomNav locale={locale} />
    </>
  );
}
