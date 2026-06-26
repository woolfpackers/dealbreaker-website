import Link from 'next/link';

const supportEmail = 'DealbreakerSupport@divelive.co.uk';

export default function PrivacyPage() {
  return (
    <main className="legal-main">
      <Link className="back-link" href="/">← Back to Dealbreaker</Link>
      <article className="legal-card">
        <h1>Privacy Policy</h1>
        <p><strong>Last updated:</strong> 26 June 2026</p>

        <p>
          Dealbreaker is a compatibility app that helps users build a personal compatibility profile and compare answers with other users. This Privacy Policy explains what information we collect, how we use it and the choices you have.
        </p>

        <h2>1. Information we collect</h2>
        <p>We may collect and process the following information when you use Dealbreaker:</p>
        <ul>
          <li>Account details such as your email address, username and optional mobile number.</li>
          <li>Onboarding answers such as your selected preferences and what you are looking for.</li>
          <li>Compatibility profile answers and scores you provide in the app.</li>
          <li>Compatibility session answers, match requests and result data.</li>
          <li>Optional profile photo or avatar information.</li>
          <li>Basic technical and analytics data to help us understand app usage and improve reliability.</li>
        </ul>

        <h2>2. How we use your information</h2>
        <p>We use your information to:</p>
        <ul>
          <li>Create and manage your account.</li>
          <li>Build your compatibility profile.</li>
          <li>Calculate profile scores, confidence scores and compatibility results.</li>
          <li>Show your profile to other users only when you choose to make it discoverable.</li>
          <li>Enable match requests and shared compatibility checks.</li>
          <li>Maintain app security, prevent misuse and improve the service.</li>
        </ul>

        <h2>3. Searchable profiles</h2>
        <p>
          Your profile is private by default. If you choose to make your profile discoverable, other authenticated users may be able to see limited profile information such as your username, avatar or approved profile photo, profile confidence and compatibility indicators.
        </p>

        <h2>4. Profile photos</h2>
        <p>
          If you upload a profile photo, it may be reviewed for moderation and safety. Photos may be shown to other users only where the app allows and in line with your profile visibility settings.
        </p>

        <h2>5. Data storage and service providers</h2>
        <p>
          Dealbreaker uses third-party service providers to operate the app, including hosting, authentication, database and email services. These providers process data only as needed to support the app.
        </p>

        <h2>6. Account deletion</h2>
        <p>
          You can request account deletion from within the app through Profile Settings. Deleting your account removes or disconnects your profile and app data where technically possible, subject to lawful or operational retention requirements.
        </p>

        <h2>7. Your choices</h2>
        <p>You can:</p>
        <ul>
          <li>Keep your profile private.</li>
          <li>Make your profile discoverable or private again from Profile Settings.</li>
          <li>Update your profile photo or avatar.</li>
          <li>Delete your account from within the app.</li>
          <li>Contact us about your personal data.</li>
        </ul>

        <h2>8. Children</h2>
        <p>
          Dealbreaker is not intended for children. Users must meet the minimum age requirements that apply in their location and app store rules.
        </p>

        <h2>9. Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The latest version will be posted on this page with the updated date.
        </p>

        <h2>10. Contact</h2>
        <p>
          If you have questions about this Privacy Policy or your data, contact us at <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
        </p>
      </article>
    </main>
  );
}
