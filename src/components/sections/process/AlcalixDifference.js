"use client";

import { useState } from "react";
import Image from "next/image";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import { comparisonTopics } from "@/data/agencyComparison";

function Comparison({ topic }) {
	return (
		<div className="difference-columns">
			<div className="difference-column">
				<h4>High-volume agencies</h4>
				<ul>
					{topic.typical.map((point) => <li key={point}>{point}</li>)}
				</ul>
			</div>
			<div className="difference-column difference-column-alcalix">
				<h4>Alcalix</h4>
				<ul>
					{topic.alcalix.map((point) => <li key={point}>{point}</li>)}
				</ul>
			</div>
		</div>
	);
}

export default function AlcalixDifference() {
	const [active, setActive] = useState(0);

	function navigate(event) {
		const count = comparisonTopics.length;
		const next = {
			ArrowUp: (active + count - 1) % count,
			ArrowDown: (active + 1) % count,
			Home: 0,
			End: count - 1,
		}[event.key];
		if (next === undefined) return;
		event.preventDefault();
		setActive(next);
		event.currentTarget.children[next].focus();
	}

	return (
		<section id="home-how-we-vet" className="home-band home-difference" aria-labelledby="difference-title">
			<div className="container">
				<div className="difference-intro">
					<div>
						<span className="home-label">The Alcalix difference</span>
						<h2 id="difference-title">What sets Alcalix apart?</h2>
						<p>We shortlist <strong>up to three</strong> engineers per role. Each comes with a technical assessment from a practicing engineer.</p>
						<ButtonPrimary text="See how we vet engineers" url="/how-we-vet" />
					</div>
					<Image src="/images/service/home-shortlist.webp" width={1536} height={1024}
						sizes="(min-width: 992px) 50vw, 100vw" alt="" />
				</div>
				<div className="difference-topics">
					<div>
						<h3 id="compare-title">Compare approaches</h3>
						<div className="d-none d-lg-block" role="tablist" aria-labelledby="compare-title"
							aria-orientation="vertical" onKeyDown={navigate}>
							{comparisonTopics.map(({ label }, index) => (
								<button key={label} type="button" role="tab" id={`compare-${index}`}
									aria-selected={index === active} tabIndex={index === active ? 0 : -1}
									aria-controls="comparison-panel" onClick={() => setActive(index)}>
									{label}
								</button>
							))}
						</div>
					</div>
					<div className="d-none d-lg-block" id="comparison-panel" role="tabpanel"
						aria-labelledby={`compare-${active}`} tabIndex={0}>
						<Comparison topic={comparisonTopics[active]} />
					</div>
					<div className="d-lg-none">
						{comparisonTopics.map((topic, index) => (
							<details key={topic.label} name="comparison" open={index === 0}>
								<summary>{topic.label}</summary>
								<Comparison topic={topic} />
							</details>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
