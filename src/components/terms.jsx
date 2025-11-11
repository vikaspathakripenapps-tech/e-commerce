import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 font-sans leading-relaxed text-gray-800 bg-white min-h-screen">
      <header className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">Terms and Conditions</h1>
        <p className="text-sm sm:text-base text-gray-600">Last Updated: November 08, 2025</p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
        <p className="text-base sm:text-lg mb-4">
          Welcome to [Your Company Name] ("we," "us," or "our"). These Terms and Conditions ("Terms") govern your use of our website, services, and products (collectively, the "Services").
          By accessing or using the Services, you agree to be bound by these Terms. If you do not agree, please do not use the Services.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">2. User Eligibility</h2>
        <p className="text-base sm:text-lg mb-4">
          You must be at least 18 years old or the age of majority in your jurisdiction to use the Services. By using the Services, you represent that you meet this requirement.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">3. Account Registration</h2>
        <p className="text-base sm:text-lg mb-4">
          To access certain features, you may need to create an account. You agree to provide accurate information and keep it updated. You are responsible for maintaining the confidentiality of your account credentials.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">4. User Conduct</h2>
        <p className="text-base sm:text-lg mb-4">
          You agree not to use the Services for any unlawful purpose or in violation of these Terms. Prohibited activities include, but are not limited to:
        </p>
        <ul className="list-disc list-inside ml-4 sm:ml-6 mb-4 space-y-1">
          <li className="text-base sm:text-lg">Posting harmful or offensive content</li>
          <li className="text-base sm:text-lg">Attempting to gain unauthorized access</li>
          <li className="text-base sm:text-lg">Interfering with the Services</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">5. Intellectual Property</h2>
        <p className="text-base sm:text-lg mb-4">
          All content on the Services, including text, graphics, and software, is owned by us or our licensors and protected by copyright and trademark laws. You may not reproduce or distribute any content without our prior written consent.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">6. Privacy</h2>
        <p className="text-base sm:text-lg mb-4">
          Your use of the Services is also governed by our Privacy Policy, which is incorporated into these Terms by reference.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">7. Limitation of Liability</h2>
        <p className="text-base sm:text-lg mb-4">
          To the fullest extent permitted by law, we disclaim all warranties and shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Services.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">8. Termination</h2>
        <p className="text-base sm:text-lg mb-4">
          We may terminate or suspend your access to the Services at any time, with or without notice, for any reason.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">9. Governing Law</h2>
        <p className="text-base sm:text-lg mb-4">
          These Terms are governed by the laws of [Your Jurisdiction], without regard to conflict of law principles.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">10. Changes to Terms</h2>
        <p className="text-base sm:text-lg mb-4">
          We may update these Terms at any time. Continued use of the Services after changes constitutes acceptance of the revised Terms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">11. Contact Us</h2>
        <p className="text-base sm:text-lg mb-4">
          If you have questions about these Terms, contact us at [your-email@example.com].
        </p>
      </section>

      <footer className="mt-12 pt-6 border-t border-gray-300 text-center">
        <p className="text-sm sm:text-base text-gray-600">&copy; 2025 [Your Company Name]. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default TermsAndConditions;