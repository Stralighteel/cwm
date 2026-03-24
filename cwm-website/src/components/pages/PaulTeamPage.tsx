import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { getTranslations } from '@/lib/i18n';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

export default function PaulTeamPage({ locale }: { locale: Locale }) {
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
            <span className="text-5xl md:text-6xl mb-4">{'\uD83D\uDE80'}</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-[var(--color-text)]">{t.paulTeam.title}</h1>
            <p className="text-lg text-[var(--color-text-secondary)]">
              {locale === 'ko' ? '내 생활 현장에서 복음을 전하는 전도팀' : 'Evangelism teams sharing the Gospel in everyday life'}
            </p>
          </div>
        </section>

        {/* What is Paul Team */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\u271D\uFE0F'}</span>{t.paulTeam.whatIsTitle}
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
            {locale === 'ko'
              ? '바울전도단은 CWM 전도훈련을 수료한 분들이 각 지역과 교회에서 정기적으로 전도활동을 하는 공동체입니다. 사도 바울처럼 어디서든 복음을 전하고, 서로 격려하며 전도의 삶을 이어가고 있습니다.'
              : t.paulTeam.whatIsDesc}
          </p>

          <div className="glass-card p-5 mt-6">
            <h3 className="text-sm font-bold text-[var(--color-text-muted)] uppercase tracking-wide mb-3">
              {locale === 'ko' ? 'CWM 3대 사역' : 'CWM Three Ministries'}
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent-blue)] text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                <div>
                  <span className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '전도훈련' : 'Evangelism Training'}</span>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {locale === 'ko' ? '지도자/평신도 대상 600회 이상 세미나 진행' : '600+ seminars for leaders and laypeople'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-[var(--color-success)] to-emerald-400 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                <div>
                  <span className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '전도지 제작' : 'Tract Production'}</span>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {locale === 'ko' ? '30여개 언어로 번역, 4000만부 이상 보급' : 'Translated in 30+ languages, 40M+ copies distributed'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-[var(--color-accent)] to-pink-400 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                <div>
                  <span className="font-semibold text-[var(--color-text)]">{locale === 'ko' ? '바울전도단 설립' : 'Paul Evangelism Team'}</span>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {locale === 'ko' ? '각 지역/교회에 전도단 조직 및 지원' : 'Organizing and supporting teams in communities and churches'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Active Teams */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83C\uDF0D'}</span>{locale === 'ko' ? '활동 중인 바울전도단' : 'Active Paul Evangelism Teams'}
          </h2>
          <div className="grid gap-4">
            <div className="flex items-start gap-4 p-4 glass-card glass-card-hover">
              <div className="w-12 h-12 glass-card flex items-center justify-center text-2xl flex-shrink-0">{'\uD83C\uDDFA\uD83C\uDDF8'}</div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-[var(--color-text)]">{locale === 'ko' ? '미국 LA 바울전도단' : 'USA LA Paul Evangelism Team'}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">Los Angeles, CA</p>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                  {locale === 'ko' ? 'LA 지역 매주 정기 전도 활동' : 'Weekly evangelism activities in LA area'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 glass-card glass-card-hover">
              <div className="w-12 h-12 glass-card flex items-center justify-center text-2xl flex-shrink-0">{'\uD83C\uDDF0\uD83C\uDDF7'}</div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-[var(--color-text)]">{locale === 'ko' ? '한국 바울전도단' : 'Korea Paul Evangelism Team'}</h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {locale === 'ko' ? '서울, 천안, 남양주 등' : 'Seoul, Cheonan, Namyangju, etc.'}
                </p>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                  {locale === 'ko' ? '전국 각 지역에서 활발히 활동 중' : 'Active across the nation'}
                </p>
              </div>
            </div>
          </div>
          <p className="text-sm text-[var(--color-text-muted)] mt-6 text-center">
            {locale === 'ko'
              ? '* 새로운 지역에서도 바울전도단이 설립되고 있습니다'
              : '* Paul Evangelism Teams are being established in new areas'}
          </p>
        </section>

        {/* Prayer */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8 relative overflow-hidden border-l-4 border-l-amber-500">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-50 rounded-[var(--radius-xl)] -z-10" />
          <div className="relative">
            <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-amber-600">
              <span className="text-2xl">{'\uD83D\uDE4F'}</span>{locale === 'ko' ? '전도 나가기 전 기도문' : 'Prayer Before Evangelism'}
            </h2>
            <p className="text-sm text-amber-700/80 mb-4">
              {locale === 'ko' ? '전도를 나가기 전 함께 드리는 기도입니다.' : 'A prayer we share before going out to evangelize.'}
            </p>
            <div className="bg-white/80 rounded-xl p-5 border border-amber-200">
              <p className="text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-line">
                {locale === 'ko'
                  ? `하나님 아버지,
오늘 전도의 현장으로 나아갑니다.

주님, 저희의 입술을 열어주시고
성령의 능력으로 담대히 복음을 전하게 하소서.

오늘 만날 모든 영혼들의 마음을
주님께서 미리 예비해 주시고,
복음을 듣고 받아들일 수 있는
열린 마음을 허락해 주소서.

저희가 하는 말이 아니라
성령님께서 역사하시는 능력의 말씀이 되게 하시고,
모든 영광을 오직 주님께 돌립니다.

예수 그리스도의 이름으로 기도합니다.
아멘.`
                  : `Our Loving Heavenly Father,
Today we go out to the field of evangelism.

Lord, open our lips
and grant us boldness to share the Gospel through the power of the Holy Spirit.

Prepare the hearts of all the souls we will meet today,
and grant them open hearts
to hear and receive the Gospel.

Let it not be our words
but the powerful Word through which the Holy Spirit works,
and we give all glory to You alone.

In the name of Jesus Christ we pray.
Amen.`}
              </p>
            </div>
            <div className="mt-4 text-center">
              <span className="text-xs text-amber-600/60 italic">
                {locale === 'ko' ? '* 출처: CWM 전도훈련 자료' : '* Source: CWM Evangelism Training Materials'}
              </span>
            </div>
          </div>
        </section>

        {/* Join CTA */}
        <section className="mx-6 my-8">
          <div className="gradient-border p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 rounded-[var(--radius-xl)]" />
            <div className="relative">
              <h2 className="text-2xl font-bold mb-3 text-[var(--color-text)]">
                {locale === 'ko' ? '바울전도단에 함께하세요' : 'Join the Paul Evangelism Team'}
              </h2>
              <p className="text-[var(--color-text-secondary)] mb-6 max-w-md mx-auto">
                {locale === 'ko'
                  ? '전도훈련 세미나를 수료하시면 바울전도단에 참여하실 수 있습니다.'
                  : 'Anyone who has completed a CWM Evangelism Training Seminar can join.'}
              </p>
              <Link
                href={`${prefix}/training/seminar`}
                className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 cursor-pointer bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-white px-8 py-4 text-lg"
              >
                {t.paulTeam.joinCta} &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="mx-6 my-6 glass-card p-6 text-center">
          <h3 className="font-bold mb-2 text-[var(--color-text)]">{locale === 'ko' ? '문의하기' : 'Contact Us'}</h3>
          <p className="text-sm text-[var(--color-text-muted)] mb-3">
            {locale === 'ko' ? '바울전도단 설립 및 참여 문의' : 'Inquiries about joining or establishing a Paul Team'}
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
