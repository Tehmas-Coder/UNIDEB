import newBlogsData from "@/components/blogpagecomponents/blog-data";
import NewBlogComponent from "@/components/blogpagecomponents/NewBlogComponent";
import React from "react";

const Test = () => {
  const article = newBlogsData[0];
  return (
    <div>
      <NewBlogComponent newBlogArticle={article} key={article.id} />
    </div>
  );
};

export default Test;
