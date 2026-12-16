"use client";

import { useState } from "react";
import {
  CaretRightOutlined,
  DownOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { FaArrowLeft } from "react-icons/fa";
import Link from "next/link";
import Header from "../common/header/Header";
import TopNavBar from "../common/header/TopNavBar";
import SmallHeader from "../common/header/SmallHeader";

type Props = {
  newBlogArticle: any;
};

type idNavigatorType = {
  id: string;
  label: string;
  subheadingd?: SubHeadingsType[];
};

type SubHeadingsType = {
  id: string;
  label: string;
};

type FAQ = {
  question: string;
  answer: string;
};

const NewBlogComponent = ({ newBlogArticle }: Props) => {
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleFAQ = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div className="">
      <div
        style={{
          backgroundImage: "url('/new-blog-articles/new-blogs-bg-image.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="m-2 sm:m-4 flex h-[300px] flex-col rounded-3xl lg:h-[380px] sm:rounded-2xl"
      >
        <div className="hidden lg:flex">
          <TopNavBar pathname="/test/" />
        </div>
        <div className="block lg:hidden">
          <SmallHeader />
        </div>
        <div className="flex flex-col items-center justify-center h-full -mt-10 lg:mt-0">
          <p className="text-white text-center text-[40px] sm:text-[48px] font-bold">
            Blogs
          </p>
        </div>
      </div>
      <div className="px-4 lg:px-32">
        <div className="relative">
          <div className="lg:flex items-center gap-10 my-5 lg:my-10">
            {/* Title */}
            <div className="lg:w-[30%] font-nunito">
              <div className="lg:hidden text-[12px] lg:text-[14px] text-[#525252] flex items-center gap-2">
                <p>{newBlogArticle?.readTime}</p>
                <p className="bg-[#525252] w-1 sm:w-2 h-1 sm:h-2 rounded-full" />
                <p>{newBlogArticle?.author}</p>
                <p className="bg-[#525252] w-1 sm:w-2 h-1 sm:h-2 rounded-full" />
                <p>{newBlogArticle?.date}</p>
              </div>

              <h1 className="text-[24px] lg:text-[34px] font-semibold mb-4 sm:mb-0">
                {newBlogArticle?.blogTitle}
              </h1>

              <div className="hidden text-[12px] lg:text-[14px] text-[#525252] lg:flex items-center gap-2 mt-1">
                <p>{newBlogArticle?.readTime}</p>
                <p className="bg-[#525252] w-1 sm:w-2 h-1 sm:h-2 rounded-full" />
                <p>{newBlogArticle?.author}</p>
                <p className="bg-[#525252] w-1 sm:w-2 h-1 sm:h-2 rounded-full" />
                <p>{newBlogArticle?.date}</p>
              </div>
            </div>

            {/* Image */}
            <div className="lg:w-[70%] rounded-lg">
              <img
                src={newBlogArticle?.innerimage}
                alt={newBlogArticle?.blogTitle}
                className="w-full h-full rounded-lg"
              />
            </div>
          </div>
          <Link
            href="/blog"
            className="hidden absolute top-5 lg:flex items-center gap-2 text-theme_primary hover:text-[#f5b418] cursor-pointer"
          >
            <FaArrowLeft />
            <p>Back</p>
          </Link>
        </div>
        <div className="lg:flex items-start gap-10 mb-20 h-screen overflow-hidden">
          <div
            className="mt-10 lg:mt-0 lg:w-[30%] p-5 bg-[#E57E0014] max-h-full overflow-y-scroll [&::-webkit-scrollbar]:w-1
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:bg-gray-400
              [&::-webkit-scrollbar-thumb]:rounded-full pr-2
              hidden sm:block
              "
          >
            <h2 className="text-[24px] font-urbanist font-semibold">
              In this Blog
            </h2>
            <div className="flex flex-col mt-3">
              {newBlogArticle?.idNavigator.map((item: idNavigatorType) => {
                const subheadings: SubHeadingsType[] =
                  "subheadings" in item && Array.isArray(item.subheadings)
                    ? (item.subheadings as SubHeadingsType[])
                    : [];
                const hasSubheadings = subheadings.length > 0;
                const isOpen = openItems.includes(item.id);

                return (
                  <div key={item.id} className="border-b border-[#DDE3EC]">
                    <div
                      className="flex items-center justify-between py-3 cursor-pointer"
                      onClick={() => {
                        if (hasSubheadings) {
                          toggleItem(item.id);
                          setSelectedItem(item.id);
                        } else {
                          setSelectedItem(item.id);
                          document
                            .getElementById(item.id)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                    >
                      <span
                        className={`text-[14px] leading-[1.4] ${
                          selectedItem === item.id
                            ? "text-[#0F53B9] font-semibold"
                            : "text-[#212121] font-normal"
                        }`}
                      >
                        {item.label}
                      </span>

                      {hasSubheadings && (
                        <DownOutlined
                          size={18}
                          className={`shrink-0 transition-transform duration-200 ml-4 ${
                            isOpen ? "rotate-180" : ""
                          } ${selectedItem === item.id ? "text-[#0F53B9]!" : "text-[#212121]!"}`}
                        />
                      )}
                    </div>

                    {hasSubheadings && isOpen && (
                      <div className="pb-3 pl-4 max-h-80 overflow-y-auto">
                        {subheadings.map((subheading: SubHeadingsType) => (
                          <div
                            key={subheading.id}
                            className="flex items-center gap-2 py-2 cursor-pointer"
                            onClick={() =>
                              document
                                .getElementById(subheading.id)
                                ?.scrollIntoView({ behavior: "smooth" })
                            }
                          >
                            <CaretRightOutlined
                              size={14}
                              className="shrink-0"
                            />

                            <span className="text-[14px]">
                              {subheading.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div
            className="blog-detail-content lg:w-[70%] mt-6 lg:mt-0 h-full overflow-y-auto [&::-webkit-scrollbar]:w-1
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:bg-gray-400
              [&::-webkit-scrollbar-thumb]:rounded-full pr-2"
          >
            <div
              dangerouslySetInnerHTML={{
                __html: newBlogArticle?.content || "",
              }}
              className="  
                  [&_h2]:text-[22px]
                  [&_h2]:sm:text-[24px]
                  [&_h2]:font-semibold
                  [&_h3]:sm:text-[18px]
                  [&_h3]:font-semibold
                  [&_h4]:sm:text-[16px]
                  [&_h4]:font-semibold
                  [&_p]:text-[14px]
                  [&_li]:text-[14px]
                  [&_strong]:text-[14px]
                  [&_strong]:font-semibold
                  [&_ul]:list-disc
                  [&_ul]:pl-5 
                "
            />

            {newBlogArticle.faqs && (
              <div id="FAQ" className="flex w-full items-center justify-end">
                <div className="rounded-3xl border border-gray-300 p-5 sm:p-8 w-full">
                  <p className="text-[22px] sm:text-[24px] font-semibold">
                    Frequently Asked Questions
                  </p>

                  {newBlogArticle.faqs.map((faq: FAQ, index: number) => (
                    <div
                      key={index}
                      className={`my-4 w-full rounded-2xl bg-[#F5F5F5] p-2 sm:p-5 ${openFaq === index ? "shadow-[0px_5px_15px_5px_#1ABC9C33]" : ""}`}
                    >
                      <div
                        onClick={() => handleToggleFAQ(index)}
                        className="flex cursor-pointer items-start gap-2 sm:gap-4"
                      >
                        <div>
                          <p className="flex h-6 sm:h-8 w-6 sm:w-8 items-center justify-center rounded-full bg-[#E0E0E0] text-[12px] sm:text-[14px] font-semibold">
                            {String(index + 1).padStart(2, "0")}
                          </p>
                        </div>

                        <div className="flex-1">
                          <p className="text-[14px] sm:text-[18px] font-semibold">
                            {faq.question}
                          </p>

                          {openFaq === index && (
                            <p className="mt-4 text-[12px] sm:text-[14px] text-gray-600">
                              {faq.answer}
                            </p>
                          )}
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleFAQ(index);
                          }}
                          className="cursor-pointer text-base sm:text-xl"
                        >
                          {openFaq === index ? (
                            <PlusOutlined className="rotate-45" />
                          ) : (
                            <PlusOutlined />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewBlogComponent;
