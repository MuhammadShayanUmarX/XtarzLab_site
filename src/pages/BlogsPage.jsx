import React from "react";
import { Helmet } from "react-helmet-async";
import Blogs from "../components/Blogs";

const BlogsPage = () => {
  return (
    <div className="pt-24">
      <Helmet>
        <title>AI & Technology Blog - XtarzLab Insights</title>
        <meta name="description" content="Stay updated with the latest insights on AI, machine learning, software development, data analytics, and technology trends from XtarzLab experts." />
        <meta name="keywords" content="AI blog, machine learning blog, software development blog, data analytics blog, technology insights, AI trends, programming blog, tech news" />
        <meta name="author" content="XtarzLab" />
        <meta property="og:title" content="AI & Technology Blog - XtarzLab Insights" />
        <meta property="og:description" content="Stay updated with the latest insights on AI, machine learning, software development, data analytics, and technology trends from XtarzLab experts." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://xtarzlab.com/blogs" />
        <meta property="og:image" content="https://xtarzlab.com/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI & Technology Blog - XtarzLab Insights" />
        <meta name="twitter:description" content="Stay updated with the latest insights on AI, machine learning, software development, data analytics, and technology trends from XtarzLab experts." />
        <meta name="twitter:image" content="https://xtarzlab.com/logo.png" />
        <link rel="canonical" href="https://xtarzlab.com/blogs" />
      </Helmet>
      <Blogs />
    </div>
  );
};

export default BlogsPage;
