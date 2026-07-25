const requestTypes = [
  {
    id: 'POST001',
    visibility: 'Public',
    title: 'Renovation',
    summary:
      'Looking for a professional to renovate my kitchen with modern cabinets and a cleaner layout.',
  },
  {
    id: 'POST002',
    visibility: 'Public',
    title: 'Repair',
    summary:
      'Bathroom tiles are cracked and need replacement, along with related repair work.',
  },
  {
    id: 'POST003',
    visibility: 'Private',
    title: 'Emergency',
    summary:
      'Urgent roof leak support for immediate mitigation and property protection.',
  },
  {
    id: 'POST004',
    visibility: 'Public',
    title: 'Landscaping',
    summary:
      'Backyard redesign requests that include plants, pathways, and exterior improvement work.',
  },
  {
    id: 'POST005',
    visibility: 'Public',
    title: 'Electrical',
    summary:
      'Electrical updates for outdated wiring and other contractor-led system improvements.',
  },
  {
    id: 'POST006',
    visibility: 'Private',
    title: 'Painting',
    summary:
      'Interior painting requests with neutral colors, accent finishes, and prep work.',
  },
  {
    id: 'POST007',
    visibility: 'Public',
    title: 'Installation',
    summary:
      'Installation requests such as window upgrades and other home-improvement components.',
  },
  {
    id: 'POST008',
    visibility: 'Public',
    title: 'Waterproofing',
    summary:
      'Basement moisture-control requests and waterproofing solutions for property protection.',
  },
];

const workflow = [
  {
    step: '01',
    title: 'Customers submit service jobs',
    text:
      'The platform supports customer job posting for repairs, renovations, emergencies, landscaping, installation, and related home-service needs.',
  },
  {
    step: '02',
    title: 'Contractors onboard and participate',
    text:
      'Contractors create accounts, manage visibility, and engage with work opportunities across the marketplace.',
  },
  {
    step: '03',
    title: 'Admins verify and manage operations',
    text:
      'Administrative tools shown in the PDF include jobs management, messaging, advertisements, settings, and tax-document verification.',
  },
];

const modules = [
  'Customers',
  'Contractors',
  'Jobs',
  'Advertisements',
  'Messages / Emails',
  'Tax Verification',
  'Settings',
  'Get Help',
  'Profile',
];

const marketplaceNotes = [
  {
    title: 'Marketplace Model',
    text:
      'Buffalo Contractors operates as a digital service marketplace, more closely aligned with a contractor-discovery or handyman platform than a single traditional construction company website.',
  },
  {
    title: 'Operational Focus',
    text:
      'The supplied platform screens show customer account handling, contractor management, public or private job visibility, and account-level administration workflows.',
  },
  {
    title: 'Official Business Presence',
    text:
      'This website serves as the official online presence for Buffalo Contractors and presents the business behind the marketplace platform in a simple, direct format.',
  },
];

const businessContacts = [
  {
    label: 'Business Phone',
    value: '716-292-9574',
    href: 'tel:7162929574',
  },
  {
    label: 'Business Address',
    value: '66 Frederick Road, Tonawanda, NY',
  },
];

function Brand() {
  return (
    <div className="brand">
      <div className="brand-mark" aria-hidden="true">
        <span className="brand-dot" />
        <span className="brand-slash" />
      </div>
      <div className="brand-copy">
        <strong>BUFFALO</strong>
        <span>CONTRACTORS</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <a href="#top" className="brand-link" aria-label="Buffalo Contractors home">
          <Brand />
        </a>

        <nav className="nav">
          <a href="#overview">Overview</a>
          <a href="#flow">How It Works</a>
          <a href="#categories">Categories</a>
          <a href="#platform">Platform</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Official Website</p>
            <h1>A contractor marketplace built around jobs, onboarding, and verification.</h1>
            <p className="lead">
              Buffalo Contractors is a digital platform that connects customer
              service requests with contractor participation, while supporting
              administrative review through jobs management, messaging,
              advertisements, and tax-verification workflows.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#overview">
                Explore Platform Overview
              </a>
              <a className="button button-secondary" href="#contact">
                Business Contact
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-shell">
              <div className="visual-bar">
                <Brand />
                <span>Platform Preview</span>
              </div>
              <img
                src="/platform-jobs.png"
                alt="Buffalo Contractors jobs management interface"
              />
            </div>
          </div>
        </section>

        <section className="section overview" id="overview">
          <div className="section-heading">
            <p className="eyebrow">Overview</p>
            <h2>Built around a two-sided home-services marketplace.</h2>
          </div>

          <div className="overview-grid">
            {marketplaceNotes.map((item) => (
              <article className="info-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section flow" id="flow">
          <div className="section-heading">
            <p className="eyebrow">How It Works</p>
            <h2>The PDF shows a workflow spanning customers, contractors, and admins.</h2>
          </div>

          <div className="flow-grid">
            {workflow.map((item) => (
              <article className="flow-card" key={item.step}>
                <span className="flow-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section categories" id="categories">
          <div className="section-heading categories-heading">
            <div>
              <p className="eyebrow">Request Categories</p>
              <h2>Job types shown directly in the supplied platform designs.</h2>
            </div>
            <span className="section-note">Marketplace examples from the PDF job board</span>
          </div>

          <div className="request-grid">
            {requestTypes.map((item) => (
              <article className="request-card" key={item.id}>
                <div className="request-top">
                  <span
                    className={`visibility-badge ${
                      item.visibility === 'Public' ? 'is-public' : 'is-private'
                    }`}
                  >
                    {item.visibility}
                  </span>
                  <span className="request-id">{item.id}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section platform" id="platform">
          <div className="section-heading">
            <p className="eyebrow">Platform Functions</p>
            <h2>The website theme now follows the actual dashboard product shown in the PDF.</h2>
          </div>

          <div className="platform-grid">
            <div className="module-card">
              <h3>Core Modules</h3>
              <div className="module-list">
                {modules.map((item) => (
                  <div className="module-item" key={item}>
                    <span className="module-dot" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="preview-card">
              <div className="preview-header">
                <span>Verification Workflow Preview</span>
                <span className="preview-pill">Tax Verification</span>
              </div>
              <img
                src="/platform-tax.png"
                alt="Buffalo Contractors tax verification interface"
              />
            </div>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="section-heading">
            <p className="eyebrow">Business Contact</p>
            <h2>Official business details for Buffalo Contractors.</h2>
          </div>

          <div className="contact-grid">
            {businessContacts.map((item) => (
              <article className="contact-card" key={item.label}>
                <h3>{item.label}</h3>
                <p>
                  {item.href ? (
                    <a className="contact-link" href={item.href}>
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <Brand />
          <p>
            Official public-facing website for the Buffalo Contractors
            marketplace platform.
          </p>
        </div>

        <div className="footer-meta">
          <span>Business Context: New York, United States</span>
          <span>Phone: 716-292-9574</span>
          <span>Address: 66 Frederick Road, Tonawanda, NY</span>
        </div>
      </footer>
    </div>
  );
}
