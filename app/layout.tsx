import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = {
  title: 'Dealbreaker | Compatibility starts with honesty',
  description:
    'Dealbreaker helps people understand their core values, preferences and compatibility before things get complicated.',
  icons: {
    icon: '/images/dealbreaker-splash.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
