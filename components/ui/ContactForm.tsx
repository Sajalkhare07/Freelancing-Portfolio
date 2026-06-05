"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { contactSchema, type ContactPayload } from "@/lib/validations";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactPayload>({
    resolver: zodResolver(contactSchema),
    defaultValues: { projectType: "", budget: "" }
  });

  async function onSubmit(values: ContactPayload) {
    setStatus("idle");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      setStatus("error");
      return;
    }

    reset();
    setStatus("success");
  }

  return (
    <form className="glass rounded-3xl p-6 md:p-9" onSubmit={handleSubmit(onSubmit)}>
      <h3 className="font-syne text-2xl font-bold">Send a Message</h3>
      <div className="mt-8 grid gap-6">
        <Field label="Your Name" error={errors.name?.message}>
          <input {...register("name")} placeholder="e.g. Sajal Khare" className="input" />
        </Field>
        <Field label="Email Address" error={errors.email?.message}>
          <input {...register("email")} type="email" placeholder="you@company.com" className="input" />
        </Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Project Type" error={errors.projectType?.message}>
            <select {...register("projectType")} className="input">
              <option value="">Select type</option>
              <option value="video-editing">Video Editing</option>
              <option value="motion-graphics">Motion Graphics</option>
              <option value="graphic-design">Graphic Design</option>
              <option value="full-package">Full Package</option>
            </select>
          </Field>
          <Field label="Budget" error={errors.budget?.message}>
            <select {...register("budget")} className="input">
              <option value="">Flexible</option>
              <option value="starter">$299+</option>
              <option value="professional">$799+</option>
              <option value="studio">Custom</option>
            </select>
          </Field>
        </div>
        <Field label="Your Message" error={errors.message?.message}>
          <textarea
            {...register("message")}
            rows={5}
            placeholder="Tell me about your project, timeline, and the kind of visual style you want..."
            className="input resize-none"
          />
        </Field>
      </div>
      <Button type="submit" className="mt-8 w-full" disabled={isSubmitting} showIcon={false}>
        {isSubmitting ? (
          <>
            Sending <Loader2 size={16} className="animate-spin" />
          </>
        ) : (
          <>
            Send Message <Send size={16} />
          </>
        )}
      </Button>
      {status === "success" ? <p className="mt-4 text-center text-sm text-primary">Message sent. I’ll get back soon.</p> : null}
      {status === "error" ? (
        <p className="mt-4 text-center text-sm text-red-300">Could not send yet. Check Resend environment variables.</p>
      ) : null}
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-on-muted/55">{label}</span>
      <span className="mt-2 block">{children}</span>
      {error ? <span className="mt-2 block text-xs text-red-300">{error}</span> : null}
    </label>
  );
}
