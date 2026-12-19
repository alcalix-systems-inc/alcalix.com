"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const technicalSpecialties = [
	{
		id: "ai-machine-learning",
		label: "AI & ML",
		title: "AI & Machine Learning",
		image: "/images/service/advanced-analytics.jpg",
		imageAlt: "AI and machine learning engineering workspace",
		roles: "LLM engineers, agents, RAG pipelines, MLOps & applied AI specialists.",
		link: "/services/technology-staffing/data-ai-talent",
	},
	{
		id: "cloud-devops-sre",
		label: "Infrastructure",
		title: "Cloud, DevOps & SRE",
		image: "/images/us-staffing/it-staffing.jpg",
		imageAlt: "Cloud and DevOps engineering team collaborating",
		roles: "Cloud architects, Kubernetes, platform reliability, CI/CD & DevSecOps.",
		link: "/services/technology-staffing/cloud-devops-infrastructure",
	},
	{
		id: "data-ai-governance",
		label: "Data & Security",
		title: "Data & AI Governance",
		image: "/images/service/data-engineering.jpg",
		imageAlt: "Data engineering and analytics dashboards",
		roles: "Data engineers, BI platforms, cloud security & AI governance readiness.",
		link: "/services/technology-staffing/cybersecurity-it-support",
	},
	{
		id: "software-engineering",
		label: "Engineering",
		title: "Software & App Engineering",
		image: "/images/us-staffing/it-proffessional.jpg",
		imageAlt: "Software engineers reviewing application architecture",
		roles: "Full-stack, backend, API, and quality engineers built for cloud stacks.",
		link: "/services/technology-staffing/software-application-development",
	},
	{
		id: "packaged-delivery-pods",
		label: "Packaged Delivery",
		title: "Pods & Fixed-Scope Reviews",
		image: "/images/service/security-assessment.jpg",
		imageAlt: "Technical review and packaged delivery team",
		roles: "2–5 engineer pods plus AI Readiness and Cloud Cost & Reliability reviews.",
		link: "/services/packaged-services",
	},
];

const OurLegacy = () => {
	const swiperRef = useRef(null);

	return (
		<section className="alcalix-legacy-section staffing-specialties-section section-gap" aria-labelledby="staffing-specialties-title">
			<div className="container">
				<div className="staffing-specialties-heading">
					<div>
						<span className="legacy-eyebrow">Core technical specialties</span>
						<h2 id="staffing-specialties-title" className="legacy-title">Specialist Talent Across Modern Engineering.</h2>
						<p>From AI, cloud, and data platforms to full-stack software, security, and delivery pods—explore the capabilities your teams rely on.</p>
					</div>
					<div className="staffing-specialties-controls" aria-label="Technical specialties carousel controls">
						<button type="button" className="staffing-specialties-prev" onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous specialties">
							<i className="tji-arrow-left" aria-hidden="true" />
						</button>
						<button type="button" className="staffing-specialties-next" onClick={() => swiperRef.current?.slideNext()} aria-label="Next specialties">
							<i className="tji-arrow-right" aria-hidden="true" />
						</button>
					</div>
				</div>

				<Swiper
					onSwiper={(swiper) => { swiperRef.current = swiper; }}
					spaceBetween={20}
					slidesPerView={1.12}
					speed={650}
					grabCursor
					pagination={{ clickable: true, el: ".staffing-specialties-pagination" }}
					navigation={{ prevEl: ".staffing-specialties-prev", nextEl: ".staffing-specialties-next" }}
					modules={[Navigation, Pagination]}
					breakpoints={{
						576: { slidesPerView: 2, spaceBetween: 20 },
						992: { slidesPerView: 3, spaceBetween: 24 },
					}}
					className="staffing-specialties-swiper"
				>
					{technicalSpecialties.map((specialty) => (
						<SwiperSlide key={specialty.id}>
							<article className="staffing-specialty-card">
								<Link href={specialty.link} className="staffing-specialty-card__media">
									<Image src={specialty.image} alt={specialty.imageAlt} fill sizes="(max-width: 575px) 88vw, (max-width: 991px) 46vw, 31vw" quality={85} />
								</Link>
								<div className="staffing-specialty-card__content">
									<span>{specialty.label}</span>
									<h3><Link href={specialty.link}>{specialty.title}</Link></h3>
									<p>{specialty.roles}</p>
									<Link href={specialty.link} className="staffing-specialty-card__link">
										Explore capability <i className="tji-arrow-right-long" aria-hidden="true" />
									</Link>
								</div>
							</article>
						</SwiperSlide>
					))}
				</Swiper>
				<div className="staffing-specialties-pagination" aria-label="Choose a specialties slide" />
				<div className="staffing-specialties-secondary-link">
					<Link href="/services/non-it-staffing">
						Also supporting Non-IT &amp; Operations Staffing <i className="tji-arrow-right-long" aria-hidden="true" />
					</Link>
				</div>
			</div>
		</section>
	);
};

export default OurLegacy;
