import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import { usStaffingCategories } from "@/data/usStaffingServices";

const USStaffingServicesOverview = () => (
  <>
    <section className="us-staffing-overview-hero">
      <div className="container">
        <div className="us-staffing-overview-hero__copy">
          <span className="us-staffing-eyebrow">Your niche hiring partner</span>
          <h1>Specialist technology talent &amp; fixed-scope delivery.</h1>
          <p>Alcalix pairs practising-engineer-vetted technical talent with 2–5 person engineering pods and fixed-scope assessments—plus selective Non-IT staffing.</p>
          <ButtonPrimary text="Talk to a specialist" url="/contact-us" />
        </div>
      </div>
    </section>
    <section className="us-staffing-services-list section-gap" aria-labelledby="us-staffing-services-title">
      <div className="container">
        <div className="us-staffing-section-heading">
          <span className="us-staffing-eyebrow">Our services</span>
          <h2 id="us-staffing-services-title">From one specialist engineer to packaged outcomes.</h2>
          <p>Explore our core technology staffing, packaged reviews, engineering pods, and flexible engagement models.</p>
        </div>
        <div className="us-staffing-category-grid">
          {usStaffingCategories.map((category, index) => (
            <article className="us-staffing-category" key={category.id}>
              <div className="us-staffing-category__topline">
                <span>0{index + 1}</span>
                <span>{category.id === "packaged-services" ? "Fixed Scope & Pods" : category.id === "non-it-staffing" ? "Operations" : "Specialist Talent"}</span>
              </div>
              <h3><Link href={`/services/${category.id}`}>{category.title}<span aria-hidden="true"> ↗</span></Link></h3>
              <p>{category.desc}</p>
              <ul>
                {category.services.map((service) => (
                  <li key={service.id}><Link href={`/services/${category.id}/${service.id}`}>{service.title}<span aria-hidden="true">→</span></Link></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default USStaffingServicesOverview;
