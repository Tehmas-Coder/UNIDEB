"use client";
import React from "react";
import {
  ArrowRightOutlined,
  MailOutlined,
  PhoneOutlined,
  LineOutlined,
} from "@ant-design/icons";
import { Button, Form, Input, Select, Space, Tooltip } from "antd";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import TextArea from "antd/es/input/TextArea";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { countries } from "../common/constants";

const NewBlogContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form] = Form.useForm();

  const programOfInterestOptions = ["Medical", "Non-Medical", "Others"];

  const onSubmit = async () => {
    const values = form.getFieldsValue();

    try {
      setIsSubmitting(true);

      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: values.name,
          email: values.email,
          whatsapp: values.whatsapp,
          program: values.program,
          country: values.country,
          message: values.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_SECRET_KEY!,
      );

      console.log("Email sent successfully!");
      form.resetFields();
    } catch (error) {
      console.error("Email sending failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="w-full sm:flex sm:rounded-2xl px-4 sm:px-52 pb-10 sm:pb-20">
      <div className="flex flex-col bg-[#0C5938] px-4 sm:px-8 py-8 sm:py-12 text-white sm:w-1/2 sm:rounded-l-[28px] justify-center">
        <div className="mb-4 inline-flex w-fit items-center rounded-full border border-gray-300 bg-[#FFFFFF14] px-5 sm:mt-0">
          <p className="mt-1 rounded-full font-inter py-1 sm:py-2 font-[500] text-[#FFFFFF] sm:mt-0 text-[12px]">
            GET IN TOUCH
          </p>
        </div>
        <p className="font-openSans text-[26px] sm:text-[28px] font-bold leading-tight">
          Have Questions? We’re Here to Help!
        </p>
        <p className="mt-3 font-nunito text-[14px] sm:text-[16px]">
          Planning to study at the University of Debrecen? Our South Asia
          Regional Office is here to guide you through programmes, admission
          requirements, tuition fees, scholarships, and the application process.
        </p>
        <p className="mt-3 font-nunito text-[14px] sm:text-[16px]">
          Fill out the short form, and our team will get in touch to assist you.
        </p>

        <div className="flex flex-col gap-4 my-6">
          <div className="flex items-center gap-4">
            <p className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF14]">
              <MailOutlined className="text-xl" />
            </p>
            <div>
              <p className="font-urbanist text-[12px] sm:text-[14px] text-[#FFFFFF60]">
                EMAIL US
              </p>
              <p className="font-inter text-[14px]">southasia@reps.unideb.hu</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <p className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF14]">
              <PhoneOutlined className="text-xl" />
            </p>
            <div>
              <p className="font-urbanist text-[12px] sm:text-[14px] text-[#FFFFFF60]">
                PHONE / WHATSAPP
              </p>
              <p className="font-inter text-[14px]">+971 50 844 8117</p>
            </div>
          </div>
        </div>

        {/* ------------------------------ social icons ------------------------------ */}

        <div>
          <p className="font-montserrat text-[14px]">
            <LineOutlined /> Connect with us:
          </p>
          <div className="mt-2 flex gap-6">
            <a
              href="https://www.facebook.com/UODHROSA?mibextid=ZbWKwL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex rounded-lg bg-[#FFFFFF14] p-2"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.youtube.com/@UODHSA"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex rounded-lg bg-[#FFFFFF14] p-2"
            >
              <FaYoutube />
            </a>

            <a
              href="https://www.linkedin.com/company/university-of-debrecen-regional-office-south-asia/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex rounded-lg bg-[#FFFFFF14] p-2"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.instagram.com/uod_sa?igshid=OGQ5ZDc2ODk2ZA%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex rounded-lg bg-[#FFFFFF14] p-2"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div
        className="sm:w-1/2 p-6 sm:p-8 shadow-[0_0px_20px_rgba(0,0,0,0.08)] sm:rounded-r-[28px]"
        id="discount-form"
      >
        <p className="font-bebasNeue text-[24px]">REGISTER NOW!</p>
        <p className="h-[1px] w-full bg-[#1ABC9C]" />
        <Form
          layout="vertical"
          form={form}
          className="mt-5"
          onFinish={onSubmit}
        >
          <Form.Item
            name="name"
            label="Full name"
            className="my-2"
            required
            rules={[
              {
                required: true,
                message: "Name is required",
              },
            ]}
          >
            <Input type="text" placeholder="Enter full name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email address"
            className="my-2"
            required
            rules={[
              {
                required: true,
                message: "Email is required",
              },
            ]}
          >
            <Input type="email" placeholder="Enter email address" />
          </Form.Item>

          <Form.Item
            name="whatsapp"
            label="Whatsapp Number"
            className="my-2"
            required
            rules={[
              {
                required: true,
                message: "Whatsapp is required",
              },
            ]}
          >
            <Input type="number" placeholder="Enter your phone number" />
          </Form.Item>

          <Form.Item
            name="program"
            label="Program of Interest"
            className="my-2"
            required
            rules={[
              {
                required: true,
                message: "Program is required",
              },
            ]}
          >
            <Select
              placeholder="Select program of interest"
              className="rounded-xl border bg-white"
              options={programOfInterestOptions.map((program) => ({
                label: program,
                value: program,
              }))}
              showSearch
            />
          </Form.Item>

          <Form.Item
            name="country"
            label="Country"
            className="my-2"
            required
            rules={[
              {
                required: true,
                message: "Country is required",
              },
            ]}
          >
            <Select
              placeholder="Select country"
              className="rounded-xl border bg-white"
              options={countries.map((country) => ({
                label: country,
                value: country,
              }))}
              showSearch
            />
          </Form.Item>

          <Form.Item name="message" label="Message" className="my-2">
            <TextArea placeholder="Enter intended degree program" />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            onClick={form.submit}
            loading={isSubmitting}
            className="mt-3 w-full bg-[#0C5938] hover:!bg-[#0C5938] py-5 text-center font-openSans text-[14px] font-semibold hover:bg-primary"
          >
            Register Now <ArrowRightOutlined />
          </Button>
          <p className="mt-2 font-openSans text-[12px]">
            By submitting this form, you agree to be contacted by the University
            of Debrecen South Asia Regional Office regarding your enquiry.
          </p>
        </Form>
      </div>
    </div>
  );
};

export default NewBlogContactForm;
