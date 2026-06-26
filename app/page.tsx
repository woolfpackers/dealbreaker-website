import Image from 'next/image';
import Link from 'next/link';

const supportEmail = 'DealbreakerSupport@divelive.co.uk';

function Header() {
  return (
    <nav className="nav">
      <Link href="/" aria-label="Dealbreaker home">
        <Image className="nav-logo" src="/images/dealbreaker-wordmark.png" alt="Dealbreaker" width={420} height={120} priority />
      </Link>
      <div className="nav-links">
        <a href="#how-it-works">How it works</a>
        <a href="#why">Why Dealbreaker</a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/support" className="nav-cta">Support</Link>
      </div>
    </nav>
  );
}

function PhonePreview() {
  return (
    <div className="phone-stack" aria-label="Dealbreaker app preview">
      <div className="phone phone-main">
        <div className="phone-notch" />
        <div className="phone-content">
          <Image className="phone-logo" src="/images/dealbreaker-wordmark.png" alt="Dealbreaker" width={250} height={80} />
          <Image className="phone-illustration" src="/images/homescreen-illustration.png" alt="Compatibility profile illustration" width={300} height={220} />
          <div className="phone-title">Your Compatibility Profile</div>
          <div className="score-card">
            <div className="score-label">Profile Score</div>
            <div className="score-number">68</div>
            <div className="score-bar" />
            <div className="score-label">Values-driven · Open-minded</div>
          </div>
          <div className="phone-button">Build my profile</div>
        </div>
      </div>

      <div className="phone phone-back">
        <div className="phone-notch" />
        <div className="phone-content">
          <Image className="phone-logo" src="/images/dealbreaker-wordmark.png" alt="Dealbreaker" width={250} height={80} />
          <Image className="phone-illustration" src="/images/compatibility.png" alt="Compatibility matching illustration" width={300} height={220} />
          <div className="phone-title">Match Insights</div>
          <div className="result-pill"><b>82%</b> compatibility</div>
          <div className="result-pill"><b>Clear match</b><br />Shared values</div>
          <div className="result-pill"><b>Worth clarifying</b><br />Future plans</div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="site-shell">
      <Header />

      <section className="hero">
        <div>
          <p className="eyebrow">Compatibility starts with honesty</p>
          <h1>Find out what matters before it becomes complicated.</h1>
          <p className="hero-copy">
            Dealbreaker helps people understand their values, boundaries and areas of flexibility — then compare compatibility in a clearer, calmer and more honest way.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#download">Download coming soon</a>
            <a className="button-secondary" href="#how-it-works">See how it works</a>
          </div>
          <p className="microcopy">Launching soon on iOS and Android.</p>
        </div>

        <div className="hero-visual">
          <div className="blob" />
          <PhonePreview />
        </div>
      </section>

      <section id="how-it-works" className="section">
        <div className="section-header">
          <h2>A clearer way to talk about compatibility.</h2>
          <p>
            Dealbreaker is not about judging people. It is about helping people understand where they are values-driven, where they are open-minded, and what is worth discussing early.
          </p>
        </div>

        <div className="grid-3">
          <div className="card">
            <Image className="card-icon" src="/images/homescreen-illustration.png" alt="Build profile" width={120} height={120} />
            <h3>Build your profile</h3>
            <p>Answer simple 0–5 questions to create a compatibility profile based on your values, preferences and flexibility.</p>
          </div>
          <div className="card">
            <Image className="card-icon" src="/images/match-search-icon.png" alt="Discover matches" width={120} height={120} />
            <h3>Discover matches</h3>
            <p>Choose when your profile is searchable and explore people who may align with what matters to you.</p>
          </div>
          <div className="card">
            <Image className="card-icon" src="/images/match-requests-icon.png" alt="Compare compatibility" width={120} height={120} />
            <h3>Compare compatibility</h3>
            <p>Run a shared compatibility check and see matches, areas worth clarifying and possible clashes.</p>
          </div>
        </div>
      </section>

      <section id="why" className="section split">
        <div className="image-card">
          <Image src="/images/compatibility.png" alt="Two people coming together" width={440} height={320} />
        </div>
        <div>
          <p className="eyebrow">Designed for better conversations</p>
          <h2>Less guessing. More understanding.</h2>
          <p className="lead">
            Dating apps often focus on appearances and first impressions. Dealbreaker focuses on the questions that shape real compatibility.
          </p>
          <div className="check-list">
            <div className="check"><span>✓</span><div>Understand your own profile before comparing with anyone else.</div></div>
            <div className="check"><span>✓</span><div>Separate true dealbreakers from flexible areas and topics worth discussing.</div></div>
            <div className="check"><span>✓</span><div>Use confidence scores so early results are treated as guidance, not certainty.</div></div>
            <div className="check"><span>✓</span><div>Keep control of whether your profile is private or discoverable.</div></div>
          </div>
        </div>
      </section>

      <section id="download" className="section">
        <div className="cta-panel">
          <div>
            <h2>Download coming soon.</h2>
            <p>
              Dealbreaker is currently in testing. The first release will focus on profile building, discoverable matches and compatibility checks. For support, contact {supportEmail}.
            </p>
          </div>
          <Link className="button-primary" href="/support">Contact support</Link>
        </div>
      </section>

      <footer className="footer">
        <div>© 2026 Dealbreaker. All rights reserved.</div>
        <div className="footer-links">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/support">Support</Link>
        </div>
      </footer>
    </main>
  );
}
