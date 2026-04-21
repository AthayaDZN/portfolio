<script lang="ts">
	const currentYear = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="container">
		<p class="copyright">
			<span class="symbol">&copy;</span> AthayaDesigned {currentYear}
		</p>
	</div>
</footer>

<style>
	.footer {
		padding: 40px 0;
		background: var(--color-bg);
		border-top: 1px solid var(--color-border);
	}

	.container {
		display: flex;
		justify-content: center;
	}

	.copyright {
		font-family: var(--font-body);
		font-size: 0.875rem;
		color: var(--color-text-secondary);
	}

	.symbol {
		font-size: 1rem;
	}
</style>
