<footer class="footer">
	<div class="container">
		<div class="footer-grid">
			<!-- Column 1: Contact -->
			<div class="footer-col contact-col">
				<h4 class="col-title">Contact</h4>
				<a href="mailto:athayadesigned@gmail.com" class="footer-link email">athayadesigned@gmail.com</a>
				<p class="location">Jakarta, Indonesia</p>
				<p class="tagline">Athaya designs identities that compete.</p>
				<p class="copyright">
					<span class="symbol">&copy;</span> Athaya Designed 2026 All rights reserved.
				</p>
			</div>

			<!-- Column 2: Sitemap -->
			<div class="footer-col sitemap-col">
				<h4 class="col-title">Sitemap</h4>
				<ul class="footer-list">
					<li><a href="/" class="footer-link">Home</a></li>
					<li><a href="/about" class="footer-link">About</a></li>
					<li><a href="/contact" class="footer-link">Contact</a></li>
				</ul>
			</div>

			<!-- Column 3: Stay Connected -->
			<div class="footer-col social-col">
				<h4 class="col-title">Stay connected</h4>
				<ul class="footer-list">
					<li>
						<a href="https://www.instagram.com/athayadesigned/" target="_blank" rel="noopener noreferrer" class="footer-link">Instagram</a>
					</li>
					<li>
						<a href="https://www.behance.net/athayadzn" target="_blank" rel="noopener noreferrer" class="footer-link">Behance</a>
					</li>
					<li>
						<a href="https://x.com/Athaya_DZN" target="_blank" rel="noopener noreferrer" class="footer-link">Twitter</a>
					</li>
					<li>
						<a href="https://www.linkedin.com/in/ahmad-athaya-359a71181/" target="_blank" rel="noopener noreferrer" class="footer-link">LinkedIn</a>
					</li>
					<li>
						<a href="https://dribbble.com/athayadzn" target="_blank" rel="noopener noreferrer" class="footer-link">Dribbble</a>
					</li>
				</ul>
			</div>

			<!-- Column 4: Logo -->
			<div class="footer-col logo-col">
				<img src="/footericon.png" alt="AthayaDesigned Logo" class="footer-logo" />
			</div>
		</div>
	</div>
</footer>

<style>
	.footer {
		padding: 80px 0 40px;
		background: #000;
		color: #ffffff;
	}

	.container {
		width: 100%;
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 32px;
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 2fr 1fr 1fr 0.75fr;
		gap: 48px;
		align-items: start;
	}

	.footer-col {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.col-title {
		font-family: var(--font-display);
		font-size: 0.875rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: #ffffff;
		padding-bottom: 8px;
		border-bottom: 1px solid rgba(255, 255, 255, 0.2);
		margin-bottom: 8px;
	}

	.footer-link {
		font-family: var(--font-body);
		font-size: 0.9rem;
		color: #d8d8d8;
		transition: color var(--transition-fast);
	}

	.footer-link:hover {
		color: #ffffff;
	}

	.email {
		font-size: 0.95rem;
	}

	.location {
		font-family: var(--font-body);
		font-size: 0.85rem;
		color: #999999;
		margin: 0;
	}

	.tagline {
		font-family: var(--font-display);
		font-size: 1.1rem;
		font-weight: 500;
		color: #ffffff;
		margin-top: 8px;
		line-height: 1.3;
		max-width: 280px;
	}

	.copyright {
		font-family: var(--font-body);
		font-size: 0.8rem;
		color: #666666;
		margin-top: auto;
		padding-top: 24px;
	}

	.symbol {
		font-size: 0.9rem;
	}

	.footer-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 0;
		margin: 0;
	}

	.logo-col {
		align-items: flex-end;
		justify-content: flex-start;
	}

	.footer-logo {
		width: 48px;
		height: 48px;
		object-fit: contain;
		filter: grayscale(100%) brightness(1.5);
		opacity: 0.6;
		transition: opacity var(--transition-fast);
	}

	.footer-logo:hover {
		opacity: 1;
	}

	@media (max-width: 1024px) {
		.footer-grid {
			grid-template-columns: 1fr 1fr;
			gap: 40px;
		}

		.logo-col {
			align-items: flex-start;
		}
	}

	@media (max-width: 768px) {
		.footer {
			padding: 60px 0 32px;
		}

		.container {
			padding: 0 20px;
		}

		.footer-grid {
			grid-template-columns: 1fr;
			gap: 40px;
		}

		.logo-col {
			align-items: flex-start;
			margin-top: 16px;
		}

		.tagline {
			max-width: 100%;
		}
	}
</style>
