import type { Metadata } from 'next';
import WinnerDetailClient from './WinnerDetailClient';

export const metadata: Metadata = {
  title: 'Winners | DCCAI 2026',
  description: 'Meet the LeaderNext award winners.',
};

export default function WinnersPage() {
  return <WinnerDetailClient slug="winner-2026" />;
}
