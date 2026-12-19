import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const services = [
	{
		id: "technology-staffing",
		title: "Technology Staffing",
		icon: "fa-light fa-code",
		link: "/services/technology-staffing",
		desc: "Engineer-vetted AI/ML, Cloud, DevOps/SRE, Data Engineering, and Software specialists across contract, contract-to-hire, and permanent roles.",
	},
	{
		id: "packaged-services",
		title: "Packaged Services & Pods",
		icon: "fa-light fa-diagram-project",
		link: "/services/packaged-services",
		desc: "2–4 week fixed-scope AI Readiness Assessments, Cloud Cost & Reliability Reviews, and dedicated 2–5 person engineering pods.",
	},
	{
		id: "contract-temporary-staffing",
		title: "Contract & Direct Hire",
		icon: "fa-light fa-calendar",
		link: "/services/contract-temporary-staffing",
		desc: "Flexible short-term, project-based, contract-to-hire, or direct permanent placement tailored to your roadmap.",
	},
	{
		id: "non-it-staffing",
		title: "Non-IT Staffing",
		icon: "fa-light fa-briefcase",
		link: "/services/non-it-staffing",
		desc: "Selective recruiting support across administrative, HR, accounting, finance, customer service, and operations teams.",
	},
];

const AboutServicesProvide = () => {
	return (
		<section className="tj-service-section service-4 section-gap bg-white">
			<div className="container">
				<div className="sec-heading style-4">
					<span className="sub-title wow fadeInUp" data-wow-delay=".2s">
						<i className="tji-box"></i>Capabilities &amp; Services
					</span>
					<h2 className="sec-title title-anim">
						Specialist staffing &amp; packaged services
					</h2>
				</div>

				<div className="row row-gap-4">
					{services.map((service, index) => (
						<div
							key={service.id}
							className="col-lg-6 col-md-6 wow fadeInUp"
							data-wow-delay={`${0.2 + index * 0.1}s`}
						>
							<div
								className="service-item style-4"
								style={{
									padding: "36px 30px",
									height: "100%",
									display: "flex",
									flexDirection: "column",
								}}
							>
								<div className="service-icon">
									<i className={service.icon}></i>
								</div>
								<div className="service-content" style={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
									<h4 className="title" style={{ fontSize: "21px", fontWeight: "700", marginBottom: "14px" }}>
										<Link href={service.link}>{service.title}</Link>
									</h4>
									<p className="desc" style={{ fontSize: "15px", lineHeight: "1.65", color: "var(--tj-color-text-body)", marginBottom: "20px", flexGrow: 1 }}>
										{service.desc}
									</p>
									<div>
										<ButtonPrimary
											text={"Learn More"}
											url={service.link}
											isTextBtn={true}
										/>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default AboutServicesProvide;
