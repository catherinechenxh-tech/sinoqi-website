import Image from "next/image";
import Link from "next/link";
import { localizedBlogPostPath } from "@/content/blog";
import { asset, localizedPath } from "@/content/site";
import { SITE_ORIGIN } from "@/lib/site-url";
import { createQuoteBasedPageSchema } from "@/lib/structured-data";

const quoteHref = `${localizedPath("contact", "en")}#inquiry`;

const specifications = [
  ["Nominal width", "20 cm, 25 cm and 30 cm", "Confirm the effective installed width of the selected profile"],
  ["Length", "Confirmed per order", "State the required cut length in millimetres or metres"],
  ["Thickness", "Confirmed per order", "Compare the complete profile and configuration, not thickness alone"],
  ["Profile", "Standard Joint or Groove Profile", "Send a section photo or sample when matching a local product"],
  ["Surface finish", "Printing, Hot Stamping, Laminated Finish or Plain White", "Design and availability are checked before production"],
  ["Pieces per box", "Confirmed per order", "Depends on the approved size, profile, finish and packing"],
  ["Packaging", "Carton or Shrink Wrap", "Package dimensions and end protection are confirmed for the order"],
  ["Nominal m² / piece", "length × nominal width", "This is not automatically the installed coverage"],
  ["Nominal m² / box", "length × nominal width × pieces per box", "Calculate after length and pack quantity are confirmed"],
  ["Effective installed coverage", "Confirmed per profile", "Use the approved effective width for project quantities"],
  ["Container loading", "Confirmed after final configuration", "Product mix, length, packing, weight and container limits affect quantity"],
] as const;

const faqs = [
  ["Is the MOQ calculated by design and color?", "Yes. Printing is 400 pieces per design and color. Plain White, Hot Stamping, Laminated Finish and Groove Profile options are 100 pieces per design and color. Final feasibility is checked against the requested profile, finish and product mix."],
  ["Can several colors or designs be mixed in one order?", "A mixed-design or mixed-container plan can be evaluated. Each design must meet its applicable MOQ, and the complete combination must be approved before quotation and production planning."],
  ["Are samples free?", "Qualified buyers can request free samples. The buyer pays the international courier cost. Please provide your company, target product, required size or profile and destination."],
  ["When does the 30-day lead time begin?", "Regular production lead time is approximately 30 days from receipt of deposit, subject to final specification approval, design availability and production scheduling."],
  ["What packaging options are available?", "Carton and Shrink Wrap are available. The final packing method, pieces per pack, package dimensions and transport protection are confirmed for the approved order."],
  ["Can accessories be purchased with the panels?", "Matching trims can be evaluated with the panels. Send the required trim types, color and quantity so compatibility with the selected profile can be reviewed."],
  ["What test reports can SINOQI provide?", "Available reports are reviewed against the exact SKU, sample description, test item and target-market requirement. Tell us the required document before ordering so applicability can be checked."],
  ["How is an OEM or private-label order confirmed?", "Send the target design, color, finish, profile, packaging artwork and forecast quantity. We review feasibility, applicable MOQ, sample approval and packing before confirming the production arrangement."],
] as const;

