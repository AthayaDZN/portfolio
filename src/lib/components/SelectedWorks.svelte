<script lang="ts">
	import { works } from '$lib/data/works';
</script>

<section id="works" class="selected-works">
	<div class="container">
		<div class="section-header">
			<span class="section-label">Portfolio</span>
			<h2 class="section-title">Selected Works</h2>
		</div>

		<div class="works-grid">
			<div class="works-column left">
				{#each works.slice(0, 3) as work}
					<a href="/work/{work.slug}" class="work-item">
						<div class="work-image">
							<img src={work.images[0]} alt={work.title} />
							<div class="work-overlay">
								<span class="view-project">View Project</span>
							</div>
						</div>
						<div class="work-info">
							<span class="work-category">{work.category}</span>
							<h3 class="work-title">{work.title}</h3>
						</div>
					</a>
				{/each}
			</div>

			<div class="works-column right">
				{#each works.slice(3, 6) as work}
					<a href="/work/{work.slug}" class="work-item">
						<div class="work-image">
							<img src={work.images[0]} alt={work.title} />
							<div class="work-overlay">
								<span class="view-project">View Project</span>
							</div>
						</div>
						<div class="work-info">
							<span class="work-category">{work.category}</span>
							<h3 class="work-title">{work.title}</h3>
						</div>
					</a>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.selected-works {
		padding: 120px 0;
		background: var(--color-bg-secondary);
	}

	.section-header {
		text-align: center;
		margin-bottom: 80px;
	}

	.section-label {
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.2em;
		display: block;
		margin-bottom: 16px;
	}

	.section-title {
		font-family: var(--font-display);
		font-size: clamp(2rem, 5vw, 3rem);
		font-weight: 600;
		color: var(--color-text);
		letter-spacing: -0.02em;
	}

	.works-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4px;
		max-width: 1600px;
		margin: 0 auto;
	}

	.works-column {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.works-column.left {
		margin-top: 60px;
	}

	.works-column.right {
		margin-top: 0;
	}

	.work-item {
		position: relative;
		overflow: hidden;
		display: block;
	}

	.work-image {
		position: relative;
		aspect-ratio: 4/3;
		overflow: hidden;
	}

	.work-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform var(--transition-slow);
	}

	.work-overlay {
		position: absolute;
		inset: 0;
		background: rgba(0, 0, 0, 0.6);
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0;
		transition: opacity var(--transition-base);
	}

	.view-project {
		font-family: var(--font-display);
		font-size: 0.875rem;
		font-weight: 600;
		color: white;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		padding: 12px 24px;
		border: 2px solid white;
		transition:
			background var(--transition-fast),
			color var(--transition-fast);
	}

	.view-project:hover {
		background: white;
		color: var(--color-text);
	}

	.work-item:hover .work-image img {
		transform: scale(1.05);
	}

	.work-item:hover .work-overlay {
		opacity: 1;
	}

	.work-info {
		padding: 20px;
		background: var(--color-bg);
	}

	.work-category {
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}

	.work-title {
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 600;
		color: var(--color-text);
		margin-top: 8px;
	}

	@media (max-width: 1024px) {
		.works-grid {
			gap: 2px;
		}

		.works-column.left {
			margin-top: 40px;
		}
	}

	@media (max-width: 768px) {
		.selected-works {
			padding: 80px 0;
		}

		.works-grid {
			grid-template-columns: 1fr;
			gap: 4px;
		}

		.works-column.left {
			margin-top: 0;
		}

		.section-header {
			margin-bottom: 60px;
		}
	}
</style>
