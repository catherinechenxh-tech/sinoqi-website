import Image from "next/image";
import Link from "next/link";
import { localizedBlogPostPath } from "@/content/blog";
import { asset, localizedPath } from "@/content/site";
import { SITE_ORIGIN } from "@/lib/site-url";
import { createQuoteBasedPageSchema } from "@/lib/structured-data";

const quoteHref = `${localizedPath("contact", "en")}#inquiry`;

const productOptions = [
  ["Standard joint / profile", "Regular nominal widths: 25 cm and 30 cm. Length and thickness confirmed per order.", "A general interior ceiling-panel configuration for distribution, wholesale and project sourcing.", "Confirm the cross-section, locking edge, visible joint, effective coverage width and matching trims. A front-view photo cannot confirm whether two profiles connect correctly."],
  ["Groove profile", "Groove arrangement and exact profile confirmed per order; MOQ 100 pcs per design and color.", "A defined line or recessed-joint appearance for a specific ceiling layout.", "Confirm an actual section photo or physical sample. Groove describes the panel appearance or profile, not the surface-printing method."],
  ["Plain White", "Color and profile confirmed per order; MOQ 100 pcs per design and color.", "A neutral option for residential, commercial and contractor-oriented stock.", "Confirm white tone, surface appearance, profile and batch before production. Check panels from different batches before mixing them in one visible area."],
  ["Printing", "Design and availability confirmed per order; MOQ 400 pcs per design and color.", "Printed wood, stone or decorative effects for repeat designs in larger quantities.", "Confirm the design code, reference sample, quantity per design and production batch. Approve the physical color or agreed sample before bulk production."],
  ["Hot Stamping", "Design and profile compatibility confirmed per order; MOQ 100 pcs per design and color.", "Decorative lines or accent effects for retail collections and selected interiors.", "Confirm foil design, color, profile and visual sample. Not every design is available for every profile."],
  ["Laminated Finish", "Film design and availability confirmed per order; MOQ 100 pcs per design and color.", "Wood, stone and modern surface effects for mixed distributor collections.", "Confirm film code, color batch, quantity and packing. Check dark or wood-grain effects against a physical sample."],
  ["OEM / Private Label", "Design, color, surface effect and packaging can be evaluated.", "For distributors developing a local brand or market-specific collection.", "Provide reference designs, brand files, packing requirements and forecast quantity. Feasibility is confirmed before production."],
] as const;

const specifications = [
  ["Product", "PVC ceiling panels for interior ceiling applications", "Exact profile and finish confirmed per order"],
  ["Regular nominal width", "25 cm and 30 cm", "Effective installed coverage width is confirmed per order"],
  ["Length", "Confirmed per order", "State the required cut length in millimetres or metres"],
  ["Thickness", "Confirmed per order", "Compare the complete profile and agreed configuration, not thickness alone"],
  ["Profile / joint appearance", "Confirmed per order", "Supply a section photo, sample or clear profile reference when matching a local product"],
  ["Surface finish", "Printing, Hot Stamping, Laminated Finish; Plain White reviewed per order", "Design and availability confirmed before production"],
  ["Pieces per box", "Confirmed per order", "Depends on the approved size, profile, finish and packing configuration"],
  ["Packaging", "Carton or Shrink Wrap", "Final packing method confirmed with the order"],
  ["Nominal m² per piece", "length (m) × nominal width (m)", "A nominal calculation, not installed coverage"],
  ["Nominal m² per box", "length (m) × nominal width (m) × pieces per box", "Calculate only after length and pieces per box are confirmed"],
  ["Installed coverage", "Confirmed per order", "Requires the effective installed width of the approved profile"],
  ["Container loading quantity", "Confirmed after final configuration", "No fixed quantity is published because product mix, packing and container limits vary"],
] as const;

const qualityChecks = [
  ["Color difference or mixed batches", "Panels in one visible area may differ when batches are mixed.", "Approve the design or physical sample and order one project area together. Check replacement panels before mixing them with installed stock."],
  ["Uneven joints or panels that do not connect", "Similar-looking panels may use different locking edges or groove profiles.", "Confirm the cross-section, locking edge and effective width. Test-fit samples when matching an existing local profile."],
  ["Panel sagging", "Ceiling performance depends on the panel configuration and supporting framework, not only nominal thickness.", "Use an approved installation guide or qualified local installer to determine support spacing. Do not assume an unconfirmed spacing value."],
  ["Heat deformation", "PVC ceiling panels should not be placed close to unapproved heat sources or direct flame.", "Review room conditions and the position of lights, heaters and other heat sources before installation."],
  ["Prolonged sunlight exposure", "This range is intended for interior ceiling applications; no exterior UV performance is claimed.", "Do not specify the standard interior range for exterior or prolonged direct-sunlight use unless a suitable product is separately confirmed."],
  ["Edge or corner damage in transport", "Long panels and trims require suitable packing, end protection and handling.", "Confirm packing, panel length, trim packing and loading arrangement before production. Inspect package ends on receipt."],
] as const;

