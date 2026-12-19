import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import USStaffingProcess from "@/components/sections/process/USStaffingProcess";
import Cta2 from "@/components/sections/cta/Cta2";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import siteConfig from "@/config/siteConfig";
import { constructMetadata } from "@/libs/seo";

import { agencyComparison } from "@/data/agencyComparison";

const comparisonIcons = ["users", "search", "target", "layers", "calendar", "cubes"];

const scorecardDimensions = [
	{
		title: "Hands-on Architecture & Stack Depth",
		desc: "Real system-design and production-debugging evaluation tailored to your actual AWS/Azure/GCP, Kubernetes, Data, or LLM stack.",
	},
	{
		title: "Shipping Velocity & Ownership",
		desc: "Track record taking projects from ambiguity into production—monitoring, testing, cost awareness, and CI/CD discipline.",
	},
	{
		title: "Communication & Team Fit",
		desc: "Clarity in technical trade-off discussions, documentation habits, and collaboration across product and security peers.",
	},
	{
		title: "Clear Risk & Ramp Notes",
		desc: "Transparent notes on strengths, ramp-up areas, and where the candidate adds immediate day-one leverage.",
	},
];

const buyerProfiles = [
	{ title: "Startup founders", desc: "Move quickly without adding candidate screening to your workload.", image: "/images/service/technology-talent-hero.webp" },
	{ title: "Engineering leaders", desc: "Meet delivery deadlines with engineers matched to your stack and goals.", image: "/images/service/enterprise-modernization..jpg" },
	{ title: "Talent acquisition", desc: "Bring hiring teams technically reviewed candidates with clear assessment notes.", image: "/images/service/us-it-staffing.png" },
];

const outcomeIllustrations = {
	specialist: (
		<>
			<circle cx="67" cy="24" r="12" />
			<path d="M43 78c2-19 10-30 24-30s22 11 24 30M26 78h89M54 55l-15 14m43-14 14 13" />
			<path d="M95 52h49v28H95zM103 60h32v15h-32zM108 85h24" />
			<path className="vet-outcomes-illustration__accent" d="M31 84h119M54 25h-9m53 0h9" />
		</>
	),
	need: (
		<>
			<rect x="74" y="9" width="70" height="49" rx="2" />
			<path d="M83 48V38l12-9 10 7 16-17 14 8M94 59v8m30-8v8m-38 0h47" />
			<circle cx="35" cy="30" r="10" /><path d="M17 76c2-18 8-28 18-28 6 0 11 4 14 11m63-14c3-9 9-14 17-14" />
			<path className="vet-outcomes-illustration__accent" d="M105 26l11-7 9 5 11-13M24 82h126" />
		</>
	),
	define: (
		<>
			<rect x="68" y="13" width="76" height="53" rx="2" />
			<path d="M82 27h45M82 37h32M82 47h38M88 67v10m37-10v10m-49 0h60" />
			<circle cx="35" cy="29" r="10" /><path d="M17 77c2-19 8-29 18-29 8 0 13 7 16 19m48-38c2-8 8-13 16-13 9 0 15 8 17 20m-30 7 13 9" />
			<path className="vet-outcomes-illustration__accent" d="M29 81h122M111 37l10 9 17-20" />
		</>
	),
	team: (
		<>
			<circle cx="42" cy="24" r="10" /><circle cx="91" cy="17" r="11" /><circle cx="141" cy="24" r="10" />
			<path d="M22 74c2-19 8-29 20-29 10 0 16 8 19 23m8 6c2-26 9-39 22-39s21 13 23 39m8-6c3-15 9-23 19-23 12 0 18 10 20 29" />
			<path d="M29 77h126M55 56h28v18H55zM104 55h26v19h-26z" />
			<path className="vet-outcomes-illustration__accent" d="M30 84h128M78 65h6m31-1h8" />
		</>
	),
};

function OutcomeIllustration({ type }) {
	return (
		<svg className="vet-outcomes-illustration" viewBox="0 0 180 96" fill="none" aria-hidden="true">
			<g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{outcomeIllustrations[type]}</g>
		</svg>
	);
}

