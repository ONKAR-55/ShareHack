import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const TermsOfService = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900/40 border border-gray-800 rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-blue-500 to-purple-500" />
        
        <h1 className="text-4xl font-bold text-white mb-8">Terms of Service</h1>
        
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <p>
              Welcome to ShareHack! By accessing or using our platform, you agree to be bound by these Terms of Service. Please read them carefully.
            </p>
          </section>

          <section>
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 flex gap-4 items-start">
              <AlertTriangle className="text-red-400 shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-xl font-bold text-red-400 mb-2">Educational Purpose Only</h2>
                <p className="text-red-200/80">
                  <strong>WARNING:</strong> Everything on ShareHack is strictly for educational purposes. Do not try to use the tools, software, or methodologies shared on this platform for illegal purposes or unauthorized activities. You are solely responsible for ensuring that your actions comply with all applicable local, state, national, and international laws.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
               Legal Aspects
            </h2>
            <p className="mb-4">We encourage a collaborative, educational environment. The following activities are explicitly allowed:</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Educational use:</strong> Using the platform to learn about cybersecurity and networking.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Security research:</strong> Discussing theoretical vulnerabilities or defenses.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Learning vulnerability assessment:</strong> Understanding how to find and patch flaws in systems <em>you own or have explicit permission to test</em>.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Sharing knowledge:</strong> Contributing playbooks, workflows, and tool configurations that help others learn.</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
               Prohibited Acts
            </h2>
            <p className="mb-4">To maintain a safe and legal environment, the following activities are strictly prohibited:</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Illegal hacking:</strong> Gaining unauthorized access to any system, network, or application.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Unauthorized attacks:</strong> Performing Denial of Service (DoS), phishing, or any offensive operations against targets without explicit, written consent.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Malware:</strong> Distributing, hosting, or linking to viruses, trojans, ransomware, or any malicious software intended to cause harm.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Selling stolen data:</strong> Trading, buying, or selling compromised credentials, databases, or personally identifiable information (PII).</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Credential sharing:</strong> Sharing your ShareHack account credentials with others or distributing stolen credentials of third-party services.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Copyright infringement:</strong> Uploading proprietary software or materials that you do not have the right to share.</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <span><strong>Harassment:</strong> Engaging in abusive behavior, doxxing, or targeting individuals or organizations with malicious intent.</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Account Termination</h2>
            <p>
              We reserve the right to suspend or terminate your account at any time, without notice, if we determine that you have violated these Terms of Service, particularly regarding the prohibition of illegal activities and malware distribution.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Disclaimer of Liability</h2>
            <p>
              ShareHack provides this platform "as is" and disclaims any liability for damages resulting from the use or misuse of the information, tools, or playbooks found on the site. You assume all risks associated with your use of the platform.
            </p>
          </section>

          <section>
            <h2 className='text-2xl font-semibold text-white mb-4'>Changes to These Terms</h2>
            <p>
              We may update this Terms of Service from time to time. We will notify you of any significant changes by posting the new policy on this page and updating the Last updated 07-08-2026.
            </p>
          </section>

          <h3 className='text-red-800 my-12 border-t border-red-500/20 pt-8'>ShareHack is intended to educate cybersecurity professionals and students. The platform does not encourage, endorse, or authorize unauthorized access to computer systems or networks.</h3>
        </div>
      </motion.div>
    </div>
  );
};

export default TermsOfService;
