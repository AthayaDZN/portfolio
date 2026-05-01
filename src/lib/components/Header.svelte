<script lang="ts">
	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/about', label: 'About' },
		{ href: '/contact', label: 'Contact' }
	];
</script>

<header>
	<nav class="nav">
		<a href="/" class="logo"><img src="/Main Icon.png" alt="AthayaDesigned" /></a>
		<ul class="nav-links">
			{#each navLinks as link}
				<li><a href={link.href}>{link.label}</a></li>
			{/each}
		</ul>
	</nav>
</header>

<style>
	header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 1000;
		height: var(--header-height);
	}

	.nav {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 100%;
		padding: 0 32px;
		max-width: 100%;
	}

	.logo {
		display: flex;
		align-items: center;
		height: 32px;
	}

	.logo img {
		height: 100%;
		width: auto;
		object-fit: contain;
	}

	.nav-links {
		display: flex;
		gap: 40px;
	}

	.nav-links a {
		font-family: var(--font-body);
		font-size: 0.9rem;
		font-weight: 500;
		color: #d8d8d8;
		transition: color var(--transition-fast);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.nav-links a:hover {
		color: white;
	}

	@media (max-width: 768px) {
		.nav {
			padding: 0 20px;
		}

		.nav-links {
			gap: 24px;
		}

		.nav-links a {
			font-size: 0.8rem;
		}

		.logo {
			font-size: 1.2rem;
		}
	}

	@media (max-width: 480px) {
		.nav-links {
			gap: 16px;
		}

		.nav-links a {
			font-size: 0.75rem;
		}
	}
</style>
