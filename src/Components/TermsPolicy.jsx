import React from "react";
import "../styles/termsPolicy.css"; // Make sure to create/update this CSS file

function TermsPolicy() {
  return (
    <section id="terms" className="terms-section">
      <div className="terms-container container">
        <h2 className="terms-title">
          <span className="terms-word">Terms</span> & <span className="policy-word">Policy</span>
        </h2>

        <div className="terms-content">
          <h3>1. User Conduct</h3>
          <p>
            Users agree to use the application responsibly and respectfully. Any actions that are harmful, 
            illegal, or disruptive, including misuse of content or services, are strictly prohibited. 
            Users should avoid spreading false information, harassing others, or attempting to compromise app security. 
            Misuse of the app may result in temporary or permanent suspension of access.
          </p>

          <h3>2. Privacy</h3>
          <p>
            We are committed to protecting your personal information. The app collects only necessary data to provide
            services effectively, and such information will never be shared with third parties without your consent, 
            except when required by law. Users are encouraged to review our privacy practices and adjust settings according
            to their preferences.
          </p>

          <h3>3. Limitation of Liability</h3>
          <p>
            The app provides guidance, tips, and notifications for emergencies, but it does not replace professional 
            medical advice or emergency services. Users acknowledge that we are not responsible for any injuries, damages,
            or losses that may result from the use or reliance on the app. Always seek professional help in critical situations.
          </p>

          <h3>4. Updates</h3>
          <p>
            The application may receive updates, new features, or improvements from time to time. Updates may also include 
            modifications to these terms and policies. Continued use of the app after updates signifies your acceptance of
            the revised terms. Users are encouraged to check periodically for updates to stay informed.
          </p>

          <h3>5. General</h3>
          <p>
            By using this app, you agree to follow these terms, ensuring a safe, secure, and respectful experience
            for all users. We reserve the right to modify or clarify these terms at any time, and your continued use indicates
            acceptance of such changes.
          </p>
        </div>
      </div>
    </section>
  );
}

export default TermsPolicy;
