"use client";

import React, { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate sending message
    setTimeout(() => {
      toast.success("Thank you! Your message has been sent successfully.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "General Inquiry",
        message: "",
      });
      setSubmitting(false);
    }, 800);
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] p-4 lg:px-20 xl:px-40 py-10 bg-gray-50/50">
      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl md:text-5xl font-bold uppercase text-red-500 mb-3 tracking-wide">
          Contact Us
        </h1>
        <p className="text-gray-600 text-sm md:text-base">
          Have a question, feedback, or want to reserve a table? Reach out to us
          and our team will get back to you as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: CONTACT DETAILS */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          {/* Card: Address */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="bg-red-100 text-red-500 p-3 rounded-lg text-2xl">
              📍
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-lg">Our Location</h3>
              <p className="text-gray-500 text-sm mt-1">
                123 Little Italy Way, Downtown, NY 10001, United States
              </p>
            </div>
          </div>

          {/* Card: Phone */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="bg-red-100 text-red-500 p-3 rounded-lg text-2xl">
              📞
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-lg">Call Us</h3>
              <p className="text-gray-500 text-sm mt-1">
                +1 (123) 456-7890 <br />
                +1 (987) 654-3210
              </p>
            </div>
          </div>

          {/* Card: Email */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="bg-red-100 text-red-500 p-3 rounded-lg text-2xl">
              ✉️
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-lg">Email Us</h3>
              <p className="text-gray-500 text-sm mt-1">
                contact@massimo-restaurant.com <br />
                support@massimo.com
              </p>
            </div>
          </div>

          {/* Card: Hours */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
            <div className="bg-red-100 text-red-500 p-3 rounded-lg text-2xl">
              🕒
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-lg">Working Hours</h3>
              <p className="text-gray-500 text-sm mt-1">
                <span className="font-semibold text-gray-700">Mon - Fri:</span> 10:00 AM - 11:00 PM
                <br />
                <span className="font-semibold text-gray-700">Sat - Sun:</span> 11:00 AM - 12:00 AM
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CONTACT FORM */}
        <div className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Send Us a Message
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Fill out the form below and we will get back to you within 24 hours.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="p-3 ring-1 ring-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-red-400 text-sm transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600">Your Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="p-3 ring-1 ring-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-red-400 text-sm transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="p-3 ring-1 ring-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-red-400 text-sm transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-gray-600">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="p-3 ring-1 ring-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-red-400 text-sm transition bg-white cursor-pointer"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Table Reservation">Table Reservation</option>
                  <option value="Food Feedback">Food Feedback</option>
                  <option value="Catering & Events">Catering & Events</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-600">Your Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="How can we help you? Write your message here..."
                className="p-3 ring-1 ring-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-red-400 text-sm transition"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-lg w-full md:w-auto self-start transition duration-200 shadow-md shadow-red-500/20 disabled:opacity-50"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

