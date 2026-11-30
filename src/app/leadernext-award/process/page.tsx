import {
  CheckCircle2,
  ClipboardList,
  FileSearch,
  Gavel,
  MessageCircleMore,
  Network,
  UserRoundCheck,
} from 'lucide-react';

const evaluationSteps = [
  {
    number: '01',
    description: 'Combining Data on achievements till date.',
    icon: FileSearch,
  },
  {
    number: '02',
    description: 'Analyzing involvement in Associations and Industry groups.',
    icon: Network,
  },
  {
    number: '03',
    description: 'Random sampling of Social Media Engagement.',
    icon: MessageCircleMore,
  },
  {
    number: '04',
    description:
      'Inputs from the executives themselves on the key achievements in the last 12 months.',
    icon: ClipboardList,
  },
  {
    number: '05',
    description:
      'Undertaking leadership assessment to analyze interpersonal skills, emotional intelligence, and more.',
    icon: UserRoundCheck,
  },
  {
    number: '06',
    description:
      'Shortlisted senior IT and digital executives will be interviewed by the panel of jurors to prepare a list of winners.',
    icon: Gavel,
  },
];

const eligibilityCriteria = [
  'A resident of India at the time of application.',
  'Applicants reporting directly to the CIO/CDO/ICT Leader/Senior Most ICT Decision Maker of the organization can apply.',
  'A minimum of 10 years of full-time work experience.',
  'Application only once per applicant permissible.',
  'Currently employed within a company or organization (self-employment is not eligible).',
  'Valid documentation of current work experience and personal details.',
  'Permissions required from current employer organization to be a part of LeaderNext Awards 2026.',
];

export default function LeaderNextProcessPage() {
  return (
    <main className="ln-process-page">
      {/* =====================================================
          HERO
      ====================================================== */}

      {/* <section className="ln-process-hero">
        <div className="ln-process-container">
          <div className="ln-process-hero-layout">
            <div className="ln-process-hero-copy">
              <span className="ln-process-label">
                <Sparkles size={15} aria-hidden="true" />
                LeaderNext 2026
              </span>

              <p className="ln-process-kicker">Process</p>

              <h1>
                Recognising the Leaders
                <span>Ready for the C-Suite</span>
              </h1>

              <p className="ln-process-hero-description">
                LeaderNext is a transformative and influential platform dedicated to honouring the
                brightest technology minds of our nation who are poised to take on CXO roles in the
                future.
              </p>
            </div>

            <div className="ln-process-hero-panel">
              <span className="ln-process-panel-number">2026</span>

              <div className="ln-process-panel-content">
                <Award size={34} aria-hidden="true" />

                <h2>Leadership Beyond Technology</h2>

                <p>
                  A selection framework designed to evaluate achievement, professional expertise,
                  industry influence, and leadership readiness.
                </p>
              </div>
            </div>
          </div>

          <div className="ln-process-highlights">
            {processHighlights.map((highlight) => {
              const Icon = highlight.icon;

              return (
                <article className="ln-process-highlight" key={highlight.title}>
                  <span className="ln-process-highlight-icon">
                    <Icon size={22} aria-hidden="true" />
                  </span>

                  <div>
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* =====================================================
          JURY INTRODUCTION
      ====================================================== */}

      <section className="ln-jury-section">
        <div className="ln-process-container">
          <div className="ln-jury-layout">
            <div className="ln-jury-title">
              <h2>LeaderNext</h2>
              <p className="ln-jury-intro">
                LeaderNext is a transformative and influential platform dedicated to honouring the
                brightest technology minds of our nation who are poised to take on CXOs role in the
                future.
              </p>
            </div>

            <div className="ln-jury-copy">
              <p>
                India’s leading CIOs and Business Leaders play the lead role in the selection of the
                LeaderNext award winners. The jury members cumulatively represent rich leadership
                experience backed with technical and digital expertise and are entrusted to define
                the award selection criteria, interview candidates, and approve the list of winners.
                The jury evaluates and appraises candidates based on their career achievements,
                professional expertise, and leadership potential to join the C-Suite.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          EVALUATION PROCESS
      ====================================================== */}

      <section className="ln-evaluation-section">
        <div className="ln-process-container">
          <div className="ln-section-heading">
            <h2>The complete evaluation process includes-</h2>
          </div>

          <div className="ln-evaluation-timeline">
            {evaluationSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="ln-evaluation-step" key={step.number}>
                  <div className="ln-evaluation-marker">
                    <span>{step.number}</span>
                  </div>

                  <div className="ln-evaluation-card">
                    <div className="ln-evaluation-icon">
                      <Icon size={25} aria-hidden="true" />
                    </div>

                    <div className="ln-evaluation-copy">
                      <p>{step.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          ELIGIBILITY CRITERIA
      ====================================================== */}

      <section className="ln-eligibility-section">
        <div className="ln-process-container">
          <div className="ln-eligibility-layout">
            <div className="ln-eligibility-summary">
              <h2>Eligibility Criteria</h2>

              <p>The eligibility criteria for applicants of LeaderNext 2026 are:</p>
            </div>

            <div className="ln-eligibility-grid">
              {eligibilityCriteria.map((criterion, index) => (
                <article className="ln-eligibility-card" key={criterion}>
                  <span className="ln-eligibility-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="ln-eligibility-check">
                    <CheckCircle2 size={22} aria-hidden="true" />
                  </span>

                  <p>{criterion}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
