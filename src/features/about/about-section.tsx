"use client";

import * as React from "react";
import Image from "next/image";
import { Poppins } from "next/font/google";
import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { useDashboardAboutMe } from "@/features/dashboard/hooks/use-dashboard-about-me";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const socialLinks: Array<{
  label: string;
  href: string;
  icon: IconType;
}> = [
  { label: "GitHub", href: "https://github.com/", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: FaLinkedinIn },
  { label: "Email", href: "mailto:contato@example.com", icon: FaEnvelope },
];

const defaultDescriptionParagraphs = [
  "Sou desenvolvedor Full Stack com foco em criar aplicações web modernas, rápidas e escaláveis. Gosto de unir código limpo, arquitetura sólida e design cuidadoso para entregar soluções que realmente fazem a diferença.",
  "Tenho experiência com JavaScript, TypeScript, React, Node.js, NestJS, PostgreSQL e MongoDB, além de ferramentas que potencializam performance e a experiência do usuário.",
  "Acredito em aprendizado contínuo, colaboração e atenção aos detalhes em cada linha de código.",
];

export function AboutSection() {
  const { aboutMe } = useDashboardAboutMe();

  const profession = aboutMe?.profession || "Desenvolvedor Full Stack";

  const descriptionParagraphs = React.useMemo(() => {
    if (!aboutMe?.descriptionAboutMe) {
      return defaultDescriptionParagraphs;
    }
    const lines = aboutMe.descriptionAboutMe
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    return lines.length > 0 ? lines : defaultDescriptionParagraphs;
  }, [aboutMe?.descriptionAboutMe]);

  return (
    <section
      id="about"
      className={`${poppins.className} relative overflow-hidden bg-[#030911] bg-[url('/imagems/About/fundo.png')] bg-cover bg-center text-white`}
    >
      <div className="mx-auto grid min-h-[548px] w-full max-w-[1440px] grid-cols-1 items-center gap-5 px-5 py-20 sm:px-8 lg:grid-cols-[343px_299px_520px] lg:gap-[35px] lg:px-[70px] lg:py-0">
        <div className="order-2 flex flex-col items-start gap-5 overflow-hidden lg:order-1 lg:pt-[31px]">
          <p className="text-[16px] leading-[1.3] font-semibold text-[#00ff96] uppercase">
            {"// Quem sou"}
          </p>

          <h2 className="max-w-[343px] text-[19px] leading-[1.43] font-normal text-[#f4f7ff] sm:text-[22px]">
            {profession} apaixonado por transformar ideias em{" "}
            <span className="text-[#00ff96]">experiências digitais incríveis.</span>
          </h2>

          <div className="flex items-center gap-2.5 pt-[15px]">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-[68px] items-center justify-center rounded-[27px] border border-[rgba(46,79,115,0.9)] bg-[rgba(3,9,17,0.72)] text-[#00ff96] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00ff96]"
                >
                  <Icon className="size-6" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative aspect-square w-[260px] overflow-hidden rounded-2xl border border-[#21406b] bg-[#07111f] shadow-[0_12px_40px_rgba(0,0,0,0.55),0_0_24px_rgba(0,255,150,0.08)] sm:w-[299px]">
            <Image
              src="/imagems/About/fotoPerfil.png"
              alt="Foto de perfil"
              fill
              sizes="(max-width: 640px) 260px, 299px"
              unoptimized
              priority
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="order-3 flex max-w-[520px] flex-col items-start gap-5 overflow-hidden">
          <p className="rounded-[6px] border border-[#21406b] bg-[rgba(3,6,15,0.72)] px-3.5 py-2 text-[12px] leading-none font-bold tracking-[0.08em] text-[#00ff96] uppercase">
            {"01 // Sobre mim"}
          </p>

          <div>
            <h2 className="text-[42px] leading-[1.08] font-bold text-[#f7f8ff] sm:text-[52px]">
              Sobre mim
            </h2>
            <p className="mt-1 text-[14px] leading-none font-medium tracking-[0.32em] text-[#8fb6e9] uppercase">
              {profession}
            </p>
          </div>

          <div className="space-y-3 text-[14px] leading-[1.43] font-normal text-[#f4f7ff]">
            {descriptionParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
