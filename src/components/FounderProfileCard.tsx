import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import FounderLinkedInLink from '@/components/FounderLinkedInLink';

export default function FounderProfileCard() {
  return (
    <div className="founder-profile-card">
      <div className="founder-profile-card-top">
        <div className="founder-profile-card-name">
          <h3>Anoop Mathur</h3>
          <span>Founder, CORE MEDIA</span>
        </div>
        <FounderLinkedInLink />
      </div>

      <Link href="/#contact-section" className="founder-profile-card-btn">
        <span>Partner With Us</span>
        <span className="founder-profile-card-btn-icon" aria-hidden="true">
          <ArrowUpRight size={20} />
        </span>
      </Link>
    </div>
  );
}
