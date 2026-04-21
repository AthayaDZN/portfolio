<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.work.title} | AthayaDesigned</title>
</svelte:head>

<article class="case-study">
	<header class="hero">
		<img src={data.work.images[0]} alt={data.work.title} class="hero-image" />
		<div class="hero-overlay"></div>
		<div class="hero-content">
			<a href="/" class="back-link">
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M19 12H5M12 19l-7-7 7-7" />
				</svg>
				Back to Portfolio
			</a>
			<span class="category">{data.work.category}</span>
			<h1 class="title">{data.work.title}</h1>
		</div>
	</header>

	<div class="container">
		<section class="project-info">
			<div class="info-grid">
				<div class="info-item">
					<span class="info-label">Client</span>
					<span class="info-value">{data.work.client}</span>
				</div>
				<div class="info-item">
					<span class="info-label">Year</span>
					<span class="info-value">{data.work.year}</span>
				</div>
				<div class="info-item">
					<span class="info-label">Services</span>
					<span class="info-value">{data.work.services.join(', ')}</span>
				</div>
			</div>
		</section>

		<section class="description">
			<p>{data.work.description}</p>
		</section>

		<section class="gallery">
			{#each data.work.images as image, index}
				<div class="gallery-item">
					<img src={image} alt="{data.work.title} - Image {index + 1}" />
				</div>
			{/each}
		</section>

		<section class="content-section">
			<p>{data.work.content}</p>
		</section>

		<section class="navigation">
			<a href="/" class="cta-button">
				<svg
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
					<path d="M9 22V12h6v10" />
				</svg>
				View All Projects
			</a>
		</section>
	</div>
</article>

<style>
	.case-study {
		min-height: 100vh;
		background: var(--color-bg);
	}

	.hero {
		position: relative;
		height: 70vh;
		min-height: 500px;
		display: flex;
		align-items: flex-end;
	}

	.hero-image {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.hero-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.2) 100%);
	}

	.hero-content {
		position: relative;
		z-index: 1;
		padding: 60px;
		width: 100%;
		max-width: 1400px;
		margin: 0 auto;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-family: var(--font-body);
		font-size: 0.875rem;
		font-weight: 500;
		color: rgba(255, 255, 255, 0.8);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		margin-bottom: 24px;
		transition: color var(--transition-fast);
	}

	.back-link:hover {
		color: white;
	}

	.category {
		font-family: var(--font-body);
		font-size: 0.875rem;
		font-weight: 500;
		color: rgba(255, 255, 255, 0.7);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		display: block;
		margin-bottom: 16px;
	}

	.title {
		font-family: var(--font-display);
		font-size: clamp(2.5rem, 6vw, 4rem);
		font-weight: 700;
		color: white;
		letter-spacing: -0.02em;
	}

	.container {
		max-width: 1000px;
		margin: 0 auto;
		padding: 80px 24px;
	}

	.project-info {
		margin-bottom: 60px;
		padding-bottom: 40px;
		border-bottom: 1px solid var(--color-border);
	}

	.info-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px;
	}

	.info-item {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.info-label {
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}

	.info-value {
		font-family: var(--font-display);
		font-size: 1rem;
		font-weight: 500;
		color: var(--color-text);
	}

	.description {
		margin-bottom: 60px;
	}

	.description p {
		font-family: var(--font-body);
		font-size: 1.25rem;
		line-height: 1.8;
		color: var(--color-text);
	}

	.gallery {
		display: flex;
		flex-direction: column;
		gap: 24px;
		margin-bottom: 60px;
	}

	.gallery-item {
		border-radius: 16px;
		overflow: hidden;
	}

	.gallery-item img {
		width: 100%;
		height: auto;
		display: block;
	}

	.content-section {
		margin-bottom: 80px;
	}

	.content-section p {
		font-family: var(--font-body);
		font-size: 1rem;
		line-height: 1.8;
		color: var(--color-text-secondary);
	}

	.navigation {
		display: flex;
		justify-content: center;
		padding-top: 40px;
		border-top: 1px solid var(--color-border);
	}

	.cta-button {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		font-family: var(--font-display);
		font-size: 1rem;
		font-weight: 600;
		color: var(--color-text);
		padding: 16px 32px;
		border: 2px solid var(--color-text);
		border-radius: 8px;
		transition:
			background var(--transition-fast),
			color var(--transition-fast);
	}

	.cta-button:hover {
		background: var(--color-text);
		color: var(--color-bg);
	}

	@media (max-width: 768px) {
		.hero-content {
			padding: 40px 24px;
		}

		.info-grid {
			grid-template-columns: 1fr;
			gap: 24px;
		}

		.container {
			padding: 60px 24px;
		}

		.description p {
			font-size: 1.125rem;
		}
	}
</style>
