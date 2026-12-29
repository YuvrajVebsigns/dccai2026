'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './partners.module.css';

export type PartnerGroup = {
  title: string;
  partners: {
    name: string;
    image: string;
  }[];
};

function PartnerLogo({ name, image }: { name: string; image: string }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <span className={styles.partnerNameFallback} role="img" aria-label={name}>
        {name}
      </span>
    );
  }

  return (
    <Image
      src={image}
      alt={name}
      width={320}
      height={150}
      className={styles.partnerLogo}
      unoptimized
      onError={() => setImageFailed(true)}
    />
  );
}

export default function PartnerArchivePage({
  year,
  groups,
}: {
  year: string;
  groups: PartnerGroup[];
}) {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Partners</p>
        <h1>Partners {year}</h1>
      </section>

      <section className={styles.partnerSection}>
        <div className={styles.container}>
          {groups.map((group) => (
            <section className={styles.group} key={group.title}>
              <h2 className={styles.categoryTitle}>{group.title}</h2>
              <div className={styles.grid}>
                {group.partners.map((partner) => (
                  <article className={styles.logoCard} key={partner.name}>
                    <PartnerLogo name={partner.name} image={partner.image} />
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
