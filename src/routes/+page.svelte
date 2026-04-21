<script lang="ts">
	import HeroSlideshow from '$lib/components/HeroSlideshow.svelte';
	import Services from '$lib/components/Services.svelte';
	import SelectedWorks from '$lib/components/SelectedWorks.svelte';
	import Testimonials from '$lib/components/Testimonials.svelte';
	import Resources from '$lib/components/Resources.svelte';
	import ReadyToTeamUp from '$lib/components/ReadyToTeamUp.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>AthayaDesigned | Sports Logo Design Portfolio</title>
	<meta
		name="description"
		content="AthayaDesigned - Brand identity aligned with a mission and crafted with precision. Sports logo design, typography, and mascot logos."
	/>
</svelte:head>

<main>
	<HeroSlideshow />
	<Services />
	<SelectedWorks />
	<Testimonials />
	<Resources />
	<ReadyToTeamUp />
	<Footer />
</main>

<style>
	main {
		width: 100%;
		overflow-x: hidden;
	}
</style>
