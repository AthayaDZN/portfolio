<script lang="ts">
	import { testimonials } from '$lib/data/works';

	let currentIndex = $state(0);

	function next() {
		currentIndex = (currentIndex + 1) % testimonials.length;
	}

	function prev() {
		currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
	}

	function goTo(index: number) {
		currentIndex = index;
	}
</script>

<section class="testimonials">
	<div class="container">
		<div class="section-header">
			<span class="section-label">Testimonials</span>
			<h2 class="section-title">What Clients Say</h2>
		</div>

		<div class="testimonial-carousel">
			<button class="nav-arrow prev" onclick={prev} aria-label="Previous testimonial">
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M15 18l-6-6 6-6" />
				</svg>
			</button>

			<div class="testimonial-track">
				{#each testimonials as testimonial, index}
					<div class="testimonial-card" class:active={index === currentIndex}>
						<div class="testimonial-content">
							<p class="quote">"{testimonial.quote}"</p>
							<div class="testimonial-author">
								<img src={testimonial.avatar} alt={testimonial.name} class="author-avatar" />
								<div class="author-info">
									<span class="author-name">{testimonial.name}</span>
									<span class="author-role">{testimonial.role}, {testimonial.company}</span>
								</div>
							</div>
						</div>
					</div>
				{/each}
			</div>

			<button class="nav-arrow next" onclick={next} aria-label="Next testimonial">
				<svg
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M9 18l6-6-6-6" />
				</svg>
			</button>
		</div>

		<div class="nav-dots">
			{#each testimonials as _, index}
				<button
					class="dot"
					class:active={index === currentIndex}
					onclick={() => goTo(index)}
					aria-label="Go to testimonial {index + 1}"
				></button>
			{/each}
		</div>
	</div>
</section>

<style>
	.testimonials {
		padding: 120px 0;
		background: var(--color-bg);
	}

	.section-header {
		text-align: center;
		margin-bottom: 60px;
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

	.testimonial-carousel {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 40px;
		max-width: 900px;
		margin: 0 auto;
	}

	.nav-arrow {
		width: 48px;
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--color-text);
		background: var(--color-bg-secondary);
		border-radius: 8px;
		transition:
			background var(--transition-fast),
			color var(--transition-fast);
		flex-shrink: 0;
	}

	.nav-arrow:hover {
		background: var(--color-text);
		color: var(--color-bg);
	}

	.testimonial-track {
		flex: 1;
		position: relative;
		min-height: 300px;
	}

	.testimonial-card {
		position: absolute;
		inset: 0;
		opacity: 0;
		transform: translateX(20px);
		transition:
			opacity var(--transition-base),
			transform var(--transition-base);
		pointer-events: none;
	}

	.testimonial-card.active {
		opacity: 1;
		transform: translateX(0);
		pointer-events: auto;
	}

	.testimonial-content {
		padding: 48px;
		background: var(--color-bg-secondary);
		border-radius: 16px;
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.quote {
		font-family: var(--font-body);
		font-size: clamp(1rem, 2vw, 1.25rem);
		line-height: 1.8;
		color: var(--color-text);
		margin-bottom: 32px;
	}

	.testimonial-author {
		display: flex;
		align-items: center;
		gap: 16px;
	}

	.author-avatar {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		object-fit: cover;
	}

	.author-info {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.author-name {
		font-family: var(--font-display);
		font-size: 1rem;
		font-weight: 600;
		color: var(--color-text);
	}

	.author-role {
		font-family: var(--font-body);
		font-size: 0.875rem;
		color: var(--color-text-secondary);
	}

	.nav-dots {
		display: flex;
		justify-content: center;
		gap: 12px;
		margin-top: 40px;
	}

	.dot {
		width: 12px;
		height: 12px;
		background: var(--color-border);
		border-radius: 3px;
		cursor: pointer;
		transition: all var(--transition-fast);
	}

	.dot.active {
		background: var(--color-text);
		width: 32px;
	}

	.dot:hover:not(.active) {
		background: var(--color-text-secondary);
	}

	@media (max-width: 768px) {
		.testimonials {
			padding: 80px 0;
		}

		.testimonial-carousel {
			flex-direction: column;
			gap: 24px;
		}

		.nav-arrow {
			display: none;
		}

		.testimonial-content {
			padding: 32px 24px;
		}

		.testimonial-track {
			min-height: auto;
		}
	}
</style>
