"use client";

import { useRef } from "react";
import { gsap, MQ, useGsap } from "@/lib/gsap";
import { useContent } from "@/components/ContentProvider";
import PhotoSlot from "../PhotoSlot";
import { teamGroupPhoto } from "@/lib/site";

/** Director con su mensaje y el equipo que atiende a los clientes. */
export default function Team() {
  const { leader, team } = useContent();
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, (mm) => {
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        ".leader-photo",
        { clipPath: "inset(100% 0 0 0)" },
        { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".leader", start: "top 75%" } }
      );
      gsap.fromTo(
        ".leader-copy > *",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".leader", start: "top 70%" } }
      );
      gsap.fromTo(
        ".member",
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".team-grid", start: "top 80%" } }
      );
      gsap.fromTo(
        ".team-group .photo-slot",
        { clipPath: "inset(12% 8% 12% 8% round 24px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: ".team-group", start: "top 80%" } }
      );
    });
  });

  return (
    <section ref={ref} className="people section-light">
      <div className="container">
        <div className="leader">
          <PhotoSlot photo={leader.photo} className="leader-photo" ratio="4 / 5" />
          <div className="leader-copy">
            <p className="label">Quién está detrás</p>
            <blockquote className="leader-quote">{leader.quote}</blockquote>
            <p className="leader-name">
              <b>{leader.name}</b>
              <span>{leader.role}</span>
            </p>
          </div>
        </div>

        <div className="sec-head">
          <p className="label">Conoce a tu equipo</p>
          <h2 className="display-2">
            Personas reales, <span className="muted">del otro lado del teléfono.</span>
          </h2>
        </div>
        <ul className="team-grid" style={{ ["--cols" as string]: Math.min(team.length, 4) }}>
          {team.map((m) => (
            <li key={m.photo.label} className="member">
              <PhotoSlot photo={m.photo} ratio="3 / 4" />
              <b>{m.name}</b>
              <span>{m.role}</span>
            </li>
          ))}
        </ul>

        {teamGroupPhoto.src && (
          <figure className="team-group">
            <PhotoSlot photo={teamGroupPhoto} />
            <figcaption>
              <b>Del patio a la oficina, un mismo equipo.</b>
              <span>Operadores, mantenimiento y coordinación trabajando para que tu carga llegue.</span>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
