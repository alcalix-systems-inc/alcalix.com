import siteConfig from "@/config/siteConfig";

export const footerData = {
    socialLinks: [
        { icon: "fa-brands fa-linkedin-in", link: siteConfig.socialLinks.linkedin, label: "LinkedIn" },
        { icon: "fa-brands fa-x-twitter", link: siteConfig.socialLinks.twitter, label: "X (Twitter)" },
    ],
    services: [
        { label: "Technology Staffing", link: "/services/technology-staffing" },
        { label: "Packaged Services & Pods", link: "/services/packaged-services" },
        { label: "Contract & Temporary Staffing", link: "/services/contract-temporary-staffing" },
        { label: "Direct Hire & Permanent Placement", link: "/services/direct-hire-permanent-placement" },
        { label: "Non-IT Staffing", link: "/services/non-it-staffing" },
    ],
    company: [
        { label: "About Us", link: "/about" },
        { label: "How We Vet", link: "/how-we-vet" },
        { label: "Contact Us", link: "/contact-us" },
    ],
  
    otherLinks: [
        { label: "Contact Us", link: "/contact-us" },
        { label: "Feedback", link: "#" },
        { label: "Career", link: "/careers" },
        // { label: "Recruitment Fraud Alert", link: "#" },
        { label: "Privacy Policy", link: "/privacy-policy" },
        // { label: "Cookie Policy", link: "/terms-and-conditions" },
        { label: "Terms of use", link: "/terms-and-conditions" },
        // { label: "Disclaimer", link: "#" },
        // { label: "Brand Name Disclaimer", link: "#" },
        // { label: "Media Kit", link: "#" },
    ],
    contactInfo: {
        description: "Your niche hiring partner for modern engineering teams — vetted specialists, delivery pods, and fixed-scope outcomes.",
        address: siteConfig.address.full,
        phone: siteConfig.phone.display,
        email: siteConfig.email,
    }
};
