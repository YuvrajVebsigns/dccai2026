import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PartnerArchivePage from './PartnerArchivePage';

type PartnerArchiveRouteProps = {
  params: Promise<{ slug: string }>;
};

function getPartnerYear(slug: string): string | null {
  return slug.match(/^partner-(2023|2024|2025)$/)?.[1] ?? null;
}

export async function generateMetadata({ params }: PartnerArchiveRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const year = getPartnerYear(slug);

  return {
    title: year ? `Partners ${year} | DCCAI` : 'Partners | DCCAI',
    description: year ? `Meet the DCCAI ${year} partners.` : 'DCCAI partners.',
  };
}

export default async function PartnerArchiveRoute({ params }: PartnerArchiveRouteProps) {
  const { slug } = await params;
  const year = getPartnerYear(slug);

  if (!year) notFound();

  return <PartnerArchivePage year={year} />;
}
