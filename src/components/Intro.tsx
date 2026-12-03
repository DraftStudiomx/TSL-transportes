"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, MQ, splitWords, useGsap } from "@/lib/gsap";
import { ONE_PAGE } from "@/lib/site";
import { useContent } from "@/components/ContentProvider";
import { ArrowIcon } from "./Icons";

export default function Intro() {
  const { problems, stats, texts } = useContent();
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, (mm) => {
    mm.add(MQ.motion, () => {
      // Titular: las palabras se "encienden" conforme haces scroll (igual que la referencia)
      gsap.fromTo(
        ".intro-title .w",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".intro-title", start: "top 85%", end: "bottom 45%", scrub: true },
        }
      );


      // Problemas: cada uno se resalta con un marcador conforme haces scroll y aparece la respuesta de TSL
      const rows = gsap.utils.toArray<HTMLElement>(".problem");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".problems", start: "top 70%", end: "bottom 55%", scrub: true },
      });
      rows.forEach((row) => {
        tl.fromTo(row, { opacity: 0.3 }, { opacity: 1, ease: "none", duration: 0.4 }).fromTo(
          row.querySelector(".hl"),
          { backgroundSize: "0% 38%" },
          { backgroundSize: "100% 38%", ease: "none" },
          "<"
        );
      });
      tl.fromTo(".problems-answer", { opacity: 0, y: 30 }, { opacity: 1, y: 0 });

      // Contadores
      gsap.utils.toArray<HTMLElement>(".stat-num [data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      });
      gsap.fromTo(
        ".stat",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".stats", start: "top 85%" } }
      );
    });
  });

  return (
    <section ref={ref} className="intro section-light">
      <div className="container">
        <div className="intro-grid">
          <h2 className="intro-title display-2">
            <span className="muted">{splitWords("Movemos tu carga.")}</span>
            <br />
            {splitWords("Respondemos por ella.")}
          </h2>
          <div className="intro-right">
            <p className="intro-lead">{texts.introLead}</p>
            <p className="intro-lead dim">{texts.introLeadDim}</p>
            <Link href={ONE_PAGE ? "#seguridad" : "/nosotros/"} className="link-arrow">
              Conoce por qué confían en nosotros <ArrowIcon className="ico" />
            </Link>
          </div>

        </div>

        <div className="problems">
          <p className="label">Los problemas que ya conoces</p>
          <ul>
            {problems.map((p) => (
              <li key={p.title} className="problem">
                <span className="problem-text">
                  <b className="hl">{p.title}</b> {p.desc}
                </span>
              </li>
            ))}
          </ul>
          <p className="problems-answer">
            TSL nació para resolver <em>exactamente esto.</em>
          </p>
        </div>

        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label} className="stat">
              <span className="stat-num">
                <span data-count={s.value}>{s.value}</span>
                {s.suffix && <span className="suffix">{s.suffix}</span>}
                {s.unit && <span className="stat-unit">{s.unit}</span>}
              </span>
              <span className="stat-label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
