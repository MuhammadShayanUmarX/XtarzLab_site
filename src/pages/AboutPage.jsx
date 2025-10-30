import React from "react";
import { Helmet } from "react-helmet-async";
import About from "../components/About";

const AboutPage = () => {
  return (
    <div className="pt-24">
      <Helmet>
        <title>About XtarzLab - AI Software Development Team & Company</title>
        <meta name="description" content="Learn about XtarzLab's mission to revolutionize business through AI. Meet our expert team of developers, data scientists, and AI specialists based in Pakistan." />
        <meta name="keywords" content="about XtarzLab, AI company Pakistan, software development team, artificial intelligence experts, machine learning specialists, data science team, company mission" />
        <meta name="author" content="XtarzLab" />
        <meta property="og:title" content="About XtarzLab - AI Software Development Team & Company" />
        <meta property="og:description" content="Learn about XtarzLab's mission to revolutionize business through AI. Meet our expert team of developers, data scientists, and AI specialists." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://xtarzlab.com/about" />
        <meta property="og:image" content="https://xtarzlab.com/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About XtarzLab - AI Software Development Team & Company" />
        <meta name="twitter:description" content="Learn about XtarzLab's mission to revolutionize business through AI. Meet our expert team of developers, data scientists, and AI specialists." />
        <meta name="twitter:image" content="https://xtarzlab.com/logo.png" />
        <link rel="canonical" href="https://xtarzlab.com/about" />
      </Helmet>
      <About />
    </div>
  );
};

export default AboutPage;
