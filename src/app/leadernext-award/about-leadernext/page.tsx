import type { Metadata } from 'next';
import { Award, CheckCircle, Search } from 'lucide-react';
import styles from './about-leadernext.module.css';

export const metadata: Metadata = {
  title: 'About LeaderNext | DCCAI 2026',
  description:
    'Learn about LeaderNext, its award selection process, and the eligibility criteria for 2026 applicants.',
};

const processSteps = [
  'Combining Data on achievements till date.',
  'Analyzing involvement in Associations and Industry groups.',
  'Random sampling of Social Media Engagement.',
  'Inputs from the executives themselves on the key achievements in the last 12 months.',
  'Undertaking leadership assessment to analyze interpersonal skills, emotional intelligence, and more.',
  'Shortlisted senior IT and digital executives will be interviewed by the panel of jurors to prepare a list of winners.',
];

const eligibility = [
  'A resident of India at the time of application.',
  'Valid documentation of current work experience and personal details.',
  'A minimum of 10 years of full-time work experience.',
  'Application only once per applicant permissible.',
  'Currently employed within a company or organization (self-employment is not eligible).',
  'Applicants reporting directly to the CIO/CDO/ICT Leader/Senior Most ICT Decision Maker of the organization can apply.',
  'Required permissions from current employer organization to be a part of LeaderNext 2026.',
];

export default function AboutLeaderNextPage() {
  return (
    <main className={styles.processPage}>
      <section className={styles.winnersDetailCard}>
        <span className={styles.winnersKicker}>About LeaderNext</span>
        <h1>LeaderNext Award</h1>
        <p className={styles.winnersDetailSummary}>
          A transformative platform honouring India’s brightest technology minds who are poised to
          take on CXO roles in the future.
        </p>
      </section>

      <section className={styles.processSection}>
        <div className={`${styles.processContainer} ${styles.processGrid}`}>
          <div className={`${styles.processCard} ${styles.largeCard}`}>
            <Award className={styles.processIcon} size={38} aria-hidden="true" />
            <h2>About LeaderNext</h2>
            <p>
              LeaderNext is a transformative and influential platform dedicated to honouring the
              brightest technology minds of our nation who are poised to take on CXO roles in the
              future.
              <br />
              India’s leading CIOs and Business Leaders play the lead role in the selection of the
              LeaderNext award winners. The LeaderNext jury members cumulatively represent rich
              leadership experience backed with technical and digital expertise and are entrusted to
              define the award selection criteria, interview candidates, and approve the list of
              winners.
            </p>
            <p>
              The jury evaluates and appraises candidates based on their career achievements,
              professional expertise, and leadership potential to join the C-Suite.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.processSection}>
        <div className={styles.processContainer}>
          <div className={styles.sectionHeading}>
            <span>How It Works</span>
            <h2>Complete Evaluation Process</h2>
          </div>

          <div className={styles.timeline}>
            {processSteps.map((step, index) => (
              <div className={styles.timelineItem} key={step}>
                <div className={styles.timelineNumber}>{String(index + 1).padStart(2, '0')}</div>
                <div className={styles.timelineContent}>
                  <Search size={22} aria-hidden="true" />
                  <p>{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.processSection} ${styles.eligibilitySection}`}>
        <div className={styles.processContainer}>
          <div className={styles.sectionHeading}>
            <span>Eligibility Criteria</span>
            <h2>LeaderNext 2026 Applicants</h2>
          </div>

          <div className={styles.eligibilityGrid}>
            {eligibility.map((item) => (
              <div className={styles.eligibilityCard} key={item}>
                <CheckCircle size={22} aria-hidden="true" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
