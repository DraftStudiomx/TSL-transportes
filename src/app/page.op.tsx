/**
 * VERSIÓN ONE-PAGE TEMPORAL — se construye con `npm run build:onepage` y sale en out-onepage/.
 * Reúne en una sola página las secciones del sitio completo que ya tienen contenido real
 * (sin espacios "Foto pendiente" ni textos entre corchetes). El sitio completo no se modifica.
 */
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import PhotoBand from "@/components/PhotoBand";
import ServiceModes from "@/components/sections/ServiceModes";
import Fleet from "@/components/Fleet";
import Coverage from "@/components/Coverage";
import Bases from "@/components/sections/Bases";
import Safety from "@/components/Safety";
import Cycle from "@/components/Cycle";
import Cargo from "@/components/Cargo";
import Faq from "@/components/Faq";
import ContactBlock from "@/components/sections/ContactBlock";

export default function OnePage() {
  return (
    <>
      <Hero />
      <Intro />
      <PhotoBand />
      <div id="servicios">
        <ServiceModes />
      </div>
      <Fleet />
      <Coverage />
      <Bases />
      <Safety showTeam={false} />
      <Cycle />
      <Cargo />
      <Faq />
      <ContactBlock />
    </>
  );
}
