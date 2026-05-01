<script lang="ts">
	const services = [
		{ title: 'Brand', subtitle: 'Identity System' },
		{ title: 'Typography', subtitle: 'Works' },
		{ title: 'Illustrations', subtitle: '& Mascots' },
		{ title: 'Logo', subtitle: 'Design' }
	];

	const socialLinks = [
		{ label: 'Instagram', url: 'https://www.instagram.com/athayadesigned/' },
		{ label: 'Behance', url: 'https://www.behance.net/athayadzn' },
		{ label: 'Twitter', url: 'https://x.com/Athaya_DZN' },
		{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/ahmad-athaya-359a71181/' },
		{ label: 'Dribbble', url: 'https://dribbble.com/athayadzn' }
	];
</script>

<section id="services" class="services">
	<div class="container">
		<div class="services-header">
			<h2 class="brand-name">
				<span class="brand-bold">ATHAYA</span>
				<span class="brand-thin">DESIGNS IDENTITIES THAT COMPETE.</span>
			</h2>
			<p class="brand-tagline">a Creative Partner for building a brand you can stand behind. Designing visuals that aligns intention and mission.</p>
		</div>

		<div class="services-label">
			<span>Primary</span>
			<span>Services</span>
		</div>

		<div class="services-grid">
			{#each services as service}
				<div class="service-item">
					<h3 class="service-title">
						{service.title}
						<span class="service-subtitle">{service.subtitle}</span>
					</h3>
				</div>
			{/each}
		</div>

		<footer class="services-footer">
			<div class="contact-info">
				<span class="contact-label">Contact</span>
				<a href="mailto:athayadesigned@gmail.com" class="email">athayadesigned@gmail.com</a>
			</div>
			<div class="social-links">
				{#each socialLinks as link}
					<a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
				{/each}
			</div>
		</footer>
	</div>
</section>

<style>
	.services {
		padding: 120px 0;
		background: var(--color-bg);
	}

	.services-header {
		text-align: left;
		margin-bottom: 80px;
	}

	.brand-name {
		font-family: var(--font-display);
		font-size: clamp(2.5rem, 6vw, 5rem);
		color: var(--color-text);
		letter-spacing: -0.02em;
		margin-bottom: 16px;
		line-height: 1.1;
	}

	.brand-bold {
		font-weight: 700;
	}

	.brand-thin {
		font-weight: 300;
	}

	.brand-tagline {
		font-family: var(--font-body);
		font-size: clamp(1rem, 2vw, 1.25rem);
		font-weight: 300;
		color: var(--color-text-secondary);
		max-width: 600px;
	}

	.brand-name {
		font-family: var(--font-display);
		font-size: clamp(2.5rem, 6vw, 5rem);
		color: var(--color-text);
		letter-spacing: -0.02em;
		margin-bottom: 16px;
		line-height: 1.1;
	}

	.brand-bold {
		font-weight: 700;
	}

	.brand-thin {
		font-weight: 300;
	}

	.brand-tagline {
		font-family: var(--font-body);
		font-size: clamp(1rem, 2vw, 1.25rem);
		font-weight: 300;
		color: var(--color-text-secondary);
		max-width: 600px;
	}

	.services-label {
		display: flex;
		justify-content: center;
		gap: 40px;
		margin-bottom: 60px;
		font-family: var(--font-display);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.2em;
	}

	.services-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 40px;
		margin-bottom: 80px;
	}

	.service-item {
		text-align: center;
		padding: 40px 20px;
		border-top: 2px solid var(--color-border);
		transition: border-color var(--transition-fast);
	}

	.service-item:hover {
		border-color: var(--color-text);
	}

	
	.service-title {
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 3vw, 2rem);
		font-weight: 600;
		color: var(--color-text);
		letter-spacing: -0.02em;
		line-height: 1.2;
	}

	.service-subtitle {
		display: block;
		font-weight: 300;
		color: var(--color-text-secondary);
	}

	.services-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-top: 40px;
		border-top: 1px solid var(--color-border);
	}

	.contact-info {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.contact-label {
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}

	.email {
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 500;
		color: var(--color-text);
		transition: color var(--transition-fast);
	}

	.email:hover {
		color: var(--color-accent);
	}

	.social-links {
		display: flex;
		gap: 32px;
	}

	.social-links a {
		font-family: var(--font-body);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		transition: color var(--transition-fast);
	}

	.social-links a:hover {
		color: var(--color-text);
	}

	@media (max-width: 1024px) {
		.services-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 768px) {
		.services {
			padding: 80px 0;
		}

		.services-header {
			margin-bottom: 60px;
		}

		.services-grid {
			gap: 20px;
		}

		.service-item {
			padding: 30px 16px;
		}

		.services-footer {
			flex-direction: column;
			gap: 32px;
			text-align: center;
		}

		.contact-info {
			align-items: center;
		}

		.social-links {
			flex-wrap: wrap;
			justify-content: center;
			gap: 20px;
		}
	}

	@media (max-width: 480px) {
		.services-grid {
			grid-template-columns: 1fr;
		}

		.services-label {
			gap: 20px;
		}
	}
</style>
