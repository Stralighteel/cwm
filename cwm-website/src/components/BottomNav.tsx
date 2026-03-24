'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/lib/i18n';

export default function BottomNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const prefix = locale === 'en' ? '/en' : '';

  const navItems = [
    { href: `${prefix}/`, label: locale === 'ko' ? '홈' : 'Home', emoji: '\uD83C\uDFE0' },
    { href: `${prefix}/training/4min`, label: locale === 'ko' ? '요점전도' : 'Key Evangelism', emoji: '\u23F1\uFE0F' },
    { href: `${prefix}/training/seminar`, label: locale === 'ko' ? '전도세미나' : 'Seminar', emoji: '\uD83D\uDCC5' },
    { href: `${prefix}/paul-team`, label: locale === 'ko' ? '바울전도단' : 'Paul Team', emoji: '\uD83D\uDE80' },
  ];

  function isActive(href: string) {
    if (href === `${prefix}/`) {
      return pathname === href || pathname === `${prefix}`;
    }
    return pathname.startsWith(href);
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--color-bg)]/90 backdrop-blur-xl border-t border-[var(--color-border)] z-50">
      <div className="flex justify-around pb-[env(safe-area-inset-bottom)]">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center min-w-[64px] min-h-[56px] text-[11px] font-medium transition-all ${
                active
                  ? 'text-[var(--color-primary-light)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
              }`}
            >
              <span className={`text-[22px] mb-0.5 ${active ? 'scale-110' : ''} transition-transform`}>
                {item.emoji}
              </span>
              <span className={active ? 'font-bold' : ''}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
