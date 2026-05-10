<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Privacy Policy | Grams to Cups Converter</title>
	<meta name="description" content="Learn how the Grams to Cups Converter protects your privacy with a fully client-side, no-data-collection approach." />
	<meta property="og:title" content="Privacy Policy | Grams to Cups Converter" />
	<meta property="og:description" content="Your privacy is our priority. This tool collects absolutely no personal data." />
	<meta property="og:url" content="{base}/privacy" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Privacy Policy</p>
	</div>

	<article class="prose">
		<h1>Privacy Policy</h1>
		
		<p class="post-meta">Effective Date: May 10, 2026</p>
		
		<h2>1. Introduction</h2>
		<p>Welcome to the <strong>Grams to Cups Converter</strong>, a free, accurate, and fully client-side web utility. This Privacy Policy explains our commitment to protecting your privacy. We operate on a strict <strong>privacy-first principle</strong>.</p>
		
		<p>Because this tool runs entirely in your browser, <strong>we do not collect, store, transmit, or process any personal data or user inputs</strong>. All conversions happen locally on your device. This makes the tool one of the most privacy-friendly utilities available.</p>

		<h2>2. Information We Do Not Collect</h2>
		<p>We do not collect any of the following:</p>
		<ul>
			<li><strong>Personal Identifiable Information (PII)</strong> — names, email addresses, or any contact details.</li>
			<li><strong>Usage Analytics</strong> — IP addresses, device information, browser type, or location data.</li>
			<li><strong>Input Data</strong> — grams, cups, or selected ingredients are processed only in your browser and never sent anywhere.</li>
			<li><strong>Cookies or Tracking Technologies</strong> — we use no cookies, analytics, pixels, or tracking scripts.</li>
		</ul>
		<p>Everything remains <strong>stateless and local</strong> to your device.</p>

		<h2>3. How the Tool Works</h2>
		<p>When you use the converter:</p>
		<ul>
			<li>You select an ingredient and enter values in the input fields.</li>
			<li>Live bidirectional calculations are performed instantly using JavaScript in your browser.</li>
			<li>No data is sent to any server — not even ours.</li>
			<li>Your inputs stay visible only to you in the current browser session.</li>
		</ul>
		<p>This architecture ensures <strong>maximum privacy and security</strong>.</p>

		<h2>4. Third-Party Services</h2>
		<p>We only load Bootstrap CSS and icons from public CDNs for styling. These services do not track individual users on our site. No advertising, analytics, or third-party tracking tools are used.</p>

		<h2>5. Data Security</h2>
		<p>Since we collect no data, there is no risk of data breach from our side. We strongly recommend using an up-to-date browser for the best security and performance.</p>

		<h2>6. Children’s Privacy</h2>
		<p>This tool is intended for general cooking and baking use and is not directed at children under the age of 13. We do not knowingly process any data from children.</p>

		<h2>7. International Compliance</h2>
		<p>The Grams to Cups Converter is designed to comply with <strong>GDPR</strong>, <strong>CCPA</strong>, and other major privacy laws by default — because <strong>no personal data is collected or processed</strong>.</p>

		<h2>8. Changes to This Policy</h2>
		<p>We may update this Privacy Policy from time to time. Changes will be reflected on this page with a new effective date. Continued use of the tool after changes constitutes acceptance of the updated policy.</p>

		<h2>9. Contact Us</h2>
		<p>If you have any questions about this Privacy Policy, please reach out via the GitHub repository linked on the homepage.</p>

		<p class="italic-note">Your privacy is important to us. By using this tool, you agree to this Privacy Policy.</p>
	</article>
</div>

<style>
	.post-layout {
		max-width: 800px;
		padding-top: 2rem;
		padding-bottom: 4rem;
	}
	.breadcrumbs {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 1.5rem;
		font-size: 0.9rem;
		color: #6c757d;
	}
	.breadcrumbs a {
		color: #198754;
		text-decoration: none;
	}
	.breadcrumbs a:hover {
		text-decoration: underline;
	}
	.prose {
		line-height: 1.8;
	}
	.prose .post-meta {
		color: #6c757d;
		font-size: 0.9rem;
		margin-bottom: 2rem;
		border-bottom: 1px solid #dee2e6;
		padding-bottom: 1rem;
	}
	.prose h1, .prose h2 {
		color: #198754;
	}
	.prose h1 {
		font-size: 2.5rem;
		margin-bottom: 0.5rem;
	}
	.prose h2 {
		margin-top: 2.5rem;
		border-bottom: 1px solid #dee2e6;
		padding-bottom: 0.5rem;
	}
	.prose p {
		color: #212529;
		margin-bottom: 1.25rem;
	}
	.prose ul {
		padding-left: 1.5rem;
		margin-bottom: 1.25rem;
	}
	.prose ul li {
		margin-bottom: 0.5rem;
	}
	.prose .italic-note {
		font-style: italic;
		color: #6c757d;
		text-align: center;
		margin-top: 3rem;
		border-top: 1px solid #dee2e6;
		padding-top: 2rem;
	}
</style>