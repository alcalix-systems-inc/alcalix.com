"use client";

import { useState } from "react";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import Image from "next/image";
import Link from "next/link";
import { packagedServices, hiringModels } from "@/data/excelAt";

const options = [
	{ title: "Hire a specialist", text: "Meet engineers vetted for your stack. Hire on contract or permanently.", action: "Explore hiring", href: "/services/technology-staffing" },
	{ title: "Build a dedicated team", text: "Work with two to five engineers and a technical lead on a migration, platform or product.", action: "Explore teams", href: hiringModels.find(model => model.id === "engineering-pods").href },
	{ title: "Get managed support", text: "Keep your platform running with ongoing operations support and technical advice.", action: "Talk to a specialist", href: "/contact-us" },
];

const expertise = [
	{ title: "Cloud, DevOps & SRE", href: "/services/technology-staffing/cloud-devops-infrastructure" },
	{ title: "Data engineering & analytics", href: "/services/technology-staffing/data-ai-talent" },
	{ title: "AI & machine learning", href: "/services/technology-staffing/data-ai-talent" },
	{ title: "Software engineering", href: "/services/technology-staffing/software-application-development" },
	{ title: "Cybersecurity", href: "/services/technology-staffing/cybersecurity-it-support" },
	{ title: "AI governance", href: "/contact-us" },
];

export default function WhatWeExcelAt() {
	const [active, setActive] = useState(0);
	const project = packagedServices[active];

	function navigateProjects(event) {
		const count = packagedServices.length;
		const next = {
			ArrowRight: (active + 1) % count,
			ArrowLeft: (active + count - 1) % count,
			Home: 0,
			End: count - 1,
		}[event.key];
		if (next === undefined) return;
		event.preventDefault();
		setActive(next);
		event.currentTarget.children[next].focus();
	}

	return (
		<>
			<section className="home-services">
				<div className="container">
					<div className="home-band">
						<span className="home-label">Services</span>
						<h2>Build your engineering team</h2>
						{options.map(({ title, text, href, action }, index) => (
							<details key={title} name="services" open={index === 0}>
								<summary>{title}</summary>
								<p>{text}</p>
								<Link className="home-action" href={href}>{action} ↗</Link>
							</details>
						))}
					</div>
				</div>
				<Image src="/images/service/home-specialists.webp" width={1254} height={1254} sizes="(min-width: 992px) 50vw, 100vw" alt="" />
			</section>
			<section className="home-band home-dark">
				<div className="container">
					<span className="home-label">Fixed-scope projects</span>
					<h2>Find the right project</h2>
					<div className="home-tabs" role="tablist" aria-label="Projects" onKeyDown={navigateProjects}>
						{packagedServices.map(({ id, label }, index) => (
							<button type="button" key={id} id={id} role="tab" aria-controls="project-details"
								aria-selected={active === index} tabIndex={active === index ? 0 : -1}
								onClick={() => setActive(index)}>{label}</button>
						))}
					</div>
					<div id="project-details" role="tabpanel" aria-labelledby={project.id} className="home-split" tabIndex={0}>
						<Image src={`/images/service/${project.image}`} alt="" width={800} height={530} sizes="(min-width: 768px) 50vw, 100vw" />
						<div>
							<h3>{project.title}</h3>
							<p>{project.summary}</p>
							<ul className="list-unstyled">
								{project.deliverables.map(item => <li key={item}>{item}</li>)}
							</ul>
							<ButtonPrimary text={project.action} url={project.href} />
						</div>
					</div>
				</div>
			</section>
			<section className="home-band container">
				<span className="home-label">Specializations</span>
				<h2>Our engineering expertise</h2>
				<Image className="home-panorama" src="/images/service/home-expertise.webp" width={2172} height={724} sizes="100vw" alt="" />
				<div className="home-expertise">
					{expertise.map(({ title, href }) => (
						<Link key={title} href={href}>{title}<span aria-hidden="true">↗</span></Link>
					))}
				</div>
			</section>
		</>
	);
}
