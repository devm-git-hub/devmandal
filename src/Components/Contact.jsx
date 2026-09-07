import React, { useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import Reveal from "./Reveal";
import { profile } from "../data/profile";

const initialForm = { name: "", email: "", subject: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sent

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!emailPattern.test(form.email)) next.email = "That email looks invalid.";
    if (!form.subject.trim()) next.subject = "Please add a subject.";
    if (!form.message.trim()) next.message = "Please write a message.";
    return next;
  };

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      return;
    }

    // NOTE: There's no backend/email service wired up yet, so this
    // deliberately does not claim the message was "sent". It opens the
    // visitor's own email client with the message pre-filled instead.
    // TODO: swap this for a real API call once you add a backend or a
    // service like EmailJS/Formspree.
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${profile.links.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${body}`;

    setStatus("sent");
    setForm(initialForm);
  };

  return (
    <section id="Contact" className="px-6 md:px-20 py-20 md:py-28 text-white">
      <Reveal>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: heading + direct links */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Let's Build Something Great Together
            </h2>
            <p className="text-white/60 max-w-md mb-8">
              Open to internships, junior developer roles, and interesting
              collaborations. The fastest way to reach me is email.
            </p>

            <ul className="space-y-4 text-white/70">
              <li className="flex items-center gap-3">
                <MdOutlineEmail size={20} className="text-[#8b9bff]" />
                <a href={`mailto:${profile.links.email}`} className="hover:text-white">
                  {profile.links.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaGithub size={20} className="text-[#8b9bff]" />
                <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-white">
                  {profile.links.github.replace("https://", "")}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaLinkedin size={20} className="text-[#8b9bff]" />
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Right: form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm text-white/60 mb-1.5">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={handleChange("name")}
                className="w-full rounded-lg bg-white/[0.04] border border-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-[#6c7fee]"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="text-xs text-red-400 mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-white/60 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                className="w-full rounded-lg bg-white/[0.04] border border-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-[#6c7fee]"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-red-400 mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm text-white/60 mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={handleChange("subject")}
                className="w-full rounded-lg bg-white/[0.04] border border-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-[#6c7fee]"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
              />
              {errors.subject && (
                <p id="subject-error" className="text-xs text-red-400 mt-1">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-white/60 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={handleChange("message")}
                className="w-full rounded-lg bg-white/[0.04] border border-white/10 px-4 py-2.5 text-sm focus:outline-none focus:border-[#6c7fee] resize-none"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p id="message-error" className="text-xs text-red-400 mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#6c7fee] text-white font-medium hover:bg-[#5a6ce0] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6c7fee]"
            >
              Send Message <FiSend size={16} />
            </button>

            {status === "sent" && (
              <p className="text-sm text-[#8b9bff]" role="status">
                Opening your email client with this message pre-filled —
                hit send there to reach me.
              </p>
            )}
          </form>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
