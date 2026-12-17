'use client';

import Image from 'next/image';
import Link from 'next/link';
// import { useRef } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import FounderLinkedInLink from '@/components/FounderLinkedInLink';

export default function FoundersMessage() {
  const sectionRef = useScrollAnimation<HTMLDivElement>({
    animationClass: 'animate-fade-in-up',
    initialTransform: 'translateY(40px)',
  });

  return (
    <section ref={sectionRef} className="founder-message-section">
      <div className="founder-back-container">
        <Link href="/" className="founder-back-link">
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Back</span>
        </Link>
      </div>

      <div className="founder-message-container">
        {/* LEFT SIDE IMAGE */}
        <div className="founder-image-wrapper">
          <div className="founder-image-frame">
            <Image
              src="/assets/team/Anoop-Mathur.png"
              alt="Anoop Mathur - Founder"
              width={500}
              height={500}
              className="founder-image"
              priority
            />
          </div>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="founder-content">
          {/* LABEL */}
          <div className="founder-label">
            <span className="founder-label-icon">♟</span>
            <span className="founder-label-text">Founder’s Message</span>
          </div>

          {/* TITLE */}
          {/* <h2 className="founder-title">
            Building Connections in a<br />
            <span>Digital World.</span>
          </h2> */}

          {/* DESCRIPTION */}
          <p className="founder-description">
            Over the last 14 years, CORE Media has successfully connected diverse stakeholders
            across the ICT ecosystem — enterprises, technology providers, innovators, and business
            leaders, creating platforms that enable dialogue, discovery, and decisive action.
          </p>
          <p className="founder-description">
            {' '}
            It is this strong foundation that led to the formulation of Data Center Cloud and AI
            World and its integration with LeaderNext — two powerful initiatives now combined to
            create a unified and future-focused platform. As organizations transition toward
            AI-ready infrastructure and intelligent enterprises, we recognized the need for a
            focused ecosystem that not only addresses the evolution of data centers, cloud, and AI,
            but also celebrates and empowers the next generation of technology leadership driving
            this transformation.
          </p>
          <p className="founder-description">
            By bringing LeaderNext & Data Center Cloud and AI World together, we have created a
            comprehensive platform that bridges vision with execution, where infrastructure
            transformation meets leadership recognition.
          </p>
        </div>

        <div className="founder-extra-content">
          <p className="founder-description">
            At CORE Media, we are deeply customer-centric. All our brands and platforms are designed
            to be distinctive, purposeful, and outcome-driven. LeaderNext & Data Center Cloud and AI
            World platform embodies this philosophy, enabling knowledge exchange, peer learning,
            strategic collaborations, and recognition of excellence within a single ecosystem.
          </p>
          <p className="founder-description">
            Our mission is to continuously innovate and create ideas that strengthen communities in
            the modern enterprise landscape — promoting a philosophy of success rooted in long-term
            relationships that extend well beyond business transactions. We are a passionate and
            committed team dedicated to delivering excellence, every single time. Partner with us —
            and together, let us connect the dots between infrastructure, innovation, leadership,
            and impact.
          </p>

          {/* QUOTE */}
          {/* <blockquote className="founder-quote">
            <p>
              “We innovate to build relationships that deliver exceptional results, every single
              time.”
            </p>
          </blockquote> */}

          {/* <div className="founder-readmore-wrap">
            <Link href="/aboutus" className="founder-readmore-btn">
              Read more
            </Link>
          </div> */}

          <div className="founder-author">
            <div>
              <h3>Anoop Mathur</h3>
              <span>Founder, CORE MEDIA</span>
            </div>
            <FounderLinkedInLink />
          </div>

          {/* BUTTON */}
          <Link href="/#contact-section" className="founder-btn">
            <span>Partner With Us</span>
            <div className="founder-btn-icon">
              <ArrowUpRight size={22} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
