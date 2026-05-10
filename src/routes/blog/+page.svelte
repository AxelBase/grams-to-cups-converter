<script lang="ts">
	import { base } from '$app/paths';
	import { fly, fade } from 'svelte/transition';

	const posts = [
		{
			href: '/blog/posts/post1',
			title: 'Why Ingredient-Specific Conversion Matters in Baking',
			description: 'Discover how using the wrong density factor can dramatically affect your recipes. Learn why generic conversions often lead to inconsistent results.',
			category: 'Baking'
		},
		{
			href: '/blog/posts/post2',
			title: 'Understanding Density: The Science Behind Grams to Cups',
			description: 'A clear explanation of how ingredient density affects volume-to-weight conversion and why the same cup can weigh vastly different amounts.',
			category: 'Science'
		},
		{
			href: '/blog/posts/post3',
			title: 'The Advantage of Live Bidirectional Conversion',
			description: 'Explore how real-time updates in both directions help maintain accuracy and eliminate rounding errors when switching between grams and cups.',
			category: 'Precision'
		},
		{
			href: '/blog/posts/post4',
			title: '5 Decimal Places: Why High Precision Conversion Matters',
			description: 'When small differences in measurement can impact the final outcome of your baked goods and delicate recipes.',
			category: 'Accuracy'
		},
		{
			href: '/blog/posts/post5',
			title: 'Flour Variations: Why Sifted vs Spooned Makes a Big Difference',
			description: 'A detailed look at how different handling methods of flour change its weight per cup and how to get consistent results.',
			category: 'Ingredients'
		},
		{
			href: '/blog/posts/post6',
			title: 'Common Conversion Mistakes and How to Avoid Them',
			description: 'Learn the most frequent errors cooks make with grams to cups conversion and how this tool helps prevent them.',
			category: 'Tips'
		},
		{
			href: '/blog/posts/post7',
			title: 'Best Practices for Professional and Home Bakers',
			description: 'Proven techniques for using a precise grams to cups converter to achieve consistent, professional-quality results in your kitchen.',
			category: 'Guides'
		}
	];
</script>

<svelte:head>
	<title>Blog | Grams to Cups Converter</title>
	<meta name="description" content="In-depth articles about ingredient density, precision conversion, and baking best practices." />
</svelte:head>

<div class="blog-wrapper">
	<div class="container py-5">
		<header class="blog-header text-center" in:fade={{ duration: 800 }}>
			<span class="badge-accent mb-3">Knowledge Hub</span>
			<h1 class="display-4 fw-bold mb-3" style="color: var(--brand-green)">
				Baking Insights
			</h1>
			<p class="subtitle lead text-muted mx-auto" style="max-width: 650px;">
				Technical guides and practical advice for accurate ingredient conversion
			</p>
		</header>

		<div class="posts-grid">
			{#each posts as post, i}
				<div in:fly={{ y: 20, duration: 600, delay: i * 100 }}>
					<a href="{base}{post.href}" class="card post-card h-100 text-decoration-none">
						<div class="card-body d-flex flex-column p-4">
							<div class="d-flex justify-content-between align-items-center mb-3">
								<span class="post-category">{post.category}</span>
								<span class="dot"></span>
							</div>
							<h2 class="post-title">{post.title}</h2>
							<p class="post-description flex-grow-1">{post.description}</p>
							<div class="read-more-group">
								<span class="read-more">Read Article</span>
								<span class="arrow">→</span>
							</div>
						</div>
					</a>
				</div>
			{/each}
		</div>
	</div>
</div>

<style>
	.blog-wrapper {
		background: linear-gradient(180deg, #f8f9fa 0%, #ffffff 300px);
		min-height: 100vh;
	}

	.blog-header {
		margin-bottom: 5rem;
		padding-top: 2rem;
	}

	.badge-accent {
		display: inline-block;
		background: rgba(25, 135, 84, 0.1);
		color: var(--brand-green);
		padding: 6px 16px;
		border-radius: 50px;
		font-weight: 700;
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 1px;
	}

	.posts-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
		gap: 2rem;
	}

	.post-card {
		border: 1px solid rgba(25, 135, 84, 0.08);
		border-radius: 28px;
		background: white;
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
		transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
		overflow: hidden;
	}

	.post-card:hover {
		transform: translateY(-10px);
		box-shadow: 0 20px 40px rgba(25, 135, 84, 0.12);
		border-color: rgba(25, 135, 84, 0.25);
	}

	.post-category {
		font-size: 0.7rem;
		font-weight: 800;
		color: var(--brand-green);
		text-transform: uppercase;
		letter-spacing: 0.5px;
	}

	.dot {
		height: 6px;
		width: 6px;
		background-color: var(--brand-green);
		border-radius: 50%;
		opacity: 0.4;
	}

	.post-title {
		font-size: 1.4rem;
		font-weight: 700;
		color: #1a1a1a;
		margin-bottom: 1rem;
		line-height: 1.3;
		transition: color 0.3s;
	}

	.post-card:hover .post-title {
		color: var(--brand-green);
	}

	.post-description {
		color: #555;
		font-size: 0.95rem;
		line-height: 1.6;
		margin-bottom: 1.5rem;
	}

	.read-more-group {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: auto;
	}

	.read-more {
		font-weight: 700;
		color: var(--brand-green);
		font-size: 0.9rem;
	}

	.arrow {
		color: var(--brand-green);
		transition: transform 0.3s ease;
	}

	.post-card:hover .arrow {
		transform: translateX(5px);
	}

	@media (max-width: 768px) {
		.posts-grid {
			grid-template-columns: 1fr;
		}
	}
</style>