<script lang="ts">
	import { resources } from '$lib/data/works';
</script>

<section id="resources" class="resources">
	<div class="container">
		<div class="section-header">
			<span class="section-label">Resources</span>
			<h2 class="section-title">Design Resources</h2>
			<p class="section-description">
				Free fonts, assets, and tools to help elevate your design projects.
			</p>
		</div>

		<div class="resources-grid">
			<div class="resource-category">
				<div class="category-header">
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M4 7V4h16v3M9 20h6M12 4v16" />
					</svg>
					<h3>Fonts & Type</h3>
				</div>
				<div class="resource-list">
					{#each resources.fonts as font}
						<a href={font.url} class="resource-item">
							<span class="resource-name">{font.name}</span>
							<span class="resource-description">{font.description}</span>
							<svg
								class="arrow"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path d="M5 12h14M12 5l7 7-7 7" />
							</svg>
						</a>
					{/each}
				</div>
			</div>

			<div class="resource-category">
				<div class="category-header">
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<rect x="3" y="3" width="18" height="18" rx="2" />
						<circle cx="8.5" cy="8.5" r="1.5" />
						<path d="M21 15l-5-5L5 21" />
					</svg>
					<h3>Design Assets</h3>
				</div>
				<div class="resource-list">
					{#each resources.assets as asset}
						<a href={asset.url} class="resource-item">
							<span class="resource-name">{asset.name}</span>
							<span class="resource-description">{asset.description}</span>
							<svg
								class="arrow"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path d="M5 12h14M12 5l7 7-7 7" />
							</svg>
						</a>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.resources {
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
		margin-bottom: 16px;
	}

	.section-description {
		font-family: var(--font-body);
		font-size: 1rem;
		color: var(--color-text-secondary);
		max-width: 500px;
		margin: 0 auto;
	}

	.resources-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 60px;
		max-width: 1200px;
		margin: 0 auto;
	}

	.resource-category {
		background: var(--color-bg);
		border-radius: 16px;
		padding: 40px;
	}

	.category-header {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 32px;
		padding-bottom: 20px;
		border-bottom: 1px solid var(--color-border);
	}

	.category-header svg {
		color: var(--color-text-secondary);
	}

	.category-header h3 {
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 600;
		color: var(--color-text);
	}

	.resource-list {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.resource-item {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 16px;
		border-radius: 8px;
		transition: background var(--transition-fast);
	}

	.resource-item:hover {
		background: var(--color-bg-secondary);
	}

	.resource-name {
		font-family: var(--font-display);
		font-size: 1rem;
		font-weight: 600;
		color: var(--color-text);
		min-width: 160px;
	}

	.resource-description {
		font-family: var(--font-body);
		font-size: 0.875rem;
		color: var(--color-text-secondary);
		flex: 1;
	}

	.arrow {
		color: var(--color-text-secondary);
		opacity: 0;
		transform: translateX(-8px);
		transition:
			opacity var(--transition-fast),
			transform var(--transition-fast);
	}

	.resource-item:hover .arrow {
		opacity: 1;
		transform: translateX(0);
	}

	@media (max-width: 1024px) {
		.resources-grid {
			gap: 40px;
		}
	}

	@media (max-width: 768px) {
		.resources {
			padding: 80px 0;
		}

		.resources-grid {
			grid-template-columns: 1fr;
			gap: 24px;
		}

		.resource-category {
			padding: 24px;
		}

		.resource-item {
			flex-direction: column;
			align-items: flex-start;
			gap: 8px;
		}

		.resource-name {
			min-width: auto;
		}

		.arrow {
			display: none;
		}
	}
</style>
