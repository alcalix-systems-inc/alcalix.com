import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import Hero2 from "@/components/sections/hero/Hero2";
import WhatWeExcelAt from "@/components/sections/services/WhatWeExcelAt";
import AlcalixDifference from "@/components/sections/process/AlcalixDifference";

import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

import siteConfig from "@/config/siteConfig";
import { constructMetadata } from "@/libs/seo";

import BootstrapWrapper from "@/components/shared/wrappers/BootstrapWrapper";
import FaqItem from "@/components/shared/faq/FaqItem";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const positioningFaqs = [
	{
		initActive: true,
		title: "How quickly can we meet candidates?",
		desc: "We aim to send up to three screened profiles per role within 72 hours of agreeing on the role. Each profile includes a technical scorecard.",
	},
	{
		title: "Can we hire on contract or permanently?",
		desc: "Yes. Choose a contract for a defined period, contract-to-hire if you want to work together first, or direct hire for a permanent role.",
	},
	{
		title: "What does a fixed-scope project include?",
		desc: "We agree on deliverables and timing before work begins. An AI readiness assessment identifies feasible use cases, while a cloud review prioritizes cost and reliability improvements. Data & BI Quick-Start builds your first dashboard. AI Governance Starter maps your models, risks and policy gaps.",
	},
	{
		title: "Can you support us after launch?",
		desc: "Our managed teams run cloud platforms and monitor reliability. You can also work with a part-time AI or data lead for ongoing technical guidance.",
	},
];

export const metadata = constructMetadata({
	title: `${siteConfig.company.name} | Your Niche Hiring Partner`,
	description: `Your niche hiring partner for modern engineering teams. Hire specialist engineers vetted by practitioners, build a dedicated team, or deliver fixed-scope projects.`,
	canonicalUrl: "/",
});

export default function Home() {
	return (
		<div>
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main className="alcalix-home">
						<Hero2 />
						<WhatWeExcelAt />
						<AlcalixDifference />
						<section className="home-band container home-faq">
							<div><span className="home-label">FAQ</span><h2>Common questions</h2></div>
							<BootstrapWrapper>
								<div id="faqOne" className="accordion tj-faq">
									{positioningFaqs.map((item, idx) => (
										<FaqItem key={item.title} item={item} idx={idx} />
									))}
								</div>
							</BootstrapWrapper>
						</section>
						<section className="home-band home-dark home-contact">
							<div className="container">
								<h2>What are you building?</h2>
								<ButtonPrimary text="Talk to a specialist" url="/contact-us" />
							</div>
						</section>
					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
