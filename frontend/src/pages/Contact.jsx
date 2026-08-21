import React, { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { PROFILE } from "../data/seed";
import { submitContact } from "../services/contentService";

const initialForm = { name: "", email: "", subject: "", message: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.subject.trim()) errors.subject = "Subject is required.";
  if (!form.message.trim()) {
    errors.message = "Message is required.";
  } else if (form.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus("loading");
    setServerError("");
    try {
      await submitContact(form);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setServerError(
        err?.response?.data?.message ||
          "Something went wrong sending your message. Please try again or email me directly."
      );
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact"
        description="Have a role, project, or question in mind? Send a message below."
      />
      <section className="section">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-[0.9fr,1.1fr] gap-10">
          {/* Contact info */}
          <div className="space-y-5">
            <div className="card p-6 fade-section">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent-blueLight mb-1">
                Email
              </p>
              <a href={`mailto:${PROFILE.email}`} className="text-text-primary hover:text-accent-purpleLight">
                {PROFILE.email}
              </a>
            </div>
            <div className="card p-6 fade-section">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent-blueLight mb-1">
                Phone
              </p>
              <a href={`tel:${PROFILE.phone}`} className="text-text-primary hover:text-accent-purpleLight">
                {PROFILE.phone}
              </a>
            </div>
            <div className="card p-6 fade-section">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent-blueLight mb-1">
                Location
              </p>
              <p className="text-text-primary">{PROFILE.location}</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8 fade-section" aria-label="Contact form">
            {status === "success" ? (
              <div
                role="status"
                className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300"
              >
                Thanks for reaching out! Your message has been sent successfully.
              </div>
            ) : null}
            {status === "error" ? (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                {serverError}
              </div>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className="input-field"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-1.5 text-xs text-red-400">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="input-field"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-1.5 text-xs text-red-400">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mb-5">
              <label htmlFor="subject" className="block text-sm font-medium text-text-secondary mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                className="input-field"
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? "subject-error" : undefined}
              />
              {errors.subject ? (
                <p id="subject-error" className="mt-1.5 text-xs text-red-400">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="input-field resize-none"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message ? (
                <p id="message-error" className="mt-1.5 text-xs text-red-400">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto disabled:opacity-60">
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
