'use client';

import type { Locale } from '@/lib/i18n';
import { getTranslations } from '@/lib/i18n';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

const pastSeminars = [
  { num: 35, ko: '제35차 안산지역 전도훈련 세미나', en: '35th Ansan Area Evangelism Training Seminar', date: '2024.04', koLoc: '한소망교회', enLoc: 'Hansomang Church' },
  { num: 34, ko: '제34차 천안지역 전도훈련 세미나', en: '34th Cheonan Area Evangelism Training Seminar', date: '2024.02', koLoc: '천안제일교회', enLoc: 'Cheonan First Church' },
  { num: 33, ko: '제33차 서울지역 전도훈련 세미나', en: '33rd Seoul Area Evangelism Training Seminar', date: '2023.11', koLoc: '강남순복음교회', enLoc: 'Gangnam Full Gospel Church' },
  { num: 32, ko: '제32차 LA지역 전도훈련 세미나', en: '32nd LA Area Evangelism Training Seminar', date: '2023.09', koLoc: '실로암교회', enLoc: 'Siloam Church' },
  { num: 31, ko: '제31차 남양주지역 전도훈련 세미나', en: '31st Namyangju Area Evangelism Training Seminar', date: '2023.07', koLoc: '남양주은혜교회', enLoc: 'Namyangju Grace Church' },
];

