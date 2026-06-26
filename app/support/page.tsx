import Link from 'next/link';

const supportEmail = 'DealbreakerSupport@divelive.co.uk';

export default function SupportPage() {
  return (
    <main className="legal-main">
      <Link className="back-link" href="/">← Back to Dealbreaker</Link>
      <article className="legal-card support-card">
        <h1>Support</h1>
        <p>
          Need help with Dealbreaker, account access, profile settings, match requests or account deletion?
        </p>
        <p>Email us at:</p>
        <p className="support-email"><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
        <p>
          Please include your username and a short description of the issue so we can help more quickly.
        </p>
      </article>
    </main>
  );
}
