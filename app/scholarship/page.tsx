import React, { useState } from "react";
import data from "../data.json";
import { Metadata } from "next";
import DynamicContentRender from "@/components/dynamiccontentrendercomponent/DynamicContentRender";
import ScholarshipDetails from "@/components/scholarshipcomponents/ScholarshipDetails";

export const metadata: Metadata = {
  title: "University of Debrecen Southasia Scholarships",
  description:
    "Explore over 80 degree programs fully taught in English at the University of Debrecen, including Medical School, Foundation Programs, Undergraduate Programs, Graduate Programs, Scholarships, and PhD/Doctoral Programs. The university offers and participates in multiple scholarship programs to facilitate its students in funding their education.",
  keywords:
    "University of Debrecen, Medical Degree Programs, English-taught programs, Foundation Programs, Undergraduate Programs, Graduate Programs, PhD Programs",
  robots: "index, follow",
  formatDetection: { telephone: false },
  viewport:
    "initial-scale=1.0, maximum-scale=1.0, user-scalable=0, width=device-width",
  authors: [
    {
      name: " University of Debrecen Southasia Regional Office",
      url: "https://www.facebook.com/UODHROSA/",
    },
  ],
  publisher: "https://www.facebook.com/UODHROSA/",
};

const page = () => {
  const scholarshipNames = [
    "Stipendium Hungaricum Scholarship 2027/2028 – open",
    "UD International Scholarship – closed",
    // "Scholarship for Christian Young People (SCYP)",
    // "Siblings Discount",
    // "Academic Scholarship",
    "FAO–Hungarian Government Scholarship Programme 2026–2027 – closed",
    "Diaspora Scholarship – closed",

  ];


  const scholarshipData = data.ScholarshipData;

  return (
    <>
      <ScholarshipDetails scholarshipNames={scholarshipNames}/>
    </>
  );
};

export default page;
