import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './speakers.module.css';
import { speakerEntries } from './speakerData';

export const metadata: Metadata = {
  title: 'Speaker Archive | DCCAI',
  description: 'Browse DCCAI speaker profiles by year, from 2016 through 2026.',
};

export default function SpeakersArchivePage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.kicker}>Speakers</p>
        <h1>Speakers by Year</h1>
        <p className={styles.summary}>Browse the speaker archive from 2016 through 2026.</p>
      </header>

      <section className={styles.archiveGrid} aria-label="Speaker years">
        {speakerEntries.map((speaker) => (
          <Link className={styles.archiveCard} href={speaker.route} key={speaker.slug}>
            <span className={styles.archiveYear}>{speaker.label}</span>
            <strong>{speaker.label}</strong>
            <p>{speaker.summary}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
