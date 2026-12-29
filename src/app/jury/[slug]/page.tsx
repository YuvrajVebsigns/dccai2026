import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JuryDetailClient from './JuryDetailClient';

type JuryPageProps = {
  params: Promise<{ slug: string }>;
};

function isSupportedJurySlug(slug: string) {
  return /^jury-(2023|2024|2025|2026)$/i.test(slug);
}

export async function generateMetadata({ params }: JuryPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!isSupportedJurySlug(slug)) {
    return { title: 'Jury | DCCAI' };
  }

  const year = slug.slice(-4);

  return {
    title: `Jury ${year} | DCCAI`,
    description: `Meet the DCCAI ${year} jury members.`,
  };
}

export default async function JuryYearPage({ params }: JuryPageProps) {
  const { slug } = await params;

  if (!isSupportedJurySlug(slug)) notFound();

  return <JuryDetailClient slug={slug} />;
}
