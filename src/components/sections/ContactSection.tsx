"use client";

import { useState } from "react";
import { contactInfo } from "@/lib/siteData";
import { sendContactMessage } from "@/lib/supabaseClient";
import { Button } from "../ui/Button";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("sending");

    const { error } = await sendContactMessage({ name, email, phone, message });

    if (error) {
      console.error(error);
      setStatus("error");
      return;
    }

    setStatus("success");
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <section id="contact" className="relative py-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-cyan-400/10 via-transparent to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Холбоо барих</h2>
          <p className="mt-4 mx-auto max-w-2xl text-white/70">
            Та доорх формыг бөглөн бидэнтэй шууд мессеж илгээж болно. Мөн доорх холбоосуудаар холбогдоно уу.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="glass rounded-3xl border border-white/15 p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-white">Холбоо барих мэдээлэл</h3>
            <div className="mt-6 space-y-4 text-white/80">
              <p>
                <strong>Утас:</strong> {contactInfo.phone}
              </p>
              <p>
                <strong>И-мэйл:</strong> {contactInfo.email}
              </p>
              <p>
                <strong>Telegram:</strong>{" "}
                <a
                  href={contactInfo.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-200 hover:underline"
                >
                  {contactInfo.telegram}
                </a>
              </p>
              <p>
                <strong>Facebook:</strong>{" "}
                <a
                  href={contactInfo.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-200 hover:underline"
                >
                  {contactInfo.facebook}
                </a>
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass rounded-3xl border border-white/15 p-8 shadow-soft"
          >
            <h3 className="text-xl font-semibold text-white">Мессеж илгээх</h3>
            <div className="mt-6 grid gap-4">
              <label className="space-y-1 text-sm text-white/70">
                Нэр
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Таны нэр"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
                />
              </label>
              <label className="space-y-1 text-sm text-white/70">
                И-мэйл
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="name@example.mn"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
                />
              </label>
              <label className="space-y-1 text-sm text-white/70">
                Утас (байна)
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+976 99 123 456"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
                />
              </label>
              <label className="space-y-1 text-sm text-white/70">
                Мессеж
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  placeholder="Танд ямар вэб сайт хэрэгтэй вэ?"
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Button type="submit" variant="primary" disabled={status === "sending"}>
                  {status === "sending" ? "Илгээж байна..." : "Илгээх"}
                </Button>
                {status === "success" && (
                  <span className="text-sm text-emerald-200">Мессеж амжилттай илгээгдлээ!</span>
                )}
                {status === "error" && (
                  <span className="text-sm text-rose-200">Алдаа гарлаа, дараа дахин оролдоно уу.</span>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
