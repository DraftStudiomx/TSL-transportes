"use client";

import { useContent } from "@/components/ContentProvider";
import ContactForm from "./ContactForm";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "../Icons";

/** Sección de contacto embebida (one-page): formulario + canales directos + ubicaciones. */
export default function ContactBlock() {
  const { bases, contact, mailLink, waLink } = useContent();

  return (
    <section id="contacto" className="contact contact-block section-light">
      <div className="container">
        <div className="sec-head">
          <p className="label">Contacto</p>
          <h2 className="display-2">
            Cotiza <span className="muted">tu envío.</span>
          </h2>
          <p className="sec-lead">Cuéntanos origen, destino y tipo de carga. Un asesor de TSL te responde el mismo día.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-form-wrap">
            <p className="label">Solicitud de cotización</p>
            <ContactForm />
          </div>
          <aside className="contact-aside">
            <p className="label">Contacto directo</p>
            <ul className="channels">
              <li>
                <a href={waLink()} target="_blank" rel="noopener" className="channel channel-wa">
                  <WhatsAppIcon className="ico" />
                  <span>
                    <small>WhatsApp</small>
                    <b>{contact.whatsappLabel}</b>
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:+52${contact.phone}`} className="channel">
                  <PhoneIcon className="ico" />
                  <span>
                    <small>Teléfono</small>
                    <b>{contact.phoneLabel}</b>
                  </span>
                </a>
              </li>
              <li>
                <a href={mailLink} className="channel">
                  <MailIcon className="ico" />
                  <span>
                    <small>Correo</small>
                    <b>{contact.email}</b>
                  </span>
                </a>
              </li>
            </ul>
            <p className="label">Ubicaciones</p>
            <ul className="contact-places">
              {bases.map((b) => (
                <li key={b.city}>
                  <b>{b.city}</b>
                  <span>
                    {b.kind} · {b.note}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
