import React from "react";
import { Helmet } from "react-helmet-async";
import Blogs from "../components/Blogs";

const BlogsPage = () => {
  return (
    <div className="pt-24">
      <Helmet>
        <title>AI & Technology Blog - XtarzLab Insights | Muhammad Shayan Umar</title>
        <meta name="description" content="Stay updated with the latest insights on AI, machine learning, software development, data analytics, and technology trends from XtarzLab experts including Muhammad Shayan Umar. Global technology blog." />
        <meta name="keywords" content="Muhammad Shayan Umar, AI blog, machine learning blog, software development blog, data analytics blog, technology insights, AI trends, programming blog, tech news, worldwide technology blog, global tech insights" />
        <meta name="author" content="Muhammad Shayan Umar, XtarzLab" />
        <meta property="og:title" content="AI & Technology Blog - XtarzLab Insights | Muhammad Shayan Umar" />
        <meta property="og:description" content="Stay updated with the latest insights on AI, machine learning, software development, data analytics, and technology trends from XtarzLab experts." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://xtarzlab.site/blogs" />
        <meta property="og:image" content="https://xtarzlab.site/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI & Technology Blog - XtarzLab Insights" />
        <meta name="twitter:description" content="Stay updated with the latest insights on AI, machine learning, software development, data analytics, and technology trends from XtarzLab experts." />
        <meta name="twitter:image" content="https://xtarzlab.site/logo.png" />
        <link rel="canonical" href="https://xtarzlab.site/blogs" />
      </Helmet>
      <Blogs />
    </div>
  );
};

export default BlogsPage;
