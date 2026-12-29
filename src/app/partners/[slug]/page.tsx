import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PartnerArchivePage, { type PartnerGroup } from './PartnerArchivePage';

const archivePartners: Record<string, PartnerGroup[]> = {
  'partner-2023': [
    {
      title: 'Presenting Partner',
      partners: [{ name: 'Google Cloud', image: '/assets/partner/Google-Cloud-200x73.webp' }],
    },
    {
      title: 'Premium Partners',
      partners: [
        { name: 'SymphonyAI Summit', image: '/assets/partner/symphony-ai.webp' },
        { name: 'Tata Communications', image: '/assets/partner/Tata-Communications.webp' },
      ],
    },
    {
      title: 'Associate Partners',
      partners: [
        { name: 'Archon', image: '/assets/partner/Archon.webp' },
        { name: 'Rubrik', image: '/assets/partner/Rubrik-200x73.webp' },
        { name: 'Sigma Byte', image: '/assets/partner/SigmaByte-1-100x73.webp' },
      ],
    },
  ],
  'partner-2024': [
    {
      title: 'Premium Partner',
      partners: [
        { name: 'Tata Communications', image: '/assets/partner/Tata-Communications.webp' },
      ],
    },
    {
      title: 'Associate Partner',
      partners: [
        { name: 'Archon', image: '/assets/partner/Archon.webp' },
        { name: 'IceWarp', image: '/assets/partner/Associate_Partners_5.png' },
        { name: 'INT', image: '/assets/partner/IndusNet.webp' },
        { name: 'Synersome Newedge', image: '/assets/partner/Syndrome-New-Edge.webp' },
      ],
    },
    {
      title: 'Partner',
      partners: [
        { name: 'Cloud 9 Infosystems', image: '/assets/partner/Cloud-9.webp' },
        { name: 'Harjai', image: '/assets/partner/Harjai.webp' },
        { name: 'iSecureNet', image: '/assets/partner/iSecureNet.webp' },
        { name: 'Dynamic Vishva', image: '/assets/partner/Dynamic-Vishva-2.webp' },
      ],
    },
  ],
  'partner-2025': [
    {
      title: 'Premium Partners',
      partners: [
        { name: 'Freshworks', image: '/assets/partner/Freshworks.webp' },
        { name: 'Juniper Redington', image: '/assets/partner/Juniper-Redington.webp' },
        { name: 'Lenovo', image: '/assets/partner/Lenovo.webp' },
      ],
    },
    {
      title: 'Associate Partners',
      partners: [
        { name: 'Adaptive Tattva', image: '/assets/partner/Adaptive.webp' },
        { name: 'Archon', image: '/assets/partner/Archon.webp' },
        { name: 'Barracuda', image: '/assets/partner/Barracuda.webp' },
        { name: 'Citadel Bio-Key', image: '/assets/partner/CITALDEL-BIO-Key.webp' },
      ],
    },
  ],
};

type PartnerArchiveRouteProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PartnerArchiveRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const year = slug.match(/^partner-(2023|2024|2025)$/)?.[1];

  return {
    title: year ? `Partners ${year} | DCCAI` : 'Partners | DCCAI',
    description: year ? `Meet the DCCAI ${year} partners.` : 'DCCAI partners.',
  };
}

export default async function PartnerArchiveRoute({ params }: PartnerArchiveRouteProps) {
  const { slug } = await params;
  const groups = archivePartners[slug];
  const year = slug.match(/^partner-(2023|2024|2025)$/)?.[1];

  if (!groups || !year) notFound();

  return <PartnerArchivePage year={year} groups={groups} />;
}
