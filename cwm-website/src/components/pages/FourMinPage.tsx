import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { getTranslations } from '@/lib/i18n';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

const videoUrls = [
  { case: 'Case 1', label: 'Case 1 동영상', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/8.-case-1-동영상.mp4' },
  { case: 'Case 2', label: 'Case 2 동영상', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/9.-case-2-동영상.mp4' },
  { case: 'Case 3', label: 'Case 3 동영상', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/10.-case-3-동영상.mp4' },
  { case: 'Case 4', label: 'Case 4 동영상', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/11.-case-4-동영상.mp4' },
  { case: 'Case 5', label: 'Case 5 동영상', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/12.-case-5-동영상.mp4' },
];

const audioUrls = [
  { case: 'Case 1', duration: '3:45', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/3.-case-1-Mp3.mp3' },
  { case: 'Case 2', duration: '4:12', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/4.-case-2-Mp3.mp3' },
  { case: 'Case 3', duration: '3:58', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/5.-case-3-Mp3.mp3' },
  { case: 'Case 4', duration: '4:05', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/6.-Case-4-Mp3.mp3' },
  { case: 'Case 5', duration: '3:52', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/7.-case-5-Mp3.mp3' },
];

const manualPdfs = [
  {
    key: '4p',
    url: 'http://cwmcenter.net/wp-content/uploads/2021/11/4P-Korean731.pdf',
    koLabel: '4P 전도지',
    enLabel: '4P Tract',
    koDesc: '성인용 4페이지 전도지',
    enDesc: '4-page adult tract',
  },
  {
    key: '8p',
    url: 'http://cwmcenter.net/wp-content/uploads/2021/11/만화_8p_Korean_일반용.pdf',
    koLabel: '8P 만화 전도지',
    enLabel: '8P Cartoon Tract',
    koDesc: '만화 버전 8페이지 전도지',
    enDesc: '8-page cartoon version tract',
  },
  {
    key: 'manual',
    url: 'http://cwmcenter.net/wp-content/uploads/2021/11/만화-4분전도-매뉴얼-일반용.pdf',
    koLabel: 'CWM 요점전도 매뉴얼',
    enLabel: 'CWM Key Evangelism Manual',
    koDesc: 'CWM 요점전도 방법 안내서',
    enDesc: 'CWM Key Evangelism guide',
  },
  {
    key: 'case',
    url: 'http://cwmcenter.net/wp-content/uploads/2021/04/2.-4분전도의-여러-가지-case-매뉴얼.pdf',
    koLabel: 'Case 매뉴얼',
    enLabel: 'Case Manual',
    koDesc: '여러 가지 전도 상황별 매뉴얼',
    enDesc: 'Manual for various evangelism scenarios',
  },
];

const multiLangResources = [
  {
    lang: 'English',
    flag: '\uD83C\uDDFA\uD83C\uDDF8',
    items: [
      { type: 'pdf', label: '4P 전도지', enLabel: '4P Tract', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/1.-Enlgish-4p-전도지.pdf' },
      { type: 'pdf', label: 'CWM 요점전도 매뉴얼', enLabel: 'CWM Key Evangelism Manual', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/2.-4분전도-매뉴얼.pdf' },
      { type: 'pdf', label: '8P 만화 전도지', enLabel: '8P Cartoon Tract', url: 'http://cwmcenter.net/wp-content/uploads/2021/11/만화-8P-English-일반용.pdf' },
      { type: 'mp3', label: '매뉴얼 녹음', enLabel: 'Manual Recording', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/3.-4Minutes-Manual-Recording.mp3' },
    ],
  },
  {
    lang: 'Japanese',
    flag: '\uD83C\uDDEF\uD83C\uDDF5',
    items: [
      { type: 'pdf', label: 'CWM 요점전도 매뉴얼', enLabel: 'CWM Key Evangelism Manual', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/2.-Japanese-4분전도-매뉴얼.pdf' },
    ],
  },
  {
    lang: 'Chinese (\u7B80\u4F53)',
    flag: '\uD83C\uDDE8\uD83C\uDDF3',
    items: [
      { type: 'pdf', label: '4P 전도지', enLabel: '4P Tract', url: 'http://cwmcenter.net/wp-content/uploads/2021/11/1.-중국한장-4p-간체-전도지.pdf' },
      { type: 'pdf', label: 'CWM 요점전도 매뉴얼', enLabel: 'CWM Key Evangelism Manual', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/2.-4분전도-매뉴얼-2.pdf' },
      { type: 'mp3', label: '매뉴얼 녹음', enLabel: 'Manual Recording', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/3.-4Minutes-Manual-Recording-2.mp3' },
    ],
  },
  {
    lang: 'Spanish',
    flag: '\uD83C\uDDEA\uD83C\uDDF8',
    items: [
      { type: 'pdf', label: 'CWM 요점전도 매뉴얼', enLabel: 'CWM Key Evangelism Manual', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/2.-4분전도-매뉴얼-1.pdf' },
      { type: 'mp3', label: '매뉴얼 녹음', enLabel: 'Manual Recording', url: 'http://cwmcenter.net/wp-content/uploads/2021/04/3.-4Minutes-Manual-Recording-1.mp3' },
    ],
  },
];

export default function FourMinPage({ locale }: { locale: Locale }) {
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
            <span className="text-5xl md:text-6xl mb-4">{'\u23F1\uFE0F'}</span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-[var(--color-text)]">{t.fourMin.title}</h1>
            <p className="text-lg text-[var(--color-text-secondary)]">
              {locale === 'ko' ? '짧은 시간 안에 복음의 핵심을 명확하게' : 'Clearly presenting the core of the Gospel in a short time'}
            </p>
          </div>
        </section>

        {/* What is CWM Key Evangelism */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8 scroll-mt-24">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83D\uDCA1'}</span>{t.fourMin.whatIsTitle}
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            {locale === 'ko'
              ? '마음이 열리는 결정적 순간을 놓치지 않고, 짧은 시간 안에 복음의 핵심을 명확하게 제시하여 예수님을 영접하도록 돕는 전도 방법입니다.'
              : t.fourMin.whatIsDesc}
          </p>
        </section>

        {/* Videos */}
        <section id="videos" className="mx-6 my-6 glass-card p-6 md:p-8 scroll-mt-24">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83C\uDFAC'}</span>{locale === 'ko' ? 'CWM 요점전도 영상' : 'CWM Key Evangelism Videos'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {videoUrls.map((v, i) => (
              <a
                key={v.case}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover overflow-hidden group"
              >
                <div className="aspect-video bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg)] flex items-center justify-center relative">
                  <span className="text-4xl group-hover:scale-110 transition-transform">{'\u25B6\uFE0F'}</span>
                  <span className="absolute top-2 left-2 bg-[var(--color-primary)] text-white text-xs font-bold px-2 py-1 rounded-lg">
                    Case {i + 1}
                  </span>
                </div>
                <div className="p-3">
                  <h4 className="text-sm font-medium text-[var(--color-text)] line-clamp-2">{v.label}</h4>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* MP3 Audio */}
        <section id="mp3" className="mx-6 my-6 glass-card p-6 md:p-8 scroll-mt-24">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83C\uDFA7'}</span>{locale === 'ko' ? 'CWM 요점전도 MP3' : 'CWM Key Evangelism MP3'}
          </h2>
          <div className="space-y-3">
            {audioUrls.map((a) => (
              <a
                key={a.case}
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass-card glass-card-hover group"
              >
                <div className="w-12 h-12 glass-card flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {'\uD83C\uDFA7'}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-[var(--color-text)] truncate">{a.case}</h4>
                  <p className="text-sm text-[var(--color-text-muted)]">{a.duration}</p>
                </div>
                <span className="text-[var(--color-primary-light)] group-hover:translate-x-1 transition-transform">&rarr;</span>
              </a>
            ))}
          </div>
        </section>

        {/* Manual PDFs */}
        <section id="manual" className="mx-6 my-6 glass-card p-6 md:p-8 scroll-mt-24">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83D\uDCC4'}</span>{locale === 'ko' ? 'CWM 요점전도 매뉴얼' : 'CWM Key Evangelism Manual'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {manualPdfs.map((pdf) => (
              <a
                key={pdf.key}
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover p-4 text-center group"
              >
                <div className="w-12 h-12 mx-auto mb-3 glass-card flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {'\uD83D\uDCC4'}
                </div>
                <h4 className="font-semibold text-sm text-[var(--color-text)] mb-1">
                  {locale === 'ko' ? pdf.koLabel : pdf.enLabel}
                </h4>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {locale === 'ko' ? pdf.koDesc : pdf.enDesc}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Multilingual Resources */}
        <section className="mx-6 my-6 glass-card p-6 md:p-8 scroll-mt-24">
          <h2 className="flex items-center gap-3 text-xl font-bold mb-4 text-[var(--color-text)]">
            <span className="text-2xl">{'\uD83C\uDF0D'}</span>{t.fourMin.multiLangTitle}
          </h2>
          <div className="space-y-3">
            {multiLangResources.map((res) => (
              <div key={res.lang} className="glass-card p-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{res.flag}</span>
                  <h4 className="font-semibold text-[var(--color-text)]">{res.lang}</h4>
                </div>
                <div className="space-y-2">
                  {res.items.map((item, i) => (
                    <a
                      key={i}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-2 glass-card glass-card-hover group text-sm"
                    >
                      <span>{item.type === 'mp3' ? '\uD83C\uDFA7' : '\uD83D\uDCC4'}</span>
                      <span className="flex-1 text-[var(--color-text-secondary)]">
                        {locale === 'ko' ? item.label : item.enLabel}
                      </span>
                      <span className="text-[var(--color-primary-light)] group-hover:translate-x-1 transition-transform">&rarr;</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Button */}
        <div className="px-6 py-8">
          <Link
            href={`${prefix}/training/seminar`}
            className="inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 cursor-pointer bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-white px-8 py-4 text-lg w-full"
          >
            {locale === 'ko' ? '전도세미나 신청하기' : 'Apply for Seminar'} &rarr;
          </Link>
        </div>
      </main>
      <BottomNav locale={locale} />
    </>
  );
}
