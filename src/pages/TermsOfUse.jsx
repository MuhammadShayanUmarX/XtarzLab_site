import React from 'react';
import { Helmet } from "react-helmet-async";
import { FaFileContract, FaGavel, FaExclamationTriangle } from 'react-icons/fa';

const TermsOfUse = () => {
  const lastUpdated = "2025";
  
  return (
    <div className="pt-24 min-h-screen bg-white">
      <Helmet>
        <title>Terms of Use - XtarzLab</title>
        <meta name="description" content="XtarzLab Terms of Use. Read our terms and conditions for using our website and services." />
        <link rel="canonical" href="https://xtarzlab.site/terms-of-use" />
      </Helmet>

      {/* Hero Section */}
      <section className="py-16 bg-primary-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px"
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <div className="inline-flex p-6 rounded-2xl bg-primary-700 text-white mb-6">
            <FaFileContract className="text-5xl" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Terms of Use
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Please read these terms carefully before using our website and services.
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              
              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4 flex items-center gap-3">
                  <FaGavel className="text-2xl" />
                  1. Acceptance of Terms
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  By accessing and using the XtarzLab website and services, you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website or services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">2. Use of Website</h2>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Permitted Use</h3>
                    <p className="leading-relaxed mb-4">
                      You may use our website for lawful purposes only. You agree to use the website in accordance with all applicable laws and regulations.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
                      <FaExclamationTriangle className="text-yellow-500" />
                      Prohibited Activities
                    </h3>
                    <p className="leading-relaxed mb-2">You agree not to:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Violate any applicable laws or regulations</li>
                      <li>Infringe upon the intellectual property rights of others</li>
                      <li>Transmit any harmful code, viruses, or malware</li>
                      <li>Attempt to gain unauthorized access to our systems</li>
                      <li>Interfere with or disrupt the website or servers</li>
                      <li>Use automated systems to scrape or harvest data</li>
                      <li>Impersonate any person or entity</li>
                      <li>Collect user information without consent</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">3. Intellectual Property</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All content on this website, including text, graphics, logos, images, software, and other materials, is the property of XtarzLab or its content suppliers and is protected by copyright, trademark, and other intellectual property laws.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You may not reproduce, distribute, modify, create derivative works, publicly display, or otherwise use our content without our express written permission.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">4. Services and Products</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We provide AI software development, web development, mobile app development, and related services. All services are subject to separate agreements that will be provided upon engagement.
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Service descriptions and pricing are subject to change without notice</li>
                  <li>We reserve the right to refuse service to anyone</li>
                  <li>Project timelines and deliverables will be specified in individual service agreements</li>
                  <li>All work is custom and subject to client requirements</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">5. User Accounts</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you create an account with us, you are responsible for:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Maintaining the confidentiality of your account credentials</li>
                  <li>All activities that occur under your account</li>
                  <li>Providing accurate and current information</li>
                  <li>Notifying us immediately of any unauthorized use</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">6. Disclaimer of Warranties</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our website and services are provided "as is" and "as available" without warranties of any kind, either express or implied, including but not limited to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Merchantability and fitness for a particular purpose</li>
                  <li>Non-infringement of third-party rights</li>
                  <li>Uninterrupted or error-free operation</li>
                  <li>Accuracy, completeness, or reliability of information</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">7. Limitation of Liability</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To the maximum extent permitted by law, XtarzLab shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your use of our website or services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">8. Indemnification</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You agree to indemnify, defend, and hold harmless XtarzLab and its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses, including reasonable attorneys' fees, arising out of or in any way connected with your use of our website or services, or violation of these Terms of Use.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">9. Third-Party Links</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our website may contain links to third-party websites or services. We are not responsible for the content, privacy policies, or practices of these external sites. Your interaction with third-party sites is at your own risk.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">10. Termination</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We reserve the right to terminate or suspend your access to our website and services at any time, without prior notice, for any reason, including breach of these Terms of Use.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">11. Governing Law</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  These Terms of Use shall be governed by and construed in accordance with the laws of Pakistan, without regard to its conflict of law provisions. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Islamabad, Pakistan.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">12. Changes to Terms</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We reserve the right to modify these Terms of Use at any time. We will notify users of any material changes by posting the updated terms on this page and updating the "Last Updated" date. Your continued use of our website after changes become effective constitutes acceptance of the revised terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">13. Contact Information</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions about these Terms of Use, please contact us:
                </p>
                <div className="bg-gray-50 rounded-xl p-6 mt-4">
                  <p className="text-gray-700 mb-2">
                    <strong>Email:</strong> <a href="mailto:shayanumarmuhammad@gmail.com" className="text-primary-600 hover:underline">shayanumarmuhammad@gmail.com</a>
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Phone:</strong> <a href="tel:+923166072085" className="text-primary-600 hover:underline">+92 316 6072085</a>
                  </p>
                  <p className="text-gray-700">
                    <strong>Address:</strong> 6th Road Rawalpindi, Islamabad, Pakistan
                  </p>
                </div>
              </section>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfUse;
