'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import type { Locale } from '@/lib/i18n';

export default function Header({ locale }: { locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : '';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: `${prefix}/about`, label: locale === 'ko' ? 'CWM' : 'CWM' },
    { href: `${prefix}/training/4min`, label: locale === 'ko' ? '요점전도' : 'Key Evangelism' },
    { href: `${prefix}/training/seminar`, label: locale === 'ko' ? '전도세미나' : 'Seminar' },
    { href: `${prefix}/paul-team`, label: locale === 'ko' ? '바울전도단' : 'Paul Team' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--color-bg)]/90 backdrop-blur-xl border-b border-[var(--color-border)] shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href={`${prefix}/`} className="flex items-center gap-2 group">
          <Image src="/cwm_logo.png" alt="CWM" width={36} height={36} className="rounded-full" />
          <span className="text-xl font-bold tracking-tight text-[var(--color-text)]">CWM</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg-card)] rounded-full transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Link
              href="/"
              className={`px-2 py-1 text-sm font-medium rounded-lg transition-all ${
                locale === 'ko'
                  ? 'bg-[var(--color-bg-accent)] text-[var(--color-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
              }`}
              title={locale === 'ko' ? '한국어' : 'Korean'}
            >
              {'\uD83C\uDDF0\uD83C\uDDF7'}
            </Link>
            <Link
              href="/en"
              className={`px-2 py-1 text-sm font-medium rounded-lg transition-all ${
                locale === 'en'
                  ? 'bg-[var(--color-bg-accent)] text-[var(--color-primary)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
              }`}
              title={locale === 'en' ? 'English' : '영어'}
            >
              {'\uD83C\uDDFA\uD83C\uDDF8'}
            </Link>
          </div>
          <Link
            href={`${prefix}/training/seminar`}
            className="hidden sm:inline-flex px-5 py-2.5 bg-[var(--color-primary)] text-white text-sm font-semibold rounded-full hover:bg-[var(--color-primary-dark)] hover:shadow-md transition-all"
          >
            {locale === 'ko' ? '세미나 신청' : 'Apply for Seminar'}
          </Link>
        </div>
      </div>
    </header>
  );
}
