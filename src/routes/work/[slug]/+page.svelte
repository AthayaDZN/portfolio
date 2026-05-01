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
			Back to Portfolio
			<svg
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
			>
				<path d="M5 12h14M12 5l7 7-7 7" />
			</svg>
		</a>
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

		<section class="project-details-text">
			{#if data.work.heroTitle}
				<h2 class="project-title-large">
					{data.work.heroTitle}
					{#if data.work.heroTitleLight}
						<span class="title-light">{data.work.heroTitleLight}</span>
					{/if}
				</h2>
			{/if}
			{#if data.work.heroSubtitle}
				<h3 class="project-subtitle">{data.work.heroSubtitle}</h3>
			{/if}
			{#if data.work.storyTextArray}
				{#each data.work.storyTextArray as paragraph}
					<p>{paragraph}</p>
				{/each}
			{/if}
			{#if data.work.projectIncludesArray}
				<h4>This project includes :</h4>
				<ul>
					{#each data.work.projectIncludesArray as item}
						<li>{item}</li>
					{/each}
				</ul>
			{/if}
		</section>
	</div>

	<section class="gallery">
		{#if data.work.images.length > 1}
			<div class="gallery-item">
				<img src={data.work.images[1]} alt="{data.work.title} - Image 2" />
			</div>
		{/if}

		{#if data.work.goalTitle}
			<div class="container goal-section">
				<h3 class="goal-title">{data.work.goalTitle}</h3>
				<p>{data.work.goalText}</p>
			</div>
		{/if}

		{#each data.work.images.slice(2) as image, index}
			<div class="gallery-item">
				<img src={image} alt="{data.work.title} - Image {index + 3}" />
			</div>
		{/each}

		{#if data.work.subProjects}
			<section class="sub-projects-section">
				<div class="showcase-header">
					<h2>Quick Showcase</h2>
					<p>A compilation of past designing various industries of Branding and Mascot logos that I have Showcased to my online portfolios during the year of 2022 to 2026.</p>
					<hr class="divider" />
				</div>
				{#each data.work.subProjects as sub}
					<div class="sub-project">
						<h3 class="sub-title">{sub.title}</h3>
						<p class="sub-subtitle">{sub.subtitle}</p>
						<div class="sub-images-grid">
							{#each sub.images as image}
								<img src={image} alt={sub.title} />
							{/each}
						</div>
						<hr class="divider" />
					</div>
				{/each}
			</section>
		{/if}
	</section>

	<div class="container">
		<section class="navigation">
			<a href="/" class="cta-button">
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
		position: absolute;
		top: 60px;
		left: 60px;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-family: var(--font-body);
		font-size: 0.875rem;
		font-weight: 500;
		color: rgba(255, 255, 255, 0.8);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		transition: color var(--transition-fast);
	}

	.back-link:hover {
		color: white;
	}

	.info-label {
		font-family: var(--font-display);
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.info-value {
		font-family: var(--font-body);
		font-size: 1rem;
		font-weight: 500;
		color: var(--color-text);
	}

	.project-details-text {
		max-width: 800px;
		margin: 0 auto 60px;
		text-align: left;
		font-family: var(--font-display);
	}

	.project-details-text p {
		margin-bottom: 20px;
		line-height: 1.6;
		font-size: 1.125rem;
		font-family: var(--font-display);
	}

	.goal-title {
		font-family: var(--font-display);
		font-size: 2.5rem;
		color: #7c3aed; /* Purple */
		margin-bottom: 20px;
		text-transform: uppercase;
	}

	.project-title-large {
		font-family: var(--font-display);
		font-size: clamp(3rem, 6vw, 4.5rem);
		font-weight: 600;
		color: var(--color-text);
		margin-bottom: 8px;
	}

	.title-light {
		font-weight: 300;
	}

	.cta-button {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		font-family: var(--font-body);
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

	.goal-section {
		padding: 80px 24px;
		max-width: 800px;
		margin: 0 auto;
		text-align: left;
	}

	.goal-title {
		font-family: var(--font-display);
		font-size: 2.5rem;
		color: var(--color-text);
		font-weight: 500;
		margin-bottom: 20px;
		text-transform: uppercase;
	}

	.goal-section p {
		font-family: var(--font-body);
		font-size: 1.125rem;
		line-height: 1.6;
		color: var(--color-text-secondary);
	}

	.project-subtitle {
		font-family: var(--font-display);
		font-size: 1.5rem;
		color: var(--color-text-secondary);
		margin-bottom: 40px;
	}

	.project-details-text p {
		margin-bottom: 20px;
		line-height: 1.6;
		font-size: 1.125rem;
		font-family: var(--font-display);
	}

	.project-details-text h4 {
		margin-top: 30px;
		margin-bottom: 10px;
	}

	.project-details-text ul {
		text-align: left;
		display: inline-block;
	}

	.cta-button {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		font-family: var(--font-body);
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

	.back-link:hover {
		color: white;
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
		width: 100%;
	}

	.gallery-item {
		width: 100%;
	}

	.gallery-item img {
		width: 100%;
		height: auto;
		display: block;
	}

	.content-section {
		margin-top: 80px;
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
	.sub-projects-section {
		padding: 20px 24px 60px 24px;
		margin: -120px auto 0;
		max-width: none;
	}

	.sub-project {
		margin-bottom: 60px;
		text-align: center;
	}

	.showcase-header {
		text-align: center;
		margin-bottom: 60px;
	}

	.showcase-header h2 {
		font-family: var(--font-display);
		font-size: 3rem;
		font-weight: 600;
		margin-bottom: 8px;
		color: var(--color-text);
	}

	.showcase-header p {
		font-family: var(--font-display);
		font-size: 20px;
		color: var(--color-text-secondary);
		max-width: 600px;
		margin: 0 auto 40px;
	}

	.showcase-header .divider {
		margin-top: 40px;
		border: 0;
		border-top: 1px solid var(--color-border);
	}

	.sub-title {
		font-family: var(--font-display);
		font-size: 2rem;
		margin-bottom: 8px;
		color: var(--color-text);
		text-align: center;
	}

	.sub-subtitle {
		font-family: var(--font-body);
		font-size: 1rem;
		margin-bottom: 20px;
		color: var(--color-text-secondary);
		text-align: center;
	}

	.sub-images-grid {
		display: flex;
		flex-direction: column;
		overflow-y: auto;
		gap: 20px;
		padding: 20px 0;
		align-items: center;
	}

	.sub-images-grid img {
		width: auto;
		max-width: 90vw;
		height: auto;
		display: block;
		border-radius: 8px;
		flex-shrink: 0;
	}

	.sub-project:nth-last-child(-n+3) .sub-images-grid img {
		max-width: 50vw;
	}

	.sub-title {
		font-family: var(--font-display);
		font-size: 2rem;
		margin-bottom: 8px;
		color: var(--color-text);
	}

	.sub-subtitle {
		font-family: var(--font-body);
		font-size: 1rem;
		margin-bottom: 20px;
		color: var(--color-text-secondary);
	}

	.divider {
		margin-top: 40px;
		border: 0;
		border-top: 1px solid var(--color-border);
	}

	
</style>
