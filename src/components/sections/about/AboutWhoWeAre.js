import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import Image from "next/image";
import siteConfig from "@/config/siteConfig";

const AboutWhoWeAre = ({ homepage = false }) => {
	return (
		<section className={`tj-about-section-2 section-gap${homepage ? " homepage-who-we-are" : ""}`}>
			<div className="container">
				<div className="row align-items-center">
					<div className="col-xl-6 col-lg-6 order-lg-1 order-2">
						<div
							className="about-img-area style-2 wow fadeInLeft"
							data-wow-delay=".3s"
						>
							<div className={`about-img overflow-hidden${homepage ? " homepage-who-we-are__image-frame" : ""}`}>
								<Image
									src={homepage ? "/images/us-staffing/it-proffessional.jpg" : "/images/us-staffing/non-it.jpg"}
									alt={homepage ? "Engineering and technical delivery team collaborating" : "Alcalix specialists reviewing delivery plans"}
									{...(homepage
										? { fill: true, sizes: "(max-width: 991px) 100vw, 50vw", style: { objectFit: "cover", objectPosition: "center 35%" } }
										: { width: 591, height: 639, style: { width: "100%", height: "auto", borderRadius: "12px" } })}
								/>
							</div>
						</div>
					</div>

					<div className="col-xl-6 col-lg-6 order-lg-2 order-1">
						<div className="about-content-area ps-xl-4 ps-lg-3">
							<div className="sec-heading style-3">
								<span className="sub-title wow fadeInUp" data-wow-delay=".2s">
									<i className="tji-box"></i>Who We Are
								</span>
								<h2 className="sec-title">
									Your niche hiring partner—built by practitioners, not resume forwarders.
								</h2>
							</div>
							<div className="desc wow fadeInUp" data-wow-delay=".3s">
								<p>
									{homepage
										? `${siteConfig.company.name} helps engineering and data leaders ship AI, cloud, and data projects faster—without wading through stacks of unscreened resumes.`
										: `${siteConfig.company.name} is a specialist technology talent and delivery partner based in ${siteConfig.address.city}, ${siteConfig.address.stateFull}. We pair focused technical staffing with fixed-scope engineering delivery.`}
								</p>
								<p>
									{homepage
										? "Instead of acting as a high-volume generalist agency, we focus on hard-to-fill engineering roles—pairing practising-engineer screening with 2–5 person delivery pods and fixed-scope assessments."
										: "We align on your architecture, production stack, and milestone goals upfront, then deploy pre-vetted specialists on contract, contract-to-hire, direct hire, or engineering pods—plus Non-IT staffing when your teams need broader operational coverage."}
								</p>
								{homepage && (
									<p>
										Every placement is backed by structured technical scorecards, a targeted 72-hour shortlist cadence, and 30/60/90-day check-ins—plus selective Non-IT staffing support for growing teams.
									</p>
								)}
							</div>
							<div className="about-btn-area wow fadeInUp" data-wow-delay=".4s">
								<ButtonPrimary text={homepage ? "See How We Vet" : "Contact Our Team"} url={homepage ? "/how-we-vet" : "/contact-us"} />
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default AboutWhoWeAre;
