<script lang="ts">
	import { works } from '$lib/data/works';
</script>

<section id="works" class="selected-works">
	<div class="works-grid">
		{#each works.slice(0, 3) as work}
			<a href="/work/{work.slug}" class="work-item">
				<div class="work-image">
					<img src={work.images[0]} alt={work.title} />
					<div class="work-overlay">
						<span class="work-name">{work.title}</span>
					</div>
				</div>
			</a>
		{/each}

		{#each works.slice(3, 6) as work}
			<a href="/work/{work.slug}" class="work-item">
				<div class="work-image">
					<img src={work.images[0]} alt={work.title} />
					<div class="work-overlay">
						<span class="work-name">{work.title}</span>
					</div>
				</div>
			</a>
		{/each}
	</div>
</section>

<style>
	.selected-works {
		padding: 1px 0;
		background: var(--color-bg-secondary);
	}

	.works-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1px;
	}

	.work-item {
		position: relative;
		overflow: hidden;
		display: block;
	}

	.work-image {
		position: relative;
		aspect-ratio: 16/9;
		overflow: hidden;
	}

	.work-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition:
			transform var(--transition-slow),
			filter var(--transition-base);
	}

	.work-item:hover .work-image img {
		transform: scale(1.05);
		filter: grayscale(100%);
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

	.work-name {
		font-family: var(--font-display);
		font-size: 3rem;
		font-weight: 500;
		color: white;
		letter-spacing: -0.02em;
	}

	.work-item:hover .work-overlay {
		opacity: 1;
	}

	@media (max-width: 768px) {
		.works-grid {
			grid-template-columns: 1fr;
			gap: 1px;
		}
	}
</style>
