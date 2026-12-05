"use client";

import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  resetQuote,
  submitFailure,
  submitStart,
  submitSuccess,
  updateField,
} from "@/lib/store/slices/quoteSlice";
import { useDebounce } from "@/lib/hooks/useDebounce";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { useMemo } from "react";

const projectTypes = [
  "Commercial Construction",
  "Residential Architecture",
  "Civil & Infrastructure",
  "Industrial & Logistics",
];

const budgets = ["$500K – $2M", "$2M – $10M", "$10M – $50M", "$50M+"];

export default function QuoteForm() {
  const dispatch = useAppDispatch();
  const { form, status, referenceId, error } = useAppSelector((state) => state.quote);
  const debouncedEmail = useDebounce(form.email, 400);

  const emailHint = useMemo(() => {
    if (!debouncedEmail) return "";
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(debouncedEmail);
    return valid ? "" : "Enter a valid email address.";
  }, [debouncedEmail]);

  const onChange = (event) => {
    const { name, value } = event.target;
    dispatch(updateField({ name, value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (emailHint) {
      dispatch(submitFailure(emailHint));
      return;
    }

    dispatch(submitStart());

    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      const reference = `GS-2026-${Math.floor(100 + Math.random() * 900)}`;
      dispatch(submitSuccess(reference));
    } catch {
      dispatch(submitFailure("Unable to submit inquiry. Please try again."));
    }
  };

  if (status === "succeeded") {
    return (
      <div className="rounded-md border border-outline-variant bg-surface p-8 shadow-sm">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
          <Icon name="check_circle" className="text-headline-sm" />
        </div>
        <h3 className="font-headline text-headline-md text-on-surface">
          Inquiry submitted
        </h3>
        <p className="mt-2 font-body text-body-lg text-on-surface-variant">
          Reference #{referenceId} assigned. Our pre-construction team will
          respond within 48 hours.
        </p>
        <Button className="mt-6" onClick={() => dispatch(resetQuote())}>
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-md border border-outline-variant bg-surface p-6 shadow-sm md:p-8"
      noValidate
    >
      <h2 className="mb-6 font-headline text-headline-md text-on-surface">
        Project Inquiry Details
      </h2>

      <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
        <Field label="Full Name" name="fullName" value={form.fullName} onChange={onChange} required />
        <Field label="Mobile Number" name="phone" value={form.phone} onChange={onChange} required type="tel" />
        <div className="md:col-span-2">
          <Field
            label="Email Address"
            name="email"
            value={form.email}
            onChange={onChange}
            required
            type="email"
            icon="mail"
          />
          {emailHint && (
            <p className="mt-1 font-body text-body-sm text-error">{emailHint}</p>
          )}
        </div>
        <SelectField
          label="Project Type"
          name="projectType"
          value={form.projectType}
          onChange={onChange}
          options={projectTypes}
          required
        />
        <Field
          label="Project Location"
          name="location"
          value={form.location}
          onChange={onChange}
          required
        />
        <div className="md:col-span-2">
          <SelectField
            label="Estimated Budget"
            name="budget"
            value={form.budget}
            onChange={onChange}
            options={budgets}
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block font-label text-label-md text-on-surface">
            Project Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            required
            rows={5}
            className="w-full rounded border border-outline-variant bg-surface px-4 py-3 font-body text-body-md outline-none focus:ring-2 focus:ring-accent"
            placeholder="Share scope, timeline, and site constraints."
          />
        </div>
      </div>

      {error && (
        <p className="mt-4 font-body text-body-sm text-error" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" className="mt-6 w-full md:w-auto" disabled={status === "loading"}>
        {status === "loading" ? "Submitting..." : "Submit Inquiry"}
      </Button>
    </form>
  );
}

function Field({ label, name, value, onChange, required, type = "text", icon }) {
  return (
    <div className="relative">
      <label htmlFor={name} className="mb-2 block font-label text-label-md text-on-surface">
        {label}
      </label>
      {icon && (
        <Icon
          name={icon}
          className="pointer-events-none absolute left-3 top-[42px] text-on-surface-variant"
        />
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full rounded border border-outline-variant bg-surface py-3 font-body text-body-md outline-none focus:ring-2 focus:ring-accent ${
          icon ? "pl-11 pr-4" : "px-4"
        }`}
      />
    </div>
  );
}

function SelectField({ label, name, value, onChange, options, required }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-label text-label-md text-on-surface">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded border border-outline-variant bg-surface px-4 py-3 font-body text-body-md outline-none focus:ring-2 focus:ring-accent"
      >
        <option value="">Select category</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
