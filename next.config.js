/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: false,
	images: {
		qualities: [75, 85, 90],
		remotePatterns: [
			{
				protocol: "https",
				hostname: "www.alcalix.com",
			},
			{
				protocol: "https",
				hostname: "alcalix.com",
			},
			{
				protocol: "https",
				hostname: "secure.gravatar.com",
			},
		],
	},
	async redirects() {
		return [
			{
				source: "/services/us-it-staffing",
				destination: "/services/technology-staffing",
				permanent: true,
			},
			{
				source: "/services/us-it-staffing/:slug",
				destination: "/services/technology-staffing/:slug",
				permanent: true,
			},
			{
				source: "/services/us-non-it-staffing",
				destination: "/services/non-it-staffing",
				permanent: true,
			},
			{
				source: "/services/us-non-it-staffing/:slug",
				destination: "/services/non-it-staffing/:slug",
				permanent: true,
			},
		];
	},
	compiler: {
		removeConsole:
			process.env.NODE_ENV === "production"
				? { exclude: ["error", "warn"] }
				: false,
	},
};


module.exports = nextConfig;
