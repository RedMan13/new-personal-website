<script lang="ts">
	import NavButton from './NavButton.svelte';
	import MyLogo from './Logo.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" />
</svelte:head>

<div class="wrapper">
	<div class="nav-bar">
		<NavButton href="/" noIcon noHover><MyLogo /></NavButton>
		<NavButton label="Im killing you live" />
		<NavButton label="Link!" href="/else" />
	</div>
	<div class="primary-body">
		{@render children()}
	</div>
</div>

<style>
	.wrapper {
		display: grid;
		grid-template-rows: 3rem 1fr;
		height: 100%;
	}
	.nav-bar {
		display: flex;
		flex-direction: row;
		align-items: center;
		box-sizing: border-box;
		padding: 0 .3rem;
		box-shadow: 0 2rem 1rem var(--secondary-color);
		background-color: var(--secondary-color);
		color: var(--secondary-text);
	}
	.primary-body {
		background-color: var(--primary-color);
		padding: .5rem;
		color: var(--primary-text);
	}
</style>