import newBlogsData from "@/components/blogpagecomponents/blog-data";
import NewBlogComponent from "@/components/blogpagecomponents/NewBlogComponent";
import NewBlogContactForm from "@/components/blogpagecomponents/NewBlogContactForm";
import React from "react";

const Test = () => {
  const article = newBlogsData[0];
  return (
    <div>
      <NewBlogComponent newBlogArticle={article} key={article.id} />
      <NewBlogContactForm />
    </div>
  );
};

export default Test;
