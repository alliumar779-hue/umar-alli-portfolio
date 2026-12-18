
"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/xrpkaqkv", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("The form could not be submitted.");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="john@example.com"
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="project-type">What do you need?</label>
          <select id="project-type" name="project_type" defaultValue="" required>
            <option value="" disabled>
              Select a project type
            </option>
            <option value="Product design">Product design</option>
            <option value="UI/UX design">UI/UX design</option>
            <option value="Frontend development">Frontend development</option>
            <option value="Design collaboration">Design collaboration</option>
            <option value="Other">Something else</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="project-timeline">Project timeline</label>
          <select
            id="project-timeline"
            name="project_timeline"
            defaultValue=""
          >
            <option value="" disabled>
              Select a timeline
            </option>
            <option value="As soon as possible">As soon as possible</option>
            <option value="Within 2–4 weeks">Within 2–4 weeks</option>
            <option value="Within 1–3 months">Within 1–3 months</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">Tell me about the project</label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="A little context about what you're working on..."
          required
        />
      </div>

      <div className="form-submit-row">
        <button
          type="submit"
          className="form-submit"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : "Send message"}
          <ArrowUpRight size={18} aria-hidden="true" />
        </button>

        {status === "success" && (
          <p className="form-success" role="status">
            <CheckCircle2 size={17} aria-hidden="true" />
            Message sent successfully.
          </p>
        )}

        {status === "error" && (
          <p className="form-error" role="alert">
            Something went wrong. Please try again or email me directly.
          </p>
        )}
      </div>
    </form>
  );
}