const faqs = [
  ["Is the MOQ calculated by design and color?", "Yes. Current policy is 100 pieces per design and color for Plain White, Hot Stamping, Laminated Finish and Groove Profile options. Printing is 400 pieces per design and color. Final feasibility is reconfirmed against the requested profile, finish and product mix."],
  ["Can several colors or designs be mixed in one order?", "A mixed-design order can be evaluated. Each selected design must meet its applicable MOQ, and the final combination must be approved before quotation and production planning."],
  ["Are samples free?", "Qualified buyers with a genuine purchasing requirement can request free samples. The buyer pays the international courier cost. Please provide your company, target product, required size or profile and destination."],
  ["When does the 30-day lead time begin?", "The regular lead time is approximately 30 days from receipt of deposit. It remains subject to final specification approval, design availability and production scheduling."],
  ["What packaging options are available?", "The confirmed options are Carton or Shrink Wrap. The final packing method, pieces per pack, package dimensions and transport protection are confirmed for the approved order."],
  ["Can accessories be purchased with the panels?", "Matching accessories can be evaluated with the ceiling panels. Send the required trim types, color and quantity so compatibility with the selected profile can be reviewed."],
  ["What test reports can SINOQI provide?", "Available reports are reviewed against the exact SKU, sample description, test item and target-market requirement. Tell us the required document before ordering so applicability can be checked."],
  ["How is an OEM or private-label order confirmed?", "Send the target design, color, finish, profile, packaging artwork and forecast quantity. SINOQI will review feasibility, applicable MOQ, sample approval and packing before confirming the production arrangement."],
] as const;

