import React from 'react';
import { Helmet } from "react-helmet-async";
import { FaCookie, FaInfoCircle, FaCog } from 'react-icons/fa';

const CookiesPolicy = () => {
  const lastUpdated = "2025";
  
  return (
    <div className="pt-24 min-h-screen bg-white">
      <Helmet>
        <title>Cookie Policy - XtarzLab</title>
        <meta name="description" content="XtarzLab Cookie Policy. Learn about how we use cookies and similar tracking technologies on our website." />
        <link rel="canonical" href="https://xtarzlab.site/cookies-policy" />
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
            <FaCookie className="text-5xl" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Cookie Policy
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Learn how we use cookies and similar technologies to enhance your browsing experience.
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
                  <FaInfoCircle className="text-2xl" />
                  1. What Are Cookies?
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Cookies are small text files that are placed on your device (computer, smartphone, or tablet) when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Cookies allow a website to recognize your device and store some information about your preferences or past actions. They help improve your browsing experience by remembering your preferences and providing personalized content.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">2. How We Use Cookies</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  XtarzLab uses cookies and similar tracking technologies to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Ensure the website functions properly</li>
                  <li>Remember your preferences and settings</li>
                  <li>Analyze how visitors use our website</li>
                  <li>Improve website performance and user experience</li>
                  <li>Provide personalized content and advertisements</li>
                  <li>Track website analytics and statistics</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4 flex items-center gap-3">
                  <FaCog className="text-2xl" />
                  3. Types of Cookies We Use
                </h2>
                <div className="space-y-6 text-gray-700">
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Essential Cookies</h3>
                    <p className="leading-relaxed mb-2">
                      These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and accessibility.
                    </p>
                    <p className="text-sm text-gray-600 italic">
                      These cookies cannot be switched off as they are essential for website operation.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Performance Cookies</h3>
                    <p className="leading-relaxed mb-2">
                      These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. They help us improve the website's performance and user experience.
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Examples:</strong> Google Analytics cookies, session duration tracking, page view analytics
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Functionality Cookies</h3>
                    <p className="leading-relaxed mb-2">
                      These cookies allow the website to remember choices you make (such as your username, language, or region) and provide enhanced, more personal features.
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Examples:</strong> Language preferences, user preferences, form data
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">Targeting/Advertising Cookies</h3>
                    <p className="leading-relaxed mb-2">
                      These cookies may be set through our site by advertising partners to build a profile of your interests and show you relevant ads on other sites.
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Examples:</strong> Social media tracking, retargeting pixels, ad network cookies
                    </p>
                  </div>

                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">4. Third-Party Cookies</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In addition to our own cookies, we may also use various third-party cookies to report usage statistics and deliver advertisements. These third parties may set their own cookies when you visit our website.
                </p>
                <div className="bg-gray-50 rounded-xl p-6 mt-4">
                  <h4 className="font-semibold text-gray-800 mb-3">Third-Party Services We Use:</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li><strong>Google Analytics:</strong> Website traffic analysis and user behavior tracking</li>
                    <li><strong>Social Media Platforms:</strong> LinkedIn, Facebook, Instagram integration and tracking</li>
                    <li><strong>Email Services:</strong> EmailJS for contact form functionality</li>
                  </ul>
                  <p className="text-sm text-gray-600 mt-4">
                    Please note that we have no control over these third-party cookies. We encourage you to review their respective privacy and cookie policies.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">5. Cookie Duration</h2>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Session Cookies</h3>
                    <p className="leading-relaxed">
                      These are temporary cookies that are deleted when you close your browser. They help maintain your session while you navigate through our website.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Persistent Cookies</h3>
                    <p className="leading-relaxed">
                      These cookies remain on your device for a set period or until you delete them. They help us remember your preferences and improve your experience on return visits.
                    </p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">6. Managing Your Cookie Preferences</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You have the right to accept or reject cookies. Most web browsers automatically accept cookies, but you can usually modify your browser settings to decline cookies if you prefer.
                </p>
                
                <div className="bg-primary-50 rounded-xl p-6 mt-4">
                  <h4 className="font-semibold text-primary-800 mb-3">How to Manage Cookies:</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                    <li><strong>Browser Settings:</strong> Most browsers allow you to refuse or accept cookies through their settings</li>
                    <li><strong>Browser Extensions:</strong> Install browser extensions that block or manage cookies</li>
                    <li><strong>Opt-Out Tools:</strong> Use third-party opt-out tools provided by advertising networks</li>
                    <li><strong>Privacy Settings:</strong> Adjust privacy settings in your browser to control cookie behavior</li>
                  </ul>
                  <p className="text-sm text-gray-600 mt-4">
                    <strong>Note:</strong> Disabling cookies may affect the functionality of our website and your user experience.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 mt-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Browser-Specific Instructions:</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 text-sm">
                    <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies and other site data</li>
                    <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</li>
                    <li><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</li>
                    <li><strong>Edge:</strong> Settings → Cookies and site permissions → Cookies and site data</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">7. Updates to This Policy</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated policy on this page and updating the "Last Updated" date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-3xl font-bold text-primary-600 mb-4">8. Contact Us</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions about our use of cookies or this Cookie Policy, please contact us:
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

export default CookiesPolicy;
