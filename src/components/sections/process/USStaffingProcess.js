const vettingSteps = [
	{
		title: "Scope the role",
		description: "Agree on the stack, responsibilities, and what success looks like in the first 90 days.",
	},
	{
		title: "Engineer-led assessment",
		description: "A practising engineer assesses each candidate against work drawn from your role.",
	},
	{
		title: "Shortlist up to three",
		description: "Review a focused shortlist of up to three engineers, each with a technical assessment report.",
	},
	{
		title: "Support after placement",
		description: "Check in at 30, 60, and 90 days, with quarterly team reviews and a replacement guarantee.",
	},
];


const USStaffingProcess = ({
	id = "how-we-vet-process",
	dark = false,
	compact = false,
	animated = false,
	className = "",
	eyebrow = "Engineer-led selection",
	title = "From role brief to lasting fit.",
	description = "A clear process from agreeing on the role to supporting a successful start.",
}) => {
	const steps = compact ? vettingSteps.slice(0, 4) : vettingSteps;
	return (
		<section
			className={`us-staffing-process section-gap ${compact ? "us-staffing-process--compact" : ""} ${dark ? "us-staffing-process--dark" : ""} ${className}`}
			aria-labelledby={`${id}-title`}
		>
			<div className="container">
				<div className={`us-staffing-process__heading ${animated ? "vet-reveal" : ""}`}>
					<span className="us-staffing-process__eyebrow">{eyebrow}</span>
					<h2 id={`${id}-title`}>
						{title}
					</h2>
					<p>
						{description}
					</p>
				</div>

				<div className={`us-staffing-process__route ${compact ? "us-staffing-process__route--compact" : ""}`}>
					{!compact && (
						<>
						<svg className="us-staffing-process__track us-staffing-process__track--desktop" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
						<defs>
							<marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
								<path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
							</marker>
						</defs>
						<path className="us-staffing-process__loop" d="M95 78 H905 Q955 78 955 128 V312 Q955 362 905 362 H95 Q45 362 45 312 V128 Q45 78 95 78Z" />
						<path className="us-staffing-process__direction us-staffing-process__direction--top-one" d="M275 78 H355" markerEnd={`url(#${id}-arrow)`} />
						<path className="us-staffing-process__direction us-staffing-process__direction--top-two" d="M500 78 H580" markerEnd={`url(#${id}-arrow)`} />
						<path className="us-staffing-process__direction us-staffing-process__direction--top-three" d="M725 78 H805" markerEnd={`url(#${id}-arrow)`} />
						<path className="us-staffing-process__direction us-staffing-process__direction--right" d="M955 190 V250" markerEnd={`url(#${id}-arrow)`} />
						<path className="us-staffing-process__direction us-staffing-process__direction--bottom-one" d="M805 362 H725" markerEnd={`url(#${id}-arrow)`} />
						<path className="us-staffing-process__direction us-staffing-process__direction--bottom-two" d="M580 362 H500" markerEnd={`url(#${id}-arrow)`} />
						<path className="us-staffing-process__direction us-staffing-process__direction--bottom-three" d="M355 362 H275" markerEnd={`url(#${id}-arrow)`} />
						<path className="us-staffing-process__direction us-staffing-process__direction--left" d="M45 250 V190" markerEnd={`url(#${id}-arrow)`} />
					</svg>
					<svg className="us-staffing-process__track us-staffing-process__track--mobile" viewBox="0 0 400 880" preserveAspectRatio="none" aria-hidden="true">
						<defs>
							<marker id={`${id}-mobile-arrow`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
								<path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
							</marker>
						</defs>
						<path className="us-staffing-process__loop" d="M90 50 H310 Q355 50 355 95 V705 Q355 750 310 750 H90 Q45 750 45 705 V95 Q45 50 90 50Z" />
						<path className="us-staffing-process__direction" d="M90 50 H145" markerEnd={`url(#${id}-mobile-arrow)`} />
						<path className="us-staffing-process__direction" d="M355 150 V205" markerEnd={`url(#${id}-mobile-arrow)`} />
						<path className="us-staffing-process__direction" d="M355 360 V415" markerEnd={`url(#${id}-mobile-arrow)`} />
						<path className="us-staffing-process__direction" d="M355 570 V625" markerEnd={`url(#${id}-mobile-arrow)`} />
						<path className="us-staffing-process__direction" d="M145 750 H90" markerEnd={`url(#${id}-mobile-arrow)`} />
						<path className="us-staffing-process__direction" d="M45 625 V570" markerEnd={`url(#${id}-mobile-arrow)`} />
						<path className="us-staffing-process__direction" d="M45 415 V360" markerEnd={`url(#${id}-mobile-arrow)`} />
						<path className="us-staffing-process__direction" d="M45 205 V150" markerEnd={`url(#${id}-mobile-arrow)`} />
						</svg>
						</>
					)}
					<ol className={`us-staffing-process__steps ${compact ? "us-staffing-process__steps--compact" : ""}`}>
						{steps.map((step, index) => (
							<li className={`us-staffing-process__step ${animated ? "vet-reveal" : ""}`} data-vet-delay={animated ? `${0.1 + index * 0.1}s` : undefined} key={step.title}>
								<span className="us-staffing-process__number">{String(index + 1).padStart(2, "0")}</span>
								<div className="us-staffing-process__copy">
									<h3>{step.title}</h3>
									<p>{step.description}</p>
								</div>
							</li>
						))}
					</ol>
				</div>
			</div>
		</section>
	);
};

export default USStaffingProcess;
