<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Terms and Conditions | Grams to Cups Converter</title>
	<meta name="description" content="Terms and Conditions for using the Grams to Cups Converter web utility." />
	<meta property="og:title" content="Terms and Conditions | Grams to Cups Converter" />
	<meta property="og:description" content="Please read these Terms and Conditions carefully before using our service." />
	<meta property="og:url" content="{base}/terms" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Terms and Conditions</p>
	</div>

	<article class="prose">
		<h1>Terms and Conditions</h1>
		
		<p class="post-meta">Effective Date: May 10, 2026</p>
		
		<h2>1. Acceptance of Terms</h2>
		<p>By accessing or using the <strong>Grams to Cups Converter</strong>, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the tool.</p>

		<h2>2. Description of Service</h2>
		<p>The Grams to Cups Converter is a free, open, client-side web utility designed to provide accurate ingredient-specific conversions between grams and US cups. All calculations occur locally in your browser.</p>

		<h2>3. Accuracy Disclaimer</h2>
		<p>While we strive for high accuracy using standard culinary references, <strong>conversion values are approximations</strong> based on common ingredient densities. Results may vary slightly depending on ingredient brand, storage conditions, humidity, and measurement technique. The tool is provided <strong>as is</strong> for general cooking and baking guidance only.</p>

		<h2>4. No Professional Advice</h2>
		<p>This tool is not a substitute for professional culinary advice. Always verify critical measurements when baking for special dietary needs, commercial production, or sensitive recipes.</p>

		<h2>5. User Conduct</h2>
		<p>You agree to use the tool only for lawful purposes and in a responsible manner. You must not attempt to reverse engineer, modify, or misuse the service.</p>

		<h2>6. Intellectual Property</h2>
		<p>All content, code, and design of the Grams to Cups Converter are protected by copyright. You may not copy, redistribute, or commercially exploit the tool without prior written permission.</p>

		<h2>7. Limitation of Liability</h2>
		<p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the tool. This includes any baking failures, recipe inconsistencies, or other losses.</p>

		<h2>8. Modifications to the Service</h2>
		<p>We reserve the right to modify, update, or discontinue the tool at any time without notice. Continued use after changes constitutes acceptance of the new terms.</p>

		<h2>9. Governing Law</h2>
		<p>These Terms are governed by the laws of the jurisdiction where the user resides. Any disputes shall be resolved in the applicable courts.</p>

		<h2>10. Contact</h2>
		<p>If you have any questions about these Terms and Conditions, please contact us through the GitHub repository linked on the homepage.</p>

		<p class="italic-note">Thank you for using the Grams to Cups Converter. We hope it helps you achieve consistent and successful baking results.</p>
	</article>
</div>

<style>
	/* Same styles as Privacy Policy */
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
	.prose .italic-note {
		font-style: italic;
		color: #6c757d;
		text-align: center;
		margin-top: 3rem;
		border-top: 1px solid #dee2e6;
		padding-top: 2rem;
	}
</style>