import React from "react";
import { FaCircle } from "react-icons/fa";
import data from "../data.json";
import { Metadata } from "next";
import DynamicContentRender from "@/components/dynamiccontentrendercomponent/DynamicContentRender";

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
      <div className="flex flex-col justify-center font-nunito pt-16 pb-12 px-4 lg:px-[14%]">
        <h1 className="text-[28px] md:text-[36px] lg:text-[42px] font-bold text-[#155744] py-2 pb-4 leading-tight">
          What support might you receive to finance your studies?
        </h1>
        <h1 className="text-[35px] md:text-[50px] font-bold text-[#F5B418] py-2 pb-4">
          Scholarships
        </h1>

        <ul className="list-none p-0">
          {" "}
          {scholarshipNames.map((name, index) => (
            <>
              <li
                key={index}
                className="flex items-center text-[18px] text-[#155744]  mb-2"
              >
                <a href={"#" + index.toString()} className="flex items-center">
                  <FaCircle className="mr-2" size={8} />
                  {/* Use dangerouslySetInnerHTML to render HTML markup */}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: name.replace(
                        "- closed",
                        `<span class="bg-[#F5B418] "> closed</span>`,
                      ),
                    }}
                  />
                </a>
              </li>
            </>
          ))}
        </ul>

        <div>

          <h1 className="text-3xl font-bold">Stipendium Hungaricum Scholarship 2027/2028</h1>

          <div>
            <h2 className="text-2xl font-semibold mt-5">Study at the University of Debrecen, Hungary, with a Fully Funded Scholarship</h2>

            <img src="/university-of-debrecen.png" alt="university of debrecen"
              className="p-12 w-full h-full rounded-lg"
            />
            <p className="mt-5">Applications are now open for the Stipendium Hungaricum Scholarship Programme for the 2027/2028 academic year.</p>
            <p className="mt-5">Take the next step towards your academic future at the University of Debrecen, one of Hungary's leading public research universities, with financial support from the Hungarian Government.</p>
            <ul className="mt-5 list-disc ml-10">
              <li><strong>Applications:</strong> Now Open</li>
              <li><strong>Application Deadline:</strong>15 January 2027</li>
              <li><strong>Study Intake:</strong> September 2027</li>
              <li><strong>Study Levels:</strong> Bachelor's, Master's, One-Tier Master's and PhD</li>
              <li><strong>Application Fee:</strong> Free of Charge</li>
            </ul>

            <p className="mt-5 text-3xl font-bold text-blue-700 underline underline-offset-10"><a href="https://southasia.edu.unideb.hu/contact/" target="_blank">Apply Now</a></p>
          </div>

          <div>

            <h1 className="text-3xl font-bold mt-5">What is the Stipendium Hungaricum Scholarship?</h1>
            <p className="mt-5">The Stipendium Hungaricum Scholarship is a prestigious international scholarship programme funded by the Hungarian Government. It provides talented international students with the opportunity to pursue higher education in Hungary without paying tuition fees.</p>
            <p className="mt-5">Through this scholarship, eligible students can pursue their academic goals at the University of Debrecen while experiencing European education, an international learning environment, and a diverse student community.
            </p>
          </div>

          <div>
            <h1 className="text-3xl font-bold mt-5">Stipendium Hungaricum Scholarship Benefits</h1>
            <ul className="mt-5 list-disc ml-10">
              <li>Full Tuition Fee Coverage</li>
              <li>Monthly Financial Stipend</li>
              <li>Free or Subsidised Accommodation</li>
              <li>Medical Insurance Coverage</li>
              <li>No Application Fees</li>
              <li>Free University Admission Examination</li>
            </ul>
          </div>

          <div>
            <h1 className="text-3xl font-bold mt-5">Why Choose the University of Debrecen?</h1>
            <p className="mt-5">Experience high-quality European education at an internationally recognised public research university with a strong academic heritage and a vibrant international community.</p>
            <ul className="mt-5 list-disc ml-10">
              <li>34,000 Students</li>
              <li>8,000 International Students</li>
              <li>130+ Nationalities</li>
              <li>13 Faculties</li>
              <li>8 Campuses</li>
              <li>500+ Research Laboratories</li>
              <li>2 Teaching Hospitals</li>
              <li>English-Taught Education Since 1987</li>
              <li>Strong Industry and Research Partnerships</li>
            </ul>
            <p className="mt-5">The University of Debrecen combines academic excellence, modern research facilities and practical learning opportunities to help students prepare for their future careers.</p>
            <div className="flex items-center gap-3">
              <p className=" text-xl font-bold text-blue-700 underline underline-offset-10"><a href="https://southasia.edu.unideb.hu/ranking/" target="_blank">Explore University Rankings</a> </p> |<p> <a className="mt-5 text-xl font-bold text-blue-700 underline underline-offset-10" href="https://southasia.edu.unideb.hu/blog/blog-details/University-of-Debrecen-Student-Life-Essential-Guide-for-Success/" target="_blank">Discover Student Life</a></p>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold mt-5">Available Study Programmes</h1>
            <p className="mt-5">The University of Debrecen offers a wide range of academic programmes across multiple disciplines under the Stipendium Hungaricum Scholarship.</p>
          </div>

          <div>
            <h1 className="text-3xl font-bold mt-5">Study Fields</h1>
            <ul className="mt-5 list-disc ml-10">
              <li>Medicine and Medical Sciences</li>
              <li>Engineering</li>
              <li>Business and Economics</li>
              <li>Computer Science and Information Technology</li>
              <li>Health Sciences</li>
              <li>Agriculture</li>
              <li>Humanities</li>
              <li>Natural Sciences</li>
            </ul>
          </div>

          <div>
            <h1 className="text-3xl font-bold mt-5">Study Levels</h1>
            <ul className="mt-5 list-disc ml-10">
              <li className="mt-3 text-xl font-bold text-blue-700 underline underline-offset-10"><a href="https://southasia.edu.unideb.hu/undergraduate-program/?item=0&id=0" target="_blank">Bachelor's Programmes</a></li>
              <li className="mt-3 text-xl font-bold text-blue-700 underline underline-offset-10"><a href="https://southasia.edu.unideb.hu/graduate-program/?item=0&id=0" target="_blank">Master's Programmes</a></li>
              <li className="mt-3 text-xl font-bold text-blue-700 underline underline-offset-10"><a href="https://southasia.edu.unideb.hu/medical-study-program/?item=0&id=0" target="_blank">Medical degree programs</a></li>
              <li className="mt-3 text-xl font-bold text-blue-700 underline underline-offset-10"><a href="https://southasia.edu.unideb.hu/doctoral-program/?item=0&id=0" target="_blank">PhD and Doctoral Programmes</a></li>
            </ul>
            <p className="mt-5">Programme availability varies according to your nationality and the educational cooperation agreement between your country and Hungary.</p>
            <h1 className="text-2xl font-bold text-blue-700 underline underline-offset-10 mt-5"><a href="https://southasia.edu.unideb.hu/study-programs/" target="_blank">Explore All University Programmes</a></h1>
            <h1 className="text-2xl font-bold text-blue-700 underline underline-offset-10 mt-5"><a href="https://stipendiumhungaricum.hu/studyfinder/" target="_blank">Check Scholarship-Eligible Programmes</a></h1>

          </div>

          <div>
            <h1 className="text-4xl font-bold mt-5">Stipendium Hungaricum Scholarship Eligibility</h1>
            <h2 className="text-2xl font-bold mt-5">Applicants must:</h2>
            <div>
              <ul className="mt-5 list-disc ml-10">
                <li>Be citizens of an eligible sending country.</li>
                <li>Meet the selected programme&apos;s academic requirements.</li>
                <li>Meet the language proficiency requirements.</li>
                <li>Submit all required documents before the deadline.</li>
                <li>Meet their country&apos;s Sending Partner requirements.</li>
                <li>Receive a nomination from the Sending Partner.</li>
                <li>Pass the university admission exam or interview, where applicable.</li>
              </ul>
              <p className="mt-5">Additional requirements may vary by country and programme.</p>
              <h2 className="text-2xl font-bold mt-5 underline text-blue-700"><a href="https://stipendiumhungaricum.hu/partners/" target="_blank">Check Your Country's Eligibility</a></h2>
            </div>

            <div>

            </div>
            <h1 className="text-4xl font-bold mt-5">Stipendium Hungaricum Scholarship Support for South Asian and Middle Eastern Students</h1>
            <p>The <a className="underline text-blue-700" href="https://southasia.edu.unideb.hu/" target="_blank">University of Debrecen South Asia Regional Office</a> provides dedicated guidance and application support to prospective students applying for the Stipendium Hungaricum Scholarship.</p>
            <p className="mt-5">As the official regional office of the University of Debrecen, our experienced team helps students navigate the scholarship application process, from initial eligibility assessment to application submission</p>
            <h2 className="text-2xl font-bold mt-5">How We Support You</h2>

            <ul className="mt-5 list-disc ml-10">
              <li>Free Scholarship Consultation</li>
              <li>Eligibility Assessment</li>
              <li>Programme Selection Guidance</li>
              <li>Country-Specific Application Guidance</li>
              <li>Document Checklist and Review</li>
              <li>Motivation Letter Feedback</li>
              <li>Application Submission Assistance</li>
              <li>Entrance Examination &amp; Interview Guidance</li>
            </ul>

            <p className="mt-5">
              Through our offices in Pakistan, Bangladesh, and the UAE, along with our dedicated India desk, we provide personalised support to students across South Asia and the Middle East.
            </p>
            <p className="mt-3">
              We aim to simplify your scholarship application journey and help you submit a complete and well-prepared application.
            </p>
            <h2 className="text-2xl font-bold mt-5 underline text-blue-700"><a href="https://southasia.edu.unideb.hu/representative/" target="_blank">Contact Our Regional Office</a></h2>


          </div>

          <div>
            <h1 className="text-4xl font-bold mt-3">How to Apply for the Stipendium Hungaricum Scholarship 2027/2028</h1>
            <p className="mt-3">Follow these steps to apply for the scholarship at the University of Debrecen.</p>

            <h3 className="text-2xl font-bold mt-3">Step 1: Review the Call for Applications</h3>
            <p className="mt-3">Check eligibility, scholarship conditions, and required documents.</p>

            <h3 className="text-2xl font-bold mt-3">Step 2: Contact Your Sending Partner</h3>
            <p className="mt-3">Confirm country-specific requirements and nomination procedures.</p>

            <h3 className="text-2xl font-bold mt-3">Step 3: Create Your Online Application</h3>
            <p className="mt-3">Create an account on the official scholarship application portal.</p>

            <h3 className="text-2xl font-bold mt-3">Step 4: Select the University of Debrecen</h3>
            <p className="mt-3">Choose the University of Debrecen and up to two eligible study programmes.</p>

            <h3 className="text-2xl font-bold mt-3">Step 5: Upload the Required Documents</h3>
            <p className="mt-3">Complete your application and upload all required documents.</p>

            <h3 className="text-2xl font-bold mt-3">Step 6: Submit Your Application</h3>
            <p className="mt-3">Apply before 15 January 2027, 2:00 PM CET, and fulfil any additional Sending Partner requirements.</p>

            <p className="text-2xl font-bold mt-3 underline text-blue-700">
              <a href="https://apply.stipendiumhungaricum.hu/" target="_blank"></a>
              Apply for the Stipendium Hungaricum Scholarship
            </p>
          </div>

          <div>
            <h1 className="text-4xl font-bold mt-5">Required Application Documents</h1>
            <p className="font-bold mt-5">Applicants generally need to prepare the following documents:</p>

            <ul className="mt-5 list-disc ml-10">
              <li>Completed Online Application Form</li>
              <li>Motivation Letter</li>
              <li>Academic Certificates</li>
              <li>Academic Transcripts</li>
              <li>Proof of Language Proficiency</li>
              <li>Passport or Accepted Identification Document</li>
              <li>Required Document Translations</li>
              <li>Additional Programme-Specific Documents</li>
            </ul>

            <p className="mt-5">
              Doctoral applicants may also be required to submit a research plan, recommendation letters and a supervisor&apos;s statement, where applicable.
            </p>
            <p className="mt-5">
              Applicants should refer to the official Call for Applications for the complete document checklist and submission requirements.
            </p>
            <p className="mt-5 text-xl font-bold text-blue-600 underline">
              <a href="https://eduapply.com/students/blog/stipendium-hungaricum-documents-checklist-attestation-translation-medical-certificate" target="_blank">View Application Guidelines and Documents</a>
            </p>
          </div>

          <div>
            <h1 className="text-4xl font-bold mt-5">Application and Selection Process</h1>

            <h3 className="text-xl font-bold mt-5">01. Sending Partner Nomination</h3>
            <p className="mt-5">
              Applications are reviewed for eligibility and nominated by the designated Sending Partner.
            </p>

            <h3 className="text-xl font-bold mt-5">02. University Evaluation</h3>
            <p className="mt-5">
              The University of Debrecen assesses nominated applications. Applicants may be invited for an admission exam or interview.
            </p>

            <h3 className="text-xl font-bold mt-5">03. Final Scholarship Decision</h3>
            <p className="mt-5">
              Tempus Public Foundation makes the final scholarship decisions. Applicants receive official notification of their results.
            </p>
          </div>

          <div>
            <h1 className="text-4xl font-bold mt-5">
              Stipendium Hungaricum Scholarship Timeline 2027/2028
            </h1>

            <table className="mt-5 border-collapse border border-black text-left">
              <thead>
                <tr>
                  <th className="border border-black px-3 py-1 font-bold">Application Stage</th>
                  <th className="border border-black px-3 py-1 font-bold">Timeline</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-black px-3 py-1">Applications Open</td>
                  <td className="border border-black px-3 py-1">December 2026</td>
                </tr>
                <tr>
                  <td className="border border-black px-3 py-1">Application Deadline</td>
                  <td className="border border-black px-3 py-1">15 January 2027</td>
                </tr>
                <tr>
                  <td className="border border-black px-3 py-1">Technical Review and Nomination</td>
                  <td className="border border-black px-3 py-1">January to February 2027</td>
                </tr>
                <tr>
                  <td className="border border-black px-3 py-1">University Admission Evaluation</td>
                  <td className="border border-black px-3 py-1">March to May 2027</td>
                </tr>
                <tr>
                  <td className="border border-black px-3 py-1">Scholarship Results</td>
                  <td className="border border-black px-3 py-1">June to July 2027</td>
                </tr>
                <tr>
                  <td className="border border-black px-3 py-1">Visa and Travel Preparations</td>
                  <td className="border border-black px-3 py-1">July to August 2027</td>
                </tr>
                <tr>
                  <td className="border border-black px-3 py-1">Commencement of Studies</td>
                  <td className="border border-black px-3 py-1">September 2027</td>
                </tr>
              </tbody>
            </table>

            <p className="mt-5">
              Country-specific Sending Partner deadlines may differ from the central application deadline.
            </p>
          </div>



          <div>
            <h1 className="text-4xl font-bold mt-5">
              Start Your Academic Journey at the University of Debrecen
            </h1>
            <p className="mt-5">
              Take the next step towards earning an internationally recognised degree in Hungary with the Stipendium Hungaricum Scholarship.
            </p>
            <p className="mt-5">
              The <a href="https://southasia.edu.unideb.hu/" className="text-blue-600 underline" target="_blank">University of Debrecen South Asia Regional Office</a> is available to provide information about academic programmes, admission requirements and study opportunities. </p>
            <p className="mt-5 font-bold">
              Application Deadline: 15 January 2027
            </p>
            <p className="mt-5 text-xl font-bold text-blue-600 underline">
              <a href="https://apply.stipendiumhungaricum.hu/" target="_blank">Apply Now</a>
            </p>
          </div>



          <div>
            <h1 className="text-4xl font-bold mt-5">Frequently Asked Questions</h1>

            <h3 className="text-2xl font-bold mt-5">
              1. Is the Stipendium Hungaricum Scholarship 2027/2028 fully funded?
            </h3>
            <p className="mt-5">
              The scholarship covers tuition fees and provides a monthly stipend, accommodation support, and medical insurance. However, students may need additional funds to cover their total living expenses.
            </p>

            <h3 className="text-2xl font-bold mt-5">
              2. What is the application deadline for the Stipendium Hungaricum Scholarship 2027?
            </h3>
            <p className="mt-5">
              The official application deadline is 15 January 2027 at 2:00 PM Central European Time (CET). Applicants should also check their country&apos;s Sending Partner deadline.
            </p>

            <h3 className="text-2xl font-bold mt-3">
              3. Can I study Medicine at the University of Debrecen through this scholarship?
            </h3>
            <p className="mt-3">
              Yes, eligible applicants may apply for Medicine and other available medical programmes, depending on their country&apos;s scholarship agreement and programme availability.
            </p>

            <h3 className="text-2xl font-bold mt-3">
              4. Is IELTS mandatory for the Stipendium Hungaricum Scholarship?
            </h3>
            <p className="mt-3">
              Language proficiency requirements depend on the selected academic programme and the relevant admission criteria. Applicants should check the specific requirements before applying.
            </p>

            <h3 className="text-2xl font-bold mt-3">
              5. Is there an application fee for the Stipendium Hungaricum Scholarship?
            </h3>
            <p className="mt-3">
              No. The scholarship application and university admission examination process are free of charge.
            </p>

            <h3 className="text-2xl font-bold mt-3">
              6. How many programmes can I apply for?
            </h3>
            <p className="mt-3">
              Applicants may select up to two eligible study programmes in the official application system.
            </p>

            <h3 className="text-2xl font-bold mt-3">
              7. Do I need an admission letter before applying for the scholarship?
            </h3>
            <p className="mt-3">
              No. You do not need to obtain university admission before submitting your scholarship application. The institution evaluates admission after the nomination stage.
            </p>

            <h3 className="text-2xl font-bold mt-3">
              8. Can South Asian students apply for the Stipendium Hungaricum Scholarship?
            </h3>
            <p className="mt-3">
              Yes. Students from participating South Asian countries can apply, subject to their country-specific eligibility criteria, programme availability and nomination requirements.
            </p>
          </div>














        </div>

        {/* <div>
          {scholarshipData.map((scholarship, index) => (
            <div key={index} id={index.toString()}>
              <DynamicContentRender data={scholarship} />
              <div className="sm:my-5">
                <a href={scholarship.apply_link}>
                  <button className="bg-[#F5B418] hover:bg-[#155744] text-[#155744] hover:text-[#F5B418] text-lg font-semibold p-3 sm:p-0 sm:py-3 sm:px-16 rounded-2xl duration-300 hover:scale-110">
                    Apply Now
                  </button>
                </a>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </>
  );
};

export default page;
