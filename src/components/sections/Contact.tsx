"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { MaskLines } from "@/components/motion/MaskLines";
import { KineticWord } from "@/components/motion/KineticWord";
import { Magnetic } from "@/components/motion/Magnetic";
import { RollText } from "@/components/motion/RollText";
import { Footer } from "@/components/ui/Footer";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [l1, l2, l3] = site.contact.headline;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const links = [
    ...site.socials.map((s) => ({ label: s.label, href: s.href, icon: "↗", external: true, download: undefined })),
    { label: "Resume", href: site.resume.href, icon: "↓", external: false, download: site.resume.fileName },
  ];

  return (
    <section id="contact" className="relative overflow-hidden pt-[16vh]">
      <div className="px-[4vw]">
        <SectionLabel index="06" track="OUT" title="Contact" tc="00:03:12:00" />

        <h2 className="display mt-14 text-[10vw]">
          <span className="sr-only">{site.contact.headline.join(" ")}</span>
          <span aria-hidden className="block">
            <Reveal as="span" className="block">
              <MaskLines lines={[l1, l2]} lineClassName={(i) => (i === 1 ? "md:pl-[12vw]" : "")} />
            </Reveal>
          </span>
          <span aria-hidden className="block text-right">
            <KineticWord text={l3.replace(/\.$/, "")} suffix="." inView loop />
          </span>
        </h2>

        <div className="mt-20 grid grid-cols-12 gap-y-14 border-t border-line pt-10 md:mt-28 md:gap-x-[4vw]">
          {/* Email */}
          <div className="col-span-12 md:col-span-7">
            <p className="label text-mute">{site.contact.prompt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Magnetic strength={0.2} className="max-w-full">
                <a
                  href={`mailto:${site.email}`}
                  className="group relative inline-block max-w-full text-[clamp(22px,6vw,72px)] font-medium tracking-[-0.03em] [overflow-wrap:anywhere] md:text-[clamp(24px,4.2vw,72px)]"
                >
                  {site.email}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-signal transition-transform duration-700 ease-expo group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </Magnetic>
              <button type="button" onClick={copy} className="label relative rounded-full border border-line px-4 py-2 text-paper transition-colors hover:border-signal hover:bg-signal">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "c" : "n"}
                    className="block"
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {copied ? "Copied ✓" : "Copy email"}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Links */}
          <ul className="col-span-12 md:col-span-5">
            {links.map((l, i) => (
              <li key={l.label} className="border-b border-line first:border-t">
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(l.download ? { download: l.download } : {})}
                  className="roll-trigger flex items-center justify-between gap-4 py-5"
                >
                  <span className="label w-8 text-mute">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display-narrow flex-1 text-[clamp(28px,3.4vw,56px)]">
                    <RollText text={l.label} />
                  </span>
                  <span className="text-2xl transition-transform duration-500 ease-expo [.roll-trigger:hover_&]:translate-x-1 [.roll-trigger:hover_&]:text-signal">
                    {l.icon}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-[14vh]">
        <Footer />
      </div>
    </section>
  );
}