function DataTable({ headers, rows, label }: { headers: string[]; rows: readonly (readonly string[])[]; label: string }) {
  return (
    <div className="pvc-product__table-wrap" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
        <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function PvcCeilingEnglishProductPage() {
  const canonicalUrl = new URL(localizedPath("pvc-ceiling-panel", "en"), SITE_ORIGIN).toString();
  const absoluteUrl = (path: string) => new URL(path, SITE_ORIGIN).toString();
  const schemas = [
    createQuoteBasedPageSchema({
      name: "PVC Ceiling Panels Manufacturer for Importers and Distributors",
      description: "Source 25 cm and 30 cm PVC ceiling panels in printed, hot-stamped and laminated finishes. Request samples, OEM review and a custom quotation.",
      url: canonicalUrl,
      image: [absoluteUrl(asset.pvc), absoluteUrl("/assets/white-pvc-ceiling-panel.jpg"), absoluteUrl("/assets/pvc-ceiling-design-samples.jpg")],
      inLanguage: "en",
    }),
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(localizedPath("home", "en")) },
      { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl(localizedPath("products", "en")) },
      { "@type": "ListItem", position: 3, name: "PVC Ceiling Panels", item: canonicalUrl },
    ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  ];

  return (
    <>
      {schemas.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}
      <section className="hero">
        <div className="hero__backdrop" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="eyebrow">PVC ceiling panels · B2B supply from China</p>
            <h1>PVC Ceiling Panels Manufacturer for Importers and Distributors</h1>
            <p className="hero__lead">SINOQI supplies importers, building-material distributors, wholesalers and project buyers with 25 cm and 30 cm nominal-width PVC ceiling panels in confirmed finish and profile combinations.</p>
            <div className="chip-row"><span className="chip">25 cm and 30 cm nominal widths</span><span className="chip">Finish-specific MOQ</span><span className="chip">OEM review per request</span></div>
            <div className="hero__actions"><Link className="button button--orange" href={quoteHref}>Request a Custom Quote</Link><Link className="button button--ghost" href={quoteHref}>Request a Sample</Link></div>
            <p className="hero__action-note">For an accurate RFQ, share the width, required length, thickness, profile, finish, quantity per design, packing preference and destination.</p>
            <p className="micro-proof"><span aria-hidden="true">✓</span> Free sample; international courier cost paid by the buyer</p>
          </div>
          <div className="hero__media"><Image src={asset.pvc} alt="PVC ceiling panels manufacturer for importers and distributors" fill priority sizes="(max-width: 900px) 100vw, 48vw" /><div className="hero__media-card"><strong>1990</strong><span>Established</span></div></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <nav className="product-breadcrumb" aria-label="Breadcrumb"><Link href={localizedPath("home", "en")}>Home</Link><span aria-hidden="true">/</span><Link href={localizedPath("products", "en")}>Products</Link><span aria-hidden="true">/</span><span aria-current="page">PVC Ceiling Panels</span></nav>
          <div className="product-overview">
            <div><p className="eyebrow">Profile and finish selection</p><h2>Choose the panel profile and surface finish separately</h2><p>A panel profile describes its cross-section, joint and visible groove arrangement. A surface finish describes its color or decorative layer. The final combination is confirmed against the available profile, finish, color and order quantity.</p><p>SINOQI integrates manufacturing and trade for B2B decorative-material supply. Length, thickness, effective installed width, design availability, pieces per box and loading arrangements are confirmed before quotation and production.</p></div>
            <div className="pvc-product__media"><Image src="/assets/white-pvc-ceiling-panel.jpg" alt="PVC ceiling panel profile and locking edge cross section" fill sizes="(max-width: 900px) 100vw, 44vw" /></div>
          </div>
          <DataTable label="PVC ceiling panel product options" headers={["Panel type or surface finish", "Confirmed specification", "Suitable purchasing need", "What to confirm before ordering"]} rows={productOptions} />
          <div className="pvc-product__inline-cta"><div><p className="eyebrow">Product matching</p><h2>Match a local profile before requesting a quotation</h2><p>Send a panel photo, cross-section image or local-market sample with the required width, length, finish and quantity. We will review the closest available configuration before quoting.</p></div><Link className="button button--orange" href={quoteHref}>Request Product Matching</Link></div>
        </div>
      </section>

      <section className="section section--tint" id="finishes"><div className="container">
        <div className="section-heading section-heading--left"><p className="eyebrow">Decorative selection</p><h2>Decorative PVC Ceiling Panels and Design Selection</h2><p>Start with the required profile, joint and nominal width, then select the surface route and preferred design. Current availability is reconfirmed for every order.</p></div>
        <div className="product-series-grid">
          <article><h3>Printing</h3><p>For repeat designs in larger color quantities. Confirm the design code, physical color reference, quantity per design, panel profile and packing.</p><ul><li>MOQ: 400 pcs per design and color</li><li>Wood, stone and decorative references evaluated per order</li></ul></article>
          <article><h3>Hot Stamping</h3><p>Decorative lines or selected accent effects on compatible profiles. Confirm foil design, color, profile and visual sample.</p><ul><li>MOQ: 100 pcs per design and color</li><li>Compatibility confirmed before production</li></ul></article>
          <article><h3>Laminated Finish</h3><p>Decorative film for wood, stone and contemporary surface effects. Confirm the film code, color batch, profile, quantity and packing.</p><ul><li>MOQ: 100 pcs per design and color</li><li>Physical sample recommended for batch approval</li></ul></article>
        </div>
        <div className="pvc-product__gallery"><div><Image src="/assets/pvc-ceiling-design-samples.jpg" alt="printed decorative PVC ceiling panel designs" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div><Image src="/assets/pvc-ceiling-light-design-samples.jpg" alt="hot stamping and laminated PVC ceiling panel finish samples" fill sizes="(max-width: 700px) 100vw, 50vw" /></div></div>
        <div className="pvc-product__note"><h3>Color and batch control</h3><p>Screen colors can differ from physical samples. Panels for one room, project or visible ceiling area should be ordered from the same confirmed production batch where possible. Check later replacement stock before installation beside existing panels.</p></div>
      </div></section>

      <section className="section" id="specifications"><div className="container">
        <div className="section-heading section-heading--left"><p className="eyebrow">Order-specific data</p><h2>PVC Ceiling Specifications, Packing and Coverage</h2><p>The selling width and effective installed coverage are not automatically the same. Calculate project quantities only after the effective width of the approved profile is confirmed.</p></div>
        <DataTable label="PVC ceiling panel specification and packaging information" headers={["Specification item", "Confirmed information", "Purchasing or calculation note"]} rows={specifications} />
        <div className="pvc-product__formula-grid"><article><h3>Nominal area per piece</h3><p><strong>length (m) × nominal width (m)</strong></p></article><article><h3>Nominal area per box</h3><p><strong>length (m) × nominal width (m) × pieces per box</strong></p></article><article><h3>Installed coverage</h3><p><strong>length (m) × effective installed width (m) × quantity</strong></p></article></div>
        <p className="pvc-product__caution">Do not use nominal width as installed coverage unless SINOQI has confirmed that both dimensions are the same for the selected profile.</p>
      </div></section>

      <section className="section section--dark" id="quality-installation"><div className="container">
        <div className="section-heading section-heading--left"><p className="eyebrow">Pre-order checks</p><h2>Quality and Installation Checks Before Ordering</h2><p>Confirm the profile, color batch, supporting system and transport packing before production and installation.</p></div>
        <DataTable label="PVC ceiling panel quality and installation checks" headers={["Common concern", "Why it matters", "Confirmation action"]} rows={qualityChecks} />
        <div className="pvc-product__two-column"><article><h3>Moisture and water protection</h3><p>PVC panel material can be considered for suitable humid interiors, but the panel itself does not make the complete ceiling system waterproof. Roof leaks, pipe leaks, wall penetration and water entering behind the ceiling must be addressed separately.</p></article><article><h3>Accessories and installation</h3><p>Matching trims and accessories can be evaluated with the panels, subject to the selected profile, color and order configuration. Installation details and fixing requirements must follow the approved profile and project condition.</p><Link className="text-link text-link--light" href={localizedBlogPostPath("pvc-ceiling-panel-installation-guide", "en")}>Review the PVC Ceiling Installation Guide <span aria-hidden="true">→</span></Link></article></div>
      </div></section>

      <section className="section"><div className="container">
        <div className="section-heading section-heading--left"><p className="eyebrow">Interior use</p><h2>Interior Applications</h2><p>This range is intended for interior ceiling use. It is not presented as a structural product, roofing sheet or support for heavy fixtures.</p></div>
        <div className="product-series-grid"><article><h3>Residential and renovation</h3><p>Residential ceilings and interior renovation projects with profile, finish and quantities confirmed before ordering.</p></article><article><h3>Commercial interiors</h3><p>Offices, shops, corridors, reception areas and building-material distribution programs.</p></article><article><h3>Suitable humid interiors</h3><p>Bathrooms, kitchens and wash areas where the complete ceiling and moisture conditions are reviewed by the project team.</p></article></div>
        <div className="section-actions"><Link className="text-link" href={localizedPath("applications", "en")}>View Applications <span aria-hidden="true">→</span></Link></div>
      </div></section>

      <section className="section section--tint"><div className="container split-feature split-feature--reverse">
        <div className="split-feature__media"><Image src="/assets/wood-look-pvc-ceiling-production.jpg" alt="wood-look PVC ceiling panels in factory production" fill sizes="(max-width: 900px) 100vw, 48vw" /></div>
        <div><p className="eyebrow">OEM and private label</p><h2>Custom PVC Ceiling Panel Programs</h2><p>SINOQI can evaluate market-specific designs, colors, Printing, Hot Stamping, Laminated Finish, profile appearance, Carton or Shrink Wrap packing, and private-label artwork.</p><ul className="check-list"><li>Provide reference designs and brand files</li><li>State quantity per design and forecast demand</li><li>Confirm feasibility, artwork, color, packing and MOQ before production</li></ul><Link className="button button--orange" href={quoteHref}>Discuss an OEM Program</Link></div>
      </div></section>

      <section className="section" id="buying-process"><div className="container"><div className="section-heading section-heading--left"><p className="eyebrow">Wholesale purchasing</p><h2>Wholesale PVC Ceiling Panels Purchasing Process</h2></div><div className="process-grid">{[
        ["01", "Select the configuration", "Send nominal width, required length, thickness, profile or joint appearance, finish and design reference."],
        ["02", "Confirm quantity and packing", "State quantity per design and color, total quantity, packing preference and requested product mix."],
        ["03", "Request a sample or quotation", "Qualified buyers can request free samples; the buyer pays the international courier cost."],
        ["04", "Confirm the production arrangement", "Confirm specification, finish, MOQ, packing, commercial terms and deposit. Regular lead time is about 30 days after deposit, subject to final specification and scheduling."],
        ["05", "Confirm the loading plan", "The plan is prepared after the approved product mix, packing and quantities are known; no fixed container quantity is published."],
      ].map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>

      <section className="section section--tint"><div className="container faq-layout"><div>
        <div className="section-heading section-heading--left"><p className="eyebrow">Commercial FAQ</p><h2>Questions from Importers and Distributors</h2><p>Final specifications, documents and order feasibility are confirmed against the selected product configuration.</p></div>
        <div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      </div><aside className="contact-aside"><p className="eyebrow">Buyer resources</p><h2>Continue your product review</h2><p>Compare specifications, request the current catalog or send your target configuration.</p><div className="pvc-product__resource-links"><Link href={localizedBlogPostPath("pvc-ceiling-panel-sizes-specifications", "en")}>Sizes and specifications</Link><Link href={localizedBlogPostPath("pvc-ceiling-panel-designs-finishes", "en")}>Designs and finishes</Link><Link href={localizedPath("download", "en")}>Request the catalog</Link></div></aside></div></section>

      <section className="cta-band"><div className="container cta-band__inner"><div><p className="eyebrow">Final RFQ</p><h2>Request a Custom PVC Ceiling Panel Quote</h2><p>Send nominal width, required length and thickness, profile, finish, quantity per design, packing, accessories, destination and target delivery window. We will review MOQ, sample requirements, packing and production scheduling before quoting.</p></div><div className="cta-band__actions"><Link className="button button--light" href={quoteHref}>Request a Custom Quote</Link><Link className="button button--outline-light" href={quoteHref}>Request a Sample</Link></div></div></section>
    </>
  );
}
