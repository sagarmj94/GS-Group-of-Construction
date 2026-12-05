"use client";

import { useState } from "react";
import { useDebounce } from "@/lib/hooks/useDebounce";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const debouncedEmail = useDebounce(form.email, 400);
  const emailInvalid =
    debouncedEmail.length > 0 &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(debouncedEmail);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (emailInvalid) return;
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 600));
    setStatus("succeeded");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-md border border-outline-variant bg-surface p-6 shadow-sm md:p-8"
    >
      <h2 className="mb-6 font-headline text-headline-md text-on-surface">
        Send Us a Message
      </h2>

      <div className="grid grid-cols-1 gap-gutter-md">
        <input
          name="name"
          value={form.name}
          onChange={onChange}
          required
          placeholder="Full name"
          aria-label="Full name"
          className="rounded border border-outline-variant px-4 py-3 font-body text-body-md outline-none focus:ring-2 focus:ring-accent"
        />
        <div className="relative">
          <Icon
            name="mail"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            required
            placeholder="Email address"
            aria-label="Email address"
            className="w-full rounded border border-outline-variant py-3 pl-11 pr-4 font-body text-body-md outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        {emailInvalid && (
          <p className="font-body text-body-sm text-error">Enter a valid email address.</p>
        )}
        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={onChange}
          placeholder="Phone number"
          aria-label="Phone number"
          className="rounded border border-outline-variant px-4 py-3 font-body text-body-md outline-none focus:ring-2 focus:ring-accent"
        />
        <textarea
          name="message"
          value={form.message}
          onChange={onChange}
          required
          rows={5}
          placeholder="How can we help?"
          aria-label="Message"
          className="rounded border border-outline-variant px-4 py-3 font-body text-body-md outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      {status === "succeeded" && (
        <p className="mt-4 font-body text-body-md text-success" role="status">
          Message sent. We will respond during office hours.
        </p>
      )}

      <Button type="submit" className="mt-6" disabled={status === "loading" || emailInvalid}>
        {status === "loading" ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