function DataTable({ headers, rows, label }: { headers: string[]; rows: readonly (readonly string[])[]; label: string }) {
  return <div className="pvc-product__table-wrap" role="region" aria-label={label} tabIndex={0}><table><thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

export function PvcCeilingEnglishProductPage() {
  const canonicalUrl = new URL(localizedPath("pvc-ceiling-panel", "en"), SITE_ORIGIN).toString();
  const absoluteUrl = (path: string) => new URL(path, SITE_ORIGIN).toString();
  const schemas = [
    createQuoteBasedPageSchema({ name: "PVC Ceiling Panels for Importers and Distributors", description: "Source 20 cm, 25 cm and 30 cm PVC ceiling panels in printed, hot-stamped, laminated and plain-white finishes.", url: canonicalUrl, image: [absoluteUrl(asset.pvc), absoluteUrl("/assets/white-pvc-ceiling-panel.jpg"), absoluteUrl("/assets/pvc-ceiling-printing-designs.jpg"), absoluteUrl("/assets/pvc-ceiling-laminated-finish.jpg")], inLanguage: "en" }),
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${canonicalUrl}#product`,
      name: "PVC Ceiling Panels",
      description: "PVC ceiling panels for importers and distributors in 20 cm, 25 cm and 30 cm regular nominal widths, with printing, hot-stamping, laminated and plain-white finish options reviewed per order.",
      url: canonicalUrl,
      image: [absoluteUrl("/assets/white-pvc-ceiling-panel.jpg"), absoluteUrl("/assets/pvc-ceiling-printing-designs.jpg"), absoluteUrl("/assets/pvc-ceiling-laminated-finish.jpg")],
      brand: { "@type": "Brand", name: "SINOQI" },
      manufacturer: {
        "@type": "Organization",
        name: "Hangzhou Sinoqi Industry and Trade Co.,LTD",
        url: SITE_ORIGIN,
      },
      category: "Interior PVC ceiling panels",
      material: "PVC",
      additionalProperty: [
        { "@type": "PropertyValue", name: "Regular nominal widths", value: "20 cm, 25 cm and 30 cm" },
        { "@type": "PropertyValue", name: "Surface finishes", value: "Printing, Hot Stamping, Laminated Finish and Plain White" },
        { "@type": "PropertyValue", name: "Packaging", value: "Carton or Shrink Wrap, confirmed per order" },
        { "@type": "PropertyValue", name: "Intended application", value: "Non-structural interior ceilings" },
      ],
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(localizedPath("home", "en")) }, { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl(localizedPath("products", "en")) }, { "@type": "ListItem", position: 3, name: "PVC Ceiling Panels", item: canonicalUrl }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  ];

  return <>
    {schemas.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />)}
    <section className="hero pvc-product-hero"><div className="hero__backdrop" aria-hidden="true" /><div className="container hero__grid">
      <div className="hero__content"><p className="eyebrow">China PVC Ceiling Manufacturer &amp; Supplier</p><h1>PVC Ceiling Panels for Importers and Distributors</h1><p className="hero__lead">For importers and distributors, SINOQI offers PVC panels for ceilings in 20 cm, 25 cm and 30 cm widths in printed, hot-stamped, laminated and selected plain-white finishes. Panel size, profile, design, packing and loading arrangements are confirmed for each order.</p><div className="chip-row"><span className="chip">20 cm, 25 cm &amp; 30 cm Regular Widths</span><span className="chip">Printing MOQ: 400 pcs/design</span><span className="chip">Other Finishes: 100 pcs/design</span><span className="chip">OEM &amp; Private Label Review</span></div><div className="hero__actions"><Link className="button button--orange" href={quoteHref}>Request a Custom Quote</Link><Link className="button button--ghost" href={quoteHref}>Request a Sample</Link></div><p className="micro-proof"><span aria-hidden="true">✓</span> Free sample for qualified buyers; courier cost paid by the buyer</p></div>
      <div className="hero__media"><Image src="/assets/pvc-ceiling-gray-woodgrain-hero.jpg" alt="Gray wood-grain PVC ceiling panel sample with white grooves" fill priority sizes="(max-width: 900px) 100vw, 48vw" /></div>
    </div></section>

    <nav className="section--tint" aria-label="PVC ceiling panel buying information">
      <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingBlock: 20 }}>
          <Link className="button button--outline" href="#specifications">Specifications & packing</Link>
          <Link className="button button--outline" href="#buying-terms">Minimum order & samples</Link>
          <Link className="button button--outline" href="#rfq">Prepare a quote</Link>
      </div>
    </nav>

    <section className="section" id="supply-program"><div className="container"><nav className="product-breadcrumb" aria-label="Breadcrumb"><Link href={localizedPath("home", "en")}>Home</Link><span aria-hidden="true">/</span><Link href={localizedPath("products", "en")}>Products</Link><span aria-hidden="true">/</span><span aria-current="page">PVC Ceiling Panels</span></nav><div className="product-overview pvc-product__program">
      <div><p className="eyebrow">B2B Supply Program</p><h2>Built around a confirmed product configuration</h2><p>For importers, distributors, wholesalers and project buyers, the useful starting point is a confirmed combination of profile, nominal width, length, thickness, surface finish, packing and loading plan.</p><p>OEM and private-label requirements can be reviewed as part of the same selection and quotation process.</p></div>
      <aside className="spec-card"><p className="eyebrow">Quick facts</p><h2>Commercial starting points</h2><dl><div><dt>Regular widths</dt><dd>20 cm / 25 cm / 30 cm</dd></div><div><dt>Printing MOQ</dt><dd>400 pcs/design &amp; color</dd></div><div><dt>Other finish MOQ</dt><dd>100 pcs/design &amp; color</dd></div><div><dt>Sample</dt><dd>Free; buyer pays courier</dd></div><div><dt>Regular lead time</dt><dd>About 30 days after deposit</dd></div><div><dt>Established</dt><dd>1990</dd></div></dl></aside>
    </div></div></section>

    <section className="section section--tint" id="profiles"><div className="container"><div className="section-heading section-heading--left"><p className="eyebrow">Step 1 · Panel structure</p><h2>Choose the Panel Profile</h2><p>A front-view color image cannot prove that locking edges, cross-sections or effective widths will match. Confirm the section drawing or a physical sample before purchasing.</p></div><div className="pvc-product__profile-grid">
      <article><span className="pvc-product__card-label">Profile 01</span><h3>Standard Joint</h3><p>A regular interlocking profile for interior ceiling programs. Confirm the locking edge, visible joint, effective coverage width and compatible trims.</p></article>
      <article><span className="pvc-product__card-label">Profile 02</span><h3>Groove Profile</h3><p>A defined line or recessed-joint appearance. MOQ is 100 pcs per design and color; exact groove and edge configuration are reviewed per order.</p></article>
      <article className="pvc-product__profile-media"><Image src="/assets/white-pvc-ceiling-panel.jpg" alt="20 cm, 25 cm and 30 cm PVC ceiling panel profile cross sections" fill sizes="(max-width: 900px) 100vw, 34vw" /><div><strong>20 cm / 25 cm / 30 cm</strong><span>Regular nominal widths</span></div></article>
    </div></div></section>

    <section className="section" id="finishes"><div className="container"><div className="section-heading section-heading--left"><p className="eyebrow">Step 2 · Surface selection</p><h2>Choose the Surface Finish</h2><p>Review the surface effect, MOQ, intended buying scenario and the approval point required before production.</p></div><div className="pvc-product__finish-grid">
      <article><div className="pvc-product__finish-image pvc-product__finish-image--contain"><Image src="/assets/pvc-finish-sample-printing.jpg" alt="Gray wood-grain PVC ceiling panel sample" fill sizes="(max-width: 700px) 100vw, 25vw" /></div><div className="pvc-product__finish-copy"><p className="eyebrow">MOQ 400 pcs/design</p><h3>Printing</h3><p>Printed wood, stone and decorative effects for repeat designs in larger quantities.</p><dl><div><dt>Best for</dt><dd>Repeat distributor ranges</dd></div><div><dt>Confirm</dt><dd>Design code, physical color, profile and packing</dd></div></dl></div></article>
      <article><div className="pvc-product__finish-image pvc-product__finish-image--contain"><Image src="/assets/pvc-finish-sample-hot-stamping-patterns.jpg" alt="Hot-stamped PVC ceiling panel samples with geometric patterns" fill sizes="(max-width: 700px) 100vw, 25vw" /></div><div className="pvc-product__finish-copy"><p className="eyebrow">MOQ 100 pcs/design</p><h3>Hot Stamping</h3><p>Decorative lines and selected accent effects on compatible profiles.</p><dl><div><dt>Best for</dt><dd>Defined visual accents</dd></div><div><dt>Confirm</dt><dd>Foil design, color, profile and visual sample</dd></div></dl></div></article>
      <article><div className="pvc-product__finish-image pvc-product__finish-image--contain"><Image src="/assets/pvc-laminated-woodgrain.jpg" alt="Stacked PVC ceiling panels with a brown wood-grain laminate and hollow edges" fill sizes="(max-width: 700px) 100vw, 25vw" /></div><div className="pvc-product__finish-copy"><p className="eyebrow">MOQ 100 pcs/design</p><h3>Laminated Finish</h3><p>Decorative film for wood, stone and contemporary surface effects.</p><dl><div><dt>Best for</dt><dd>Multi-design wholesale programs</dd></div><div><dt>Confirm</dt><dd>Film code, color batch, profile and packing</dd></div></dl></div></article>
      <article><div className="pvc-product__finish-image pvc-product__finish-image--contain"><Image src="/assets/pvc-finish-sample-white.jpg" alt="Plain white grooved PVC ceiling panel sample" fill sizes="(max-width: 700px) 100vw, 25vw" /></div><div className="pvc-product__finish-copy"><p className="eyebrow">MOQ 100 pcs/design</p><h3>Plain White</h3><p>A neutral finish for contractor, residential and commercial stock programs.</p><dl><div><dt>Best for</dt><dd>Versatile core inventory</dd></div><div><dt>Confirm</dt><dd>White tone, surface, profile and production batch</dd></div></dl></div></article>
    </div></div></section>

    <section className="section section--tint" id="specifications"><div className="container"><div className="section-heading section-heading--left"><p className="eyebrow">Calculation and packing</p><h2>Specifications, Packing and Coverage</h2><p>Nominal width is not always the same as effective installed coverage. Confirm the approved profile before calculating project area, box quantities or container loading.</p></div><DataTable label="PVC ceiling panel specification, packing and coverage" headers={["Specification item", "Confirmed information", "Purchasing or calculation note"]} rows={specifications} /><div className="pvc-product__formula-grid"><article><h3>Nominal m² / piece</h3><p><strong>length × nominal width</strong></p></article><article><h3>Nominal m² / box</h3><p><strong>length × nominal width × pieces/box</strong></p></article><article><h3>Installed coverage</h3><p><strong>length × effective width × quantity</strong></p></article></div><p className="pvc-product__caution"><strong>Buyer check:</strong> do not use nominal width as installed coverage unless both dimensions have been confirmed as the same for the selected profile.</p>
        <div className="section-actions" style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <Link className="text-link" href={localizedBlogPostPath("pvc-ceiling-panel-sizes-specifications", "en")}>Read the size and specification guide <span aria-hidden="true">→</span></Link>
          <Link className="text-link" href={localizedPath("manufacturing", "en") + "#pvc-ceiling-production-stack"}>See PVC ceiling panels after production <span aria-hidden="true">→</span></Link>
          <Link className="text-link" href={localizedPath("manufacturing", "en") + "#warehousing"}>See warehousing and shipment preparation <span aria-hidden="true">→</span></Link>
        </div>
      </div></section>

    <section className="section" id="buying-terms"><div className="container"><div className="section-heading section-heading--left"><p className="eyebrow">Confirmed commercial terms</p><h2>Buying Terms for Importers and Distributors</h2></div><div className="pvc-product__term-grid"><article><span>MOQ</span><h3>Finish-specific quantities</h3><p>Printing: 400 pcs per design and color. Plain White, Hot Stamping, Laminated Finish and Groove Profile: 100 pcs.</p></article><article><span>Sample</span><h3>Free for qualified buyers</h3><p>Provide your company, target configuration and destination. International courier cost is paid by the buyer.</p></article><article><span>Lead time</span><h3>Approximately 30 days</h3><p>Regular production timing begins after deposit and remains subject to specification approval and scheduling.</p></article><article><span>Customization</span><h3>OEM &amp; private label review</h3><p>Send brand files, target design, profile, packing requirements and forecast quantity for feasibility review.</p></article></div></div></section>

    <section className="section section--dark" id="quality-installation"><div className="container"><div className="section-heading section-heading--left"><p className="eyebrow">Pre-order safeguards</p><h2>Quality and Installation Checks</h2><p>Five concise checks help prevent the most common sourcing, fitting and transport problems.</p></div><div className="pvc-product__check-grid"><article><span>01</span><h3>Color and batch control</h3><p>Approve a physical reference and order one visible project area from the same batch where possible.</p></article><article><span>02</span><h3>Locking-edge compatibility</h3><p>Confirm the cross-section, locking edge and effective width. Test-fit a sample when matching local stock.</p></article><article><span>03</span><h3>Support framework and sagging</h3><p>Support spacing depends on the approved panel and project conditions; use product-specific guidance or a qualified installer.</p></article><article><span>04</span><h3>Heat and direct sunlight</h3><p>Review lights, heaters and other heat sources. Standard interior panels are not presented for exterior UV exposure.</p></article><article><span>05</span><h3>Packing and long-panel transport</h3><p>Confirm packing, end protection, panel length and loading arrangement, then inspect package ends on receipt.</p></article></div><div className="pvc-product__dark-note"><strong>Humid interiors:</strong> PVC panels can be evaluated for suitable humid rooms, but the panel alone does not make the complete ceiling system waterproof. Leaks and water entering behind the ceiling must be addressed separately.</div></div></section>

    <section className="section" id="rfq"><div className="container"><div className="section-heading section-heading--left"><p className="eyebrow">RFQ preparation</p><h2>How to Specify Your Order</h2><p>A complete inquiry reduces back-and-forth and makes price, packing and loading calculations more useful.</p></div><div className="process-grid pvc-product__rfq-grid">{[["01", "Panel dimensions", "Nominal width, required length and thickness"], ["02", "Profile & joint", "Standard or Groove Profile, section photo and effective width"], ["03", "Finish & design", "Printing, Hot Stamping, Laminated or Plain White reference"], ["04", "Quantity", "Pieces per design and color, plus total order quantity"], ["05", "Packing & accessories", "Carton or Shrink Wrap, trims and private-label needs"], ["06", "Shipping details", "Destination country, port and target delivery window"]].map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div><div className="section-actions"><Link className="button button--orange" href={quoteHref}>Send Your RFQ Details</Link></div></div></section>

    <section className="section section--dark pvc-product__coordination"><div className="container split-feature"><div><p className="eyebrow">Order coordination</p><h2>Production, Packing and Loading Coordination</h2><p>Production follows the approved profile, finish, design and packing details. Before loading, the product mix, package format, long-panel handling and container plan are checked together.</p><ul className="check-list"><li>Approved specification and physical color reference</li><li>Carton or Shrink Wrap packing confirmation</li><li>Long-panel end protection and trim packing</li><li>Loading plan based on the final product mix</li></ul><p>No single fixed container quantity is published because length, profile, packing, weight and mixed designs change the result.</p></div><div className="split-feature__media"><Image src="/assets/pvc-ceiling-container-loading.png" alt="Cartons of PVC ceiling panels packed inside a shipping container" fill sizes="(max-width: 900px) 100vw, 48vw" /></div></div></section>

    <section className="section" id="applications"><div className="container"><div className="section-heading section-heading--left"><p className="eyebrow">Interior use</p><h2>Interior Applications</h2><p>Select the finish and installation approach for the actual room conditions. This product range is intended for non-structural interior ceiling use.</p></div><div className="product-series-grid"><article><h3>Bathrooms &amp; wash areas</h3><p>Suitable humid-interior applications where leaks, ventilation and the complete ceiling system are addressed separately.</p></article><article><h3>Kitchens</h3><p>Interior ceilings where heat sources, lighting positions, ventilation and cleaning requirements are reviewed before installation.</p></article><article><h3>Residential renovation</h3><p>Bedrooms, living areas, corridors and renovation programs using the confirmed profile, finish and matching trims.</p></article><article><h3>Commercial interiors</h3><p>Shops, offices, reception areas and distributor-led projects with batch, packing and replacement-stock planning.</p></article></div><div className="section-actions"><Link className="text-link" href={localizedPath("applications", "en")}>View Interior Applications</Link></div></div></section>

    <section className="section section--tint" id="faq"><div className="container faq-layout"><div><div className="section-heading section-heading--left"><p className="eyebrow">Buyer FAQ</p><h2>Questions from Importers and Distributors</h2><p>Use these answers as purchasing guidance; the selected configuration is checked in the quotation.</p></div><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div><aside className="contact-aside"><p className="eyebrow">Continue Your Evaluation</p><h2>Buyer resources</h2><p>Compare sizing, finishes and installation details before sending your target configuration.</p><div className="pvc-product__resource-links"><Link href={localizedBlogPostPath("pvc-ceiling-panel-sizes-specifications", "en")}>Sizes and specifications</Link><Link href={localizedBlogPostPath("pvc-ceiling-panel-designs-finishes", "en")}>Designs and finishes</Link><Link href={localizedBlogPostPath("pvc-ceiling-panel-installation-guide", "en")}>Installation guide</Link><Link href={localizedPath("download", "en")}>Request the catalog</Link></div><Link className="button button--orange" href={quoteHref}>Request a Quote</Link></aside></div></section>

    <section className="cta-band"><div className="container cta-band__inner"><div><p className="eyebrow">Ready for product review?</p><h2>Request a Custom PVC Ceiling Panel Quote</h2><p>Send the dimensions, profile, finish, quantity per design, packing, accessories, destination and target delivery window.</p></div><div className="cta-band__actions"><Link className="button button--light" href={quoteHref}>Request a Custom Quote</Link><Link className="button button--outline-light" href={quoteHref}>Request a Sample</Link></div></div></section>
  </>;
}
