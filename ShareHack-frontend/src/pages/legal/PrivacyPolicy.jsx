import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900/40 border border-gray-800 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-green-500 to-blue-500" />
        
        <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
        
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <p>
              Welcome to ShareHack. We are committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and protected when you use our platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Information We Collect</h2>
            <p className="mb-4">We collect the following information to provide and improve our services:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-green-600">Username</strong>: Used for display and identification on the platform.</li>
              <li><strong className="text-green-600">Email</strong>: Used for account management, password recovery, and important notifications.</li>
              <li><strong className="text-green-600">Profile information</strong>: Any optional details you provide to enhance your public profile.</li>
              <li><strong className="text-green-600">User-created tools</strong>: Information and configurations you submit regarding tools.</li>
              <li><strong className="text-green-600">User-created playbooks</strong>: Workflows and guides you create and share.</li>
              <li><strong className="text-green-600">Bookmarks</strong>: Items you save for quick access within the application.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">What We Do Not ask for</h2>
            <p className="mb-4">We respect your anonymity and strictly <strong>do not</strong> ask for:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong className="text-red-600">Real name</strong>: We do not require or collect your legal name.</li>
              <li><strong className="text-red-600">Government ID</strong>: We do not ask for passports, social security numbers, or other state-issued IDs.</li>
              <li><strong className="text-red-600">Payment information</strong>: We do not collect credit card numbers or bank account details.</li>
              <li><strong className="text-red-600">Sensitive personal information</strong>: We do not collect information regarding your race, religion, sexual orientation, or medical history.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To create and maintain your ShareHack account.</li>
              <li>To display your contributions (tools, playbooks) to the community under your chosen username.</li>
              <li>To provide personalized features, such as your Workspace and bookmarks.</li>
              <li>To communicate important updates or security alerts regarding your account.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your data against unauthorized access, alteration, disclosure, or destruction. However, no internet-based service can be 100% secure, so we encourage you to use strong passwords and protect your account credentials.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Third-Party Services</h2>
            <p>
              ShareHack may use trusted third-party services to provide hosting, authentication, file storage, analytics, or other functionality. These services only receive the information necessary to perform their intended purpose.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Changes to this Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page and updating the Last updated 07-08-2026.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Contact</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
};

export default PrivacyPolicy;
