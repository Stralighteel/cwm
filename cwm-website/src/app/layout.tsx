import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CWM - Christ Witness Mission | 전도훈련 선교기관',
  description:
    'CWM은 1989년 설립된 초교파 전도훈련 선교기관입니다. 전도훈련 세미나, 전도지 제작, 바울전도단 사역을 통해 복음을 전합니다.',
  openGraph: {
    title: 'CWM - Christ Witness Mission',
    description: '전도는 내 삶의 목적, 존재 이유다!',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