export const metadata = constructMetadata({
	title: `How We Vet Technical Talent | ${siteConfig.company.name}`,
	description: "Practising-engineer technical screening, shortlists of up to three vetted engineers per role with assessment scorecards, and 30/60/90-day accountability.",
	image: "/images/us-staffing/it-proffessional.jpg",
	canonicalUrl: "/how-we-vet",
});

export default function HowWeVetPage() {
	return (
		<div>
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main className="how-we-vet-page">
						<FullScreenHero
							title="How We Vet"
							text={[
								"Practising engineers technically evaluate every candidate before you ever review a profile.",
								"We shortlist up to three engineers per role, each with a technical assessment. Our target is to share the shortlist within 72 hours of agreeing on the role.",
							]}
							breadcrums={[{ name: "How We Vet", path: "/how-we-vet" }]}
							image="/images/us-staffing/it-proffessional.jpg"
							ctaText="Request Vetted Talent"
							variant="service-editorial-clean"
						/>

						<USStaffingProcess
							id="vetting-lifecycle-loop"
							compact
							dark
							animated
							title="A shortlist shaped by the work, not just the resume."
							description="We define success with you, assess candidates against the role, share up to three vetted engineers with clear technical evidence, and support them after placement."
						/>

						<section className="vet-stage vet-stage--scope" aria-labelledby="vet-scope-title">
							<div className="container">
								<div className="vet-stage-heading vet-reveal">
									<span>Role alignment</span>
									<h2 id="vet-scope-title">Start with the work that needs to get done.</h2>
									<p>Before we assess candidates, we align on the engineering environment, responsibilities, and outcomes expected in the first 90 days.</p>
								</div>
								<ul className="vet-scope-points">
									<li className="vet-reveal" data-vet-delay=".1s"><strong>Stack and environment</strong><span>Align on the tools, architecture, and delivery context.</span></li>
									<li className="vet-reveal" data-vet-delay=".2s"><strong>Responsibilities</strong><span>Define ownership, collaboration, and day-to-day expectations.</span></li>
									<li className="vet-reveal" data-vet-delay=".3s"><strong>First 90 days</strong><span>Set clear outcomes for the engineer’s start.</span></li>
								</ul>
							</div>
						</section>

						<section className="how-we-vet-scorecard section-gap" aria-labelledby="vet-scorecard-title">
							<div className="container">
								<div className="how-we-vet-heading vet-reveal">
									<span className="us-staffing-process__eyebrow">Engineer-led assessment</span>
									<h2 id="vet-scorecard-title">See the thinking behind every shortlist.</h2>
									<p>A concise technical assessment for every shortlisted engineer.</p>
								</div>

								<div className="vet-report-layout">
									<div className="vet-report-lenses">
										<span>What we review</span>
										{scorecardDimensions.map((item, idx) => (
											<div className="vet-report-lens vet-reveal" data-vet-delay={`${0.08 * idx}s`} key={item.title}>
												<div><h3>{item.title}</h3><p>{item.desc}</p></div>
											</div>
										))}
									</div>
									<figure className="vet-sample vet-reveal" data-vet-delay=".15s">
										<figcaption><small>Illustrative report format</small>Technical assessment</figcaption>
										<div className="vet-sample-field"><strong>Role-specific work</strong><span>Assessment based on a task drawn from the role.</span></div>
										<div className="vet-sample-field"><strong>Engineering observations</strong><span>Strengths, trade-offs, and areas to explore.</span></div>
										<div className="vet-sample-field"><strong>Interview topics</strong><span>Useful prompts for a focused conversation.</span></div>
										<p className="vet-sample-note">A concise review of role-specific work, technical strengths, trade-offs, and topics to explore in your interview.</p>
									</figure>
								</div>
							</div>
						</section>

						<section className="how-we-vet-comparison section-gap" aria-labelledby="vet-comparison-title">
							<div className="container">
								<div className="how-we-vet-heading vet-reveal">
									<span className="us-staffing-process__eyebrow">The Alcalix difference</span>
									<h2 id="vet-comparison-title">A shortlist built for better decisions.</h2>
								<p>Compare a focused, technically reviewed shortlist with a high volume of resume submissions.</p>
								</div>

								<div className="vet-compare-list" aria-label="How Alcalix compares with typical staffing agencies">
									<div className="vet-compare-column-headings" aria-hidden="true">
										<span></span><span>Most agencies</span><span>Alcalix</span>
									</div>
									{agencyComparison.map((row, index) => (
										<article className="vet-compare-row vet-reveal" data-vet-delay={`${Math.min(index * 0.06, 0.3)}s`} key={row.typical}>
											<h3 className="vet-compare-topic">
												<span className={`vet-compare-icon vet-compare-icon--${comparisonIcons[index]}`} aria-hidden="true" />
												<span>{row.label}</span>
											</h3>
											<div className="vet-compare-pair">
												<p className="vet-compare-cell vet-compare-cell--typical"><span>Most agencies</span>{row.typical}</p>
												<p className="vet-compare-cell vet-compare-cell--alcalix"><span>Alcalix</span>{row.alcalix}</p>
											</div>
										</article>
									))}
								</div>
							</div>
						</section>

						<section className="vet-stage vet-stage--support" aria-labelledby="vet-support-title">
							<div className="container">
								<div className="vet-stage-heading vet-reveal">
									<span>After placement</span>
									<h2 id="vet-support-title">Stay accountable after the start.</h2>
									<p>We stay involved after placement to help the engineer and your team build momentum.</p>
								</div>
								<ol className="vet-support-milestones">
								<li className="vet-reveal" data-vet-delay=".1s"><span>30 days</span><strong>Check in on onboarding</strong><p>Surface early questions and support a confident start.</p></li>
								<li className="vet-reveal" data-vet-delay=".2s"><span>60 days</span><strong>Review progress</strong><p>Discuss delivery, collaboration, and any support needed.</p></li>
								<li className="vet-reveal" data-vet-delay=".3s"><span>90 days</span><strong>Confirm the fit</strong><p>Review progress against the goals agreed for the role.</p></li>
								</ol>
								<p className="vet-support-followup">Quarterly team health reviews and a replacement guarantee provide continued accountability.</p>
							</div>
						</section>

						<section className="vet-audience section-gap" aria-labelledby="vet-audience-title">
							<div className="container">
								<div className="how-we-vet-heading vet-reveal">
									<span className="us-staffing-process__eyebrow">Who we support</span>
									<h2 id="vet-audience-title">A clearer hiring process for every team.</h2>
								</div>
								<div className="vet-audience-grid">
									{buyerProfiles.map((profile, index) => (
										<article className="vet-reveal" data-vet-delay={`${0.12 * index}s`} key={profile.title}>
											<img src={profile.image} alt="" loading="lazy" />
											<h3>{profile.title}</h3>
											<p>{profile.desc}</p>
										</article>
									))}
								</div>
							</div>
						</section>

						<section className="vet-outcomes" aria-labelledby="vet-outcomes-title">
							<div className="vet-outcomes-intro">
								<div className="container">
									<span className="us-staffing-process__eyebrow">Beyond the placement</span>
									<h2 id="vet-outcomes-title">From talent to outcomes.</h2>
									<p>The right specialist can reveal where a focused project or delivery team can move work forward.</p>
								</div>
							</div>
							<div className="container vet-outcomes-flow-wrap">
								<ol className="vet-outcomes-flow">
								<li className="vet-reveal" data-vet-delay=".1s"><span className="vet-outcomes-node" aria-hidden="true" /><OutcomeIllustration type="specialist" /><span>Add a specialist</span></li>
								<li className="vet-reveal" data-vet-delay=".18s"><span className="vet-outcomes-node" aria-hidden="true" /><OutcomeIllustration type="need" /><span>Surface a delivery need</span></li>
								<li className="vet-reveal" data-vet-delay=".26s"><span className="vet-outcomes-node" aria-hidden="true" /><OutcomeIllustration type="define" /><span>Define the right next step</span></li>
								<li className="vet-reveal" data-vet-delay=".34s"><span className="vet-outcomes-node" aria-hidden="true" /><OutcomeIllustration type="team" /><span>Deliver with a focused team</span></li>
								</ol>
								<a href="/services" className="vet-outcomes-link">Explore our services ↗</a>
							</div>
						</section>

						<Cta2 title="Need a vetted engineer or a dedicated team?" buttonText="Talk to a specialist" />
					</main>
					<Footer2 />
				</div>
			</div>
			<ClientWrapper />
		</div>
	);
}
