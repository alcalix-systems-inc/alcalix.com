"use client";
import animateInvertText from "@/libs/animateInvertText";
import arrangeAnim from "@/libs/arrangeAnim";
import arrangeAnim2 from "@/libs/arrangeAnim2";
import fadeInRightOnScrollAnim from "@/libs/fadeInRightOnScrollAnim";
import { useGSAP } from "@/libs/gsap.config";
import initSmoothScroller from "@/libs/initSmoothScroller";
import onePageNavAnim from "@/libs/onePageNavAnim";
import progressBar from "@/libs/progressBar";
import sidebarSticky from "@/libs/sidebarSticky";
import smoothScrollToTop from "@/libs/smoothScrollToTop";
import textReavealAnim from "@/libs/textReavealAnim";
import titleAnim from "@/libs/titleAnim";
import titleAnim2 from "@/libs/titleAnim2";
import titleAnim3 from "@/libs/titleAnim3";
import tjImageParallex from "@/libs/tjImageParallex";
import tjLeftSwipeAnimation from "@/libs/tjLeftSwipeAnimation";
import tjMagicCursorAnimation from "@/libs/tjMagicCursorAnimation";
import tjProgressAnimation from "@/libs/tjProgressAnimation";
import tjRightSwipeAnimation from "@/libs/tjRightSwipeAnimation";
import tjScrollSlider from "@/libs/tjScrollSlider";
import tjStackAnimation from "@/libs/tjStackAnimation";
import tjStackAnimation2 from "@/libs/tjStackAnimation2";
import tjStackAnimation3 from "@/libs/tjStackAnimation3";
import tjZoomInScroll from "@/libs/tjZoomInScroll";
import { useEffect } from "react";
const ClientWrapper = () => {
	useEffect(() => {
		import("wow.js").then(({ default: WOW }) => {
			new WOW().init();
		});
		const page = document.querySelector(".how-we-vet-page");
		const revealItems = page?.querySelectorAll(".vet-reveal") ?? [];
		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let revealObserver;
		if (reduceMotion || !("IntersectionObserver" in window)) {
			revealItems.forEach(item => item.classList.add("is-visible"));
		} else {
			revealObserver = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					if (!entry.isIntersecting) return;
					const delay = entry.target.dataset.vetDelay;
					if (delay) entry.target.style.setProperty("--vet-reveal-delay", delay);
					entry.target.classList.add("is-visible");
					revealObserver.unobserve(entry.target);
				});
			}, { threshold: 0.12 });
			revealItems.forEach(item => revealObserver.observe(item));
		}
		smoothScrollToTop();
		const cleanup = tjMagicCursorAnimation();
		return () => {
			if (revealObserver) revealObserver.disconnect();
			if (cleanup) cleanup();
		};
	}, []);
	useGSAP((context, contextSafe) => {
		initSmoothScroller();
		tjRightSwipeAnimation();
		tjLeftSwipeAnimation();
		titleAnim();
		titleAnim2();
		titleAnim3();
		textReavealAnim();
		sidebarSticky();
		arrangeAnim();
		arrangeAnim2();
		animateInvertText();
		fadeInRightOnScrollAnim();
		onePageNavAnim(contextSafe);
		progressBar();
		tjStackAnimation();
		tjScrollSlider();
		tjStackAnimation2();
		tjImageParallex();
		tjProgressAnimation();
		tjZoomInScroll();
		tjStackAnimation3();
	});
	return null;
};

export default ClientWrapper;
