"use client";
import { FormEvent, useState } from "react";
const endpoint = "https://formspree.io/f/xrpkaqkv";
export default function ContactForm() {
  const [state,setState] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [message,setMessage] = useState("");
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); if(state==="loading") return;
    setState("loading"); setMessage("");
    const form = event.currentTarget;
    try {
      const response = await fetch(endpoint,{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});
      if(response.ok){form.reset();setState("success");setMessage("Your message has been sent. Thank you.");}
      else {setState("error");setMessage("The message could not be sent. Please try again or email me directly.");}
    } catch { setState("error");setMessage("A connection error occurred. Please email me directly."); }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label>Name<input name="name" required placeholder="Your name"/></label><label>Email<input type="email" name="email" required placeholder="you@example.com"/></label></div>
    <label>Subject<input name="subject" required placeholder="What is this about?"/></label>
    <label>Message<textarea name="message" rows={6} required placeholder="Tell me a little about your project..."/></label>
    <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="honeypot" aria-hidden="true"/>
    <button className="button button-dark" type="submit" disabled={state==="loading"}>{state==="loading" ? "Sending..." : "Send message"} <span>↗</span></button>
    <p className={`form-status ${state}`} aria-live="polite">{message}</p>
  </form>;
}
