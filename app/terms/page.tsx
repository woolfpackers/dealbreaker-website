import Link from 'next/link';

const supportEmail = 'DealbreakerSupport@divelive.co.uk';

export default function TermsPage() {
  return (
    <main className="legal-main">
      <Link className="back-link" href="/">← Back to Dealbreaker</Link>
      <article className="legal-card">
        <h1>Terms of Use</h1>
        <p><strong>Last updated:</strong> 26 June 2026</p>

        <p>
          These Terms of Use apply to your use of Dealbreaker. By creating an account or using the app, you agree to these terms.
        </p>

        <h2>1. What Dealbreaker does</h2>
        <p>
          Dealbreaker helps users answer compatibility questions, build a personal profile and compare compatibility with other users. Results are intended as guidance only and should not be treated as guarantees about any person, relationship or outcome.
        </p>

        <h2>2. Your account</h2>
        <p>
          You are responsible for keeping your login details secure and for activity on your account. You must provide accurate information and must not impersonate another person.
        </p>

        <h2>3. Respectful use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Harass, threaten, abuse or discriminate against other users.</li>
          <li>Upload offensive, misleading or unlawful content.</li>
          <li>Misuse other users' information.</li>
          <li>Attempt to disrupt, reverse-engineer or compromise the app.</li>
          <li>Use Dealbreaker for unlawful or harmful purposes.</li>
        </ul>

        <h2>4. Compatibility results</h2>
        <p>
          Compatibility scores, profile scores and confidence scores are generated from answers provided by users. They are not professional advice and should be used as a starting point for conversation and reflection.
        </p>

        <h2>5. Discoverable profiles and match requests</h2>
        <p>
          Your profile is private unless you choose to make it discoverable. If you make it discoverable, other users may be able to find limited profile information and send match requests.
        </p>

        <h2>6. Photos and moderation</h2>
        <p>
          We may moderate profile photos and content to help keep the app safe. We may remove content or restrict accounts that breach these terms.
        </p>

        <h2>7. Premium features</h2>
        <p>
          Premium features, subscriptions and paid functionality may be introduced later. Any paid terms will be provided before purchase.
        </p>

        <h2>8. Availability</h2>
        <p>
          We aim to keep Dealbreaker reliable, but we do not guarantee uninterrupted access. We may update, change or remove features as the app develops.
        </p>

        <h2>9. Account deletion</h2>
        <p>
          You can request account deletion from within the app. Some limited records may be retained where required for security, legal, fraud-prevention or operational reasons.
        </p>

        <h2>10. Limitation of liability</h2>
        <p>
          Dealbreaker is provided as a digital compatibility and reflection tool. To the fullest extent permitted by law, we are not responsible for relationship decisions, interactions between users or outcomes based on app results.
        </p>

        <h2>11. Contact</h2>
        <p>
          If you have questions about these Terms, contact us at <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
        </p>
      </article>
    </main>
  );
}
