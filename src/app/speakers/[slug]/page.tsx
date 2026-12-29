import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SpeakerDetailClient from './SpeakerDetailClient';
import { getSpeakerBySlug } from '../speakerData';

type SpeakerPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: SpeakerPageProps): Promise<Metadata> {
  const { slug } = await params;
  const speaker = getSpeakerBySlug(slug);

  return {
    title: speaker ? `${speaker.label} | DCCAI` : 'Speaker | DCCAI',
    description: speaker?.summary ?? 'DCCAI speaker profiles.',
  };
}

export default async function SpeakerPage({ params }: SpeakerPageProps) {
  const { slug } = await params;
  const speaker = getSpeakerBySlug(slug);

  if (!speaker) notFound();

  return <SpeakerDetailClient slug={slug} title={speaker.label} />;
}
