<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';

	const primaryServices = [
		{ number: '01', title: 'Brand Identity', desc: 'Logo design, visual identity systems, and brand strategy.' },
		{ number: '02', title: 'Typography', desc: 'Custom type design, lettering, and font customization.' },
		{ number: '03', title: 'Illustration & Mascots', desc: 'Character design, sports mascots, and brand illustrations.' }
	];

	const secondaryServices = [
		{ number: '04', title: 'Icon Design' },
		{ number: '05', title: 'Brand Guidelines & Brand Styleguide' }
	];

	const quotes = [
		'"Ask, Then Act"',
		'"Every Opportunity Matters"',
		'"Relentless by Nature"'
	];

	const socialLinks = [
		{ label: 'Instagram', url: 'https://www.instagram.com/athayadesigned/' },
		{ label: 'Behance', url: 'https://www.behance.net/athayadzn' },
		{ label: 'Twitter', url: 'https://x.com/Athaya_DZN' },
		{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmad-athaya-359a71181/' },
		{ label: 'Dribbble', url: 'https://dribbble.com/athayadzn' }
	];
</script>

<svelte:head>
	<title>Athayadesigned - About.</title>
	<meta name="description" content="About AthayaDesigned - Brand identity designer specializing in sports, fitness, and active lifestyle brands." />
</svelte:head>

<main class="about-page">
	<!-- Hero Image -->
	<section class="about-hero-image">
		<img src="/About.jpg" alt="Athaya" class="hero-img" />
	</section>

	<!-- Hero Statement -->
	<section class="section about-hero">
		<div class="container">
	<h1 class="hero-statement">
		<span class="hero-line">Driven by purpose.</span>
		<span class="hero-separator">+</span>
		<span class="hero-line hero-line-thin">Perform in every detail.</span>
	</h1>
		</div>
	</section>

	<!-- Bio Section -->
	<section class="section about-bio">
		<div class="container">
			<div class="bio-content">
			<p class="bio-lead">
				Athaya is an independent designer working across multiple fields of design from Illustrations, branding, logo design & typography. Driven by purpose and intention, he understands that for a successful project, it takes a clear strategy, strong collaboration, and precise execution to create work that is distinctive, durable, and impactful.
			</p>
			<p class="bio-text">
				The journey began with a deep passion for design and athletics. Working across global brands in sport, fitness, and content creators, the focus has always been merging competitive energy with refined visual storytelling. Operating independently, the commitment remains to build brands that athletes, teams, influencers, and businesses can stand behind with confidence.
			</p>
			<p class="bio-text">
				When offline, athaya enjoys his time with sports, weight lifting and most importantly, he truly enjoys motorcycles. Other than designing, he also takes interest in mechanical engineering especially the American V-Twins. He also enjoys long distance trips on his motorcycles, the roads and the people along the journey inspires him on why his work matters.
			</p>
			</div>
		</div>
	</section>

	<!-- Creative Vision -->
	<section class="section about-vision">
		<div class="container">
			<h2 class="vision-label">Creative Vision</h2>
		<p class="vision-statement">
			Turning concepts into form that inspire action and drive ambition.
		</p>
		</div>
	</section>

	<!-- Favorite Quotes -->
	<section class="section about-quotes">
		<div class="container">
			<h2 class="quotes-label">Core Values</h2>
			<div class="quotes-list">
				{#each quotes as quote}
					<blockquote class="quote-item">{quote}</blockquote>
				{/each}
			</div>
		</div>
	</section>

	<!-- Services -->
	<section class="section about-services">
		<div class="container">
			<div class="services-header">
				<h2 class="services-title">Services</h2>
			</div>

			<div class="services-columns">
				<div class="services-group">
					<h3 class="services-group-label">Primary Services</h3>
					<ul class="services-list">
						{#each primaryServices as s}
							<li class="service-row">
								<span class="service-number">{s.number}</span>
								<div class="service-info">
									<span class="service-name">{s.title}</span>
									<span class="service-desc">{s.desc}</span>
								</div>
							</li>
						{/each}
					</ul>
				</div>

				<div class="services-group">
					<h3 class="services-group-label">Secondary Services</h3>
					<ul class="services-list">
						{#each secondaryServices as s}
							<li class="service-row">
								<span class="service-number">{s.number}</span>
								<div class="service-info">
									<span class="service-name">{s.title}</span>
								</div>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</section>

	<!-- Contact -->
	<section class="section about-contact">
		<div class="container container-narrow">
			<h2 class="contact-title">Contact</h2>
			<a href="mailto:athayadesigned@gmail.com" class="contact-email">athayadesigned@gmail.com</a>
			<div class="contact-socials">
				{#each socialLinks as link}
					<a href={link.url} target="_blank" rel="noopener noreferrer" class="social-link">{link.label}</a>
				{/each}
			</div>
		</div>
	</section>

	<Footer />
</main>

<style>
	.about-page {
		width: 100%;
		overflow-x: hidden;
		background: var(--color-bg);
	}

	/* Hero Image */
	.about-hero-image {
		width: 100%;
	}

	.hero-img {
		display: block;
		width: 100%;
		height: auto;
		object-fit: contain;
	}

	/* Hero Image */
	.about-hero-image {
		width: 100%;
	}

	.hero-img {
		display: block;
		width: 100%;
		height: auto;
		object-fit: contain;
	}

	/* Hero Statement */
	.about-hero {
		padding: 80px 0;
	}

	.hero-statement {
		font-family: var(--font-display);
		font-size: clamp(2.5rem, 7vw, 6rem);
		font-weight: 700;
		color: var(--color-text);
		letter-spacing: -0.02em;
		line-height: 1.1;
		text-align: left;
	}

	.hero-line {
		display: block;
	}

	.hero-line-thin {
		font-weight: 300;
	}

	.hero-separator {
		display: block;
		font-weight: 300;
		color: var(--color-text-secondary);
		margin: 8px 0;
		font-size: clamp(1.5rem, 4vw, 3rem);
	}

	/* Bio Section */
	.about-bio {
		padding: 80px 0;
	}

	.bio-content {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.bio-lead {
		font-family: var(--font-display);
		font-size: clamp(1.125rem, 2.5vw, 1.5rem);
		font-weight: 500;
		color: var(--color-text);
		line-height: 1.5;
		letter-spacing: -0.01em;
	}

	.bio-text {
		font-family: var(--font-body);
		font-size: clamp(1rem, 1.5vw, 1.125rem);
		font-weight: 400;
		color: var(--color-text-secondary);
		line-height: 1.7;
	}

	/* Vision */
	.about-vision {
		padding: 80px 0;
		border-top: 1px solid var(--color-border);
	}

	.vision-label {
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.2em;
		margin-bottom: 32px;
	}

	.vision-statement {
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 4vw, 2.5rem);
		font-weight: 600;
		color: var(--color-text);
		letter-spacing: -0.02em;
		line-height: 1.3;
		max-width: 700px;
	}

	/* Quotes */
	.about-quotes {
		padding: 80px 0;
		border-top: 1px solid var(--color-border);
	}

	.quotes-label {
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.2em;
		margin-bottom: 40px;
	}

	.quotes-list {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.quote-item {
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 3vw, 1.75rem);
		font-weight: 500;
		color: var(--color-text);
		letter-spacing: -0.01em;
		line-height: 1.4;
		padding-left: 24px;
		border-left: 2px solid var(--color-border);
	}

	/* Services */
	.about-services {
		padding: 120px 0;
		border-top: 1px solid var(--color-border);
		background: var(--color-bg-secondary);
	}

	.services-header {
		margin-bottom: 64px;
	}

	.services-title {
		font-family: var(--font-display);
		font-size: clamp(2rem, 5vw, 3.5rem);
		font-weight: 700;
		color: var(--color-text);
		letter-spacing: -0.02em;
		line-height: 1.1;
	}

	.services-columns {
		display: grid;
		grid-template-columns: 1.5fr 1fr;
		gap: 80px;
	}

	.services-group-label {
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.2em;
		margin-bottom: 32px;
	}

	.services-list {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.service-row {
		display: flex;
		align-items: flex-start;
		gap: 24px;
		padding: 24px 0;
		border-bottom: 1px solid var(--color-border);
	}

	.service-number {
		font-family: var(--font-display);
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-text-secondary);
		min-width: 32px;
	}

	.service-info {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.service-name {
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 2.5vw, 1.5rem);
		font-weight: 600;
		color: var(--color-text);
		letter-spacing: -0.01em;
	}

	.service-desc {
		font-family: var(--font-body);
		font-size: 0.9375rem;
		font-weight: 400;
		color: var(--color-text-secondary);
	}

	/* Contact */
	.about-contact {
		padding: 120px 0;
		border-top: 1px solid var(--color-border);
		text-align: center;
	}

	.contact-title {
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.2em;
		margin-bottom: 32px;
	}

	.contact-email {
		display: inline-block;
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 4vw, 2.5rem);
		font-weight: 600;
		color: var(--color-text);
		letter-spacing: -0.02em;
		margin-bottom: 48px;
		transition: color var(--transition-fast);
	}

	.contact-email:hover {
		color: var(--color-accent);
	}

	.contact-socials {
		display: flex;
		justify-content: center;
		gap: 32px;
		flex-wrap: wrap;
	}

	.social-link {
		font-family: var(--font-body);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		transition: color var(--transition-fast);
	}

	.social-link:hover {
		color: var(--color-text);
	}

	/* Responsive */
	@media (max-width: 1024px) {
		.services-columns {
			grid-template-columns: 1fr 1fr;
			gap: 60px;
		}
	}

	@media (max-width: 768px) {
		.about-hero {
			padding: 40px 0;
		}

		.services-columns {
			grid-template-columns: 1fr;
			gap: 48px;
		}

		.about-services {
			padding: 80px 0;
		}

		.about-contact {
			padding: 80px 0;
		}

		.contact-socials {
			gap: 20px;
		}
	}
</style>
