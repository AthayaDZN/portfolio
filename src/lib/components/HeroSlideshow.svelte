<script lang="ts">
	import { onMount } from 'svelte';

	const slides = [
		{
			image: '/slideshow/1c.jpg',
			alt: 'Orange and black stylized letter G sports logo with lightning bolt accents on a wooden background',
			title: 'iShowspeed',
			subtitle: 'CONCEPT BRANDING'
		},
		{
			image: '/slideshow/2c.jpg',
			alt: 'Texoma Baseball Academy Brand Identity, western style branding',
			title: 'TBA',
			subtitle: 'Baseball Team'
		},
		{
			image: '/slideshow/3c.jpg',
			alt: 'DRACO racing sports display typeface specimen showing the full alphabet, numerals, and symbols on a blueprint background',
			title: 'Grinding',
			subtitle: 'YOUTUBER BRANDING'
		},
		{
			image: '/slideshow/4c.jpg',
			alt: 'The Nations Best lion mascot logo with a crowned lion head inside a shield, presented on blue and gold fabric textures',
			title: "The Nation's Best",
			subtitle: 'NBA 2K CLAN'
		},
		{
			image: '/slideshow/5c.jpg',
			alt: 'Winged letter L sports logo with a halo on a dark navy and gold background',
			title: 'DF Clan',
			subtitle: '1ST PLACE WINNING CONTEST'
		}
	];

	let currentSlide = $state(0);
	let isTransitioning = $state(false);
	let direction = $state(1);
	let exitingSlide: number | null = $state(null);

	onMount(() => {
		const interval = setInterval(() => {
			goToNext();
		}, 5000);

		return () => clearInterval(interval);
	});

	function goToNext() {
		if (isTransitioning) return;
		isTransitioning = true;
		direction = 1;
		exitingSlide = currentSlide;
		currentSlide = (currentSlide + 1) % slides.length;
		setTimeout(() => {
			isTransitioning = false;
			exitingSlide = null;
		}, 600);
	}

	function goToPrev() {
		if (isTransitioning) return;
		isTransitioning = true;
		direction = -1;
		exitingSlide = currentSlide;
		currentSlide = (currentSlide - 1 + slides.length) % slides.length;
		setTimeout(() => {
			isTransitioning = false;
			exitingSlide = null;
		}, 600);
	}

	function goToSlide(index: number) {
		if (isTransitioning || index === currentSlide) return;
		isTransitioning = true;
		direction = index > currentSlide ? 1 : -1;
		exitingSlide = currentSlide;
		currentSlide = index;
		setTimeout(() => {
			isTransitioning = false;
			exitingSlide = null;
		}, 600);
	}

	function getSlideState(index: number) {
		if (index === currentSlide) return 'active';
		if (index === exitingSlide) return direction === 1 ? 'exit-left' : 'exit-right';
		if (index === currentSlide - direction) {
			return direction === 1 ? 'enter-from-right' : 'enter-from-left';
		}
		return 'hidden';
	}
</script>

<section id="home" class="hero" style="--slide-dir: {direction}">
	<div class="slideshow">
		{#each slides as slide, index}
			<div
				class="slide"
				class:active={index === currentSlide}
				class:exiting={index === exitingSlide}
				class:enter-right={index === currentSlide && direction === 1 && isTransitioning}
				class:enter-left={index === currentSlide && direction === -1 && isTransitioning}
				class:exit-left={index === exitingSlide && direction === 1}
				class:exit-right={index === exitingSlide && direction === -1}
			>
				<img src={slide.image} alt={slide.alt} />
			</div>
		{/each}
		<div class="overlay"></div>

		<div class="slide-caption">
			<h2 class="slide-title">{slides[currentSlide].title}</h2>
			<p class="slide-subtitle">{slides[currentSlide].subtitle}</p>
		</div>
	</div>

	<button class="nav-arrow prev" onclick={goToPrev} aria-label="Previous slide">
		<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<path d="M15 18l-6-6 6-6" />
		</svg>
	</button>

	<button class="nav-arrow next" onclick={goToNext} aria-label="Next slide">
		<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<path d="M9 18l6-6-6-6" />
		</svg>
	</button>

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
		transform: translateX(100%);
		z-index: 1;
	}

	.slide img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.slide.active {
		transform: translateX(0);
		z-index: 3;
	}

	.slide.enter-right {
		transform: translateX(0);
		transition: transform 0.6s ease-in-out;
	}

	.slide.enter-left {
		transform: translateX(0);
		transition: transform 0.6s ease-in-out;
	}

	.slide.exit-left {
		transform: translateX(-100%);
		transition: transform 0.6s ease-in-out;
		z-index: 2;
	}

	.slide.exit-right {
		transform: translateX(100%);
		transition: transform 0.6s ease-in-out;
		z-index: 2;
	}

	.slide-caption {
		position: absolute;
		bottom: 60px;
		right: 40px;
		z-index: 5;
		text-align: right;
		color: white;
	}

	.slide-title {
		font-family: var(--font-hero-title);
		font-size: 3.5rem;
		font-weight: 400;
		margin: 0;
		line-height: 1.1;
		letter-spacing: 0.02em;
	}

	.slide-subtitle {
		font-family: var(--font-hero-subtitle);
		font-size: 0.9rem;
		font-weight: 300;
		margin: 8px 0 0;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		opacity: 0.85;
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
		z-index: 4;
	}

	.nav-arrow {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 10;
		color: white;
		background: transparent;
		padding: 16px;
		cursor: pointer;
		transition: opacity var(--transition-fast);
		opacity: 0.6;
	}

	.nav-arrow:hover {
		opacity: 1;
	}

	.nav-arrow.prev {
		left: 24px;
	}

	.nav-arrow.next {
		right: 24px;
	}

	.slide-indicators {
		position: absolute;
		bottom: 20px;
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

	@media (max-width: 768px) {
		.slide-indicators {
			bottom: 16px;
		}

		.slide-caption {
			bottom: 48px;
			right: 20px;
		}

		.slide-title {
			font-size: 1.8rem;
		}

		.slide-subtitle {
			font-size: 0.75rem;
		}
	}
</style>
