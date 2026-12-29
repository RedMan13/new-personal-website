<script lang="ts">
    import followLink from '@material-design-icons/svg/outlined/open_in_new.svg'

    interface ButtonProps {
        children?: import('svelte').Snippet,
        label?: string,
        href?: string,
        noIcon?: boolean,
        noHover?: boolean,
        [key: string]: any
    }
	let {
        children,
        label,
        href,
        noIcon,
        noHover,
        ...unknowns
    }: ButtonProps = $props();
</script>

{#if typeof href === 'string'}
    <a
        title={href}
        {...unknowns}
        {href}
        class={["nav-button-body", "link-button", noHover || 'button-hover']}
    >
        {@render children?.()}
        {label}
        {#if !noIcon}<img class="link-icon" src={followLink} alt="Follow link">{/if}
    </a>
{:else}
    <button {...unknowns} class={["nav-button-body", noHover || 'button-hover']}>
        {@render children?.()}
        {label}
    </button>
{/if}

<style>
    .nav-button-body {
        display: flex;
        align-items: center;
        height: 100%;
        border: none;
        background: none;
        cursor: pointer;
        font-size: medium;
        padding: 0 .4rem;
		color: var(--secondary-text);
    }
    .button-hover:hover { background: var(--tertiary-color); }

    .link-button { text-decoration: none; }
    .link-icon {
        padding-left: .2rem;
        width: 1rem;
    }
</style>