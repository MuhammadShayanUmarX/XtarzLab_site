import React from "react";
import { Helmet } from "react-helmet-async";
import Services from "../components/Services";

const ServicesPage = () => {
  return (
    <div className="pt-24">
      <Helmet>
        <title>AI Software Development Services - XtarzLab</title>
        <meta name="description" content="Comprehensive AI software development services including web development, mobile apps, machine learning, data analytics, business automation, and technical consultation." />
        <meta name="keywords" content="AI software development services, web development, mobile app development, machine learning services, data analytics, business automation, technical consultation, AI solutions Pakistan" />
        <meta name="author" content="XtarzLab" />
        <meta property="og:title" content="AI Software Development Services - XtarzLab" />
        <meta property="og:description" content="Comprehensive AI software development services including web development, mobile apps, machine learning, data analytics, and business automation." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://xtarzlab.com/services" />
        <meta property="og:image" content="https://xtarzlab.com/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Software Development Services - XtarzLab" />
        <meta name="twitter:description" content="Comprehensive AI software development services including web development, mobile apps, machine learning, data analytics, and business automation." />
        <meta name="twitter:image" content="https://xtarzlab.com/logo.png" />
        <link rel="canonical" href="https://xtarzlab.com/services" />
      </Helmet>
      <Services />
    </div>
  );
};

export default ServicesPage;
