<script lang="ts">
	import { onMount } from 'svelte';

	let scrollY = $state(0);
	let lastScrollY = $state(0);
	let headerHidden = $state(false);
	let headerVisible = $state(true);

	const navLinks = [
		{ href: '#home', label: 'Home' },
		{ href: '#about', label: 'About' },
		{ href: '#contact', label: 'Contact' },
		{ href: '#resources', label: 'Resources' }
	];

	onMount(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY;
			const heroHeight = window.innerHeight;

			if (currentScrollY > heroHeight) {
				headerVisible = false;
			} else {
				headerVisible = true;
				headerHidden = false;
			}

			if (currentScrollY > lastScrollY && currentScrollY > heroHeight && !headerHidden) {
				headerHidden = true;
			} else if (currentScrollY < lastScrollY && headerHidden) {
				headerHidden = false;
			}

			lastScrollY = currentScrollY;
			scrollY = currentScrollY;
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	});
</script>

<header class:hidden={headerHidden} class:visible={headerVisible}>
	<nav class="nav container">
		<a href="/" class="logo">AthayaDesigned</a>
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
		background: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(20px);
		-webkit-backdrop-filter: blur(20px);
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		transition:
			transform var(--transition-base),
			opacity var(--transition-base);
	}

	header.hidden {
		transform: translateY(-100%);
		opacity: 0;
	}

	header:not(.visible) {
		opacity: 0;
		pointer-events: none;
	}

	header.visible {
		opacity: 1;
	}

	.nav {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 100%;
	}

	.logo {
		font-family: var(--font-display);
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--color-text);
		letter-spacing: -0.02em;
	}

	.nav-links {
		display: flex;
		gap: 40px;
	}

	.nav-links a {
		font-family: var(--font-body);
		font-size: 0.9rem;
		font-weight: 500;
		color: var(--color-text-secondary);
		transition: color var(--transition-fast);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.nav-links a:hover {
		color: var(--color-text);
	}

	@media (max-width: 768px) {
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
