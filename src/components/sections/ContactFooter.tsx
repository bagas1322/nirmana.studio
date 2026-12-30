"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowUp,
  AtSign,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
} from "lucide-react";
import { useLenisScroll } from "@/components/providers/SmoothScrollProvider";
import { ToolStackBadges } from "@/components/ui/ToolLogos";

interface FormState {
  name: string;
  contact: string;
  packageType: string;
  deadline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

const WHATSAPP_NUMBER = "6281294862060";
const WHATSAPP_DISPLAY = "0812-9486-2060";
const INSTAGRAM_HANDLE = "zaestraa";
const EMAIL_ADDRESS = "rajibjugi02@gmail.com";

const PACKAGE_OPTIONS = [
  "Desain Non-Formal (Rp 30k – 60k)",
  "Event Sekolah & Kampus (Rp 100k – 600k)",
  "Desain Formal & Bisnis (Rp 80k – 500k)",
];

const INITIAL_FORM: FormState = {
  name: "",
  contact: "",
  packageType: PACKAGE_OPTIONS[1],
  deadline: "",
  message: "",
};

const QUICK_LINKS = [
  { label: "Beranda", target: "#beranda" },
  { label: "Showcase", target: "#showcase" },
  { label: "Proyek", target: "#proyek" },
  { label: "Layanan", target: "#layanan" },
  { label: "FAQ", target: "#faq" },
];

const FOOTER_WORDMARK = "Nirmana.Studio";
const MARQUEE_ITEMS = [
  "Canva & Figma Craft",
  "Poster & Key Art",
  "Event Sekolah & Kampus",
  "Sports & Editorial",
  "Editable Handover",
  "nirmana.studio",
];

export function ContactFooter() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollToSection } = useLenisScroll();
  const footerRef = useRef<HTMLElement>(null);
  const footerInView = useInView(footerRef, { once: true, amount: 0.12 });
  const [hoveredCharIdx, setHoveredCharIdx] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle"
  );
  const [lastWaUrl, setLastWaUrl] = useState<string>("");

  useEffect(() => {
    const onSelectPackage = (event: Event) => {
      const customEvent = event as CustomEvent<{ packageValue?: string }>;
      const requested = customEvent.detail?.packageValue;
      if (!requested) return;
      const matched =
        PACKAGE_OPTIONS.find((opt) => opt === requested) ?? PACKAGE_OPTIONS[1];
      setForm((prev) => ({ ...prev, packageType: matched }));
      setStatus("idle");
    };

    window.addEventListener("nirmana:select-package", onSelectPackage);
    return () =>
      window.removeEventListener("nirmana:select-package", onSelectPackage);
  }, []);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = "Masukkan nama Anda minimal 2 karakter.";
    }
    if (data.contact.trim().length < 5) {
      next.contact = "Masukkan alamat email atau nomor WhatsApp yang aktif.";
    }
    if (data.message.trim().length < 10) {
      next.message = "Tuliskan ringkasan singkat proyek minimal 10 karakter.";
    }
    return next;
  };

  const buildWhatsAppUrl = (data: FormState) => {
    const lines = [
      "Halo nirmana.studio, saya ingin konsultasi/pesan desain Canva & Figma:",
      "",
      `Nama: ${data.name.trim()}`,
      `Kontak: ${data.contact.trim()}`,
      `Kategori Layanan: ${data.packageType}`,
      ...(data.deadline.trim()
        ? [`Estimasi Deadline: ${data.deadline.trim()}`]
        : []),
      `Ringkasan Kebutuhan: ${data.message.trim()}`,
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    const waUrl = buildWhatsAppUrl(form);
    setLastWaUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setStatus("success");
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setLastWaUrl("");
    setStatus("idle");
  };

  return (
    <div className="w-full bg-[#F7F6F2]">
      {/* Editorial 2-Column Contact Section */}
      <section
        id="kontak"
        aria-labelledby="kontak-heading"
        className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="grid grid-cols-1 gap-10 border-t border-[#E2DFD7]/80 pt-14 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Left column: collaboration invite, response time, direct cards, 3-step summary */}
          <div className="flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#E2DFD7] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#18181B]">
                <Clock className="h-3.5 w-3.5 text-[#1E3F32]" aria-hidden="true" />
                <span>Balasan rata-rata &lt; 2 jam kerja</span>
              </div>

              <h2
                id="kontak-heading"
                className="font-heading text-3xl font-semibold leading-tight text-[#18181B] sm:text-4xl"
              >
                Siap merapikan materi visual Canva &amp; Figma bersama
                nirmana.studio?
              </h2>
              <p className="text-sm leading-relaxed text-[#57554F] sm:text-base">
                Ceritakan kebutuhan desain personal, kepanitiaan sekolah, atau
                bisnis Anda. Kami akan membalas dengan estimasi biaya dan jadwal
                pengerjaan yang jelas.
              </p>
            </div>

            {/* Direct matte contact cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[60px] items-center justify-between gap-3 rounded-[14px] border border-[#E2DFD7] bg-[#FFFFFF] px-4 py-3 transition-colors hover:border-[#1E3F32]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#EFECE6] text-[#1E3F32]">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#57554F]">
                      WhatsApp Direct
                    </p>
                    <p className="text-sm font-semibold text-[#18181B]">
                      {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#1E3F32]">Chat</span>
              </a>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="flex min-h-[60px] items-center justify-between gap-3 rounded-[14px] border border-[#E2DFD7] bg-[#FFFFFF] px-4 py-3 transition-colors hover:border-[#1E3F32]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#EFECE6] text-[#1E3F32]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#57554F]">Email</p>
                    <p className="text-sm font-semibold text-[#18181B]">
                      {EMAIL_ADDRESS}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#1E3F32]">Kirim</span>
              </a>

              <a
                href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[60px] items-center justify-between gap-3 rounded-[14px] border border-[#E2DFD7] bg-[#FFFFFF] px-4 py-3 transition-colors hover:border-[#1E3F32]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#EFECE6] text-[#1E3F32]">
                    <AtSign className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#57554F]">
                      Instagram
                    </p>
                    <p className="text-sm font-semibold text-[#18181B]">
                      @{INSTAGRAM_HANDLE}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#1E3F32]">Lihat</span>
              </a>
            </div>

            {/* 3-step ordering summary */}
            <div className="rounded-[14px] border border-[#E2DFD7] bg-[#EFECE6] p-5">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1E3F32]">
                Alur Pemesanan Singkat
              </p>
              <ol className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                <li className="space-y-0.5">
                  <span className="font-heading text-xs font-bold text-[#1E3F32]">
                    01
                  </span>
                  <p className="font-medium text-[#18181B]">Kirim Brief</p>
                </li>
                <li className="space-y-0.5">
                  <span className="font-heading text-xs font-bold text-[#1E3F32]">
                    02
                  </span>
                  <p className="font-medium text-[#18181B]">Proses &amp; Preview</p>
                </li>
                <li className="space-y-0.5">
                  <span className="font-heading text-xs font-bold text-[#1E3F32]">
                    03
                  </span>
                  <p className="font-medium text-[#18181B]">Handover Link Canva</p>
                </li>
              </ol>
            </div>
          </div>

          {/* Right column: crisp matte structured contact form */}
          <div className="rounded-[20px] border border-[#E2DFD7] bg-[#FFFFFF] p-5 sm:p-8">
            {status === "success" ? (
              <div role="status" className="flex flex-col items-start gap-4 py-8">
                <CheckCircle2
                  className="h-9 w-9 text-[#1E3F32]"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h3 className="font-heading text-2xl font-semibold text-[#18181B]">
                    Brief diarahkan ke WhatsApp
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57554F]">
                    Terima kasih, {form.name}. Pesan untuk{" "}
                    <span className="font-medium text-[#18181B]">
                      {form.packageType}
                    </span>{" "}
                    sudah disiapkan dan dibuka ke WhatsApp ({WHATSAPP_DISPLAY}).
                    Jika tab WhatsApp belum terbuka otomatis, klik tombol di
                    bawah.
                  </p>
                </div>
                <div className="mt-2 flex flex-wrap gap-3">
                  {lastWaUrl && (
                    <a
                      href={lastWaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#1E3F32] px-5 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#163026]"
                    >
                      Buka WhatsApp Sekarang
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[10px] border border-[#E2DFD7] bg-[#F7F6F2] px-5 text-sm font-medium text-[#18181B] transition-colors hover:border-[#1E3F32]"
                  >
                    Kirim Brief Lainnya
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-[#E2DFD7] pb-4">
                  <h3 className="font-heading text-xl font-semibold text-[#18181B]">
                    Formulir Brief Proyek
                  </h3>
                  <p className="mt-1 text-xs text-[#57554F]">
                    Isi detail di bawah agar kami bisa langsung menyiapkan
                    estimasi paling akurat.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#18181B]"
                    >
                      Nama
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Nama Anda"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2DFD7] bg-[#F7F6F2] px-3.5 text-base text-[#18181B] placeholder:text-[#57554F]/70 focus:border-[#1E3F32] sm:text-sm"
                    />
                    {errors.name && (
                      <p
                        id="name-error"
                        className="flex items-center gap-1.5 text-xs text-[#9B2C2C]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-channel"
                      className="block text-sm font-medium text-[#18181B]"
                    >
                      Email / WhatsApp
                    </label>
                    <input
                      id="contact-channel"
                      name="contact"
                      type="text"
                      value={form.contact}
                      onChange={(e) => {
                        setForm({ ...form, contact: e.target.value });
                        if (errors.contact)
                          setErrors({ ...errors, contact: undefined });
                      }}
                      placeholder="email@domain.com atau 08xx"
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={
                        errors.contact ? "contact-error" : undefined
                      }
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2DFD7] bg-[#F7F6F2] px-3.5 text-base text-[#18181B] placeholder:text-[#57554F]/70 focus:border-[#1E3F32] sm:text-sm"
                    />
                    {errors.contact && (
                      <p
                        id="contact-error"
                        className="flex items-center gap-1.5 text-xs text-[#9B2C2C]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.contact}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-package"
                      className="block text-sm font-medium text-[#18181B]"
                    >
                      Kategori Layanan
                    </label>
                    <select
                      id="contact-package"
                      name="packageType"
                      value={form.packageType}
                      onChange={(e) =>
                        setForm({ ...form, packageType: e.target.value })
                      }
                      className="min-h-[46px] w-full cursor-pointer rounded-[10px] border border-[#E2DFD7] bg-[#F7F6F2] px-3.5 text-base text-[#18181B] focus:border-[#1E3F32] sm:text-sm"
                    >
                      {PACKAGE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-deadline"
                      className="block text-sm font-medium text-[#18181B]"
                    >
                      Estimasi Deadline (Opsional)
                    </label>
                    <input
                      id="contact-deadline"
                      name="deadline"
                      type="text"
                      value={form.deadline}
                      onChange={(e) =>
                        setForm({ ...form, deadline: e.target.value })
                      }
                      placeholder="Contoh: 3 hari lagi / 20 Desember"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2DFD7] bg-[#F7F6F2] px-3.5 text-base text-[#18181B] placeholder:text-[#57554F]/70 focus:border-[#1E3F32] sm:text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#18181B]"
                  >
                    Ringkasan Kebutuhan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message)
                        setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Ceritakan konsep, jumlah desain, ukuran/rasio, serta pilihan file (Canva atau Figma)..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className="w-full rounded-[10px] border border-[#E2DFD7] bg-[#F7F6F2] p-3.5 text-base text-[#18181B] placeholder:text-[#57554F]/70 focus:border-[#1E3F32] sm:text-sm"
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="flex items-center gap-1.5 text-xs text-[#9B2C2C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#1E3F32] px-7 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#163026] disabled:cursor-wait disabled:opacity-75"
                >
                  {status === "submitting"
                    ? "Membuka WhatsApp..."
                    : "Kirim Brief ke WhatsApp"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Signature Editorial Dark Footer with Interactive Proximity Wordmark & Subtle Ticker */}
      <footer
        ref={footerRef}
        className="stage-dark overflow-hidden rounded-t-[28px] bg-[#111113] text-[#F3EDE4] sm:rounded-t-[36px]"
      >
        {/* Subtle editorial marquee strip (pauses on hover) */}
        <div
          aria-hidden="true"
          className="footer-marquee border-b border-[#242321] py-3.5"
        >
          <div className="footer-marquee-track">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 items-center gap-8 pr-8 text-[11px] font-medium tracking-[0.2em] uppercase text-[#9E9B93]"
              >
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                    <span>{item}</span>
                    <span className="h-1 w-1 rounded-full bg-[#4E8C72]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-10 pt-12 sm:gap-12 sm:px-8 sm:pt-16 lg:px-12">
          {/* Full-width Interactive Proximity Wave Wordmark */}
          <div
            onMouseLeave={() => setHoveredCharIdx(null)}
            className="overflow-hidden border-b border-[#242321] pb-8 pt-2 sm:pb-10"
          >
            <p
              aria-label="Nirmana.Studio"
              className="flex flex-wrap items-baseline justify-start font-editorial text-[clamp(3.2rem,11vw,8.75rem)] leading-[0.98] tracking-[-0.03em] text-[#F3EDE4] select-none"
            >
              {FOOTER_WORDMARK.split("").map((char, idx) => {
                const distance =
                  hoveredCharIdx === null ? 99 : Math.abs(hoveredCharIdx - idx);
                const liftY =
                  prefersReducedMotion || hoveredCharIdx === null
                    ? 0
                    : distance === 0
                      ? -14
                      : distance === 1
                        ? -7
                        : distance === 2
                          ? -2
                          : 0;
                const isDot = char === ".";
                const isNear = !prefersReducedMotion && distance <= 1;

                return (
                  <motion.span
                    key={`${char}-${idx}`}
                    onMouseEnter={() => setHoveredCharIdx(idx)}
                    initial={
                      prefersReducedMotion
                        ? { y: 0, opacity: 1 }
                        : { y: 48, opacity: 0 }
                    }
                    animate={
                      footerInView
                        ? {
                            y: liftY,
                            opacity: 1,
                            color: isDot || isNear ? "#4E8C72" : "#F3EDE4",
                          }
                        : { y: 48, opacity: 0 }
                    }
                    transition={{
                      y: { type: "spring", stiffness: 360, damping: 24 },
                      opacity: {
                        duration: 0.55,
                        delay: prefersReducedMotion ? 0 : idx * 0.024,
                      },
                      color: { duration: 0.2 },
                    }}
                    className={
                      isDot
                        ? "inline-block cursor-pointer px-0.5 text-[#4E8C72]"
                        : "inline-block cursor-pointer"
                    }
                  >
                    {char}
                  </motion.span>
                );
              })}
            </p>
          </div>

          {/* Info & Navigation Row */}
          <div className="flex flex-col gap-7 border-b border-[#242321] pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-md space-y-4">
              <p className="text-sm leading-relaxed text-[#A8A29E]">
                Visual Craft &amp; Editorial Composition in Canva &amp; Figma.
                Membantu personal, panitia event sekolah, dan bisnis tampil rapi
                melalui aset visual yang mudah diedit ulang.
              </p>
              <ToolStackBadges variant="muted" className="pt-1" />
            </div>

            <div className="flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4">
              <nav
                aria-label="Navigasi cepat footer"
                className="grid w-full grid-cols-2 gap-x-6 gap-y-1 sm:flex sm:w-auto sm:flex-wrap sm:gap-5"
              >
                {QUICK_LINKS.map((link) => (
                  <a
                    key={link.target}
                    href={link.target}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(
                        link.target === "#beranda" ? 0 : link.target,
                        -88
                      );
                    }}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#A8A29E] transition-colors hover:text-[#F3EDE4]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <motion.button
                type="button"
                onClick={() => scrollToSection(0)}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="group inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#2B2A28] bg-[#1B1B1E] px-5 text-sm font-medium text-[#F3EDE4] transition-colors hover:border-[#F3EDE4] sm:w-auto"
              >
                <span>Kembali ke Atas</span>
                <ArrowUp
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </div>

          {/* Bottom Copyright & Social Row */}
          <div className="flex flex-col items-start justify-between gap-3 text-xs text-[#A8A29E] sm:flex-row sm:items-center sm:gap-4 sm:text-sm">
            <p>© 2026 nirmana.studio · Crafted in Canva &amp; Figma.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F3EDE4]"
              >
                WhatsApp ({WHATSAPP_DISPLAY})
              </a>
              <a
                href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F3EDE4]"
              >
                @{INSTAGRAM_HANDLE}
              </a>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#F3EDE4]"
              >
                {EMAIL_ADDRESS}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
