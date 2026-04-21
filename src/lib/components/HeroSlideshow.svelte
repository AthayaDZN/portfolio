<script lang="ts">
	import { onMount } from 'svelte';

	const slides = [
		{ image: 'https://picsum.photos/seed/hero1/1920/1080', alt: 'Sports Logo Design' },
		{ image: 'https://picsum.photos/seed/hero2/1920/1080', alt: 'Mascot Logo' },
		{ image: 'https://picsum.photos/seed/hero3/1920/1080', alt: 'Brand Identity' },
		{ image: 'https://picsum.photos/seed/hero4/1920/1080', alt: 'Typography Design' },
		{ image: 'https://picsum.photos/seed/hero5/1920/1080', alt: 'Illustration Work' }
	];

	let currentSlide = $state(0);
	let isTransitioning = $state(false);

	onMount(() => {
		const interval = setInterval(() => {
			goToNext();
		}, 5000);

		return () => clearInterval(interval);
	});

	function goToNext() {
		if (isTransitioning) return;
		isTransitioning = true;
		currentSlide = (currentSlide + 1) % slides.length;
		setTimeout(() => {
			isTransitioning = false;
		}, 800);
	}

	function goToSlide(index: number) {
		if (isTransitioning || index === currentSlide) return;
		isTransitioning = true;
		currentSlide = index;
		setTimeout(() => {
			isTransitioning = false;
		}, 800);
	}
</script>

<section id="home" class="hero">
	<div class="slideshow">
		{#each slides as slide, index}
			<div class="slide" class:active={index === currentSlide}>
				<img src={slide.image} alt={slide.alt} />
			</div>
		{/each}
		<div class="overlay"></div>
	</div>

	<div class="hero-content">
		<h1 class="hero-title">AthayaDesigned</h1>
		<p class="hero-subtitle">Sports Logo Design • Typography • Mascot Logos</p>
	</div>

	<div class="slide-indicators">
		{#each slides as _, index}
			<button
				class="indicator"
				class:active={index === currentSlide}
				onclick={() => goToSlide(index)}
				aria-label="Go to slide {index + 1}"
			></button>
		{/each}
	</div>

	<div class="scroll-indicator">
		<span>Scroll</span>
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
		>
			<path d="M12 5v14M19 12l-7 7-7-7" />
		</svg>
	</div>
</section>

<style>
	.hero {
		position: relative;
		width: 100%;
		height: 100vh;
		min-height: 600px;
		overflow: hidden;
	}

	.slideshow {
		position: absolute;
		inset: 0;
	}

	.slide {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity 0.8s ease-in-out;
	}

	.slide.active {
		opacity: 1;
	}

	.slide img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			to bottom,
			rgba(0, 0, 0, 0.3) 0%,
			rgba(0, 0, 0, 0.1) 50%,
			rgba(0, 0, 0, 0.4) 100%
		);
	}

	.hero-content {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		text-align: center;
		z-index: 10;
	}

	.hero-title {
		font-family: var(--font-display);
		font-size: clamp(3rem, 10vw, 6rem);
		font-weight: 700;
		color: white;
		letter-spacing: -0.02em;
		margin-bottom: 16px;
		text-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
	}

	.hero-subtitle {
		font-family: var(--font-body);
		font-size: clamp(1rem, 2vw, 1.25rem);
		color: rgba(255, 255, 255, 0.9);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		font-weight: 400;
	}

	.slide-indicators {
		position: absolute;
		bottom: 100px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		gap: 12px;
		z-index: 10;
	}

	.indicator {
		width: 40px;
		height: 4px;
		background: rgba(255, 255, 255, 0.4);
		border-radius: 2px;
		cursor: pointer;
		transition: all var(--transition-fast);
	}

	.indicator.active {
		background: white;
		width: 60px;
	}

	.indicator:hover {
		background: rgba(255, 255, 255, 0.7);
	}

	.scroll-indicator {
		position: absolute;
		bottom: 40px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		color: white;
		z-index: 10;
		animation: bounce 2s infinite;
	}

	.scroll-indicator span {
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.2em;
		opacity: 0.8;
	}

	@keyframes bounce {
		0%,
		20%,
		50%,
		80%,
		100% {
			transform: translateX(-50%) translateY(0);
		}
		40% {
			transform: translateX(-50%) translateY(-10px);
		}
		60% {
			transform: translateX(-50%) translateY(-5px);
		}
	}

	@media (max-width: 768px) {
		.slide-indicators {
			bottom: 80px;
		}

		.scroll-indicator {
			bottom: 24px;
		}
	}
</style>
