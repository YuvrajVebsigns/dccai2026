export type SpeakerEntry = {
  slug: string;
  label: string;
  route: string;
  summary: string;
};

export const speakerEntries: SpeakerEntry[] = [2023, 2024, 2025, 2026].map((year) => ({
  slug: `speaker-${year}`,
  label: `Speaker ${year}`,
  route: `/speakers/speaker-${year}`,
  summary: `Featured speaker profiles from the ${year} edition.`,
}));

export function getSpeakerBySlug(slug: string) {
  return speakerEntries.find((entry) => entry.slug === slug);
}
