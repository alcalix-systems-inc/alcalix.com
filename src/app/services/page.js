import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import Contact2 from "@/components/sections/contacts/Contact2";
import USStaffingServicesOverview from "@/components/sections/services/USStaffingServicesOverview";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
	title: "Technology Staffing, Packaged Services & Pods | Alcalix Systems Inc.",
	description: "Explore engineer-vetted technology staffing, 2–4 week AI Readiness and Cloud Cost & Reliability reviews, engineering pods, and Non-IT staffing from Alcalix.",
	image: "/images/bg/service-banner.jpg",
	canonicalUrl: "/services",
});

export default function Services() {
	return (
		<div>
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<USStaffingServicesOverview />
						<Contact2 />


					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
