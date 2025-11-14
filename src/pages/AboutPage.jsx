import React from "react";
import { Helmet } from "react-helmet-async";
import About from "../components/About";

const AboutPage = () => {
  return (
    <div className="pt-24">
      <Helmet>
        <title>About XtarzLab - AI Software Development Team & Company | Muhammad Shayan Umar</title>
        <meta name="description" content="Learn about XtarzLab's mission to revolutionize business through AI. Founded by Muhammad Shayan Umar, serving clients worldwide. Meet our expert team of developers, data scientists, and AI specialists." />
        <meta name="keywords" content="Muhammad Shayan Umar, about XtarzLab, AI company, software development team, artificial intelligence experts, machine learning specialists, data science team, company mission, worldwide IT company, global software development, international AI company" />
        <meta name="author" content="Muhammad Shayan Umar, XtarzLab" />
        <meta name="distribution" content="global" />
        <meta name="coverage" content="Worldwide" />
        <meta property="og:title" content="About XtarzLab - AI Software Development Team & Company | Muhammad Shayan Umar" />
        <meta property="og:description" content="Learn about XtarzLab's mission to revolutionize business through AI. Founded by Muhammad Shayan Umar, serving clients worldwide. Meet our expert team of developers, data scientists, and AI specialists." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://xtarzlab.site/about" />
        <meta property="og:image" content="https://xtarzlab.site/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About XtarzLab - AI Software Development Team & Company | Muhammad Shayan Umar" />
        <meta name="twitter:description" content="Learn about XtarzLab's mission to revolutionize business through AI. Meet our expert team of developers, data scientists, and AI specialists." />
        <meta name="twitter:image" content="https://xtarzlab.site/logo.png" />
        <link rel="canonical" href="https://xtarzlab.site/about" />
        <script type="application/ld+json">{`
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About XtarzLab",
          "description": "Learn about XtarzLab, founded by Muhammad Shayan Umar, and our mission to revolutionize business through AI",
          "url": "https://xtarzlab.site/about",
          "mainEntity": {
            "@type": "Person",
            "name": "Muhammad Shayan Umar",
            "jobTitle": "Founder & CEO",
            "worksFor": {
              "@type": "Organization",
              "name": "XtarzLab"
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Rawalpindi",
              "addressRegion": "Punjab",
              "addressCountry": "PK"
            }
          }
        }
        `}</script>
      </Helmet>
      <About />
    </div>
  );
};

export default AboutPage;
