import Footer from '../components/Footer.jsx';
import { emails, phones, site } from '../data/site.js';

export default function PrivacyPolicyPage() {
  return (
    <>
      <header className="site-header scrolled">
        <div className="container header-inner">
          <a href="/" className="brand" aria-label={`${site.name} home`}>
            <img src={site.logo} alt={site.name} width="102" height="54" />
          </a>
          <a href="/" className="btn btn-outline">Back to Home</a>
        </div>
      </header>

      <main className="policy">
        <h1>Privacy Policy</h1>
        <p className="updated">Last updated: December 2026</p>

        <h2>Who we are</h2>
        <p>
          {site.name} ({site.domain}) provides wound care, nursing and physiotherapy services at patients' homes in
          Pune and nearby areas. This policy explains how we handle the information you share with us.
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li>Contact details such as name, phone number, email and address, so we can arrange and attend home visits.</li>
          <li>Health information you choose to share, such as the patient's condition, prescriptions or discharge summaries, so we can provide appropriate care.</li>
          <li>Basic, anonymous website usage data collected by Google Analytics to help us improve this website.</li>
        </ul>

        <h2>How we use it</h2>
        <ul>
          <li>To respond to your enquiry and schedule visits.</li>
          <li>To plan and deliver treatment as advised by the patient's doctor.</li>
          <li>To contact you about appointments, follow-ups and payments.</li>
        </ul>
        <p>We do not sell, rent or trade your personal or health information.</p>

        <h2>WhatsApp and phone</h2>
        <p>
          When you use the booking form, your details are placed into a WhatsApp message that you send to us yourself.
          That message is handled by WhatsApp under its own privacy policy. We use the information only to arrange your care.
        </p>

        <h2>Sharing</h2>
        <p>
          We share patient information only with the members of our team involved in the patient's care and, where
          needed, with the patient's treating doctor, or when required by law.
        </p>

        <h2>Keeping information safe</h2>
        <p>
          We keep patient information confidential and take reasonable steps to protect it from unauthorised access. We
          keep it only as long as needed for care, follow-up and legal requirements.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us to view, correct or delete your information at any time by writing to{' '}
          <a href={`mailto:${emails.support.address}`}>{emails.support.address}</a>.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy: <a href={`mailto:${emails.support.address}`}>{emails.support.address}</a> or{' '}
          <a href={`tel:${phones.nursing.tel}`}>{phones.nursing.display}</a>.
        </p>
      </main>

      <Footer compact />
    </>
  );
}
