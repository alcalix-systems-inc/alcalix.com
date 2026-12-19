"use client";
import Link from "next/link";
import siteConfig from "@/config/siteConfig";
import { footerData } from "@/data/footerData";

const ContactMenu = ({ isContactOpen, setIsContactOpen }) => {
	const handleClick = () => {
		setIsContactOpen(false);
	};

	return (
		<>
			<div
				className={`body-overlay  ${isContactOpen ? "opened" : ""}`}
				onClick={handleClick}
			></div>
			<div
				className={`tj-offcanvas-area d-none d-lg-block  ${isContactOpen ? "opened" : ""
					}`}
			>
				<div className="hamburger_bg"></div>
				<div className="hamburger_wrapper">
					<div className="hamburger_inner">
						<div className="hamburger_top d-flex align-items-center justify-content-between">
							<div className="hamburger_logo">
								<Link href="/" className="mobile_logo">
									<img src={siteConfig.logoLight} alt="Alcalix" />
								</Link>
							</div>
							<div className="hamburger_close">
								<button className="hamburger_close_btn" onClick={handleClick}>
									<i className="fa-thin fa-times"></i>
								</button>
							</div>
						</div>
						<div className="offcanvas-text">
							<p>
								{siteConfig.company.tagline} for modern engineering teams—delivering vetted specialists in days, engineering pods, and fixed-scope outcomes.
							</p>
						</div>
						<div className="hamburger-infos">
							<h5 className="hamburger-title">Contact Info</h5>
							<div className="contact-info">
								<div className="contact-item">
									<span className="subtitle">Email</span>
									<Link className="contact-link" href={`mailto:${siteConfig.email}`}>
										{siteConfig.email}
									</Link>
								</div>
								<div className="contact-item">
									<span className="subtitle">Location</span>
									<span className="contact-link">
										{footerData.contactInfo.address}
									</span>
								</div>
							</div>
						</div>
					</div>
					<div className="hamburger-socials">
						<h5 className="hamburger-title">Follow Us</h5>
						<div className="social-links style-3">
							<ul>
								<li>
									<a href={siteConfig.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
										<i className="fa-brands fa-linkedin-in"></i>
									</a>
								</li>
								<li>
									<a href={siteConfig.socialLinks.twitter} target="_blank" rel="noreferrer" aria-label="X">
										<i className="fa-brands fa-x-twitter"></i>
									</a>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div >
		</>
	);
};

export default ContactMenu;
