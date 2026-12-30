import blogdata from "@/components/blogpagecomponents/blogdata.json";
import Link from "next/link";
import dynamic from "next/dynamic";
import { LuMessagesSquare } from "react-icons/lu";
import { BiTimeFive } from "react-icons/bi";
import { FaUser, FaArrowLeft, FaArrowUp } from "react-icons/fa";
// import ContactForm from "@/components/common/form/ContactForm";
import { Metadata } from "next";
import { Table } from "antd";
import newBlogsData from "@/components/blogpagecomponents/blog-data";
import NewBlogComponent from "@/components/blogpagecomponents/NewBlogComponent";
import NewBlogContactForm from "@/components/blogpagecomponents/NewBlogContactForm";

type Props = {
  params: { slug: string };
};

export const generateMetadata = ({ params }: Props): Metadata => {
  const article = blogdata.articles.find((item) => item.slug === params.slug);
  const newArticle = newBlogsData.find((item) => item.slug === params.slug);

  if (!article && !newArticle) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article?.title || newArticle?.title}`,
    description: `${article?.SEOdesc || newArticle?.SEOdesc}`,
    keywords: `${article?.SEOkeywords || newArticle?.SEOkeywords}`,
    robots: "index, follow",
    formatDetection: { telephone: false },
    viewport:
      "initial-scale=1.0, maximum-scale=1.0, user-scalable=0, width=device-width",
    authors: [
      {
        name: "University of Debrecen Southasia Regional Office",
        url: "https://www.facebook.com/UODHROSA/",
      },
    ],
    publisher: "https://www.facebook.com/UODHROSA/",

    openGraph: {
    type: "article",
    url: `${newArticle?.openGraphURL} || ''`,

    title: `${article?.title || newArticle?.title}`,

    description: `${article?.SEOdesc || newArticle?.SEOdesc}`,

    siteName: "University of Debrecen South Asia Regional Office",

    images: [
      {
        url: `${newArticle?.openGraphImageURL} || ''`,
        alt: `${newArticle?.openGraphImageAlt} || ''`,
      },
    ],
  },
  };
};

const ContactForm = dynamic(
  () => import("@/components/common/form/ContactForm"),
  { ssr: false },
);

export const dynamicParams = false;

export async function generateStaticParams() {
  const allArticles = [...newBlogsData, ...blogdata.articles];

  return allArticles.map((article) => ({
    slug: article.slug,
  }));
}

const ArticleDetailPage = ({ params }: { params: { slug: string } }) => {
  const replaceTextWithLinks = (text: any, links: any) => {
    if (!links) return text;

    let newText = text;

    Object.keys(links).forEach((key) => {
      const link = links[key];
      const linkPattern = new RegExp(`\\[${link.title}\\]\\(${key}\\)`, "g");

      let attributes = 'target="_blank" rel="noopener noreferrer"';

      // For phone and email links, don't open in new tab
      if (link.type === "phone" || link.type === "email") {
        attributes = "";
      }

      const attrs = attributes ? ` ${attributes}` : "";

      newText = newText.replace(
        linkPattern,
        `<a class="text-[#F5B418] font-semibold hover:underline" href="${link.url}"${attrs}>${link.title}</a>`,
      );
    });

    return newText;
  };

  const { slug } = params;
  const article = blogdata.articles.find((item) => item.slug === slug);
  const newBlogArticle = newBlogsData.find((item) => item.slug === slug);

  if (!article && !newBlogArticle) {
    return <div>Article not found</div>;
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {(article || newBlogArticle) &&
        (article && article.id < 104 ? (
          <div className="font-nunito mx-4 lg:mx-10">
            <div className="flex my-4 sm:ml-6">
              <h2 className="text-[18px] font-normal text-[#f5b418] flex items-center mt-2">
                <Link
                  href={"/blog"}
                  className="cursor-pointer flex pt-4 items-center text-[#144438] hover:text-[#f5b418]"
                >
                  <FaArrowLeft className="mr-2" />
                  Back
                </Link>
              </h2>
            </div>
            <div className="lg:flex items-center justify-between sm:p-6">
              <div className="flex-1">
                <h1 className="lg:text-[50px] text-[30px] font-extrabold lg:leading-[60px] text-[#f5b418] font-nunito">
                  {article?.blogTitle}
                </h1>
                <div className="flex items-center gap-3 pt-4 text-[#f5b418] font-nunito">
                  <div className="flex items-center">
                    <div className="pr-2">
                      <img
                        src={article.authorpic}
                        alt="Author Picture"
                        height={1000}
                        width={1000}
                        className="rounded-full h-[130px] object-cover w-[130px]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col item-start 1  justify-between gap-y-2">
                    <p className="hover:text-[#155744] flex cursor-pointer">
                      <span className="pr-2">
                        <FaUser size={20} />
                      </span>
                      {article.author}
                    </p>
                    <p className="flex hover:text-[#155744] cursor-pointer">
                      <span className="pr-2">
                        <BiTimeFive size={20} />
                      </span>
                      {article.readTime}
                    </p>
                    <p className="flex hover:text-[#155744] cursor-pointer">
                      <span className="pr-2">
                        <LuMessagesSquare size={20} />
                      </span>
                      {article.comments} Comments
                    </p>
                  </div>
                </div>
              </div>
              <div className="w-full pt-4 lg:pt-0 flex-1 lg:pl-4 h-full hidden lg:block">
                <img
                  src={article.innerimage}
                  alt={article.title}
                  className="w-full h-[350px] object-contain rounded"
                  width={5000}
                  height={5000}
                />
              </div>
            </div>

            <div className="sm:px-8 text-[18px] text-[#64686d] leading-7 pr-1 lg:pt-10">
              {article.content.map((section, index) => (
                <div key={index} className="mb-4">
                  {section.heading && (
                    <h2 className="lg:text-[40px] text-[25px] pb-4 pt-6 font-extrabold lg:leading-[50px] text-[#f5b418] font-nunito">
                      {section.heading}
                    </h2>
                  )}
                  <p className="text-justify text-[24px] pb-2">
                    <strong>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: replaceTextWithLinks(
                            section.boldtext,
                            section.links,
                          ),
                        }}
                      />
                    </strong>
                  </p>
                  <p
                    className="text-justify pb-2"
                    dangerouslySetInnerHTML={{
                      __html: replaceTextWithLinks(section.text, section.links),
                    }}
                  />

                  {(section as any)?.tableData && (section as any)?.columns && (
                    <Table
                      dataSource={(section as any)?.tableData}
                      columns={(section as any)?.columns}
                      bordered
                      className=""
                      pagination={false}
                    />
                  )}

                  <div className="mx-4">
                    {section["bullets,"] && (
                      <ul className="text-[14px] gap-2 lg:text-[16px] flex flex-col list-disc">
                        {Object.values(section["bullets,"]).map(
                          (bullet: string, bulletIndex: number) => (
                            <li
                              key={bulletIndex}
                              dangerouslySetInnerHTML={{
                                __html: replaceTextWithLinks(
                                  bullet,
                                  section.links,
                                ),
                              }}
                              className="ml-10"
                            />
                          ),
                        )}
                      </ul>
                    )}
                  </div>
                  <div>
                    {section?.images &&
                      section?.images.map((images, index) => (
                        <div key={index} className="flex justify-center">
                          <img src={images} alt="blog image" />
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="lg:mx-[10%] mx-4 pb-10 pt-6 flex flex-col justify-center items-center">
              <p className="text-[35px] pb-8 font-extrabold text-[#f5b418] underline flex justify-center lg:justify-start">
                Leave a Reply
              </p>
              <ContactForm />
            </div>
          </div>
        ) : (
          <>
            <NewBlogComponent newBlogArticle={newBlogArticle} />
            <NewBlogContactForm />
          </>
        ))}
    </>
  );
};

export default ArticleDetailPage;
