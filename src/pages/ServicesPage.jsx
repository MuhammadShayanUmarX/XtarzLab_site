import React from "react";
import { Helmet } from "react-helmet-async";
import Services from "../components/Services";

const ServicesPage = () => {
  return (
    <div className="pt-24">
      <Helmet>
        <title>AI Software Development Services - XtarzLab | Muhammad Shayan Umar</title>
        <meta name="description" content="Comprehensive AI software development services by XtarzLab (Muhammad Shayan Umar) including web development, mobile apps, machine learning, data analytics, business automation, and technical consultation. Serving clients worldwide." />
        <meta name="keywords" content="Muhammad Shayan Umar, AI software development services, web development, mobile app development, machine learning services, data analytics, business automation, technical consultation, worldwide AI solutions, global IT services, international software development, remote development services" />
        <meta name="author" content="Muhammad Shayan Umar, XtarzLab" />
        <meta name="distribution" content="global" />
        <meta name="coverage" content="Worldwide" />
        <meta property="og:title" content="AI Software Development Services - XtarzLab | Muhammad Shayan Umar" />
        <meta property="og:description" content="Comprehensive AI software development services including web development, mobile apps, machine learning, data analytics, and business automation. Serving clients worldwide." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://xtarzlab.site/services" />
        <meta property="og:image" content="https://xtarzlab.site/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Software Development Services - XtarzLab | Muhammad Shayan Umar" />
        <meta name="twitter:description" content="Comprehensive AI software development services including web development, mobile apps, machine learning, data analytics, and business automation." />
        <meta name="twitter:image" content="https://xtarzlab.site/logo.png" />
        <link rel="canonical" href="https://xtarzlab.site/services" />
      </Helmet>
      <Services />
    </div>
  );
};

export default ServicesPage;
