import React from 'react';
import { Helmet } from "react-helmet-async";
import { FaShieldAlt, FaLock, FaUserShield } from 'react-icons/fa';

const PrivacyPolicy = () => {
  const lastUpdated = "2025";
  
  return (
    <div className="pt-24 min-h-screen bg-white">
      <Helmet>
        <title>Privacy Policy - XtarzLab</title>
        <meta name="description" content="XtarzLab Privacy Policy. Learn how we collect, use, and protect your personal information." />
        <link rel="canonical" href="https://xtarzlab.site/privacy-policy" />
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
            <FaShieldAlt className="text-5xl" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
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
                  <FaLock className="text-2xl" />
                  1. Introduction
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  XtarzLab ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">2. Information We Collect</h2>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Personal Information</h3>
                    <p className="leading-relaxed">
                      We may collect personal information that you voluntarily provide to us when you:
                    </p>
                    <ul className="list-disc list-inside mt-2 space-y-2 ml-4">
                      <li>Register on our website or use our services</li>
                      <li>Contact us through our contact forms</li>
                      <li>Subscribe to our newsletter</li>
                      <li>Request a quote or consultation</li>
                    </ul>
                    <p className="mt-4 leading-relaxed">
                      This information may include your name, email address, phone number, company name, and any other information you choose to provide.
                    </p>
                  </div>
                  
                  <div className="mt-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Usage Data</h3>
                    <p className="leading-relaxed">
                      We automatically collect certain information when you visit our website, including your IP address, browser type, operating system, pages visited, time spent on pages, and referring website addresses.
                    </p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">3. How We Use Your Information</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Send you newsletters, marketing communications, and updates (with your consent)</li>
                  <li>Process transactions and send related information</li>
                  <li>Monitor and analyze usage patterns and trends</li>
                  <li>Detect, prevent, and address technical issues and security threats</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">4. Information Sharing and Disclosure</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>With service providers who assist us in operating our website and conducting our business</li>
                  <li>When required by law or to protect our rights and safety</li>
                  <li>In connection with a merger, acquisition, or sale of assets (with notice to users)</li>
                  <li>With your explicit consent</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4 flex items-center gap-3">
                  <FaUserShield className="text-2xl" />
                  5. Data Security
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">6. Your Rights</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Depending on your location, you may have the following rights regarding your personal information:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Access and receive a copy of your personal data</li>
                  <li>Rectify inaccurate or incomplete data</li>
                  <li>Request deletion of your personal data</li>
                  <li>Object to processing of your personal data</li>
                  <li>Request restriction of processing</li>
                  <li>Data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
                <p className="mt-4 leading-relaxed text-gray-700">
                  To exercise these rights, please contact us at <a href="mailto:shayanumarmuhammad@gmail.com" className="text-primary-600 hover:underline">shayanumarmuhammad@gmail.com</a>.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">7. Cookies and Tracking Technologies</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to enhance your browsing experience. For more detailed information, please refer to our <a href="/cookies-policy" className="text-primary-600 hover:underline">Cookie Policy</a>.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">8. Third-Party Links</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">9. Children's Privacy</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">10. Changes to This Policy</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date. You are advised to review this policy periodically.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">11. Contact Us</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions or concerns about this Privacy Policy, please contact us:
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

export default PrivacyPolicy;
