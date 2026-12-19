"use client";
import { Fragment, memo, useEffect, useState } from "react";
import Image from "next/image";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const AUTOPLAY_INTERVAL_MS = 7000;

const HeroSlider = ({ slides = [] }) => {
	const [activeIndex, setActiveIndex] = useState(0);
	const slideCount = slides.length;

	const [paused, setPaused] = useState(true);
	useEffect(() => {
		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		const syncMotion = () => setPaused(motion.matches);
		syncMotion();
		motion.addEventListener("change", syncMotion);
		return () => motion.removeEventListener("change", syncMotion);
	}, []);

	useEffect(() => {
		if (paused || slideCount <= 1) return;
		const timer = setTimeout(() => {
			setActiveIndex((prev) => (prev + 1) % slideCount);
		}, AUTOPLAY_INTERVAL_MS);

		return () => clearTimeout(timer);
	}, [slideCount, activeIndex, paused]);

	if (!slideCount) return null;

	const currentSlide = slides[activeIndex] || slides[0];
	return (
		<section
			className="tj-slider-section hero-cinematic"
			aria-roledescription="carousel"
			aria-label="Featured capabilities"
		>
			{/* Full-bleed crossfading background layers with continuous out-to-in zoom */}
			<div className="hero-bg-layers" aria-hidden="true">
				{slides.map((slide, idx) => {
					const isActive = idx === activeIndex;
					return (
						<div
							key={slide.subtitle}
							className={`hero-bg-layer ${isActive ? "is-active" : ""}`}
						>
							<Image
								src={slide.img || "/images/hero/slider-1.jpg"}
								alt={typeof slide.title === "string" ? slide.title : slide.subtitle || ""}
								fill
								priority={idx === 0}
								sizes="100vw"
								quality={90}
								className="hero-bg-img"
							/>
						</div>
					);
				})}
				<div className="hero-scrim" />
			</div>

			{/* Editorial Content Container */}
			<div className="container hero-content-container">
				<div className="hero-content-wrap">
					<div className="hero-eyebrow">{currentSlide.subtitle}</div>
					<h1 className="hero-title" aria-live={paused ? "polite" : "off"}>
						<span key={activeIndex} className="hero-title-line">{currentSlide.title}</span>
					</h1>
					<p key={currentSlide.subtitle} className="hero-desc">{currentSlide.desc}</p>
					<div className="hero-cta-row">
						<ButtonPrimary text="Talk to a specialist" url="/contact-us" />
					</div>
				</div>
			</div>
			{slideCount > 1 && (
				<>
					<div className="hero-stepper" role="group" aria-label="Select hero slide">
						{slides.map((slide, idx) => (
							<Fragment key={slide.subtitle}>
								<button type="button" aria-pressed={idx === activeIndex}
									aria-label={`Slide ${idx + 1}: ${slide.subtitle}`}
									className={`hero-stepper-node ${idx === activeIndex ? "is-active" : ""}`}
									onClick={() => { setPaused(true); setActiveIndex(idx); }}>
									{idx + 1}
								</button>
								{idx < slideCount - 1 && (
									<span className={`hero-stepper-line ${idx <= activeIndex ? "is-active" : ""}`} />
								)}
							</Fragment>
						))}
					</div>
					<button className="hero-playback" type="button" aria-label={paused ? "Play slides" : "Pause slides"}
						onClick={() => setPaused(!paused)}>
						<i aria-hidden="true" className={paused ? "fa-solid fa-play" : "fa-solid fa-pause"} />
					</button>
				</>
			)}
		</section>
	);
};

export default memo(HeroSlider);
