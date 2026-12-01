import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { MapPin, MessageCircle, Mail } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { pageHead } from "@/components/site/CategoryPage";
import { SITE, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Get in touch with RetroStreet in Nairobi via WhatsApp or our contact form."),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  message: z.string().trim().min(1, "Enter a message").max(1000),
});

function Contact() {
  const [error, setError] = useState("");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = schema.safeParse(Object.fromEntries(fd));
    if (!r.success) return setError(r.error.issues[0]?.message ?? "Check the form");
    setError("");
    window.open(whatsappLink(`Hi RetroStreet, I'm ${r.data.name} (${r.data.phone}). ${r.data.message}`), "_blank");
  };
  const input = "w-full border-2 border-ink bg-background px-4 py-3 outline-hidden focus:border-brand";
  return (
    <>
      <PageHeader title="Contact" subtitle="Questions, orders, sizes - hit us up." />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 md:grid-cols-2 md:px-8">
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <label className="font-bold uppercase tracking-widest">Name<input name="name" className={`${input} mt-1`} /></label>
          <label className="font-bold uppercase tracking-widest">Phone<input name="phone" type="tel" className={`${input} mt-1`} /></label>
          <label className="font-bold uppercase tracking-widest">Message<textarea name="message" rows={5} className={`${input} mt-1`} /></label>
          {error && <p className="font-bold text-brand">{error}</p>}
          <button className="bg-brand py-4 font-bold uppercase tracking-widest text-snow hover:bg-ink">Send Message</button>
        </form>
        <div className="flex flex-col gap-6">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-ink p-6 text-snow hover:bg-brand">
            <MessageCircle className="size-8 shrink-0" />
            <div><p className="font-display text-2xl uppercase">WhatsApp</p><p className="text-snow/80">Order or ask anything - fast replies.</p></div>
          </a>
          <div className="flex items-center gap-4 border-2 border-ink p-6">
            <MapPin className="size-8 shrink-0 text-brand" />
            <div><p className="font-display text-2xl uppercase">Location</p><p>{SITE.city}</p></div>
          </div>
          <div className="flex items-center gap-4 border-2 border-ink p-6">
            <Mail className="size-8 shrink-0 text-brand" />
            <div><p className="font-display text-2xl uppercase">Email</p><p>{SITE.email}</p></div>
          </div>
          <iframe title="RetroStreet location, Nairobi" src="https://www.google.com/maps?q=Nairobi,Kenya&output=embed" loading="lazy" className="h-64 w-full border-2 border-ink" />
        </div>
      </section>
    </>
  );
}
