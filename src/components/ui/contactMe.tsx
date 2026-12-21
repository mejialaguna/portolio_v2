"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { about } from "@/lib/portfolio";
import { sendEmail } from "@/lib/resend";
import { contactFormSchema, type TContactForm } from "@/lib/validations";

import { SectionTitle } from "./sectionTitle";

const fields = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email" },
  { name: "subject", label: "Subject" },
  { name: "message", label: "Message" },
] as const;

export function ContactMe() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TContactForm>({
    resolver: zodResolver(contactFormSchema),
  });

  async function submit(data: TContactForm) {
    try {
      const result = await sendEmail(data);
      if (result.sent) {
        toast.success("Message sent. Thanks for getting in touch!");
        reset();
        return;
      }
    } catch {
      // A network error leaves the draft intact, just like a delivery error.
    }
    toast.error(
      "Couldn’t send your message. Please try again or reach out on LinkedIn.",
    );
  }

  return (
    <section id="contact" className="wrap section split">
      <div id="contactMe">
        <SectionTitle icon="mail" title="Get in touch" />
        <p className="aside">
          Have a role or project in mind? Tell me what you’re working on.
        </p>
        <div className="social">
          <a
            href={about.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <ArrowUpRight size={16} />
          </a>
          <a
            href={about.social.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <form onSubmit={handleSubmit(submit)} noValidate>
        {fields.map(({ name, label }) => {
          const props = {
            ...register(name),
            id: name,
            required: true,
            "aria-invalid": Boolean(errors[name]),
            "aria-describedby": errors[name] ? `${name}-error` : undefined,
          };
          return (
            <div key={name}>
              <label htmlFor={name}>{label}</label>
              {name === "message" ? (
                <textarea rows={5} {...props} />
              ) : (
                <input type={name === "email" ? "email" : "text"} {...props} />
              )}
              {errors[name] && (
                <p id={`${name}-error`} role="alert">
                  {errors[name]?.message}
                </p>
              )}
            </div>
          );
        })}
        <button className="button primary" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send message"} <Send size={16} />
        </button>
      </form>
    </section>
  );
}
