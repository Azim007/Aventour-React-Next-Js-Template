"use client";

import { useState } from "react";
import CustomSelect from "@/components/elements/CustomSelect";

export default function ContactForm() {
  const options = [
    { value: "Sunset & Spice Retreat", label: "Sunset & Spice Retreat" },
    { value: "Himalayan Adventure", label: "Himalayan Adventure" },
    { value: "European City", label: "European City" },
    { value: "African Safari Escape", label: "African Safari Escape" },
    { value: "Popular Places", label: "Popular Places" },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    subject: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSelectChange = (value: string) => {
    setFormData({
      ...formData,
      subject: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const contentType = res.headers.get("content-type");

      if (!contentType?.includes("application/json")) {
        throw new Error("Invalid server response");
      }

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");

        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          subject: "",
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Submit error:", error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <div className="row clearfix">
        <div className="col-lg-6 col-md-6 col-sm-12 input-column">
            <div className="form-group">
                <label>Name</label>
                <input
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                />
            </div>
        </div>
        <div className="col-lg-6 col-md-6 col-sm-12 input-column">
            <div className="form-group">
                <label>Subject</label>
                <input
                name="subject"
                placeholder="Your Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                />
            </div>
        </div>
        <div className="col-lg-6 col-md-6 col-sm-12 input-column">
            <div className="form-group">
                <label>Email</label>
                <input
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                />
            </div>
        </div>
        <div className="col-lg-6 col-md-6 col-sm-12 input-column">
            <div className="form-group">
                <label>Phone</label>
                <input
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                required
                />
            </div>
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12 input-column">
            <div className="form-group">
                <label>Select Service</label>
                <div className="select-box">
                    <CustomSelect
                    options={options}
                    placeholder="Select Tour"
                    onChange={handleSelectChange}
                    />
                </div>
            </div>
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12 input-column">
            <div className="form-group">
                <label>Message</label>
                <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
                />
            </div>
        </div>
        <div className="col-lg-6 col-md-6 col-sm-12 input-column">
            <div className="form-group message-btn">
                <button type="submit" className="theme-btn" name="submit-form"><span>Send Your Message</span><i className="flaticon-arrow"></i></button>
            </div>
        </div>

      </div>

      {status === "loading" && <p>Sending...</p>}
      {status === "success" && <p>Message sent successfully ✅</p>}
      {status === "error" && <p>Something went wrong ❌</p>}
    </form>
  );
}