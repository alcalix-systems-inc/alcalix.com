import React from "react";

const pillars = [
	{
		id: 1,
		title: "3 vetted engineers, not 10 resumes",
		icon: "fa-light fa-file-check",
		desc: "Every shortlisted specialist is technically assessed by a practising engineer and presented with a structured capability scorecard.",
	},
	{
		id: 2,
		title: "Targeted 72-hour shortlist cadence",
		icon: "fa-light fa-stopwatch",
		desc: "Focused sourcing across specialized engineering stacks lets us move from role alignment to calibrated finalists in days.",
	},
	{
		id: 3,
		title: "30/60/90-day check-ins & pods",
		icon: "fa-light fa-handshake",
		desc: "Ongoing retention check-ins, quarterly reviews, replacement guarantees, and optional fixed-scope reviews keep delivery on track.",
	},
];

const AboutWhatWeDo = () => {
	return (
		<section className="tj-choose-section section-gap bg-light">
			<div className="container">
				<div className="sec-heading style-4">
					<span className="sub-title wow fadeInUp" data-wow-delay=".2s">
						<i className="tji-box"></i>What We Do
					</span>
					<h2 className="sec-title title-anim">
						Specialist recruiting &amp; delivery built around outcomes
					</h2>
				</div>

				<div className="row row-gap-4">
					{pillars.map((pillar, index) => (
						<div
							key={pillar.id}
							className="col-lg-4 col-md-6 wow fadeInUp"
							data-wow-delay={`${0.2 + index * 0.15}s`}
						>
							<div
								className="choose-box"
								style={{
									padding: "40px 30px",
									height: "100%",
								}}
							>
								<div className="choose-content">
									<div
										className="choose-icon"
										style={{
											fontSize: "36px",
											color: "var(--tj-color-theme-primary)",
											marginBottom: "24px",
										}}
									>
										<i className={pillar.icon}></i>
									</div>
									<h4 className="title" style={{ fontSize: "20px", fontWeight: "700", marginBottom: "14px" }}>
										{pillar.title}
									</h4>
									<p className="desc" style={{ fontSize: "15px", lineHeight: "1.65", color: "var(--tj-color-text-body)" }}>
										{pillar.desc}
									</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default AboutWhatWeDo;
