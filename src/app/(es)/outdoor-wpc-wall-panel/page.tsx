import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asset, localizedPath, OUTDOOR_WPC_ES_PATH, OUTDOOR_WPC_PATH } from "@/content/site";

const title = "Paneles WPC para Exteriores y Fachadas | SINOQI";
const description = "Paneles WPC para revestimiento exterior. Consulte perfiles, acabados, muestras y embalaje. Pedido mínimo inicial de 100 piezas por diseño y color.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: OUTDOOR_WPC_ES_PATH,
    languages: { es: OUTDOOR_WPC_ES_PATH, en: OUTDOOR_WPC_PATH },
  },
  openGraph: { title, description, url: OUTDOOR_WPC_ES_PATH, type: "website", locale: "es_419", images: [asset.outdoorWpcHero] },
};

const quoteHref = localizedPath("contact", "es") + "#inquiry";
const manufacturingHref = localizedPath("manufacturing", "es");

export default function OutdoorWpcSpanishPage() {
  return (
    <>
      <section className="hero outdoor-wpc-hero">
        <div className="hero__backdrop" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__content">
            <nav className="outdoor-breadcrumb" aria-label="Ruta de navegación">
              <Link href={localizedPath("home", "es")}>Inicio</Link>
              <span aria-hidden="true">/</span>
              <Link href={localizedPath("products", "es")}>Productos</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Paneles WPC para exteriores</span>
            </nav>
            <h1>Paneles WPC para exteriores y revestimiento de fachadas</h1>
            <p className="hero__lead">Revestimiento WPC para muros exteriores, con perfiles y acabados que se confirman según el pedido de cada importador, distribuidor o proyecto.</p>
            <div className="hero__actions">
              <Link className="button button--orange" href={quoteHref}>Solicitar cotización</Link>
              <Link className="button button--ghost" href={quoteHref}>Solicitar muestra</Link>
            </div>
            <p className="hero__action-note">Muestra gratuita. El comprador cubre el envío.</p>
          </div>
          <div className="hero__media">
            <Image src={asset.outdoorWpcHero} alt="Panel WPC para exteriores con acabado tipo madera" fill priority sizes="(max-width: 900px) 100vw, 48vw" />
          </div>
        </div>
      </section>
      <section className="section" id="profiles">
        <div className="container split-feature">
          <div className="split-feature__media outdoor-wpc-profile-media">
            <Image src={asset.outdoorWpcProfile} alt="Vista lateral del perfil WPC para exteriores" fill sizes="(max-width: 900px) 100vw, 48vw" />
          </div>
          <div>
            <h2>Perfiles y especificaciones</h2>
            <p>Envíenos el perfil o una referencia visual, las medidas y la cantidad. Confirmaremos el perfil, el acabado y el color disponibles antes de preparar la muestra o el pedido.</p>
            <p>Para revisar la instalación, indique las condiciones del muro y el área que desea revestir. La fijación y los accesorios se confirman según el perfil seleccionado.</p>
            <Link className="text-link" href={manufacturingHref + "#outdoor-wpc-production"}>Ver la línea de producción <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="container product-overview">
          <div>
            <h2>Embalaje y preparación del pedido</h2>
            <p>Se puede evaluar embalaje en cajas de cartón o envoltura plástica. Comparta la cantidad por diseño y color, el destino y el plazo objetivo para confirmar la configuración del pedido.</p>
            <div className="outdoor-packing-grid">
              <figure><Image src={asset.outdoorWpcPackingOne} alt="Paneles WPC para exteriores embalados sobre un palé" fill sizes="(max-width: 900px) 50vw, 24vw" /></figure>
              <figure><Image src={asset.outdoorWpcPackingTwo} alt="Paneles WPC para exteriores con envoltura plástica" fill sizes="(max-width: 900px) 50vw, 24vw" /></figure>
            </div>
            <Link className="text-link" href={manufacturingHref + "#warehousing"}>Ver almacén y preparación de envíos <span aria-hidden="true">→</span></Link>
          </div>
          <aside className="spec-card">
            <h2>Condiciones de compra</h2>
            <dl>
              <div><dt>Pedido mínimo inicial</dt><dd>100 piezas por diseño y color.</dd></div>
              <div><dt>Plazo de referencia</dt><dd>Alrededor de 30 días tras recibir el depósito, sujeto al pedido y al programa de producción.</dd></div>
              <div><dt>Personalización</dt><dd>Las solicitudes OEM se evalúan por pedido.</dd></div>
            </dl>
            <Link className="button button--orange" href={quoteHref}>Solicitar cotización</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