export default function SeminarPage({ locale }: { locale: Locale }) {
  const t = getTranslations(locale);

  return (
    <>
      <Header locale={locale} />
      <main className="pb-20 md:pb-0">
        {/* Page Header */}
        <section className="pt-[120px] pb-8 px-6 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--color-bg)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.3),transparent)]" />
          <div className="relative flex flex-col items-center">
            <span className="text-5xl md:text-6xl mb-4">{'\uD83D\uDCC5'}</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-[var(--color-text)]">{t.seminar.title}</h1>
            <p className="text-lg text-[var(--color-text-secondary)]">{t.seminar.subtitle}</p>
          </div>
        </section>

        {/* Latest Seminar with Form */}
        <section className="mx-6 my-6 gradient-border p-6 md:p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-accent)]/10 rounded-[var(--radius-xl)]" />
          <div className="relative">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-success)] opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--color-success)]" />
              </span>
              <span className="text-sm font-bold text-[var(--color-success)] uppercase tracking-wide">
                {locale === 'ko' ? '참여 접수중' : 'Now Accepting'}
              </span>
            </div>

            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--color-text)] mb-2">{t.seminar.latestName}</h2>
              <p className="text-[var(--color-text-secondary)]">
                {locale === 'ko' ? '주최: 순복음평강교회' : 'Host: Full Gospel Pyeongkang Church'}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <div className="glass-card p-3 text-center">
                <span className="text-xl mb-1 block">{'\uD83D\uDCC5'}</span>
                <p className="text-xs text-[var(--color-text-muted)]">{locale === 'ko' ? '일시' : 'Date'}</p>
                <p className="font-bold text-sm text-[var(--color-text)]">2026.02.15-16</p>
              </div>
              <div className="glass-card p-3 text-center">
                <span className="text-xl mb-1 block">{'\u23F0'}</span>
                <p className="text-xs text-[var(--color-text-muted)]">{locale === 'ko' ? '시간' : 'Time'}</p>
                <p className="font-bold text-sm text-[var(--color-text)]">{locale === 'ko' ? '토 10시 - 일 12시' : 'Sat 10AM - Sun 12PM'}</p>
              </div>
              <div className="glass-card p-3 text-center">
                <span className="text-xl mb-1 block">{'\uD83D\uDC92'}</span>
                <p className="text-xs text-[var(--color-text-muted)]">{locale === 'ko' ? '장소' : 'Location'}</p>
                <p className="font-bold text-sm text-[var(--color-primary-light)]">{t.seminar.latestLocation}</p>
              </div>
              <div className="glass-card p-3 text-center">
                <span className="text-xl mb-1 block">{'\uD83D\uDCB0'}</span>
                <p className="text-xs text-[var(--color-text-muted)]">{locale === 'ko' ? '참가비' : 'Fee'}</p>
                <p className="font-bold text-sm text-[var(--color-text)]">{locale === 'ko' ? '1인 35,000원' : '35,000 KRW / person'}</p>
              </div>
            </div>

            {/* Application Form */}
            <div className="glass-card p-5">
              <h3 className="font-bold text-lg mb-4 text-center text-[var(--color-text)]">
                {locale === 'ko' ? '참여 신청' : 'Application'}
              </h3>
              <form
                name="seminar-application"
                method="POST"
                data-netlify="true"
                className="space-y-3"
              >
                <input type="hidden" name="form-name" value="seminar-application" />
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1 text-[var(--color-text-secondary)]">
                      {t.seminar.formName} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-2.5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent text-[var(--color-text)]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-[var(--color-text-secondary)]">
                      {t.seminar.formPhone} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full px-4 py-2.5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent text-[var(--color-text)]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-[var(--color-text-secondary)]">
                    {t.seminar.formChurch}
                  </label>
                  <input
                    type="text"
                    name="church"
                    className="w-full px-4 py-2.5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent text-[var(--color-text)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-[var(--color-text-secondary)]">
                    {locale === 'ko' ? '참여 인원' : 'Number of Participants'}
                  </label>
                  <div className="relative">
                    <select
                      name="participants"
                      className="w-full px-4 py-2.5 pr-10 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent appearance-none text-[var(--color-text)]"
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5+</option>
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--color-text-muted)]">{'\u25BC'}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-[var(--color-text-secondary)]">
                    {locale === 'ko' ? '문의사항' : 'Message'}
                  </label>
                  <textarea
                    name="message"
                    rows={2}
                    className="w-full px-4 py-2.5 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent text-[var(--color-text)]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 cursor-pointer bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-white px-8 py-3 w-full"
                >
                  {t.seminar.formSubmit}
                </button>
              </form>
            </div>
            <p className="text-xs text-center text-[var(--color-primary-light)] mt-4">
              {locale === 'ko' ? '* 신청 마감: 2026년 2월 10일까지' : '* Application deadline: February 10, 2026'}
            </p>
          </div>
        </section>

        {/* What is Seminar */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\u2728'}</span>{locale === 'ko' ? 'CWM 전도훈련 세미나란?' : 'About the Seminar'}
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
            {locale === 'ko'
              ? 'CWM 전도훈련 세미나는 전도가 몸에 배게 하는 것을 목표로 합니다. 어디서 누구를 만나든지 그 전도 대상자의 형편과 처지에 따라, 거기에 맞춰서 전도하면서 일하고, 일하면서 전도하여 교회로 인도하는 것뿐 아니라 확실하게 하나님 호적과 같은 구원의 확신을 심어줍니다.'
              : t.seminar.whatIsDesc}
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { emoji: '\uD83C\uDFAF', koTitle: '주님의 심장으로', enTitle: "With the Lord's Heart", koDesc: '내 생활 현장이 복음전도 현장이 되게', enDesc: 'Making my everyday life a field of evangelism' },
              { emoji: '\uD83D\uDD25', koTitle: '성령의 기름부음', enTitle: 'Anointing of the Holy Spirit', koDesc: '강한 기름부음 가운데 훈련 진행', enDesc: 'Training in the strong anointing' },
              { emoji: '\uD83D\uDCAC', koTitle: '입이 열리는 훈련', enTitle: 'Training to Speak', koDesc: '전도자의 입이 저절로 열리게', enDesc: "The evangelist's mouth opens naturally" },
              { emoji: '\uD83C\uDF0D', koTitle: '다민족 전도', enTitle: 'Multi-ethnic Evangelism', koDesc: '타 민족을 가슴에 품게', enDesc: 'Embracing other nations in our hearts' },
            ].map((item, i) => (
              <div key={i} className="p-4 glass-card glass-card-hover">
                <span className="text-2xl mb-2 block">{item.emoji}</span>
                <h3 className="font-bold text-sm mb-1 text-[var(--color-text)]">{locale === 'ko' ? item.koTitle : item.enTitle}</h3>
                <p className="text-xs text-[var(--color-text-muted)]">{locale === 'ko' ? item.koDesc : item.enDesc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Seminar Info */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83D\uDCCB'}</span>{locale === 'ko' ? '세미나 안내' : 'Seminar Information'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { emoji: '\uD83D\uDC65', koLabel: '대상', enLabel: 'Target', koValue: '사역자, 평신도 누구나', enValue: 'Ministers and laypeople' },
              { emoji: '\uD83D\uDC92', koLabel: '장소', enLabel: 'Venue', koValue: '신청 교회/기관 방문', enValue: 'Visiting applied churches' },
              { emoji: '\u23F0', koLabel: '소요시간', enLabel: 'Duration', koValue: '1~2일 과정', enValue: '1-2 day course' },
              { emoji: '\uD83D\uDCB0', koLabel: '참가비', enLabel: 'Fee', koValue: '1인 35,000원', enValue: '35,000 KRW / person' },
            ].map((item, i) => (
              <div key={i} className="glass-card p-4 text-center">
                <span className="text-2xl mb-2 block">{item.emoji}</span>
                <p className="text-sm text-[var(--color-text-muted)]">{locale === 'ko' ? item.koLabel : item.enLabel}</p>
                <p className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? item.koValue : item.enValue}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Past Seminars */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83D\uDCDC'}</span>{locale === 'ko' ? '역대 세미나 이력' : 'Past Seminars'}
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-6">
            {locale === 'ko'
              ? '1989년부터 전 세계에서 600회 이상의 전도훈련 세미나를 진행해왔습니다.'
              : 'Over 600 evangelism training seminars worldwide since 1989.'}
          </p>

          <div className="flex items-center gap-4 p-5 gradient-border mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-2xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              600+
            </div>
            <div>
              <p className="font-bold text-lg text-[var(--color-text)]">
                {locale === 'ko' ? '총 600회 이상 전도훈련 세미나 진행' : 'Over 600 Evangelism Training Seminars'}
              </p>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {locale === 'ko'
                  ? '미국, 한국, 일본, 중국 등 전 세계'
                  : 'USA, Korea, Japan, China, and more'}
              </p>
            </div>
          </div>

          <h3 className="font-bold text-[var(--color-text-secondary)] mb-4">
            {locale === 'ko' ? '최근 세미나' : 'Recent Seminars'}
          </h3>
          <div className="space-y-3">
            {pastSeminars.map((sem) => (
              <div key={sem.num} className="flex items-center gap-4 p-3 glass-card glass-card-hover">
                <div className="w-10 h-10 glass-card flex items-center justify-center text-sm font-bold text-[var(--color-text-secondary)] flex-shrink-0">
                  {sem.num}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[var(--color-text)] text-sm">{locale === 'ko' ? sem.ko : sem.en}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {sem.date} &middot; {locale === 'ko' ? sem.koLoc : sem.enLoc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[var(--color-text-muted)] mt-4 text-center">
            {locale === 'ko'
              ? '* 1989년부터 현재까지 전 세계에서 600회 이상 세미나 진행'
              : '* Over 600 seminars worldwide since 1989'}
          </p>
        </section>

        {/* Contact */}
        <section className="mx-6 my-6 glass-card p-6 text-center">
          <h3 className="font-bold mb-2 text-[var(--color-text)]">{locale === 'ko' ? '문의하기' : 'Contact Us'}</h3>
          <p className="text-sm text-[var(--color-text-muted)] mb-3">
            {locale === 'ko' ? '세미나 관련 문의' : 'Seminar inquiries'}
          </p>
          <a href="mailto:boksupcho@gmail.com" className="text-[var(--color-primary-light)] font-medium hover:underline">
            boksupcho@gmail.com
          </a>
        </section>
      </main>
      <BottomNav locale={locale} />
    </>
  );
}
