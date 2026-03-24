import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { getTranslations } from '@/lib/i18n';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

export default function HomePage({ locale }: { locale: Locale }) {
  const t = getTranslations(locale);
  const prefix = locale === 'en' ? '/en' : '';

  return (
    <>
      <Header locale={locale} />
      <main className="pb-20 md:pb-0">
        {/* Hero */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-[120px] pb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--color-bg)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.3),transparent)]" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-primary)]/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--color-accent)]/20 rounded-full blur-[128px]" />

          <div className="max-w-4xl relative z-10">
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] mb-8">
              <span className="w-2 h-2 bg-[var(--color-success)] rounded-full animate-pulse" />
              Christ Witness Mission &middot; 1989
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6">
              <span className="text-[var(--color-text)]">{t.home.heroTitle.split('\n')[0]}</span>
              <br />
              <span className="gradient-text">{t.home.heroTitle.split('\n')[1]}</span>
            </h1>

            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-xl mx-auto mb-10 leading-relaxed">
              {t.home.heroSubtitle}
              <br />
              <span className="text-[var(--color-text-secondary)]">
                {locale === 'ko'
                  ? 'CWM은 복음으로 예수님 사랑을 전하는 공동체입니다.'
                  : 'CWM is a community that shares the love of Jesus through the Gospel.'}
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-16">
              <Link href={`${prefix}/training/4min`} className="btn-primary inline-flex items-center justify-center gap-2">
                {locale === 'ko' ? '4분만에 전하는 복음' : 'The Gospel in 4 minutes'}
                <span>&rarr;</span>
              </Link>
              <Link href={`${prefix}/training/seminar`} className="btn-secondary inline-flex items-center justify-center gap-2">
                {locale === 'ko' ? '세미나 신청' : 'Apply for Seminar'}
              </Link>
            </div>

            {/* Stats */}
            <div className="flex justify-center gap-8 md:gap-16 flex-wrap">
              {[
                { label: t.home.statTraining, value: t.home.statTrainingValue },
                { label: t.home.statLanguages, value: t.home.statLanguagesValue },
                { label: t.home.statGlobal, value: t.home.statGlobalValue },
              ].map((stat) => (
                <div key={stat.label} className="text-center px-4">
                  <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">{stat.label}</p>
                  <p className="text-4xl md:text-5xl font-extrabold text-[var(--color-text)]">{stat.value}</p>
                </div>
              ))}
            </div>

            <Link
              href={`${prefix}/about`}
              className="inline-flex items-center gap-3 mt-12 px-6 py-4 glass-card glass-card-hover text-sm font-medium text-[var(--color-text-secondary)] group"
            >
              <span className="text-2xl">{'\uD83E\uDDD0'}</span>
              <span>{locale === 'ko' ? 'CWM이 궁금하신가요?' : 'Want to know more about CWM?'}</span>
              <span className="text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] group-hover:translate-x-1 transition-all">&rarr;</span>
            </Link>
          </div>
        </section>

        {/* Ministry Cards */}
        <section className="py-24 px-6 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(139,92,246,0.08),transparent)]" />
          <div className="max-w-6xl mx-auto relative z-10">
            <div className="mb-16 text-center">
              <p className="text-sm font-semibold text-[var(--color-primary-light)] uppercase tracking-[0.2em] mb-4">
                {locale === 'ko' ? '주요 사역' : 'Main Ministries'}
              </p>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4 text-[var(--color-text)]">
                {locale === 'ko' ? '복음으로 세상을 변화시킵니다' : 'Transforming the World through the Gospel'}
              </h2>
              <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
                {locale === 'ko'
                  ? 'CWM은 전도훈련, 전도지 제작, 바울전도단 설립을 통해 복음 전파 사역을 감당하고 있습니다.'
                  : 'CWM carries out Gospel ministry through evangelism training, tract production, and the Paul Evangelism Team.'}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Seminar Card */}
              <div className="glass-card glass-card-hover p-8 group">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 glass-card flex items-center justify-center text-3xl">{'\uD83D\uDCDA'}</div>
                  <span className="text-xs font-semibold text-[var(--color-primary-light)] bg-[var(--color-bg-accent)] px-3 py-1.5 rounded-full">
                    {locale === 'ko' ? '핵심 사역' : 'Core Ministry'}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-[var(--color-text)]">{t.home.ministrySeminarTitle}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                  {locale === 'ko'
                    ? '지도자와 평신도를 대상으로 체계적인 전도훈련을 진행합니다. 전도가 몸에 배도록 실전 중심으로 훈련합니다.'
                    : 'We conduct systematic evangelism training for leaders and laypeople, with hands-on practice-based training.'}
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {locale === 'ko' ? '결신전도와 관계전도 방법' : 'Decision and relational evangelism'}
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {locale === 'ko' ? '짧은 시간 안에 복음 제시하기' : 'Presenting the Gospel in a short time'}
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {locale === 'ko' ? '실전 연습과 피드백' : 'Practical exercises and feedback'}
                  </li>
                </ul>
              </div>

              {/* Tract Card */}
              <div className="glass-card glass-card-hover p-8 group">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 glass-card flex items-center justify-center text-3xl">{'\uD83D\uDCC4'}</div>
                  <span className="text-xs font-semibold text-[var(--color-primary-light)] bg-[var(--color-bg-accent)] px-3 py-1.5 rounded-full">
                    {locale === 'ko' ? '30여개 언어' : '30+ Languages'}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-[var(--color-text)]">{t.home.ministryTractTitle}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                  {locale === 'ko'
                    ? '30여개 이상의 언어로 전도지를 번역하고 보급합니다. 4000만부 이상의 전도지가 전 세계로 배포되었습니다.'
                    : 'We translate and distribute tracts in over 30 languages. Over 40 million tracts have been distributed worldwide.'}
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {t.home.ministrySeminarDesc}
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {t.home.ministryTractSub}
                  </li>
                </ul>
              </div>

              {/* Paul Team Card */}
              <div className="glass-card glass-card-hover p-8 group">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 glass-card flex items-center justify-center text-3xl">{'\uD83D\uDC65'}</div>
                  <span className="text-xs font-semibold text-[var(--color-primary-light)] bg-[var(--color-bg-accent)] px-3 py-1.5 rounded-full">
                    {locale === 'ko' ? '2개 지부' : '2 Branches'}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-[var(--color-text)]">{t.home.ministryPaulTitle}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                  {locale === 'ko'
                    ? '각 지역과 교회에 전도단을 조직하여 지속적인 전도 사역을 지원합니다.'
                    : 'We organize evangelism teams in communities and churches to support sustained evangelism ministries.'}
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {t.home.ministryPaulDesc}
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {t.home.ministryPaulSub}
                  </li>
                </ul>
              </div>

              {/* CWM Key Evangelism Card */}
              <div className="glass-card glass-card-hover p-8 group">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 glass-card flex items-center justify-center text-3xl">{'\u23F1\uFE0F'}</div>
                  <span className="text-xs font-semibold text-[var(--color-primary-light)] bg-[var(--color-bg-accent)] px-3 py-1.5 rounded-full">
                    {locale === 'ko' ? '핵심' : 'Core'}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-[var(--color-text)]">{t.home.ministryFourMinTitle}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">{t.home.ministryFourMinDesc}</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {locale === 'ko' ? '매뉴얼 PDF 및 오디오' : 'Manual PDF and Audio'}
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {locale === 'ko' ? '5가지 Case 영상' : '5 Case Videos'}
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-success)]">&#10003;</span>
                    {locale === 'ko' ? '다국어 자료 제공' : 'Multilingual resources'}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Resources / Order */}
        <section className="py-24 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-sm font-semibold text-[var(--color-primary-light)] uppercase tracking-[0.2em] mb-4">
                {locale === 'ko' ? '전도 자료' : 'Resources'}
              </p>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-[var(--color-text)]">
                {locale === 'ko' ? '전도 자료 주문하기' : 'Order Evangelism Resources'}
              </h2>
              <p className="text-lg text-[var(--color-text-secondary)] max-w-xl mx-auto">
                {locale === 'ko'
                  ? '복음을 전하는데 필요한 전도지와 자료를 주문하실 수 있습니다. 박스 단위부터 대량 주문까지 가능합니다.'
                  : 'Order tracts and resources for sharing the Gospel. Box and bulk orders available.'}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <Link href={`${prefix}/training/4min#manual`} className="glass-card glass-card-hover overflow-hidden group cursor-pointer block">
                <div className="aspect-[3/4] bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg)] flex items-center justify-center text-6xl relative">
                  <span className="group-hover:scale-110 transition-transform">{'\uD83D\uDCC4'}</span>
                  <span className="absolute top-3 right-3 bg-[var(--color-primary)] text-white text-xs font-semibold px-2 py-1 rounded-lg">PDF</span>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-[var(--color-text)] mb-1">{locale === 'ko' ? '4P 전도지' : '4P Tract'}</h4>
                  <p className="text-sm text-[var(--color-text-muted)]">{locale === 'ko' ? '한국어' : 'Korean'}</p>
                </div>
              </Link>

              <Link href={`${prefix}/training/4min#manual`} className="glass-card glass-card-hover overflow-hidden group cursor-pointer block">
                <div className="aspect-[3/4] bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg)] flex items-center justify-center text-6xl relative">
                  <span className="group-hover:scale-110 transition-transform">{'\uD83D\uDCD8'}</span>
                  <span className="absolute top-3 right-3 bg-[var(--color-primary)] text-white text-xs font-semibold px-2 py-1 rounded-lg">PDF</span>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-[var(--color-text)] mb-1">{locale === 'ko' ? '8P 만화 전도지' : '8P Cartoon Tract'}</h4>
                  <p className="text-sm text-[var(--color-text-muted)]">{locale === 'ko' ? '한국어' : 'Korean'}</p>
                </div>
              </Link>

              <Link href={`${prefix}/training/4min#mp3`} className="glass-card glass-card-hover overflow-hidden group cursor-pointer block">
                <div className="aspect-[3/4] bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg)] flex items-center justify-center text-6xl relative">
                  <span className="group-hover:scale-110 transition-transform">{'\uD83C\uDFA7'}</span>
                  <span className="absolute top-3 right-3 bg-[var(--color-primary)] text-white text-xs font-semibold px-2 py-1 rounded-lg">MP3</span>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-[var(--color-text)] mb-1">{t.home.resourcesAudio}</h4>
                  <p className="text-sm text-[var(--color-text-muted)]">{locale === 'ko' ? '5개 케이스' : '5 Cases'}</p>
                </div>
              </Link>

              <Link href={`${prefix}/training/4min#videos`} className="glass-card glass-card-hover overflow-hidden group cursor-pointer block">
                <div className="aspect-[3/4] bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg)] flex items-center justify-center text-6xl relative">
                  <span className="group-hover:scale-110 transition-transform">{'\uD83C\uDFAC'}</span>
                  <span className="absolute top-3 right-3 bg-[var(--color-primary)] text-white text-xs font-semibold px-2 py-1 rounded-lg">Video</span>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-[var(--color-text)] mb-1">{t.home.resourcesVideo}</h4>
                  <p className="text-sm text-[var(--color-text-muted)]">{locale === 'ko' ? '5개 케이스' : '5 Cases'}</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(139,92,246,0.2),transparent)]" />
          <div className="max-w-xl mx-auto text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[var(--color-text)]">
              {locale === 'ko' ? '지금 바로 시작하세요' : 'Start Right Now'}
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] mb-8">
              {locale === 'ko'
                ? '복음을 전하는 일은 내일로 미룰 수 없습니다. 오늘, 바로 지금 시작하세요.'
                : 'Sharing the Gospel cannot be postponed. Start today, right now.'}
            </p>
            <Link href={`${prefix}/training/seminar`} className="btn-primary inline-flex items-center justify-center gap-2">
              {locale === 'ko' ? '세미나 신청하기' : 'Apply for Seminar'}
              <span>&rarr;</span>
            </Link>
          </div>
        </section>
      </main>
      <BottomNav locale={locale} />
    </>
  );
}
