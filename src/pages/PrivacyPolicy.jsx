import "../styles/PrivacyPolicy.css";

function PrivacyPolicy() {
  return (
    <section className="policy-page" data-aos="fade-up">
      <div className="policy-header">
        <span>LEGAL</span>
        <h1>Privacy Policy</h1>
        <p className="policy-updated">Last updated: September 16, 2026</p>
      </div>

      <div className="policy-body">

        <h2>1. Introduction</h2>
        <p>
          MedYFlow AI ("MedYFlow AI", "we", "us", or "our") provides an
          AI-powered Healthcare Recovery Intelligence Platform used by
          hospitals to manage patient follow-ups, recovery workflows, and
          related analytics. This Privacy Policy explains how we collect,
          use, store, and protect information when you visit this website
          (hello.medyflowai.com) or use the MedYFlow AI platform.
        </p>

        <h2>2. Information We Collect</h2>
        <p>Depending on how you interact with us, we may collect:</p>
        <ul>
          <li>
            <strong>Website visitors:</strong> information you submit through
            our contact and assessment request form, such as hospital name,
            contact person, email address, phone number, and message content.
          </li>
          <li>
            <strong>Platform users (hospital staff):</strong> account
            information such as username, hospital affiliation, and role.
          </li>
          <li>
            <strong>Patient data entered by hospital staff:</strong> to
            deliver the platform's core functionality, hospitals may enter
            patient information such as name, phone number, appointment
            details, visit status, and follow-up notes. This data belongs to
            and is controlled by the hospital; MedYFlow AI processes it on
            the hospital's behalf and does not sell or independently market
            using it.
          </li>
          <li>
            <strong>Usage data:</strong> basic technical information such as
            browser type and general usage patterns on our website, used to
            keep the site working correctly.
          </li>
        </ul>

        <h2>3. How We Use Information</h2>
        <ul>
          <li>To respond to assessment requests and inquiries submitted through this website.</li>
          <li>To provide, maintain, and improve the MedYFlow AI platform for our hospital customers.</li>
          <li>To send appointment reminders and follow-up notifications on behalf of a hospital, including via WhatsApp Business messaging, where a hospital has enabled this feature.</li>
          <li>To maintain the security, integrity, and reliability of our platform.</li>
          <li>To comply with applicable legal obligations.</li>
        </ul>

        <h2>4. How We Protect Information</h2>
        <p>We apply the following safeguards across the platform:</p>
        <ul>
          <li>Secure authentication and password hashing for every account.</li>
          <li>Role-based access control, so staff only see what their role requires.</li>
          <li>Hospital-wise data isolation between customer organizations.</li>
          <li>Encrypted data storage and regular automated backups.</li>
          <li>Ongoing monitoring of our infrastructure and access patterns.</li>
        </ul>
        <p>
          No method of transmission or storage is 100% secure, and we cannot
          guarantee absolute security, but we work to apply industry-standard
          safeguards appropriate to the sensitivity of the data involved.
        </p>

        <h2>5. Sharing of Information</h2>
        <p>
          We do not sell personal data or patient data. We may share
          information with trusted third-party service providers strictly to
          operate our website and platform, including:
        </p>
        <ul>
          <li>Email delivery providers, to process messages submitted through our website contact form.</li>
          <li>WhatsApp / Meta messaging infrastructure, to deliver appointment reminders where enabled by a hospital.</li>
          <li>Cloud hosting and database providers, to store and run the platform securely.</li>
        </ul>
        <p>
          We may also disclose information where required by law, or to
          protect the rights, safety, or property of MedYFlow AI, our
          customers, or others.
        </p>

        <h2>6. Data Retention</h2>
        <p>
          We retain website inquiry data for as long as needed to respond to
          and follow up on your request. Patient and hospital operational
          data is retained for as long as a hospital maintains an active
          account with us, and for a reasonable period afterward as required
          for legal, accounting, or legitimate business purposes, after which
          it is deleted or anonymized.
        </p>

        <h2>7. Your Rights</h2>
        <p>
          Depending on your location, you may have rights to access, correct,
          or request deletion of your personal information, including rights
          available under India's Digital Personal Data Protection Act, 2023
          and other applicable data protection laws. If your data was
          submitted to us by a hospital using MedYFlow AI (for example, as a
          patient of that hospital), please contact that hospital directly,
          as they control that data; we will support their request to us as
          needed.
        </p>

        <h2>8. Cookies</h2>
        <p>
          Our website may use minimal, functional cookies or local storage to
          support basic site functionality. We do not currently use
          third-party advertising cookies.
        </p>

        <h2>9. Children's Privacy</h2>
        <p>
          This website is intended for hospital administrators and healthcare
          organizations, and is not directed at children. We do not knowingly
          collect personal information directly from children through this
          website.
        </p>

        <h2>10. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Material
          changes will be reflected by updating the "Last updated" date at
          the top of this page.
        </p>

        <h2>11. Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy or how your
          information is handled, please contact us at{" "}
          <a href="mailto:support@medyflowai.com">support@medyflowai.com</a>{" "}
          or <a href="mailto:hello@medyflowai.com">hello@medyflowai.com</a>.
        </p>
      </div>
    </section>
  );
}

export default PrivacyPolicy;
