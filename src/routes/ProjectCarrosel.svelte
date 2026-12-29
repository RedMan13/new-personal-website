<script lang="ts">
    import followLink from '@material-design-icons/svg/outlined/open_in_new.svg';

    const { links }: { links: { title: string, link: string, source?: string, icon?: string }[] } = $props();
</script>

<div class="project-carrosel">
    {#each links as link}
        <a href={link.link} title={link.title} class="carrosel-entry">
            <img
                class="entry-icon"
                alt={link.title}
                src={link.icon ??
                    `https://www.google.com/s2/favicons?sz=256&domain=${link.link}`
                }
            >
            <span>{link.title}</span>
        </a>
    {/each}
</div>

<style>
    .project-carrosel {
        display: flex;
        gap: .5rem;
        height: 11rem;
    }
    .carrosel-entry {
        transition: all 150ms;
        width: 8rem;
        height: 100%;
        display: flex;
        gap: .25rem;
        flex-direction: column;
        align-items: center;
        text-align: center;
        border-radius: .5rem;
        position: relative;
        padding: .25rem;
    }
    .carrosel-entry:hover {
        box-shadow: 0 0 .5rem var(--secondary-color);
        margin: .5rem;
        margin-top: -.5rem;
    }
    .entry-icon {
        width: 100%;
        aspect-ratio: 1 / 1;
        border-radius: .5rem;
    }
</style>