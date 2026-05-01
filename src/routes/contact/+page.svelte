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

	const socialLinks = [
		{ label: 'Instagram', url: 'https://www.instagram.com/athayadesigned/' },
		{ label: 'Behance', url: 'https://www.behance.net/athayadzn' },
		{ label: 'Twitter', url: 'https://x.com/Athaya_DZN' },
		{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmad-athaya-359a71181/' },
		{ label: 'Dribbble', url: 'https://dribbble.com/athayadzn' }
	];

	const contactEmail = 'athayadesigned@gmail.com';
	const formspreeEndpoint = 'https://formspree.io/f/xgodeqqw';
</script>

<svelte:head>
	<title>Athayadesigned - Contact.</title>
	<meta name="description" content="Contact AthayaDesigned for brand identity, typography, and illustration projects. Ready to team up? Let's connect." />
</svelte:head>

<main class="contact-page">
	<!-- Hero Image -->
	<section class="contact-hero-image">
		<img src="/hero-contact.jpg" alt="Contact AthayaDesigned" class="hero-img" />
	</section>

	<!-- Intro Text -->
	<section class="section contact-intro">
		<div class="container container-narrow">
			<p class="intro-text">Ready to team up or have a question? Use the info below and let's connect.</p>
		</div>
	</section>

	<!-- Contact Form -->
	<section class="section contact-form-section">
		<div class="container container-narrow">
			<h2 class="contact-title">Project Inquiry</h2>
			<form action={formspreeEndpoint} method="POST" class="contact-form">
				<div class="form-row">
					<div class="form-group">
						<label for="firstName">First Name *</label>
						<input type="text" id="firstName" name="firstName" required />
					</div>
					<div class="form-group">
						<label for="lastName">Last Name *</label>
						<input type="text" id="lastName" name="lastName" required />
					</div>
				</div>
				
				<div class="form-group">
					<label for="email">Email Address *</label>
					<input type="email" id="email" name="email" required />
				</div>
				
				<div class="form-group">
					<label for="brandOrgTeamEvent">Brand, Organization, Team, or Event Name</label>
					<input type="text" id="brandOrgTeamEvent" name="brandOrgTeamEvent" />
				</div>
				
				<div class="form-group">
					<label for="timeline">Timeline (e.g., 4-6 weeks)</label>
					<input type="text" id="timeline" name="timeline" />
				</div>
				
				<div class="form-group">
					<label for="projectName">Project Name</label>
					<input type="text" id="projectName" name="projectName" />
				</div>
				
				<div class="form-group">
					<label for="message">Message *</label>
					<textarea id="message" name="message" rows="6" required></textarea>
				</div>
				
				<button type="submit" class="submit-btn">Send Message</button>
				<p class="form-note">* Required fields</p>
				<p class="form-error-note">If you encounter issues submitting this form, please email us directly at <a href="mailto:{contactEmail}">{contactEmail}</a>.</p>
			</form>
		</div>
	</section>

	<!-- Reused Services -->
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

	<!-- Contact Info -->
	<section class="section contact-info">
		<div class="container container-narrow">
			<h2 class="contact-title">Get In Touch</h2>
			<a href="mailto:{contactEmail}" class="contact-email">{contactEmail}</a>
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
	.contact-page {
		width: 100%;
		overflow-x: hidden;
		background: var(--color-bg);
	}

	/* Hero Image */
	.contact-hero-image {
		width: 100%;
	}

	.hero-img {
		display: block;
		width: 100%;
		height: auto;
		object-fit: contain;
	}

	/* Intro */
	.contact-intro {
		padding: 80px 0;
	}

	.intro-text {
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 3vw, 1.75rem);
		font-weight: 500;
		color: var(--color-text);
		line-height: 1.5;
		text-align: center;
	}

	/* Contact Info */
	.contact-info {
		padding: 80px 0;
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

	/* Services (reused from About) */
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

	/* Contact Form */
	.contact-form-section {
		padding: 120px 0;
		border-top: 1px solid var(--color-border);
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 20px;
		margin-top: 40px;
	}

	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 20px;
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	label {
		font-family: var(--font-body);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}

	input, textarea {
		width: 100%;
		padding: 12px 16px;
		border: 1px solid var(--color-border);
		border-radius: 0;
		font-family: var(--font-body);
		font-size: 1rem;
		color: var(--color-text);
		background: var(--color-bg);
		transition: border-color var(--transition-fast);
	}

	input:focus, textarea:focus {
		outline: none;
		border-color: var(--color-accent);
	}

	textarea {
		resize: vertical;
	}

	.submit-btn {
		background: var(--color-text);
		color: var(--color-bg);
		border: none;
		padding: 16px 32px;
		font-family: var(--font-body);
		font-weight: 600;
		font-size: 0.9rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		cursor: pointer;
		transition: background var(--transition-fast);
		width: fit-content;
	}

	.submit-btn:hover {
		background: var(--color-accent);
	}

	.form-note {
		font-family: var(--font-body);
		font-size: 0.8rem;
		color: var(--color-text-secondary);
		margin: 0;
	}

	.form-error-note {
		font-family: var(--font-body);
		font-size: 0.85rem;
		color: var(--color-text-secondary);
		margin: 8px 0 0;
	}

	.form-error-note a {
		color: var(--color-text);
		text-decoration: underline;
	}

	/* Shared Section */
	.section {
		padding: 80px 0;
	}

	.container {
		width: 100%;
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 32px;
	}

	.container-narrow {
		max-width: 700px;
	}

	/* Responsive */
	@media (max-width: 1024px) {
		.services-columns {
			grid-template-columns: 1fr 1fr;
			gap: 60px;
		}
	}

	@media (max-width: 768px) {
		.services-columns {
			grid-template-columns: 1fr;
			gap: 48px;
		}

		.about-services {
			padding: 80px 0;
		}

		.contact-info {
			padding: 80px 0;
		}

		.contact-socials {
			gap: 20px;
		}

		.form-row {
			grid-template-columns: 1fr;
		}

		.contact-form-section {
			padding: 80px 0;
		}
	}

</style>